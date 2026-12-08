---
title: "Managing Local React State: Why I Chose Zustand This Time"
sidebar_label: "Zustand"
description: Why I picked Zustand over Redux and useContext for a page rewrite at work, plus how I initialize a store from props, use useShallow, and define actions outside the store.
slug: "/React/zustand"
last_update:
  date: 2023-12-09
keywords: [React, Hooks, State Management, Redux, useContext, Zustand]
tags: [React]
---

>  **Some background:**  
Our frontend codebase at work uses React, with **`Redux`** managing application-wide state and props passing data between components on each page. When we needed to rewrite one page of the product and add some features, I got a chance to revisit how data flows through that part of the frontend. The frontend hadn't seen much maintenance over the years, leaving us with legacy code that was hard to read and even harder to remove. We could finally replace some of it while we were in there.  
We'd always passed data through props. On some of the more complex pages, the component tree could be more than ten levels deep. **Prop drilling** was a serious problem: the code was hard to trace, and **re-renders** were causing trouble too. When I picked up this task, I looked into our requirements and the state management tools in the React ecosystem. I ended up choosing **`Zustand`** to manage this page's local state.

## **Why Zustand?** {#為何選擇使用-zustand-}
### **The Requirement: Component-Level State Management** {#需求-component-層級的狀態管理}
In the past, I used React's built-in **`useContext` hook** to centralize state for a large component, letting deeply nested children call a hook to read what they needed. useContext is easy to learn and use, and it solves prop drilling. The downside is that updating any state in the context re-renders every component consuming it. It still doesn't give us an effective way to avoid unnecessary renders.  
As I mentioned, we already use **`Redux`** for global state: user information, page information, and other application-level data. Redux can solve the **prop drilling** and **re-rendering** problems above, but putting a particular component's **local state** into a **global** store didn't feel quite right. Our Redux setup was also awkward to work with for historical reasons, so I decided to look beyond Redux and useContext.  
Around then, my boss kept bringing up **`Zustand`** in meetings. After spending some time with it, I found it easy to learn and pleasant to use. It could cover most of what Redux does with shorter, clearer code, and its documentation had a solution that fit our requirements well. So, for this project, I decided to try a tool I'd never used before.

### **An Overview of the State Management Tools** {#各-state-management-tools-概覽}
> **useContext**

![useContext](https://res.cloudinary.com/djtoo8orh/image/upload/v1702140344/Docusaurus%20Blog/React/Zustand/useContext_wmh9nx.png)

> **Redux**

![Redux](https://res.cloudinary.com/djtoo8orh/image/upload/v1702140344/Docusaurus%20Blog/React/Zustand/redux_pawruu.png)

> **Zustand**

![Zustand](https://res.cloudinary.com/djtoo8orh/image/upload/v1702140344/Docusaurus%20Blog/React/Zustand/zustand_heapkn.png)

### **Zustand's Advantages** {#zustand-的優勢}

- **Zustand vs useContext**
  - **Ease of use:** Zustand and useContext are both relatively simple, but Zustand offers more features and flexibility.
  - **Performance:** Zustand lets a component subscribe to the slice it needs, so changes elsewhere in a large store don't trigger an update through that subscription.
  
- **Zustand vs Redux**
  - **Simplicity:** Zustand's API is more concise, avoiding Redux's boilerplate.
  - **Design:** Redux favors a stricter architecture; Zustand focuses on simplicity and a more direct approach.
  - **Learning curve:** Zustand is generally easier to learn than Redux.
  - **Performance:** Zustand can perform better in some situations, particularly when avoiding unnecessary re-renders.
  - **Extensibility and middleware:** Redux has a rich middleware ecosystem. Zustand also supports extensions while staying lightweight.
  - **Package size:** Zustand is smaller and lighter. 

<img src= "https://res.cloudinary.com/djtoo8orh/image/upload/v1702140495/Docusaurus%20Blog/React/Zustand/zustand-npm_esjn8m.png" width="300"/>  
<img src= "https://res.cloudinary.com/djtoo8orh/image/upload/v1702140495/Docusaurus%20Blog/React/Zustand/redux-npm_ccmij7.png" width="300"/>


<br/>


## **A Brief Introduction to Zustand** {#zustand-簡介}
**`Zustand`** is a state management tool built for React. It has a small API, needs little boilerplate, and doesn't take long to pick up.

### **Zustand's Features** {#zustand-的特色}

- **A simple, intuitive API:** Instead of Redux's more complex design around reducers, actions, and middleware, Zustand offers a more direct way to manage state.
- **A hook-based design:** Zustand fits naturally into React's Hook API, making state easy to access from components.
- **No Context Provider required:** You can call a hook to access state anywhere in the application without wrapping it in an extra Context Provider.
- **Performance:** Efficient state selection and updates reduce unnecessary component renders and improve application performance.
- **Async support:** Async operations are supported directly, making asynchronous state updates straightforward.
- **Easy to extend and integrate:** Middleware for logging, persistence, and other needs makes state management more flexible.

### **A Basic Zustand Example** {#zustand-使用方法範例}
```jsx
// src/store.js
import { create } from 'zustand'

// Create the store hook
export const useBearStore = create((set) => ({
	// states and actions
  bears: 0,
  increasePopulation: () => set((state) => ({ bears: state.bears + 1 })),
  removeAllBears: () => set({ bears: 0 }),
}))
```

```jsx
// src/component/Counter.js
import { useBearStore } from '../store'

function BearCounter() {
	// use selector to get state value
  const bears = useBearStore((state) => state.bears)
  return <h1>{bears} around here ...</h1>
}

function Controls() {
	// use selector to get action function
  const increasePopulation = useBearStore((state) => state.increasePopulation)
  return <button onClick={increasePopulation}>one up</button>
}
```


<br/>


## **A Few Zustand Tips** {#zustand-使用小技巧}

### **Initializing a Zustand Store Hook with Data from a Component** {#使用-component-內的資料來初始化-zustand-store-hook}

> Adapted from **[Initialize state with props (@Zustand)](https://docs.pmnd.rs/zustand/guides/initialize-state-with-props)**. Here, I use **`create`** to create a store hook directly, rather than the guide's approach of creating a store object with **`createStore`** and reading it through useStore.

In a React project, data usually flows down from parent to child through **props**. Sometimes we want Zustand to centralize a particular component's state, using data that already exists in that component to initialize the store. In that case, the usual approach of creating a store hook in a separate file and importing it where needed won't work. We need to create the store hook inside the component, using props from its parent as the initial values.

:::tip
But that raises a question: if we create the store hook inside a component, do we have to pass it down to the children through props? Wouldn't we still have the same prop drilling problem?

To avoid prop drilling in this situation, we can pass the Zustand store hook through React's **[Context API](https://react.dev/reference/react/createContext)** and read it with **[useContext](https://react.dev/reference/react/useContext)**.
:::

![Initialize state with props](https://res.cloudinary.com/djtoo8orh/image/upload/v1702141648/Docusaurus%20Blog/React/Zustand/zustand-init-with-prop_mfy6uf.png)

Here's an implementation:

1. Create a `createStoreHook` function. It accepts **initProps**, the values we expect to receive from the parent to initialize state, and returns a store hook.
    
    ```jsx
    // src/store.js
    import { create } from 'zustand'
    import { immer } from 'zustand/middleware/immer'
    
    export function createStoreHook(initProps) {
    	// Destructure initProps for readability; passing them directly to create works too
      const { state1, state2 } = initProps
      const defaultProps = {
        state1: -1,
        state2: -1,
        state3: { key1: 1, key2: 2, key3: { key3_1: 3 } },
      }
      return create(
    		// Use the immer middleware to update nested objects 
        immer((set, get) => ({
          ...defaultProps,
          state1,
          state2,
          setState1: () => set(() => ({ state1: get().state1 + 1 })),
          setState2: () => set(() => ({ state2: get().state2 + 1 })),
          setState3: () =>
            set((state) => {
              state.state3.key3.key3_1 += 1
            }),
        })),
      )
    }
    ```
    
2. Use **[createContext](https://react.dev/reference/react/createContext)** to create a context for the store hook.
    
    ```jsx
    // src/StoreProvider.jsx
    import { createContext, useState } from 'react'
    import { createStoreHook } from './store'
    
    export const StoreContext = createContext(null)
    
    export function StoreProvider({ children, ...props }) {
      const [useStore] = useState(() => createStoreHook(props))

      return <StoreContext.Provider value={useStore}>{children}</StoreContext.Provider>
    }
    ```
    
    `StoreProvider` creates the store from its initial props when it mounts and keeps that store across re-renders. In the demo below, the provider's `key` is `state2`. When the button changes that value, React remounts the provider, creating a fresh store from the new props.
    
    - Example: imagine a button that opens a complex editing window. A store scoped to the editor lets its fields share state without drilling props. We can start with the data saved in the database and keep the draft changes in the store. If the user closes the window without saving changes to the database, reopening it should discard the previous edits and show the saved data again.
3. Any child component inside **StoreProvider** can use **useContext** to access the store hook initialized with that data.
    
    ```jsx
    // src/App.js
    import { useContext, useState } from 'react'
    import { useShallow } from 'zustand/react/shallow'
    import { StoreContext, StoreProvider } from './StoreProvider'
    
    function Counter1() {
      const useStore = useContext(StoreContext)
      const state1 = useStore((store) => store.state1)
      const setState1 = useStore((store) => store.setState1)
    
      return (
        <div className="counter">
          <span>{state1}</span>
          <button onClick={setState1}>one up</button>
        </div>
      )
    }
    
    function Counter2() {
      const useStore = useContext(StoreContext)
      // Read several state values at once with useShallow
      const { state2, setState2, state3, setState3 } = useStore(
        useShallow((store) => ({ state2: store.state2, setState2: store.setState2, state3: store.state3, setState3: store.setState3 })),
      )
    
      return (
        <>
          <div className="counter">
            <span>{state2}</span>
            <button onClick={setState2}>one up</button>      
          </div>
          <div className="counter">
            <span>{state3.key3.key3_1}</span>
            <button onClick={setState3}>nested object++</button>
          </div>
        </>
      )
    }
    
    export default function App() {
      const [state1, setState1] = useState(1)
      const [state2, setState2] = useState(2)
      return (
        <>
          <Scene />
          <div className="main">
            <div className="code">
              <div className="code-container">
                <StoreProvider key={state2} state1={state1} state2={state2}>
                  <Counter1 />
                  <Counter2 />
                </StoreProvider>
              </div>
              <div className="code-container">
                <div className="counter">
    							{/* Observe what happens when the store hook's initProps change */}
                  <button
                    onClick={() => {
                      setState2(state2 + 1)
                    }}>
                    change initProps
                  </button>
                </div>
              </div>
            </div>
            <Details />
          </div>
        </>
      )
    }
    ```


### **Selecting State with [useShallow](https://github.com/pmndrs/zustand/blob/main/docs/guides/prevent-rerenders-with-use-shallow.md) to Avoid Unexpected Re-renders** {#用-useshallow-取得-state-避免預料外的-re-render}

In Zustand, **the store is a hook**:

> Your store is a hook! You can put anything in it: primitives, objects, functions. State has to be updated immutably and the `set` function [merges state](https://github.com/pmndrs/zustand/blob/main/docs/guides/immutable-state-and-merging.md) to help it. - [@Zustand Github](https://github.com/pmndrs/zustand#transient-updates-for-often-occurring-state-changes)
> 

We can use the built-in create function to create a hook that stores any variables (`state`) or functions (`actions`) we want to manage globally.

```jsx
import { create } from 'zustand'

const useBearStore = create((set) => ({
  bears: 0,
  increasePopulation: () => set((state) => ({ bears: state.bears + 1 })),
  removeAllBears: () => set({ bears: 0 }),
}))
```

Zustand hooks are flexible: you can destructure values directly or read them through a selector function. The documentation recommends selectors for reading the state you need without unnecessary re-renders. Even with a selector, though, it's possible to trigger renders accidentally in certain situations.

Zustand uses [Object.is](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/is?retiredLocale=it) to decide whether the selected state is new and the component needs to re-render. Different ways of reading the same state can therefore produce different rendering behavior. Let's look at a few approaches and whether they trigger a re-render.

> See **[Prevent rerenders with useShallow (@Zustand Document)](https://docs.pmnd.rs/zustand/guides/prevent-rerenders-with-use-shallow)**

1. **Reading one or more state values with a selector**
    1. **One value at a time:** Updating other state does not trigger a re-render.
        
        ```jsx
        function BearCounter() {
          const bears = useBearStore((state) => state.bears)
          return <h1>{bears} around here ...</h1>
        }
        ```
        
    2. **Several values at once:** A selector that returns an object literal creates a fresh object every time, even if its properties haven't changed. That can trigger extra renders. In Zustand v5 it can also cause an infinite update loop.
        
        ```jsx
        const { nuts, honey } = useBearStore(
        	(state) => ({ nuts: state.nuts, honey: state.honey }),
        )
        ```
        
2. **Reading one or more state values without a selector**
    
    This reads all the state from useBearStore before destructuring the values we want. Updating other state therefore `triggers a re-render`.
    
    ```jsx
    const { bear } = useBearStore()
    const { nuts, honey } = useBearStore()
    ```
    

If you want one selector for several values, you can compare those values shallowly and reuse the result when they're unchanged. Zustand's built-in [**useShallow**](https://github.com/pmndrs/zustand/blob/main/docs/guides/prevent-rerenders-with-use-shallow.md) solves this:

```jsx
const { nuts, honey } = useStore(
	useShallow((store) => (
		{ state2: store.nuts, setState2: store.honey }
	))
)
```

### **Updating Nested Objects** {#更新-nested-object}

> See [](https://docs.pmnd.rs/zustand/guides/updating-state)**[Immutable state and merging](https://docs.pmnd.rs/zustand/guides/immutable-state-and-merging), [Updating state](https://docs.pmnd.rs/zustand/guides/updating-state), [Immer middleware](https://docs.pmnd.rs/zustand/integrations/immer-middleware)**


- **Replacing an Entire Nested Object**

```jsx
import { create } from 'zustand'

const useStore = create((set) => ({
  nested: { key1: 0, key2: 0 },
  updateNested: (newNested) =>
    set({
      nested: newNested,
    }),
}))
```

- **👎 Updating One Property Explicitly**

> With a complex nested object, spreading each level with `...` gets verbose.
> 

```jsx
import { create } from 'zustand'

const useStore = create((set) => ({
  nested: { key1: 0, key2: 0 },
  nestedKey1Add: () =>
    set((state) => {
        nest: {...nested, key1: state.nested.key1 + 1}
    }),
  newNestedKey1Value: (newKey1Value) =>
    set({ 
      nest: {...nested, key1: newKey1Value}
    })
}))
```

- **👍 Updating One Property with the immer Middleware**

> Update a property on the Immer draft. Immer takes care of copying the affected parts of the nested object.


```jsx
import { create } from 'zustand'

const useStore = create(
	immer((set) => ({
	  nested: { key1: 0, key2: 0 },
	  nestedKey1Add: () =>
	    set((state) => {
				state.nested.key1 += 1
			}),
		newNestedKey1Value: (newKey1Value) =>
			set((state) => { 
				state.nested.key1 = newKey1Value
			})
	}))
)
```

### **Defining Actions Outside the Store Hook** {#在-store-hook-外部定義-action}

> See **[Practice with no store actions (@Zustand Document)](https://docs.pmnd.rs/zustand/guides/practice-with-no-store-actions)**

Zustand's documentation recommends keeping the functions that update state (`actions`) inside the store. But Zustand also lets us define `actions` elsewhere, which has a couple of benefits:

1. **More flexible actions:** An action's behavior may need to change as product requirements evolve. Defining it in the component that uses it lets us adapt it for that component without affecting other components that use the shared action.
2. **A readable global store:** Some actions are only used by one component. If there are many of them, putting them all in the store hook can make it unwieldy. For example, a store containing a complex nested object would need a lot of code if we defined a separate action for updating every property.

```jsx
function Counter2() {
  const useStore = useContext(StoreContext)
  const { state2, setState2,} = useStore(
    useShallow((store) => ({ state2: store.state2, setState2: store.setState2 })),
  )
	// This direct nested update requires the immer middleware when creating the hook
  const updateState3 = () => {
    useStore.setState((state) => {
      state.state3.key3.key3_1 += 1
    })
  }
}
```


<br/>


## **Reference** {#reference}

- **[Zustand Document](https://docs.pmnd.rs/zustand/getting-started/introduction)**
- **[Zustand github](https://github.com/pmndrs/zustand)**