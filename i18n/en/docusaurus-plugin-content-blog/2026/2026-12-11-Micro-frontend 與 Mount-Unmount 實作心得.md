---
title: "Micro-frontends in Practice: Bringing Code from a New Codebase into a Legacy App with Mount/Unmount"
slug: micro-frontend-mount-unmount
authors: bosh
description: How I researched micro-frontends to bring a feature built on a new stack into a legacy app, covering the definition, how it differs from a modular monolith, common integration approaches, how Mount/Unmount + ESM works, CSS isolation with Shadow DOM, and the difficulties and lessons from the implementation.
keywords:
  [Micro-frontend, Mount/Unmount, ESM, Shadow DOM, CSS isolation, Module Federation, React, createRoot]
tags: [React, Micro-frontend, Implementation Notes]
date: 2026-12-11
image: https://res.cloudinary.com/djtoo8orh/image/upload/v1796977470/ChatGPT_%E5%9C%96%E5%83%8F_2026%E5%B9%B412%E6%9C%8811%E6%97%A5_%E4%B8%8B%E5%8D%8804_22_55_1_lvngwg.png
---

import {
  CallbackRefDemo,
  LifecyclePlayer,
  PortalDemo,
  PropertyRuleDemo,
  ShadowIsolationDemo,
} from '@site/src/components/ExampleComponents/MicroFrontend';

Recently I ran into a requirement at work: a legacy platform our clients have used for years needed a brand-new flow editor. I wanted to build it once in our new codebase with its newer stack, then bring it back into the legacy platform for clients to use. To make that work, I spent some time researching micro-frontends and built a POC to validate a **Mount/Unmount + ESM** integration. The process corrected a few of my misconceptions about micro-frontends, and it was the first time I really understood what Shadow DOM can and can't do for CSS isolation. This post follows the path from the original problem to choosing an approach, understanding how it works, and the pitfalls and lessons along the way.

<!-- truncate -->

## **The Trigger: A New Requirement for a Legacy App** {#契機當舊專案遇到新需求}

The old platform is a system clients have used for many years. Its stack is stuck on React 16, MUI v4, and React Flow v11, its dependencies are outdated, and it has accumulated design flaws that are hard to change. We're now building the next generation of the product to replace this aging codebase, which has become nearly impossible to change. The new platform uses React 19, Tailwind CSS v4, shadcn/ui, zustand, and @xyflow/react.

Years of hard-to-untangle technical debt have made adding features to the old platform increasingly difficult. This time, the request was for a full-screen flow editor with its own set of node types and plenty of popups such as Tooltip, Select, and Dialog.

When clients asked for major features in the past, we often suggested delivering them as separate custom projects to avoid piling more work onto the legacy codebase. This time, the client needed the editor inside the old platform, and I really didn't want to build such a complex editor from scratch with React 16 and MUI v4.

![The stacks of the old and new platforms, with the new feature caught in between](@site/blog/assets/micro-frontend/problem.svg#en)

### **Three Paths, and Only One Avoids New Tech Debt** {#三條路只有一條不會製造新的技術債}

I could think of three ways to do it:

![Comparing three approaches: build with the old stack, upgrade the old platform first, or build on the new platform and embed it](@site/blog/assets/micro-frontend/three-paths.svg#en)

- **A. Build it with the old stack in the old platform**: The quickest start, but the new feature would sit on top of outdated packages. When it moved to the new platform later, it would have to be rewritten.
- **B. Upgrade the whole old platform first**: React, MUI, and React Flow would all have to be upgraded together. That affects the entire system clients rely on, with risk and cost far beyond a single editor.
- **C. Build it on the new platform and embed it in the old one**: The feature is written once with the new stack, and the new platform can reuse it later. The price is that I have to solve how to put two projects on the same page.

I wanted to use this opportunity to try the third approach. Putting two independently developed frontends on one page is exactly what micro-frontends are about.

<br/>

## **What Is a Micro-frontend?** {#什麼是-micro-frontend-}

The classic [Micro Frontends](https://martinfowler.com/articles/micro-frontends.html) article on Martin Fowler's site (Cam Jackson, 2019) defines it like this:

> An architectural style where independently deliverable frontend applications are composed into a greater whole.

In my own words, **a micro-frontend architecture composes several independently deliverable frontend applications into one complete product**. It extends the idea of backend microservices to the frontend. When people talk about it, these traits usually come up:

- **Independent delivery and deployment**: Each part can have its own repo and build pipeline, and releasing one doesn't require releasing the whole product.
- **Technology agnostic**: Each part can choose its own framework and versions without aligning with the others.
- **Isolated code and runtime**: The parts don't share global state or depend on each other's internals.
- **Incremental upgrades**: An old system can be replaced piece by piece instead of rewritten all at once.
- **Autonomous teams**: Different teams own different features, from the frontend all the way to the backend.

When the parts are composed, there are two roles:

- **Host application** (also called a shell or container app): Owns the page frame, routing, and login, and decides when to load which micro app. In my case, that's the old platform.
- **Micro app** (also called a remote, or simply a micro-frontend): Owns one feature on the page. In my case, that's the flow editor bundled from the new platform.

![One page composed of a host app and two micro apps, each from its own repo with its own build and deployment](@site/blog/assets/micro-frontend/mfe-composition.svg#en)

:::caution Overloaded term

I'll get to Shadow DOM later, but it also has a "host," the element a shadow root is attached to. To avoid confusion, this post calls the whole old platform the **host app** and the element with the shadow root the **container** (or shadow host).

:::

Whatever the implementation, putting a micro app into a host means answering these four questions. The rest of the post maps back to this table:

| Question          | What needs answering                                          |
| :---------------- | :------------------------------------------------------------ |
| **Loading**       | How does the micro app's code get into the host?              |
| **Mounting**      | Where does it render? When does it appear and go?             |
| **Communication** | How does data go in? How do events come back out?              |
| **Isolation**     | How do the two sides' JS and CSS stay out of each other's way? |

### **Micro-frontends vs. a Modular Monolith** {#micro-frontend-與-modular-monolith-的差別}

While researching, I realized that a **modular monolith** meets most teams' development needs. Both architectures draw boundaries between features. The difference is **where the boundary lives**:

![A modular monolith is one repo, one build, one deployment; micro-frontends are many repos built and deployed separately and composed in the browser](@site/blog/assets/micro-frontend/monolith-vs-mfe.svg#en)

|                         | Modular Monolith                           | Micro-frontend                                    |
| :---------------------- | :----------------------------------------- | :------------------------------------------------ |
| **Where the boundary is** | Code structure: folders, modules, export rules | Delivery units: separate repos, builds, and deployments |
| **Build and deploy**    | One build, one deployment                  | Each part builds and deploys on its own           |
| **Tech stack**          | Shared across the whole project            | Can differ per micro app                          |
| **Runtime**             | One React, one set of global CSS           | Possibly several runtimes; isolation is on you    |
| **Cross-module changes** | One PR, type-checked end to end           | Versions and interfaces across projects need coordination |
| **Main cost**           | Discipline to keep module boundaries       | Infrastructure for loading, communication, isolation, and visual consistency |

A modular monolith's boundaries are agreed upon, kept in place by folder structure and lint rules. A micro-frontend's boundaries are deployed, kept in place by separate builds and runtime composition. The latter buys independence in tech stack and release cadence, but makes everything that crosses a boundary harder. If the goal is simply maintainable code and clear team ownership, a modular monolith is usually enough.

### **Common Ways to Integrate Micro-frontends** {#micro-frontend-常見的整合方式}

Fowler's article groups integration approaches into a few categories:

| Integration approach               | How it works                                                                 |
| :--------------------------------- | :--------------------------------------------------------------------------- |
| **Server-side template composition** | The server assembles HTML fragments from each micro app into one page     |
| **Build-time integration**         | Micro apps are published as packages and bundled into the host as dependencies |
| **Run-time integration: iframes**  | Each micro app is a separate page embedded with an iframe                    |
| **Run-time integration: JavaScript** | The host loads a micro app's JS at runtime and calls a function it exposes to render into an element |
| **Run-time integration: Web Components** | Each micro app is wrapped as a custom HTML element the host uses directly |

Tools like single-spa, qiankun, and Module Federation mostly fall under run-time integration via JavaScript, each adding things like routing orchestration or dependency sharing. For my situation, these were the five realistic options:

![Five integration approaches: sharing a component, iframe, Module Federation, Web Components, and Mount/Unmount](@site/blog/assets/micro-frontend/integration-options.svg#en)

- **Share the React component directly**: Publish the editor as an npm package and use it in the host's JSX.
- **iframe**: Embed the micro app as a separate page, the strongest isolation.
- **Module Federation**: Share modules at runtime, often so several apps share one React.
- **Web Components**: Wrap the micro app as a custom HTML element.
- **Mount/Unmount + ESM**: The host provides a DOM container, and the micro app renders into it with its own React.

I went with **Mount/Unmount + ESM**. The host loads the micro app on demand with a dynamic `import()`, calls `mount()` to render it into a container, and calls `unmount()` when it closes. The host passes data through props, and the micro app sends events back through callbacks. Each app has its own React root, and Shadow DOM isolates the micro app's stylesheets.

Sorting through these options also corrected an old misconception of mine. Before this research, I thought micro-frontend specifically meant Module Federation, because almost every article I read was about `remoteEntry.js`, `exposes`, and `shared`, and over time I came to treat the two as the same thing. Only after comparing several approaches did I understand that **micro-frontends are an architectural style, not a specific framework, technology, or design pattern.** So using Module Federation, iframes, or Web Components doesn't necessarily mean you're doing micro-frontends, and you can do micro-frontends without any of them.

:::note What makes it a micro-frontend?

Whether a system is a micro-frontend depends on how its delivery units are split, not on which technology it uses. Splitting chunks with Module Federation inside a single repo to share components is still a monolith. Conversely, as long as a micro app can be developed and delivered independently and the host mounts it at runtime, the plainest `import()` plus a `mount()` function is a micro-frontend too.

:::

:::tip Which kind is my POC?

By Fowler's categories, bundling the micro app into an ESM file and building it together with the host is closer to build-time integration: every time the micro app changes, the host has to be rebuilt, so it isn't independently deployable yet. Fowler also notes that build-time integration leads to a "lockstep release" process. To deploy the micro app independently later, the host could load the micro app's ESM from a URL at runtime, and the `mount()` interface wouldn't change at all.

:::

### **Back to My Problem: Why Mount/Unmount + ESM** {#回到我的問題為什麼選-mountunmount--esm}

My constraints were clear:

- The host runs **React 16** and the micro app runs **React 19**, and the two can't be unified.
- The editor needs to be **full-screen** and uses lots of popups like Tooltip, Select, and Dialog.
- The host and micro app need to **pass objects and functions** to each other, such as initial data and save and close callbacks.
- The two sides' CSS ecosystems are completely different (MUI v4's JSS versus Tailwind CSS), so they must be **isolated**.

Checking each option against these constraints:

| Option                  | Different React versions | Full-screen and popups | Pass objects and functions | CSS isolation             | Extra cost                                        |
| :---------------------- | :----------------------- | :--------------------- | :------------------------- | :------------------------ | :------------------------------------------------ |
| Share the component     | ❌ No                    | ✅                     | ✅                         | ❌ None                   | Low                                               |
| iframe                  | ✅                       | ❌ Boxed in            | ❌ postMessage only        | ✅ Complete               | Loading, login, and sizing for a second page      |
| Module Federation       | ⚠️ Not if React is shared | ✅                    | ✅                         | ❌ Handled separately     | Build config on both sides                        |
| Web Components          | ✅                       | ✅                     | ⚠️ Awkward in React 16     | ✅ With Shadow DOM        | Medium                                            |
| **Mount/Unmount + ESM** | ✅                       | ✅                     | ✅                         | ✅ With Shadow DOM        | Low, but edge cases are on you                    |

- **Sharing the component** fails for a simple reason: one component tree can only be run by one React, and React 16 can't run a component written with React 19 hooks.
- **iframes** isolate the most, but they're another page: popups and overlays can't leave the frame, data can only be serialized through `postMessage`, and login state and sizing need separate handling.
- **Module Federation** shines at sharing dependencies, but with different versions there's nothing to share, so you pay for build config on both sides without its main benefit.
- **Web Components** are really a wrapper around Mount/Unmount (`connectedCallback` maps to mount, `disconnectedCallback` to unmount), but React 16's custom element support is poor, so passing objects and handling events requires manual work through refs.

The core of frameworks like single-spa and qiankun is the same `bootstrap / mount / unmount` lifecycle, plus routing and orchestration of multiple micro apps. I only have one micro app, and the host decides when to open and close it, so I took just the core mount / unmount and skipped the framework.

<br/>

## **How Mount/Unmount Works** {#mountunmount-的原理}

### **The Host Hands Over a Container, and the Micro App Brings Its Own React** {#宿主只交出一個容器子應用自己帶-react-來}

I like to think of it as a socket and an appliance. The host provides the socket (a DOM container), and the micro app brings the appliance with its own motor (the React runtime). The interface between the two is a single function:

```ts title="The micro app's public interface"
export function mount(
  host: HTMLElement,
  props: {
    primaryColor?: string; // the host's theme color
    onClose?: () => void; // called when the user closes the editor
    onSave?: (draft: FlowDraft) => void; // called on save; draft is plain JSON
  },
): {
  update(next: Partial<typeof props>): void; // update props without remounting
  unmount(): void; // tear down and clean up
};
```

![The host and micro app communicate only through mount, update, unmount, and callbacks](@site/blog/assets/micro-frontend/mount-contract.svg#en)

Everything that crosses the line in the middle is a **DOM node, a plain object, or a plain function**. Any JavaScript program understands these, regardless of which React version it uses, or whether it uses React at all. That's the key to React 16 and React 19 coexisting on one page.

### **One Complete Lifecycle** {#一次完整的生命週期}

```mermaid
sequenceDiagram
    autonumber
    participant H as Host app (React 16)
    participant D as Container (DOM)
    participant A as Micro app (React 19)

    rect rgba(46, 111, 142, 0.08)
    Note over H,A: Open
    H->>D: Create an empty container
    H->>A: import() the micro app
    H->>A: mount(container, props)
    A->>D: Create shadow root and React root, render
    A-->>H: Return { update, unmount }
    end
    rect rgba(194, 65, 12, 0.06)
    Note over H,A: In use
    H->>A: update(new props)
    A-->>H: Call callbacks: onSave, onClose
    end
    rect rgba(46, 111, 142, 0.08)
    Note over H,A: Close
    H->>A: unmount()
    A->>D: Clean up everything it created
    H->>D: Remove the container
    end
```

1. The host decides it's time to open the editor and prepares an empty container element.
2. Only now is the micro app's code downloaded, so the host's initial bundle stays the same size.
3. The host passes the container and initial data to the micro app.
4. The micro app creates a shadow root and its own React root on the container. From then on, everything inside the container belongs to the micro app.
5. The host receives two plain functions and controls the micro app only through them.
6. When the host's data changes (such as the theme color), it calls `update` instead of remounting, and the micro app keeps its state.
7. When the micro app needs to notify the host, it calls the functions the host gave it.
8. The host decides to close and asks the micro app to clean up after itself.
9. The micro app unmounts its React root and removes its event listeners and styles, leaving nothing behind.
10. The host removes the container, and the page is back to how it was.

### **Why Hand Over a DOM Node Instead of a Component** {#為什麼一定要交接-dom-節點而不是元件}

The most intuitive approach is to write the micro app's component directly in the host's JSX, but that doesn't work. If you put the new feature's component in the host's JSX, the host's React 16 creates the element and runs its `useState`. The component uses React 19 hooks internally, React 16 can't find the matching dispatcher, and it throws an Invalid hook call error. The two versions' element formats aren't compatible either.

**One component tree can only be run by one React.** So the host renders just an empty `<div>` and hands over that DOM node, and the micro app builds a separate tree inside it with its own React. This works because React already allows multiple React roots on one page: each call to `createRoot(element)` creates one, which starts with `root.render()` and ends with `root.unmount()`. Mount/Unmount simply lets the two roots belong to different React versions, connected through a single DOM node.

While implementing it, I set myself three rules:

- **Every node has exactly one owner**: The container itself belongs to the host; everything **inside** it belongs to the micro app. The host never touches the container's contents, and the micro app never touches anything outside it.
- **mount and unmount always come in pairs**: Whatever the micro app creates on mount (the React root, event listeners, styles) must be released on unmount, so repeated opening and closing doesn't leave things behind.
- **Use update for data changes, not a remount**: Remounting wipes out all of the micro app's state (such as nodes already laid out on the canvas). update only changes props and keeps the state.

<br/>

## **CSS Isolation** {#css-隔離}

### **Each Side's Global Styles Hit the Other** {#兩邊的全域樣式會互相打到}

Separate React roots keep the JavaScript apart, but CSS is different: **CSS loaded into a page applies to the whole page by default**. With both projects on one page, things break in both directions:

![Without isolation, the old platform's global CSS hits the new feature, and the new feature's CSS hits the old UI](@site/blog/assets/micro-frontend/css-collision.svg#en)

1. The old platform loads React Flow v11's styles globally, and their class names match @xyflow/react's, such as `.react-flow__node`, so they change the new editor. Rules like `body * { font-family }` also apply to the editor.
2. The new feature's Tailwind CSS resets margins on `*` and the appearance of `button`. If those styles reached the page directly, they would change the old MUI UI.

I compared the common isolation techniques too:

| Technique                        | Can it block the other side's global rules?                       |
| :------------------------------- | :---------------------------------------------------------------- |
| Naming prefixes, CSS Modules     | Only scopes your own classes; can't block selectors like `body *` or `button` |
| iframe                           | Blocks them, but was already ruled out for popups and communication cost |
| **Shadow DOM**                   | A native browser style boundary that blocks both directions       |

### **Isolating CSS with Shadow DOM and `all: initial`** {#shadow-dom-擋住選擇器但擋不住繼承}

To keep the two projects' CSS from interfering with each other, we can use Shadow DOM to scope their stylesheets. Calling `attachShadow()` on the container creates a separate subtree beneath it (a shadow root). The browser treats the document and each shadow root as separate scopes (tree scopes): **a stylesheet only applies within its own scope, and selectors don't cross the boundary**.

![Outside selectors can't reach into the shadow root, and inside styles can't get out; but outside rules can match the container itself, and inherited properties flow in from it](@site/blog/assets/micro-frontend/shadow-boundary.svg#en)

At first I thought that was all the isolation I needed. Testing showed otherwise: selectors are indeed blocked, but inheritance follows the parent-child relationship between elements. An outside `body *` can't match elements inside the shadow root, but it **can match the container itself** (it's a descendant of body), and the container's font, letter spacing, and color are inherited all the way down. The experiment below creates a real shadow root in your browser so you can see it:

<ShadowIsolationDemo />

So I added `all: initial` to the first element inside the shadow root to cut off everything inherited, then set the fonts and colors I need again. `all` doesn't affect CSS custom properties, so theme variables still pass down normally.

### **Shadow DOM's Four Gaps** {#shadow-dom-的四個漏洞}

Besides inheritance, there are a few things Shadow DOM doesn't block, or that stop working inside a shadow root:

| Gap                        | Why                                                                                       | How I handled it                                   |
| :------------------------- | :---------------------------------------------------------------------------------------- | :------------------------------------------------- |
| **Inherited properties**   | Outside rules match the container, so font, letter spacing, and color are inherited      | `all: initial` at the shadow's top level, then reset |
| **rem units**              | rem is always based on the document's `<html>` font size, so it scales with the host     | The old platform stays at 16px; logged as a risk   |
| **Globally registered rules** | `@property` and `@font-face` register definitions for the whole document and are ignored inside a shadow root | Move `@property` to document; fonts come from the host |
| **Escaping popups**        | Tooltip and Select portals mount to `document.body` by default and lose their styles outside the shadow root | Provide a portal container inside the shadow root |

The least intuitive one is `@property`. Tailwind CSS v4's `shadow-md` roughly produces `box-shadow: var(--tw-ring-shadow), var(--tw-shadow)`. When an element has no `ring-*` class, `--tw-ring-shadow` relies on the initial value `0 0 #0000` declared by `@property`. Once `@property` is ignored, `var()` has no value, **the whole box-shadow declaration becomes invalid**, and the shadow disappears:

<PropertyRuleDemo />

What `@property` and `@font-face` have in common is that they don't apply styles to certain elements; they register a definition for the whole document. A font list, for example, belongs to `document.fonts`. So I extract the `@property` rules from the CSS string and attach them to the document, and I don't bundle fonts at all, reusing the ones the host already loads.

<br/>

## **Implementation Overview** {#實作總覽}

### **One Job, Split Between Two Projects** {#同一件事兩個專案各負責一半}

The easiest thing to get confused about while implementing is which side's code you're looking at. I split the responsibilities like this:

| Host app (old platform)                              | Micro app (new platform)                             |
| :--------------------------------------------------- | :--------------------------------------------------- |
| Decides when to open and close                       | Exposes `mount()`                                    |
| Provides a full-screen container element             | Creates a shadow root on the container to isolate CSS |
| Loads the micro app with `import()`                  | Puts its own styles into the shadow root             |
| Passes data and callbacks, and calls `update` on changes | Creates its own React 19 root                     |
| Calls `unmount` on close                             | Keeps popups inside the shadow root                  |
| Handles host-side concerns: scroll locking, event bubbling | Cleans up on `unmount`; ships as ESM           |

### **How the Actual DOM Is Built and Torn Down** {#實際的-dom-怎麼長出來又怎麼消失}

The lifecycle above is the concept; this is the implementation. Each step shows which side is running, what the DOM looks like, and which code is involved.

<LifecyclePlayer />

### **The Host App's Side** {#宿主應用視角}

All of the host's work lives in one component and comes down to four jobs: provide the container, load, relay, and clean up.

```jsx title="EditorHost.jsx (host)"
function EditorHost({ onClose }) {
  const containerRef = useRef(null); // ① provide the container: later points to the container div
  const instanceRef = useRef(null); // holds { update, unmount } returned by mount()
  const onCloseRef = useRef(onClose); // ③ relay: always holds the latest onClose
  onCloseRef.current = onClose;
  const primaryColor = useTheme().palette.primary.main;

  useEffect(() => {
    let cancelled = false;
    // ② load: download only when needed
    import('@new-platform/micro-apps/flow-editor').then(({ mount }) => {
      if (cancelled || !containerRef.current) return;
      instanceRef.current = mount(containerRef.current, {
        primaryColor,
        onClose: () => onCloseRef.current(),
      });
    });
    // ④ clean up
    return () => {
      cancelled = true;
      instanceRef.current?.unmount();
      instanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    instanceRef.current?.update({ primaryColor });
  }, [primaryColor]);

  // ① provide the container: created directly under body
  return ReactDOM.createPortal(
    <div ref={containerRef} style={{ position: 'fixed', inset: 0, zIndex: 1300 }} />,
    document.body,
  );
}
```

#### **Providing the Container: Create the div Directly Under body with createPortal** {#給容器用-createportal-把-div-直接建在-body-底下}

By default, React puts a child component's DOM inside its parent's DOM. `createPortal(div, document.body)` **creates the div under body from the start**, while it remains a child of the list page in the component tree. Context still works, and React removes it automatically on close. The point is to escape ancestors' `transform` and `overflow`: if any ancestor has a `transform`, `position: fixed` becomes relative to that ancestor and can't cover the screen.

<PortalDemo />

Once the container is ready, `ref` gives the host the real DOM node, which it passes to `mount()` as an ordinary argument. The micro app doesn't know which framework the host uses; it just receives an `HTMLElement`.

#### **Loading: `import()` on Demand, and `cancelled` for When the User Leaves Early** {#載入import-用到才下載cancelled-防止載完人已經走了}

A dynamic `import()` lets the bundler split the micro app into its own chunk, downloaded only when the user opens the editor. But downloading takes time. If the user leaves during the download, cleanup sets `cancelled` to `true` first, so when the download finishes the micro app isn't mounted into a container that no longer exists, leaving behind a React root nobody cleans up.

#### **Relaying: Why the Callback Goes Through useRef** {#轉交callback-為什麼要用-useref-包一層}

This confused me the most at first. The key is that **mount runs only once** (the effect's dependency array is `[]`), while the parent may pass a new `onClose` on every render:

<CallbackRefDemo />

- **Passing it directly**: mount captures the `onClose` of that moment and keeps it forever, a stale closure. Right now `onClose` only closes some state, so nothing looks wrong, but as soon as it depends on changing state, it reads outdated values.
- **Adding it to the dependencies**: The parent passes an inline arrow function, which is a new reference on every render, so the editor unmounts and remounts every time and everything on the canvas is lost.
- **Relaying through a ref**: The relay function passed in never changes and reads the ref's current value only when called. This is usually called the **latest ref pattern**, and React 19's `useEffectEvent` is the official version. The host is on React 16, so it has to be written by hand.

Data changes such as the theme color go through `update()` instead of a remount.

#### **Cleaning Up, and Two More Things the Host Has to Watch** {#收尾以及宿主要多注意的兩件事}

When the host unmounts, cleanup calls `unmount()` so the micro app cleans up after itself, and then React 16 removes the container from body. Beyond that, the host has to pay attention to two things.

The first is that **events bubble up the host's component tree**. React 16 attaches its event listeners to `document`. When you click inside the editor, the native event bubbles out of the shadow root, and the browser replaces `event.target` with the container (this is called retargeting). React 16 treats it as a click on EditorHost's div and notifies the components above it along the **component tree**:

```mermaid
flowchart LR
    A["Micro app's button<br/>React 19 handles it first"] --> B["Leaves the shadow root<br/>target becomes the container"]
    B --> C["Reaches document<br/>React 16 takes over"]
    C --> D["Bubbles up the component tree<br/>EditorHost → list page"]

    classDef app fill:#fbe9df,stroke:#c2410c,color:#1e293b,stroke-width:2px;
    classDef host fill:#e3eef3,stroke:#2e6f8e,color:#1e293b,stroke-width:2px;
    classDef edge fill:#fff,stroke:#1e293b,color:#1e293b,stroke-width:2px,stroke-dasharray:5 4;
    class A app;
    class B edge;
    class C,D host;
```

If an ancestor in the host has something like a global keyboard shortcut in `onKeyDown`, typing in the editor can trigger it. React Flow's click-to-select also broke because of retargeting: it used `event.target` to check whether the mouse was released outside a node, so every click counted as released outside. To find the element that was actually clicked from outside the shadow DOM, use `event.composedPath()[0]`.

The second is that **scroll locking should lock `<html>`, not `<body>`**. While the editor is open, the host needs to lock scrolling on the page behind it, and the Base UI Dialog inside the editor also locks scrolling when it opens. Base UI saves `<body>`'s current inline style when it opens, then writes the saved value back on the next tick after it closes. If the host also locks `<body>`, the two overwrite each other:

![When the host locks body, Base UI writes its saved overflow: hidden back after the host restores it; when the host locks html instead, Base UI skips locking and body is never touched](@site/blog/assets/micro-frontend/scroll-lock.svg#en)

The problem is in the second step: the "original" value Base UI saves is actually the `hidden` the host just applied. After the host restores `<body>`, Base UI writes `hidden` back on the next tick, and the page can't scroll anymore. With the lock on `<html>` instead, Base UI sees that `<html>` already has `overflow: hidden` when it opens, skips its own lock, and never touches `<body>`, so the two no longer overwrite each other.

### **The Micro App's Side** {#子應用視角}

The micro app exposes only `mount()`, and the real work goes to a shared utility that knows nothing about the editor, so future micro apps can reuse it:

```tsx title="flow-editor/index.tsx (micro app)"
export function mount(host: HTMLElement, initialProps: FlowEditorProps = {}) {
  const shadow = createShadowMount(host, { styleId: 'flow-editor', css });
  let props = initialProps;

  const render = () => {
    shadow.setThemeVariables({ '--primary': props.primaryColor, '--ring': props.primaryColor });
    shadow.render(
      <PortalContainerContext.Provider value={shadow.portalRoot}>
        <FlowEditor onClose={props.onClose} onSave={props.onSave} />
      </PortalContainerContext.Provider>,
    );
  };

  render();
  return {
    update(next) {
      props = { ...props, ...next };
      render();
    },
    unmount() {
      shadow.unmount();
    },
  };
}
```

#### **Step 1: Open a Shadow Root on the Container and Build Three Layers** {#第一步在容器上開-shadow-root蓋出三層結構}

```ts title="utils/shadowMount.ts (micro app)"
export function createShadowMount(host: HTMLElement, { styleId, css }: ShadowMountOptions) {
  // an element can call attachShadow only once, so reuse an existing one
  const shadowRoot = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
  shadowRoot.replaceChildren();
  shadowRoot.adoptedStyleSheets = [getSharedStyles(styleId, css).shadowSheet];

  const themeScope = document.createElement('div'); // theme variables and inheritance boundary
  themeScope.style.display = 'contents';
  const appRoot = document.createElement('div'); // where the React root lives
  appRoot.style.height = '100%';
  const portalRoot = document.createElement('div'); // where popups land
  themeScope.append(appRoot, portalRoot);
  shadowRoot.append(themeScope);

  let root: Root | null = createRoot(appRoot);

  return {
    portalRoot,
    render: (node: ReactNode) => root?.render(node),
    setThemeVariables(variables: Record<string, string | undefined>) {
      for (const [name, value] of Object.entries(variables)) {
        if (value) themeScope.style.setProperty(name, value);
        else themeScope.style.removeProperty(name);
      }
    },
    unmount() {
      root?.unmount();
      root = null;
      shadowRoot.replaceChildren();
      shadowRoot.adoptedStyleSheets = [];
    },
  };
}
```

The resulting structure looks like this:

```text
<div> container                     ← provided by the host
└ #shadow-root (open)               ← the micro app's stylesheets go here
  └ theme-scope                     ← display: contents; theme variables, all: initial
    ├ app-root                      ← where createRoot() runs
    └ portal-root                   ← where Tooltip, Select, and Dialog land
document.adoptedStyleSheets += [@property rules]
```

`attachShadow()` and `shadowRoot` are built-in Web Components APIs that have nothing to do with React; an ordinary `<div>` already supports them. Two things matter here:

- **An element can call attachShadow only once**, and the shadow root can't be removed afterward, so the code checks `host.shadowRoot` first and reuses one if it exists. This also lets it survive the "mount → cleanup → mount" rerun of StrictMode in React 18 and later.
- **Once there's a shadow root, the browser renders the shadow tree instead.** The element's original children (the light DOM) only appear where a `<slot>` is, so the host's container must be empty; a loading indicator placed inside it disappears after mount.

theme-scope uses `display: contents`, so it creates no box of its own and only serves as the source of theme variables and fonts. It wraps both app-root and portal-root so popups get the same theme. The theme color is a CSS variable set as an inline style on theme-scope, which has the highest priority and is inherited by everything below.

#### **Step 2: Put the CSS into the Shadow Root** {#第二步把-css-放進-shadow-root}

A shadow root has no `<link>` to use, so the CSS first becomes a string and then a stylesheet object that can be attached to the shadow root:

```mermaid
flowchart LR
    A["styles.css"] -->|"Vite ?inline"| B["A CSS string"]
    B -->|"splitPropertyRules"| C["The rest of the CSS"]
    B -->|"splitPropertyRules"| D["@property rules"]
    C --> E["shadowSheet<br/>→ shadowRoot.adoptedStyleSheets"]
    D --> F["documentSheet<br/>→ document.adoptedStyleSheets<br/>(added once)"]

    classDef app fill:#fbe9df,stroke:#c2410c,color:#1e293b,stroke-width:2px;
    classDef doc fill:#e3eef3,stroke:#2e6f8e,color:#1e293b,stroke-width:2px;
    class A,B,C,E app;
    class D,F doc;
```

```ts title="utils/shadowMount.ts (micro app)"
const PROPERTY_RULE_PATTERN = /@property\s+--[\w-]+\s*\{[^}]*\}/g;
const sharedStylesById = new Map<string, SharedStyles>();

function getSharedStyles(styleId: string, css: string): SharedStyles {
  const cached = sharedStylesById.get(styleId);
  if (cached) return cached;

  const propertyCss = (css.match(PROPERTY_RULE_PATTERN) ?? []).join('\n');
  const shadowSheet = new CSSStyleSheet();
  shadowSheet.replaceSync(css.replace(PROPERTY_RULE_PATTERN, ''));
  const documentSheet = new CSSStyleSheet();
  documentSheet.replaceSync(propertyCss);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, documentSheet];

  const styles = { shadowSheet, documentSheet };
  sharedStylesById.set(styleId, styles);
  return styles;
}
```

A stylesheet created with `new CSSStyleSheet()` is called a **constructable stylesheet**, and `replaceSync(cssString)` replaces its entire contents with the string. It isn't part of the DOM and can be shared by several shadow roots: the CSS is parsed only once, and in my tests, opening and closing the editor 20 times still left just one stylesheet on the document. During development, when I change a Tailwind class, HMR only needs to call `replaceSync` on the same sheet, and every instance updates immediately without a full page reload.

#### **Step 3: Keep Popups Inside the Shadow Root** {#第三步讓彈出層留在-shadow-root-裡}

Base UI's Tooltip, Select, and Dialog mount to `document.body` by default, so in the micro app they'd escape the shadow root and lose their styles. My approach is to pass portal-root down through a Context and change one line in each shadcn/ui component's Portal:

```tsx title="components/ui/popover.tsx (micro app)"
<PopoverPrimitive.Portal container={usePortalContainer()}>
```

This change doesn't affect the new platform itself. When the new platform renders normally, there's no Provider, `usePortalContainer()` returns `undefined`, which is the same as not passing `container`, and Base UI still mounts to body. The Provider only exists when rendering through `mount()`.

:::caution
When adding a component with popups through `shadcn add` later, the CLI-generated code won't include `container`, so it has to be added by hand. If it's forgotten, the new platform works perfectly and only the micro app breaks, which makes it easy to miss.
:::

#### **Step 4: Three Key Lines in styles.css** {#第四步stylescss-的三個關鍵寫法}

```css title="flow-editor/styles.css (micro app)"
@import '../../index.css'; /* the new platform's Tailwind and design tokens, one source of truth */
@import '@xyflow/react/dist/style.css' layer(components); /* ① put it in a layer */
@source not '../../pages'; /* ② don't collect classes from the new platform's pages */

@layer base {
  /* ③ cut off everything inherited from the container, then reset */
  [data-slot='mfe-theme-scope'] {
    all: initial;
    display: contents;
    font-family: 'Roboto', 'Noto Sans TC', sans-serif;
  }
}
```

1. **`@layer`**: Tailwind declares the order `theme < base < components < utilities`, where later layers win, and **CSS outside any layer beats every layer**. So React Flow's default styles go into `components`, which lets utility classes on the components override them.
2. **`@source not`**: Tailwind generates CSS only for classes that appear in the source. The micro app imports the new platform's `index.css`, which scans the whole `src`; excluding the new platform's pages cut the inlined CSS from 182 kB to 144 kB.
3. **`all: initial`**: The line that closes the inheritance gap described earlier. The token selectors also need to change from `:root` to `:root, :host`, because `:root` matches nothing inside a shadow root's stylesheet.

### **Bundling and Delivery** {#打包與交付}

```mermaid
flowchart LR
    A["Micro app source"] -->|"Vite library mode<br/>ES format only"| B["flow-editor.js<br/>One file, CSS inlined as a string"]
    B -->|"Copied by hand in the POC<br/>later a private npm registry"| C["A dependency of the host"]
    C -->|"Alias or package name"| D["import()"]
    D -->|"Bundler splits it into its own chunk"| E["Downloaded only when “New” is clicked"]

    classDef app fill:#fbe9df,stroke:#c2410c,color:#1e293b,stroke-width:2px;
    classDef host fill:#e3eef3,stroke:#2e6f8e,color:#1e293b,stroke-width:2px;
    class A,B app;
    class C,D,E host;
```

A few points on the micro app's build:

- **React is not marked as external**: The host runs React 16, so the micro app has to bring React 19. The cost is size: the final bundle is about 840 kB (255 kB gzipped), downloaded only when the editor opens.
- **Define `process.env.NODE_ENV` manually**: Library mode doesn't replace it, and without it the host gets React's development build.
- **Turn on minification separately**: Library mode keeps whitespace in ES output by default so downstream bundlers can tree-shake it, but this bundle is a complete app loaded directly, so minification has to be enabled explicitly.
- **No bundled fonts**: `@font-face` doesn't work inside a shadow root, and library mode would base64-inline every language subset of the font, which bloats the bundle.

During development I also built a playground page that mounts the micro app through exactly the same `mount()` path as the host. It can inject old-platform-style global CSS with one click and open and close the editor repeatedly, without starting the old platform's backend or logging in. The real friction was cross-project verification: every time I wanted to check something in the old platform, I had to build and copy the files over first.

<br/>

## **Difficulties and Takeaways After Implementing It** {#實作後遇到的難點與心得}

Once the POC worked, I started thinking about what would be especially hard about micro-frontends if this went to production, and whether the approach was worth it.

### **Calling the Host's API: Pass Functions, Not Tokens** {#呼叫宿主的-api傳函式不傳-token}

As soon as the micro app needs to call the host's backend, an access token is involved. The most direct approach is to pass the token to the micro app, but then the micro app has to deal with the token's lifecycle on the host side: when it expires, who refreshes it, how the micro app finds out when the user logs out in another tab, and how to handle permission errors like 401 and 403. The host already has all of that logic. Writing it again in the micro app means two copies to keep in sync.

```mermaid
flowchart LR
    subgraph A["Option 1: pass the token"]
        direction TB
        H1["Host"] -->|"accessToken"| C1["Micro app"]
        C1 -->|"Calls with the token itself"| API1[("Host backend")]
        C1 -.- N1["Expiry, refresh, logout,<br/>401/403 all handled here"]
    end
    subgraph B["Option 2: pass API functions"]
        direction TB
        C2["Micro app"] -->|"Triggers onSave(draft)"| H2["Host"]
        H2 -->|"Uses the host's own API client<br/>and interceptors"| API2[("Host backend")]
        C2 -.- N2["Only knows what to do<br/>when an event happens"]
    end
    %% invisible link so the two subgraphs sit side by side
    A ~~~ B

    classDef host fill:#e3eef3,stroke:#2e6f8e,color:#1e293b,stroke-width:2px;
    classDef app fill:#fbe9df,stroke:#c2410c,color:#1e293b,stroke-width:2px;
    classDef note fill:#fff,stroke:#94a3b8,color:#475569,stroke-dasharray:5 4;
    class H1,H2,API1,API2 host;
    class C1,C2 app;
    class N1,N2 note;
```

I went with the second option: **pass the functions that call the host's backend to the micro app as props**. To the micro app, these functions are just "what to do when a certain event happens." It doesn't know whether a callback calls an API, and it never touches the token:

```jsx title="Host"
mount(containerRef.current, {
  onSave: (draft) => flowApi.save(flowId, draft),
  loadVariables: () => flowApi.fetchVariables(botId),
  onClose: () => onCloseRef.current(),
});
```

This keeps token retrieval, refresh, and interceptors in the host, and the micro app only has to handle whether a Promise resolves or rejects. Permission errors still need an agreement between the two sides, though. For example, when an API returns 401, the host's interceptor sends the user to the login page while the micro app is still open: should the half-finished work be kept? For a 403, should the host show a message, or should the micro app show it in its own UI? These are things the interface has to spell out.

### **Visual Consistency and a Shared Design System** {#風格一致性與共用的-design-system}

Shadow DOM solves "styles shouldn't contaminate each other," but it makes "the page should look consistent" harder. The host uses MUI and the micro app uses shadcn/ui, so one page ends up with two kinds of buttons, corner radii, and shadows, and users can tell at a glance that it's stitched together. So far I only pass the host's theme color into the micro app and reuse the fonts the host loads. If components from different services will share a page for a long time, it's better to share one design system, or at least have a single source for color, type scale, and spacing tokens.

### **Cross-Service State Management** {#跨服務的狀態管理}

The host and micro app are different projects and different services, and anything involving state across them is never simple. For example, if the active user or organization changes in the host while the micro app is in the middle of an edit, how does the micro app find out? Both sides have their own caches, so after data changes, who makes the other side refetch? In a single project, one store or one query key solves these problems. Split into two apps, each one has to become an explicit interface, and both sides' versions have to match.

### **Micro-frontends Feel Like a Last Resort** {#micro-frontend-比較像是不得已時的選擇}

After this POC, my view of micro-frontends has become more cautious. It did solve my original problem: React 16 and React 19 coexist, the new feature uses the new stack, and the CSS is cleanly isolated. But to put the two projects together, I wrote a whole extra layer of hand-off code: the Shadow DOM mount utility, moving `@property`, the portal container, scroll lock handling, callback relaying, and an interface that always has to stay aligned with the host. None of that is needed in a single project.

Maybe I feel this way because my experience with micro-frontends is still limited and I haven't run into another situation where I truly needed them. For now, I see them as **a last resort** and would hold off on introducing them early in a project. Developing in a single project, with type checking end to end, one store for state, and one design system for styling, is still a lot more convenient.

There's also something I feel conflicted about. The reason for building the micro app on the new stack was to make the code cleaner and easier to maintain, or to write it once and use it on both the old and new platforms. But after adopting micro-frontends, I ended up writing quite a bit of code in the new project just to accommodate or compromise with the old app: shadcn components need an extra portal container, token selectors need an extra `:host`, and the host's scroll locking and event bubbling have to be handled. That makes the new project's code feel less elegant. I'll probably have a better sense of whether those trade-offs were worth it once the integration has been in production and I've had to maintain it for a while.

<br/>

## **Reference** {#reference}

- **[Micro Frontends, Cam Jackson, martinfowler.com](https://martinfowler.com/articles/micro-frontends.html)**
- **[Micro Frontends - extending the microservice idea to frontend development](https://micro-frontends.org/)**
- **[createRoot, React](https://react.dev/reference/react-dom/client/createRoot)**
- **[createPortal, React](https://react.dev/reference/react-dom/createPortal)**
- **[Using shadow DOM, MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)**
- **[Document: adoptedStyleSheets, MDN](https://developer.mozilla.org/en-US/docs/Web/API/Document/adoptedStyleSheets)**
- **[@property, MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@property)**
- **[@layer, MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer)**
- **[Detecting classes in source files, Tailwind CSS](https://tailwindcss.com/docs/detecting-classes-in-source-files)**
- **[Building for Production: Library Mode, Vite](https://vite.dev/guide/build.html#library-mode)**
- **[single-spa](https://single-spa.js.org/)**
- **[Module Federation](https://module-federation.io/)**
