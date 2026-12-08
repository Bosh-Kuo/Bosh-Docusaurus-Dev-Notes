---
title: "Understanding the React Function Component Lifecycle: From Mounting to Unmounting"
sidebar_label: "Function Component Lifecycle"
description: "Follow the function component lifecycle with flowcharts and detailed explanations of how React uses the virtual DOM, reconciliation, and the commit phase to manage the UI."
slug: "/React/functional-component-life-cycle"
last_update:
  date: 2025-02-25
keywords: [React, Fiber, Fiber Node, Reconciliation, Render Phase, Commit Phase, Functional Component, Class Component, Life Cycle]
tags: [React]
---

## **A Look at the React Component Lifecycle** {#淺談-react-component-的生命週期}

### **What Is a Component Lifecycle?** {#何謂元件的生命週期}

Let's start with what “lifecycle” means. A React component appears on the screen, updates as its data changes, and eventually disappears. Those stages make up its lifecycle.

There are three main stages:

- **Mounting**: The component appears on the screen for the first time.
- **Updating**: Its state or props change, and the screen needs to be rendered again.
- **Unmounting**: The component is removed from the screen.

For most React developers, knowing when a component enters each stage and how Hooks behave at those points is enough to handle everyday development. Still, I think understanding what happens underneath is an important step toward becoming a more experienced React developer. In this article, we'll look at what function components do in each stage.

### **From Class Components to Function Components** {#從-class-component-到-function-component}

If you've worked with **class components**, you probably know lifecycle methods such as `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount`. They let us perform actions at specific points:

- **On mount**: Fetch initial data from an API, for example.
- **On update**: Respond to changes in `props` or `state`.
- **On unmount**: Clear timers, unsubscribe, and release resources.

Function components had been around for a while, but it wasn't until **React 16.8** introduced **Hooks** that they could use state and effects. Classes kept their lifecycle methods. I remember when the official React site still taught both styles. I'd search for “React component lifecycle” and all I'd find were class lifecycle methods. I even wondered, *if a function component is just a JavaScript function, does it have a lifecycle at all?*

Class components had very explicit lifecycle methods: `componentDidMount` ran on mount, `componentDidUpdate` on update, and `componentWillUnmount` on unmount. After switching to function components, all you seem to have is a function, with no obvious “beginning” or “end.” In practice, though, React follows a series of steps whenever it renders a function component. Those steps form its “hidden lifecycle.” Let's look at what React does behind the scenes to give a plain function a beginning, a middle, and an end.

:::tip[For now, think of it this way:]
- Class components define their lifecycle behavior themselves.
- Function components hand control to React and let it manage that behavior.
:::

<br/>

## **Inside React: What Drives the Lifecycle** {#react-的底層運作生命週期的幕後推手}

Before looking at each stage in detail, let's get familiar with a few internal mechanisms that support the lifecycle and shape how a component is created, changes, and disappears.

### **Virtual DOM: React's In-Memory UI Model** {#virtual-domreact-的-ui-記憶體模型}

When JavaScript manipulates the DOM directly, updating the screen involves a lot of communication with the browser. That work is relatively expensive. React introduced the **virtual DOM** as a **lightweight JavaScript version of the real DOM** to improve performance. Think of it as an **in-memory DOM tree**: React calculates UI changes there, then applies the smallest set of changes to the real DOM.

Here's how that works:

1. **Convert JSX**: At build time, JSX becomes calls that create React elements. When we call `createRoot(document.getElementById('root')).render(<App />)`, React starts processing those elements.
2. **Build a virtual DOM tree**: React builds a tree from the UI structure described by the JSX.
3. **Compare the old and new virtual DOMs (diffing)**: When state changes require a UI update, React compares the two trees to calculate the smallest set of changes.
4. **Update the real DOM (commit)**: Finally, React applies those changes to the real DOM so the UI reflects the correct state.

```mermaid
graph TD
  A[JSX] -->|Convert| B[Virtual DOM]
  B -->|Compare old and new virtual DOMs| C[Calculate minimal changes]
  C -->|Commit| D[Update the real DOM]

```

:::tip[Benefits of the Virtual DOM]
- **Performance**: Direct real DOM manipulation is expensive. The virtual DOM lets React do its calculations in memory, then update the real DOM in one batch, reducing unnecessary repaints.
- **Cross-platform support**: React Native uses the virtual DOM to drive native UI, while React DOM targets the browser.
- **Clear code structure**: JSX lets us describe the UI directly rather than manipulate it through DOM APIs.
:::

### **Reconciliation: How Does React Decide What to Update?** {#reconciliationreact-如何決定哪些要更新}

React's core update mechanism is called **reconciliation**. Its main goal is to identify the smallest part of the UI that changed and update only that part of the real DOM, rather than render everything again.

The process works like this:

1. **Compare the old and new virtual DOMs (the diffing algorithm)**

   React uses **diffing** to find what needs to change.

   Two important rules apply:

   - **Compare at the same level**: React matches children under the same parent between renders.
   - **Keys affect matching**: Among siblings, React uses the `key` (or position when there is no key) and element type to match nodes. A different type means a replacement even if the keys match.
2. **Mark changes**

   React marks nodes that need to be:

   - **Added**
   - **Deleted**
   - **Updated**
3. **Commit the changes to the real DOM**

   Once the changes are marked, React applies them to the real DOM and updates the screen.

### **Fiber: The Engine Behind the Lifecycle** {#fiber-架構生命週期的執行引擎}

Before React 16, rendering was synchronous. When the UI changed, React calculated the entire virtual DOM tree in one pass and then updated the DOM in one go. In large applications, that could cause the screen to stutter. React 16 introduced the **Fiber architecture**, laying the groundwork for interruptible rendering.

So what exactly is **Fiber**? A thorough explanation could easily fill an entire article, so I'll keep this introduction simple.

Fiber is an internal React data structure. Each React component has a corresponding Fiber node that stores its state, props, effects, and other information. Together, these nodes form the **Fiber tree**. During the **render phase**, React uses that tree to calculate which nodes need updating. With concurrent rendering, this work **can be interrupted**, allowing React to prioritize more important updates. The **commit phase**, where React applies the calculated changes to the real DOM, **cannot be interrupted**.

Fiber also provides a few important capabilities:

- **Splitting rendering into smaller units of work**, so React can yield control during calculations instead of blocking browser UI updates.
- **Supporting interruptible updates**, allowing more important work to take priority and keeping the UI responsive.

<br/>

## **Mounting: A Component Is Born** {#mount-階段元件的誕生}

When we render a function component, React follows a series of steps to turn it into DOM nodes on the screen. The work has two main phases:

1. **Render phase**: Build the Fiber tree and calculate changes.
2. **Commit phase**: Apply the changes to the real DOM, making the UI appear.

### **The Full Initial Render Process** {#初次渲染的完整流程}

React performs a series of steps to turn a function component into DOM nodes on the screen. This flowchart shows the process:

```mermaid
graph TD
  A[Start rendering the function component] -->|Create a Fiber node| B[Run the function component]
  B -->|Process JSX and build the virtual DOM| C[Reconciliation]
  C -->|Commit phase: apply changes to the real DOM| E[Screen updated]
  E -->|Run useEffect| F[Initial render complete]

```

### **Render Phase: Build the Fiber Tree** {#render-phase建立-fiber-樹}

When we run `root.render(<App />)`, React starts **building the Fiber tree**. It creates a corresponding **Fiber node** for each function component, recording:

- **The component type**, such as `function App()`
- **Its JSX structure**
- **State**
- **Props**
- **Effects**

### **Render Phase: Run the Function Component** {#render-phase執行-function-component}

Next, React **runs the function component** and processes its returned JSX. For example:

```tsx
const App = () => {
  console.log("App component executed!");
  return <h1>Hello, React!</h1>;
};
```

When React calls `App()`, it runs `console.log()` and returns `<h1>Hello, React!</h1>`. React uses that return value to build the virtual DOM.

### **Render Phase: Process JSX and Build the Virtual DOM** {#render-phase解析-jsx建立-virtual-dom}

When `App()` returns JSX, React doesn't create the real DOM immediately. It first converts the JSX into a virtual DOM.

```tsx
const App = () => {
  return (
    <div>
      <h1>Hello, React!</h1>
    </div>
  );
};
```

That JSX becomes the following virtual DOM:

```tsx
{
  type: "div",
  props: {
    children: [
      {
        type: "h1",
        props: { children: "Hello, React!" }
      }
    ]
  }
}
```

React associates these virtual DOM objects with Fiber nodes in preparation for the next step.

### **Reconciliation: Compare the Old and New Virtual DOMs** {#reconciliation比對新舊-virtual-dom}

Once the virtual DOM is ready, React starts **reconciliation**, comparing the old and new trees to find what needs updating. On the initial render, nothing is on the screen yet, so React marks the entire Fiber tree for **addition**. React inserts the necessary DOM nodes during the commit. Function components themselves have no corresponding DOM node.

### **Commit Phase: Apply Changes to the Real DOM** {#commit-phase變更提交到真實-dom}

After the render phase, React enters the **commit phase**:

- React applies the calculated changes to the real DOM.
- `useLayoutEffect` runs after the DOM update.
- `useEffect` setup runs after the commit. It usually waits for the browser to paint, but an effect triggered by an interaction may run before paint.

<br/>

## **Updating: A Component Changes** {#update-階段元件的變化}

When `state` or `props` change, React determines which parts need updating and reruns the relevant rendering logic.

As with mounting, there are two main phases:

1. **Render phase**: Run the function component again and calculate changes.
2. **Commit phase**: Apply changes to the real DOM and trigger effects.

### **What Triggers an Update?** {#什麼情況會觸發更新}

React triggers an update, or re-render, in these situations:

1. **`state` changes**: Updating state through `useState` or `useReducer` makes React run the function component again.
2. **`props` change**: React runs the component again when the props passed by its parent change.
3. **`context` changes**: When a value read through `useContext` changes, every component consuming that context re-renders.
4. **The parent component re-renders**: Children run again when their parent re-renders, even if their props haven't changed. `React.memo` can prevent unnecessary re-renders.

### **The Full Function Component Update Process** {#functional-component-完整更新流程}

When a component's `state` or `props` change, React handles the update as follows:

```mermaid
graph TD;
  A[Update triggered by state/props/context changes] -->|Render Phase| B[Run the function component again]
  B -->|Process JSX| C[Build a new virtual DOM]
  C -->|Reconciliation| D[Compare old and new virtual DOMs]
  D -->|Commit Phase| E[Apply changes to the real DOM]
  E -->|Run useEffect| F[Update complete]

```

### **Render Phase: Run the Function Component Again** {#render-phase重新執行-function-component}

When React determines that a re-render is needed, it starts from the component's Fiber node and **runs the function component again**.

:::warning
As mentioned earlier, React uses Fiber nodes to manage Hook state. React stores each Fiber's Hooks in a linked list and relies on the call order to match state across renders. Hooks run again whenever the function component does. To prevent changes in their order from mixing up state, React requires that **Hooks never be placed inside conditions or loops**.
:::

### **Render Phase: Build a New Virtual DOM** {#render-phase建立新的-virtual-dom}

Just as during mounting, React processes the JSX again to build a new virtual DOM.

### **Reconciliation: How Does React Decide What to Re-render?** {#reconciliation如何決定哪些要重新渲染}

Reconciliation aims to **minimize DOM operations** for better performance. React's **diffing algorithm** compares the old and new virtual DOMs to identify what needs updating.

**React's diffing rules:**

1. **Same node type** → Update only the `props`.

    ```html
    <h1 class="title">Hello</h1>
    <h1 class="subtitle">Hello</h1>
    ```

   **Only the class changes; the `<h1>` is not removed.**

2. **Different node types** → Remove the old node and add a new one.

    ```html
    <h1>Hello</h1>
    <p>Hello</p>
    ```

   **React removes the `<h1>` and adds a `<p>`.**

3. **Use `key` when list elements (arrays) change.**

    ```tsx
    {items.map((item) => (
      <div key={item.id}>{item.name}</div>
    ))}
    ```

   **Stable keys help React match items and preserve the right component state when the list changes.**

   :::warning
   This is why you shouldn't use `index` as a key. When a list is reordered or an element is deleted, React may match elements incorrectly and perform unnecessary DOM operations.
   :::

### **Commit Phase: Apply Changes to the Real DOM** {#commit-phase變更提交到真實-dom-1}

Once React knows what needs updating, it enters the **commit phase**:

1. Update the DOM.
2. After the commit, if an effect needs to run again, call its previous `useEffect` cleanup if it has one.
3. Run the new `useEffect` setup with this render's values.

<br/>

## **Unmounting: A Component Is Removed** {#unmount-階段元件的卸載}

### **When Does a Component Unmount?** {#什麼情況下元件會被卸載}

A component **unmounts** when **it is removed from the screen and React stops tracking it**.

This commonly happens in the following situations:

1. **Conditional rendering removes it.**

    ```tsx
    function App() {
      const [show, setShow] = useState(true);
    
      return (
        <>
          <button onClick={() => setShow(!show)}>Toggle visibility</button>
          {show && <ChildComponent />}
        </>
      );
    }
    ```

   - When `show` becomes `false`, `<ChildComponent />` disappears from the screen.
2. **Its parent is removed.**

    ```tsx
    function Parent() {
      return <Child />;
    }
    
    function App() {
      const [show, setShow] = useState(true);
      return <>{show && <Parent />}</>;
    }
    ```

   - When `Parent` is removed, its child `Child` **unmounts as well**.
3. **Its key changes when a list re-renders.**

    ```tsx
    function App() {
      const [items, setItems] = useState([1, 2, 3]);
    
      return (
        <>
          {items.map((item) => (
            <Item key={item} value={item} />
          ))}
          <button onClick={() => setItems([4, 5, 6])}>Switch list</button>
        </>
      );
    }
    ```

   - When `setItems([4, 5, 6])` triggers an update, React sees that **the new keys differ from the old ones**. It **unmounts the old components and creates new ones**.

### **How Does React Mark Components for Unmounting?** {#react-如何標記需要卸載的元件}

Unmounting starts when React notices during the parent's **reconciliation** that the component is gone. Here is how the removal and cleanup follow.

1. **Marks its Fiber node for deletion**.
2. **Removes its Fiber and the corresponding DOM nodes during the commit**.
3. **Runs its `useEffect` cleanup, if provided, after removal**.
4. **Leaves unreferenced resources for JavaScript's garbage collector**.

This flowchart illustrates the process:

```mermaid
graph TD
  A[Start render] -->|Compare old and new virtual DOMs| B[Mark Fiber for deletion]
  B -->|Commit| C[Remove from the Fiber tree and DOM]
  C -->|Run useEffect cleanup| D[Clean up the effect]
  D --> E[Unreferenced resources can be collected]

```

### **The `useEffect` Cleanup Mechanism** {#useeffect-的-cleanup-機制}

After React removes the component, it calls the **`useEffect` cleanup** if you've provided one. This is where you undo the effect's work.

**Example 1: Remove an event listener**

```tsx
useEffect(() => {
  function handleResize() {
    console.log('Window resized');
  }

  window.addEventListener('resize', handleResize);

  return () => {
    console.log('Component unmounted: remove listener');
    window.removeEventListener('resize', handleResize);
  };
}, []);
```

- **On mount**, the component starts listening for `resize` events.
- **On unmount**, React runs the returned function to **remove the listener** and prevent memory leaks.

**Example 2: Clear a timer**

```tsx
useEffect(() => {
  const interval = setInterval(() => {
    console.log('Timer tick');
  }, 1000);

  return () => {
    console.log('Component unmounted: clear timer');
    clearInterval(interval);
  };
}, []);
```

- If the timer isn't cleared, it continues running after the component unmounts and may consume memory unnecessarily.

### **What Memory Does React Release, and How?** {#react-如何釋放哪些內容的記憶體}

1. **Remove the Fiber node from the Fiber tree.**
   - React removes the Fiber from the current tree so it won't continue tracking it.
2. **Clear refs attached to DOM nodes.**

    ```tsx
    function MyComponent() {
      const myRef = useRef(null);
    
      useEffect(() => {
        myRef.current = document.getElementById('someElement');
      }, []);
    
      return <div id="someElement">Hello</div>;
    }
    ```

   - **After `MyComponent` unmounts, `myRef.current` becomes `null`, preventing unnecessary DOM references from being retained.**
3. **Let JavaScript's garbage collector reclaim memory.**
   - Once a component's Fiber node and DOM references are removed, JavaScript automatically reclaims memory that is no longer in use.

<br/>

## **What Makes the Function Component Lifecycle Different?** {#functional-component-生命週期的特性}

We've covered the three lifecycle stages and the virtual DOM, reconciliation, and Fiber mechanisms behind them. Let's bring the focus back to function components and what makes their lifecycle distinctive.

### **From Stateless to Stateful: How Can a Function Have a Lifecycle?** {#無狀態到有狀態函數如何擁有生命週期}

Traditionally, a JavaScript function is **stateless**: each call is an independent execution, and the function itself doesn't “remember” previous state. Yet React function components **retain state** and have a full lifecycle. The key mechanism behind this is the **Fiber node**.

Every time a function component re-renders, its function runs again from start to finish. React stores state, effects, and other data in the **Fiber node**, making these function executions appear stateful, much like `this.state` in a class component.

### **Internal Differences from Class Components** {#與-class-component-的底層差異}

Let's compare what React does under the hood for each kind of component.

- **Class components**:
  - **Lifecycle methods**: Explicit methods such as `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount` are called by React at specific times.
  - **Object-oriented structure**: The component is a class instance, with state and methods attached to `this`. React works directly with that instance.
  - **How updates work**: React calls `render`, then calls `componentDidUpdate` after committing the update.
- **Function components**:
  - **No lifecycle methods**: React calls the function on each render. Hooks let us tell React what to synchronize or clean up.
  - **Functional structure**: Each render is an independent function call. React keeps track of context through Fiber.
  - **How updates work**: The render phase runs the function again, reconciliation compares virtual DOMs, and Fiber schedules effects.

### **Consistency and Predictability** {#一致性與可預測性}

A function component runs again on every render. From JavaScript's perspective, **its local variables should be initialized again each time**. React still lets us retain `state` and keep the component's behavior consistent. React can do this because each render gets its own **state snapshot** and Hooks run in a predictable order.

**1. Immutable state: Each render has its own state snapshot.**

The setter returned by `useState` schedules a state update. Each render sees its own **state snapshot**, which you should treat as immutable.

**Example:**

```tsx
function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1); // Create new state without changing the old count
  }

  return <button onClick={increment}>Count: {count}</button>;
}
```

Although every execution of `Counter` is new, React remembers `count` because its state is managed separately from ordinary JavaScript variables.

**2. Hook execution order: Keep state access consistent.**

React Hooks **rely on execution order to access previous state**. This is why Hooks can't be placed in conditions or loops.

**Incorrect example: This breaks Hook execution order.**

```tsx
function Component({ condition }) {
  if (condition) {
    useState(0); // ❌ Error: Hooks cannot be placed inside conditions
  }
  return null;
}
```

React keeps a **linked list of Hooks** on the Fiber and looks up previous values in call order. Here's that order as a simple array.

```tsx
function Component() {
  const [count, setCount] = useState(0); // Hook #1
  const [name, setName] = useState("React"); // Hook #2
  return <p>{count} - {name}</p>;
}
```

React keeps track of the following:

```
// A simplified array showing the Hook order
[
  { state: 0 },  // Hook #1 (count)
  { state: "React" }  // Hook #2 (name)
]
```

When the component runs again, React **retrieves the corresponding Hook values in the same order**, so `count` and `name` aren't swapped or lost. This is why **Hooks must always run in a fixed order**.

If that order changes, for example:

```tsx
function Component({ toggle }) {
  if (toggle) {
    useState(0);  // ❌ Error: this causes Hook state to be matched incorrectly
  }
  useState("React");
}
```

React can't match each `useState` call to the correct value on the next render, and the state gets mixed up. React therefore requires **the same Hook execution order on every render** to keep state consistent.

<br/>

## **Reference** {#reference}

- [**Breaking Down Common React Learning Barriers and Misconceptions**](https://ithelp.ithome.com.tw/users/20129300/ironman/5892)
- [**React Functional Component Lifecycle Flowchart: The Three Lifecycle Stages**](https://medium.com/@LJBL/react-functional-component-lifecycle-flowchart-%E4%B8%89%E5%A4%A7%E7%94%9F%E5%91%BD%E9%80%B1%E6%9C%9F%E6%B5%81%E7%A8%8B%E5%9C%96-854b9bc95802)
- [**The React Lifecycle: Simply Explained!**](https://www.youtube.com/watch?v=kKVVan3EGoU&ab_channel=CosdenSolutions)
