---
title: HTML Custom Data Attributes (data-*)
sidebar_label: "[HTML] Custom Data Attributes"
description: Starting with shadcn/ui attributes such as data-slot, data-side, and data-sidebar, these notes cover HTML custom data attributes, dataset access, CSS attribute selectors, Tailwind data variants, and when to use them in React components.
last_update:
  date: 2026-06-26
keywords:
  [
    "HTML",
    "CSS",
    "data-*",
    "dataset",
    "Custom Data Attributes",
    "Tailwind CSS",
    "shadcn/ui",
    "Radix UI",
    "Attribute Selector",
    "React",
    "Custom HTML Data Attributes",
  ]
tags: [HTML, CSS]
---

## **Introduction** {#前言}

While working on a project with shadcn/ui recently, I kept noticing an unusual kind of attribute in the component source: `data-*`. These attributes often appeared alongside Tailwind classes and seemed to control everything from animation direction and sidebar collapse behavior to the styling of individual parts of a component. For example:

```HTML
<div data-state="open" data-slot="sidebar" className="data-[state=open]:animate-in group-data-[collapsible=icon]:hidden">
  ...
</div>
```

That left me wondering: are these `data-*` attributes part of the HTML standard, or syntax invented by shadcn/ui or Tailwind?

<br/>

## **`data-*`: HTML's Standard Extension Point for Developers** {#data-html-留給開發者的標準延展空間}

![The roles of HTML attributes](@site/docs/05-HTML_CSS/assets/custom-data-attributes-overview.svg#en)

`data-*` is not a naming convention invented by a UI library. It is the HTML standard's **custom data attributes** feature.

As the diagram shows, a single HTML element can have many kinds of attributes, each with a different job. `id` identifies a unique element, `class` groups elements for styling, and `aria-*` communicates semantics to assistive technology. At its most basic, `data-*` attaches app-specific information to an element when HTML has no built-in meaning for it.

### **Why HTML Needs Custom Data Attributes** {#為什麼-html-需要自訂資料屬性}

HTML has standard attributes such as:
- `src` and `alt` on `<img>`
- `type` and `value` on `<input>`
- `disabled` on `<button>`

Browsers understand the standard behavior of these attributes. In real projects, though, components often need information that HTML does not define. For example:
- An expandable panel might need to indicate whether it is `open` or `closed`.
- A floating menu might need to know whether it is above (`top`) or below (`bottom`) its trigger.
- A card component might need to identify which DOM node is `card-header` and which is `card-content`.

These are application or UI library states. HTML cannot define them in advance for every framework and product.

Without `data-*`, developers might start adding arbitrary nonstandard attributes:

```html
<div state="open" slot-name="card-header" sidebar-mode="icon">
  ...
</div>
```

The main problem is that, even if the HTML parser tolerates this, it establishes no clear standard convention. The next person reading the code cannot easily tell which attributes are built into HTML and which belong to the project. Tools, linters, and type checkers have a harder time too. `data-*` puts this custom information into a **namespace recognized by the standard**:

```html
<div data-state="open" data-slot="card-header" data-sidebar="menu">
  ...
</div>
```

The `data-` prefix makes the intent clear: this is app-specific data that the developer attached to the element.

:::note `data-*` Does Not Replace Semantic HTML
When HTML already has the right element or attribute, use its standard semantics first. For example, use `disabled` to disable a button. If an expanded state matters to assistive technology, you will often need `aria-expanded` too. `data-*` works better for internal component state, styling hooks, and test selectors than for imitating semantics the browser already understands.
:::

### **Basic Syntax and Naming Rules** {#基本語法與命名規則}

The syntax is simple: start the attribute name with `data-`, followed by a custom name.

```html
<article
  data-post-id="42"
  data-state="published"
  data-layout="compact"
>
  ...
</article>
```

I find it useful to separate this into two parts:

| Part | Example | Description |
| --------------- | --------------------- | ------------------------------------------ |
| Attribute name | `data-post-id` | The name recognized by the DOM, CSS selectors, and `dataset` |
| Attribute value | `"42"`, `"published"` | The value written in the HTML attribute; fundamentally a string |

The part that is easy to overlook is that the value is a string. Even with `data-count="3"`, reading it through the DOM gives you `"3"`, not the number `3`. Likewise, `data-active="false"` is just the string `"false"`; it does not automatically become the boolean `false`.

```js
const el = document.querySelector("[data-count]");

el.dataset.count; // "3"
typeof el.dataset.count; // "string"
```

For names, I prefer lowercase words separated by dashes, such as `data-user-id`, `data-state`, and `data-sidebar-mode`. This has two advantages:
- It follows the usual naming style of HTML attributes.
- When accessed through JavaScript's `dataset`, the dashed name becomes **camelCase**, making the mapping clear.

```html
<button data-user-id="bosh" data-menu-state="open">
  Edit
</button>
```

```js
const button = document.querySelector("button");

button.dataset.userId; // "bosh"
button.dataset.menuState; // "open"
```

### **dataset: Reading and Writing `data-*` in JavaScript** {#datasetjavascript-如何讀寫-data-}

There are two common ways to read `data-*` in JavaScript.

The first is the general-purpose DOM API, `getAttribute()`:

```js
const menu = document.querySelector("[data-state]");

menu.getAttribute("data-state"); // "open"
```

The second is `dataset`, which HTML provides specifically for `data-*`. It returns a `DOMStringMap`, exposing all the custom data attributes through an object interface.

```js
const menu = document.querySelector("[data-state]");

menu.dataset.state; // "open"
```

If the attribute name contains dashes, `dataset` converts the part after `data-` to camelCase:

```html
<div data-index-number="123" data-user-role="admin"></div>
```

```js
const el = document.querySelector("div");

el.dataset.indexNumber; // "123"
el.dataset.userRole; // "admin"
```

Writing works in the same way. Assigning a `dataset` value also updates the DOM attribute.

```js
el.dataset.state = "closed";

// The DOM becomes:
// <div data-state="closed"></div>
```

This synchronization makes `data-*` a useful bridge between JavaScript and CSS. JavaScript changes the state, and CSS applies styles based on the attribute. That same bridge is the basis for the Tailwind data variants and shadcn/ui patterns discussed below.


<br/>


## **Connecting `data-*` to CSS** {#data--如何和-css-連動}

So far, we know that `data-*` is a standard HTML extension point. That alone does not explain why UI libraries rely on it so heavily. These are ordinary HTML attributes, so JavaScript can read them and CSS can target them directly with attribute selectors.

![How data attributes connect HTML, JavaScript, CSS, and Tailwind](@site/docs/05-HTML_CSS/assets/data-attribute-flow.svg#en)

This diagram brings the roles together: HTML carries the state, JavaScript reads and writes it through `dataset`, CSS applies styles through attribute selectors, and Tailwind wraps that same mechanism in utility class syntax.

### **Attribute Selectors: Select Elements by Attribute State** {#attribute-selector用屬性狀態選取元素}

A CSS attribute selector uses square brackets to select elements with a particular attribute. This is the same foundation covered in my [CSS Selector Cheat Sheet](./01-css-seclector.md).

```css
[data-disabled] {
  opacity: 0.5;
  pointer-events: none;
}
```

This CSS applies whenever an element has a `data-disabled` attribute, regardless of its value.

To check a specific value, write:

```css
[data-state="open"] {
  opacity: 1;
  transform: scale(1);
}

[data-state="closed"] {
  opacity: 0;
  transform: scale(0.96);
}
```

This resembles controlling styles with classes, but the meaning is different. `class="open"` looks like a styling category, whereas `data-state="open"` describes the element's current state. **CSS responds visually to that state.**

```html
<div class="popover" data-state="open">
  ...
</div>
```

```css
.popover {
  transition: opacity 150ms ease, transform 150ms ease;
}

.popover[data-state="open"] {
  opacity: 1;
  transform: translateY(0);
}

.popover[data-state="closed"] {
  opacity: 0;
  transform: translateY(-4px);
}
```

:::note How I Think About It
When class names start looking like `is-open`, `is-disabled`, and `is-error`, they are usually **describing state**, rather than just categorizing styles. Switching to `data-state`, `data-disabled`, and `data-error` makes the DOM read more like a **statement of facts** than an instruction to apply particular CSS classes.
:::

### **attr(): Show `data-*` Values in CSS Generated Content** {#attr把-data--值顯示到-css-generated-content}

Besides selecting elements, CSS can read attribute values with `attr()`, commonly in the `content` property of `::before` or `::after`.

```html
<span data-label="Beta"></span>
```

```css
span::before {
  content: attr(data-label);
  font-size: 12px;
}
```

This displays the value of `data-label` as CSS generated content. It can occasionally be useful for development labels, debug badges, or decorative text.

:::warning Do Not Keep Visible Content Only in data-*
There is an important boundary here: actual product content, such as article titles, button labels, and error messages, belongs directly in HTML content or the appropriate semantic element. `data-*` can support styling and behavior, but should not be the primary content source. MDN also warns that assistive technology and search crawlers may not treat data attribute values as ordinary visible content.
:::

### **Comparing the Roles of `data-*`, class, and id** {#data-classid-的角色差異整理}


| Attribute | Good for | Not suited to |
| -------- | -------------------------------------- | ------------------------------- |
| `id` | Unique identification within a document, anchors, label associations | Repeated component states |
| `class` | Styling categories, utility classes, layout | Complex data and product state sources |
| `data-*` | Component state, structural roles, test hooks, tooling hooks | Sensitive data, complex objects, primary content |
| `aria-*` | Interaction semantics needed by assistive technology | Private state used only for CSS selectors |

For an expandable button, `aria-expanded` matters if the state affects assistive technology. If CSS also needs that state to animate the button, `data-state` can coexist with it.

```tsx
<button
  aria-expanded={open}
  data-state={open ? "open" : "closed"}
  className="data-[state=open]:bg-slate-900 data-[state=open]:text-white"
>
  Menu
</button>
```

:::note
Here, assistive technology reads `aria-expanded`, while CSS, test tools, and developers read `data-state`. Both describe open/closed states, but they serve different readers.
:::

<br/>

## **Why shadcn/ui Uses `data-*` So Often** {#為什麼-shadcnui-會大量使用-data-}

Once you understand that CSS selectors can target `data-*`, shadcn/ui's patterns make much more sense. In essence, shadcn/ui connects the interaction states of headless primitives such as Radix UI / base-ui to Tailwind utility classes. `data-*` is a convenient interface between the two.

### **className Handles Appearance; `data-*` Handles State and Structure** {#classname-負責視覺data--負責狀態與結構}

A conventional approach often mixes component state directly into `className`:

```tsx
<div
  className={cn(
    "rounded-md border p-4 transition",
    isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0",
    disabled && "pointer-events-none opacity-50",
    hasError && "border-red-500"
  )}
>
  Content
</div>
```

This works, but as states accumulate, `className` does two jobs: declaring the base appearance and hiding state decisions inside it. Reading the code means switching back and forth between JavaScript conditions and CSS classes.

With `data-*`, the React component declares its state directly through DOM attributes:

```tsx
<div
  data-state={isOpen ? "open" : "closed"}
  data-disabled={disabled}
  data-error={hasError}
  className={cn(
    "rounded-md border p-4 transition",
    "data-[state=open]:scale-100 data-[state=open]:opacity-100",
    "data-[state=closed]:scale-95 data-[state=closed]:opacity-0",
    "data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50",
    "data-[error=true]:border-red-500"
  )}
>
  Content
</div>
```

The responsibilities are clearer: `data-state`, `data-disabled`, and `data-error` describe the current facts; `className` describes how those facts should look. This is what made shadcn/ui click for me. Put the state on the DOM and CSS can respond to it directly.

### **Tailwind Data Attribute Variants** {#tailwind-data-attribute-variants}

Think of Tailwind's data attribute variants as attribute selectors expressed through utility classes. In plain CSS, you would write:

```css
[data-state="open"] {
  animation-name: enter;
}
```

In Tailwind, you can write:

```tsx
<div
  data-state="open"
  className="data-[state=open]:animate-in data-[state=closed]:animate-out"
>
  ...
</div>
```

`data-[state=open]:animate-in` applies the `animate-in` utility when the element matches `[data-state="open"]`. Tailwind turns the variant into a CSS attribute selector, so you get the same browser behavior with utility class syntax.

Tailwind also supports checking only whether an attribute exists:

```tsx
<button
  data-active
  className="border data-active:border-blue-500"
>
  Active
</button>
```

When the state belongs to a parent, use `group-data-*`. This is common in compound components, where the parent knows the state and the children handle presentation.

```tsx
<button
  data-state={open ? "open" : "closed"}
  className="group inline-flex items-center gap-2"
>
  <span>Expand content</span>
  <svg className="transition-transform group-data-[state=open]:rotate-180" />
</button>
```

The icon needs no state of its own. It rotates when the selector matches `data-state="open"` on the outer `.group`.

`peer-data-*` responds to a sibling's state. A common use is an input affecting its neighboring label or hint:

```tsx
<div>
  <input
    data-invalid={hasError}
    className="peer border data-[invalid=true]:border-red-500"
  />
  <p className="hidden text-red-500 peer-data-[invalid=true]:block">
    Invalid field format
  </p>
</div>
```

These may look like Tailwind-specific tricks, but the underlying idea is still CSS selectors. Whether the state belongs to the current element, a parent group, or a sibling peer, a stable DOM attribute lets CSS select it.

### **The Roles of Radix UI/base-ui and shadcn/ui** {#radix-uibase-ui-與-shadcnui-的分工}

Many of the `data-state` and `data-side` attributes seen in shadcn/ui come from Radix UI/base-ui. These headless primitives handle complex interactions such as accessibility, keyboard input, focus management, open/closed states, and floating positioning, while leaving the final visual design to the product.

For a Dropdown Menu, for example, the Radix/base-ui Trigger exposes states such as `[data-state="open"]` or `[data-state="closed"]`. The Content may expose placement information such as `[data-side="top"]`, `[data-side="bottom"]`, and `[data-align="start"]`.

shadcn/ui connects those headless states to Tailwind classes:

```tsx
<DropdownMenuContent
  className={cn(
    "z-50 rounded-md border bg-popover p-1 shadow-md",
    "data-[state=open]:animate-in data-[state=closed]:animate-out",
    "data-[side=bottom]:slide-in-from-top-2",
    "data-[side=top]:slide-in-from-bottom-2"
  )}
/>
```

This breaks down into three layers:

| Layer | Responsibility | Examples |
| ---------- | ------------------------ | ----------------------------------------- |
| Radix UI | Interaction state and DOM attributes | `data-state="open"`, `data-side="bottom"` |
| shadcn/ui | Default component styles | `rounded-md`, `shadow-md`, `animate-in` |
| Project code | Overrides and composition | Additional `className` values |

This keeps state visible outside React's internals. Open DevTools and you can see whether the floating menu is open or closed and whether it is above or below its trigger. That visibility is useful in a component library.


<br/>


## **Reading Common shadcn/ui `data-*` Attributes** {#讀懂-shadcnui-常見的-data-}

Now that the relationship between `data-*`, CSS selectors, and Tailwind variants is clear, shadcn/ui's common attributes should feel more familiar. Broadly, they identify structure, describe state or placement, and coordinate complex layouts.

![Common data attribute roles in shadcn/ui](@site/docs/05-HTML_CSS/assets/shadcn-data-attributes-structure.svg#en)

The diagram shows that `data-*` has several jobs in shadcn/ui. `data-slot` describes structural roles, `data-state` describes interaction state, and `data-side` describes floating placement. `data-sidebar` and `data-inset` describe roles and modes within complex layout components.

### **data-slot: Identify a Part's Structural Role** {#data-slot標記元件結構中的角色}

`data-slot` appears often in newer shadcn/ui components. It identifies the role a DOM node plays in the component structure, rather than the element's current state.

A Card component might look like this in React:

```tsx
<Card>
  <CardHeader>
    <CardTitle>Billing information</CardTitle>
  </CardHeader>
  <CardContent>
    ...
  </CardContent>
</Card>
```

Once rendered, layers of Tailwind classes can make DevTools look like a pile of `<div>` elements. Adding `data-slot` makes that DOM easier to read:

```html
<div data-slot="card">
  <div data-slot="card-header">
    <div data-slot="card-title">Billing information</div>
  </div>
  <div data-slot="card-content">
    ...
  </div>
</div>
```

This helps with debugging. `data-slot="card-header"` tells me directly that this node is the Card Header, rather than just another `div`. A long list of spacing, border, and typography utilities does not communicate that as clearly.

It also helps with external overrides. Suppose a page needs to tweak an icon inside a compound component. With a stable `data-slot`, the parent can target it precisely with a selector, without the component needing an extra `iconClassName` prop.

```tsx
<AccordionTrigger className="[&_[data-slot=accordion-icon]]:text-red-500">
  Expand details
</AccordionTrigger>
```

This is especially useful for low-level UI libraries, which cannot anticipate a prop for every internal node. Stable slot markers in the DOM let consumers use CSS selectors for detailed overrides when needed.

### **data-side: Describe a Floating Element's Placement** {#data-side描述浮動元素的方位}

`data-side` commonly appears on floating components such as Tooltip, Popover, DropdownMenu, and ContextMenu. It describes the content's position relative to its trigger, usually `top`, `bottom`, `left`, or `right`.

This matters because the final position may differ from the developer's initial setting. A dropdown configured to open below a button may flip above it when the button is near the bottom of the screen, keeping the menu inside the viewport.

The animation should follow that actual position. A menu appearing below might slide down from above; one appearing above might slide up from below.

```tsx
<DropdownMenuContent
  className={cn(
    "data-[side=bottom]:slide-in-from-top-2",
    "data-[side=top]:slide-in-from-bottom-2",
    "data-[side=left]:slide-in-from-right-2",
    "data-[side=right]:slide-in-from-left-2"
  )}
/>
```

`data-side` exposes the actual rendered placement to CSS. React does not need to recalculate which class to apply whenever the position changes. The positioning system writes the result to the DOM attribute, and the Tailwind variant supplies the matching animation.

### **data-sidebar and data-inset: Layout State in Complex Components** {#data-sidebar-與-data-inset複雜元件中的佈局狀態}

`data-sidebar` and `data-inset` often appear in shadcn/ui's Sidebar components. A Sidebar is more than a single block: it typically includes a provider, outer container, menu, menu items, menu buttons, rail, trigger, and main content inset. It also handles desktop and mobile layouts, collapsed and floating modes, and left/right placement.

Passing all that state through props at every level quickly becomes hard to maintain. `data-sidebar` identifies the role a node plays in the sidebar system:

```html
<div data-sidebar="sidebar">
  <div data-sidebar="menu">
    <button data-sidebar="menu-button">Dashboard</button>
  </div>
</div>
```

`data-inset` commonly marks whether the main content needs to be inset or shifted to accommodate the Sidebar mode. With floating or inset Sidebar variants, the main content needs to account for a neighboring layout boundary. That information fits naturally into DOM layout state.

The shadcn/ui Sidebar documentation includes Tailwind patterns like this:

```tsx
<SidebarGroup className="group-data-[collapsible=icon]:hidden" />
```

The outer Sidebar group's `data-collapsible` state directly controls whether an inner group is hidden. Instead of passing state through props to every child, CSS selectors coordinate the styling along the DOM structure.

:::info In Complex Components, data-* Acts Like a Public DOM Interface
In a simple component, `data-*` may just be a convenient selector. In compound components such as Sidebar, Dropdown, Select, and Accordion, it works more like a stable interface exposed on the DOM. External styles, test tools, and DevTools can use it to understand each part's current role and state.
:::


<br/>


## **When to Use `data-*` in React Components** {#在-react-元件中什麼時候適合寫-data-}

After looking at shadcn/ui, the next question is whether our own React components should use `data-*` as extensively. I do not add it just because a value represents state. I first ask who needs to read the value: does React's business logic need it, or do CSS, test tools, and DOM debugging need to see it?

![Deciding when to use data attributes in React](@site/docs/05-HTML_CSS/assets/react-data-attribute-decision.svg#en)

The central idea is to keep product data in React's data flow, put purely visual styles in `className`, and reserve `data-*` for DOM state that CSS or tooling needs to select reliably.

### **State-driven Styles: Simplify Conditional className Expressions** {#狀態驅動樣式取代過度複雜的條件-classname}

The first good use case is a component with several states whose main purpose is to drive styles.

A conventional implementation might look like this:

```tsx
<div
  className={cn(
    "rounded-md border p-4 transition",
    isActive && "bg-blue-500 text-white shadow-md",
    isDisabled && "cursor-not-allowed opacity-50",
    hasError && "border-red-500"
  )}
>
  Card
</div>
```

This is valid, but as states accumulate, `className` starts to resemble a small state machine. With `data-*`, the state moves to attributes and the styles stay together in Tailwind variants:

```tsx
<div
  data-state={isActive ? "active" : "inactive"}
  data-disabled={isDisabled}
  data-error={hasError}
  className={cn(
    "rounded-md border p-4 transition",
    "data-[state=active]:bg-blue-500 data-[state=active]:text-white",
    "data-[state=active]:shadow-md",
    "data-[disabled=true]:cursor-not-allowed data-[disabled=true]:opacity-50",
    "data-[error=true]:border-red-500"
  )}
>
  Card
</div>
```

The benefit is not fewer keystrokes. The DOM now shows the component's state directly. Seeing `data-state="active"` and `data-error="true"` in DevTools is more intuitive than inferring the state from `className`.

There is one detail to watch with boolean data attributes in React. Whether `data-disabled={false}` remains present or is serialized as a string depends on React's handling. When styles need an exact match, I usually use explicit strings:

```tsx
<button
  data-disabled={isDisabled ? "true" : "false"}
  className="data-[disabled=true]:opacity-50"
>
  Save
</button>
```

This makes the attribute selector's condition explicit and avoids confusing two different meanings: "the attribute exists" and "the value is true."

### **E2E Tests and Automation Scripts** {#e2e-測試與自動化腳本}

Another common use is E2E testing with tools such as Playwright or Cypress. Test scripts need a stable way to find an element, and neither `className` nor visible text is a good long-term dependency.

`className` serves styling and can change with a redesign. Text can change with copy edits or localization. An `id` can overlap with actual page anchors or form associations. A dedicated `data-testid` gives test selectors their own clear purpose.

```tsx
<button
  data-testid="submit-checkout-button"
  className="rounded-md bg-primary px-4 py-2 text-primary-foreground"
>
  Checkout
</button>
```

The test can then reliably use:

```ts
await page.getByTestId("submit-checkout-button").click();
```

`data-testid` should not drive product logic or describe visual state. Its purpose is simple: give test tools a stable hook independent of styling and copy.

### **Compound Components and DOM Roles for Overrides** {#複合元件與可覆寫的-dom-語意}

A third use case is building low-level UI components, especially compound components. Accordion, Card, Select, and Tabs are often composed of several subcomponents. Consumers see meaningful component names in React JSX, but the browser ultimately sees DOM nodes.

A conventional implementation might pass parent state down to children:

```tsx
function AccordionItem({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);

  return (
    <button onClick={() => setOpen((value) => !value)}>
      {children}
      <AccordionIcon open={open} />
    </button>
  );
}

function AccordionIcon({ open }: { open: boolean }) {
  return (
    <svg className={open ? "rotate-180" : "rotate-0"} />
  );
}
```

As nesting gets deeper, passing props this way becomes increasingly cumbersome. With `data-state` and `data-slot`, the parent declares its state and each child declares its role:

```tsx
function AccordionTrigger({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);

  return (
    <button
      data-state={open ? "open" : "closed"}
      className="group inline-flex items-center gap-2"
      onClick={() => setOpen((value) => !value)}
    >
      {children}
      <AccordionIcon />
    </button>
  );
}

function AccordionIcon() {
  return (
    <svg
      data-slot="accordion-icon"
      className="transition-transform group-data-[state=open]:rotate-180"
    />
  );
}
```

`AccordionIcon` no longer needs to know React state or accept an `open` prop. CSS matches against the parent's `data-state`, while `data-slot="accordion-icon"` identifies the icon's role in the DOM. External code can also target it precisely for later overrides:

```tsx
<AccordionTrigger className="[&_[data-slot=accordion-icon]]:text-red-500">
  Order details
</AccordionTrigger>
```

Not every component needs this pattern. But when a team will reuse a component and needs to override its internal DOM styles, locate parts in tests, or inspect them in DevTools, `data-*` can be more flexible than a growing collection of narrowly scoped props.


<br/>


## **Where `data-*` Does Not Belong** {#data--不該用在什麼地方}

`data-*` is convenient, but it is not a React state manager, a database, or secure storage. This final section covers the boundaries I think are easiest to get wrong.

### **Do Not Replace React Props or State** {#不要拿來取代-react-props-或-state}

One antipattern is putting data that belongs in React's data flow into the DOM, then reading it back from an event.

```tsx
<button
  data-id={item.id}
  onClick={(event) => {
    handleDelete(event.currentTarget.dataset.id);
  }}
>
  Delete
</button>
```

This follows a more vanilla JavaScript approach: put data in the DOM, then retrieve it when an event occurs. In React, though, `item.id` is already available in the closure created during rendering. There is no need for a round trip through the DOM.

A more natural approach is:

```tsx
<button onClick={() => handleDelete(item.id)}>
  Delete
</button>
```

The data stays in React's data flow and JavaScript memory, with clearer types too. `data-*` is better suited to CSS, testing, and DOM inspection than to serving as the main path for business logic data.

### **Do Not Store Complex or Sensitive Data** {#不要存放複雜資料或敏感資料}

The second boundary concerns data types and security. `data-*` appears directly in the browser's DOM, visible to anyone who opens DevTools. Passwords, tokens, personal information, authorization details, and unpublished business data do not belong there.

```html
<!-- Bad example: sensitive information exposed directly in the DOM -->
<div data-api-token="secret-token-value"></div>
```

Even nonsensitive complex objects are a poor fit. HTML attribute values are strings, so inserting an object directly gives the meaningless `"[object Object]"`.

```tsx
<div data-user={{ id: 1, name: "Bosh" }}>
  ...
</div>
```

Forcing it in with `JSON.stringify()` may let you read it back in the short term, but it bloats the DOM, adds rendering work, and makes the source of the data harder to trace.

```tsx
<div data-user={JSON.stringify(user)}>
  ...
</div>
```

Keep such data in React state, server responses, context, a store, or a closure. DOM attributes suit short, stable states that can be described as strings, such as `open`, `closed`, `top`, `bottom`, and `card-header`. They are not a place for entire product data objects.

:::danger data-* Offers No Confidentiality
Once data is rendered into an HTML attribute, it has been sent to the user's browser. No matter how obscure the attribute name looks, it creates no security boundary. Keep secure data on the backend, in HTTP-only cookies, controlled sessions, or other actual security mechanisms.
:::

### **Do Not Put Visible or Accessible Content Only in `data-*`** {#不要把真正可見或無障礙內容只放在-data-}

The third boundary is accessibility. CSS `attr()` can display `data-*` values, but that does not make them suitable for primary content. They are attributes, not ordinary DOM text nodes. Assistive technology, search engines, copy-and-paste operations, and translation tools may not treat them as normal content.

A less suitable approach is:

```html
<button data-label="Submit form"></button>
```

```css
button::before {
  content: attr(data-label);
}
```

If "Submit form" is the button's actual label, put it directly in the button's content:

```html
<button>Submit form</button>
```

Add `data-*` if you also need state or test selectors:

```html
<button data-state="idle" data-testid="submit-form-button">
  Submit form
</button>
```

<br/>

## **Reference** {#reference}

- **[Use data attributes - MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/How_to/Use_data_attributes)**
- **[[Technical Notes] What Are HTML5 Data Attributes?](https://pjchender.dev/html/html-data-attribute/)**
- **[Tailwind CSS - Data attributes](https://tailwindcss.com/docs/hover-focus-and-other-states#data-attributes)**
- **[Radix UI Dropdown Menu - Data attributes](https://www.radix-ui.com/primitives/docs/components/dropdown-menu)**
- **[shadcn/ui Sidebar](https://ui.shadcn.com/docs/components/sidebar)**
