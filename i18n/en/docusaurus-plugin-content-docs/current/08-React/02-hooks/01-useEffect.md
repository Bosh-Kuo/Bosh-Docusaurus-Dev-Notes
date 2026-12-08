---
title: "A Closer Look at useEffect"
sidebar_label: "useEffect"
description: "A closer look at React useEffect: its core concepts, mental model, common pitfalls, and advanced patterns for working with Effects."
slug: "/React/useEffect"
last_update:
  date: 2025-12-10
keywords: [React, Hooks, useEffect, Side Effects, Cleanup Function, Race Condition, AbortController]
tags:
  - React
---

## **How I Got Here** {#前情提要}

When I first learned React, I knew one thing about `useEffect`. It was “the Hook for side effects,” so naturally I started using it everywhere. Then came the infinite loops, race conditions, and re-renders I didn't need. After running into all that in real projects, I realized I barely understood how it worked. Things finally clicked when I read Dan Abramov's [A Complete Guide to useEffect](https://overreacted.io/a-complete-guide-to-useeffect/). These are my notes on what I learned. Hopefully they'll save you a few detours.

<br/>

## **The Core Concepts of useEffect** {#useeffect-的核心概念}

`useEffect` is React's Hook for handling **side effects**: operations that interact with external systems, such as network requests, DOM manipulation, event subscriptions, and timers.

### **Basic Syntax** {#基本語法}

```tsx
useEffect(setup, dependencies?)
```

- **`setup`**: The Effect function, which can optionally return a cleanup function.
- **`dependencies`**: The dependency array, which determines when the Effect runs again.

### **Three Ways to Specify Dependencies** {#依賴陣列的三種情況}

| Dependency array | When the Effect runs |
| ---------------- | -------------------- |
| Omitted | After every commit |
| Empty array `[]` | After mounting, with no reruns on re-render |
| `[a, b]` | After mounting and after commits where `a` or `b` changes |

:::tip[A Small Reminder]
React compares dependencies with [Object.is](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object/is). If you create a fresh object or function on every render, React sees a different dependency and may rerun the Effect when you didn't expect it to. In development Strict Mode, React also runs an extra setup and cleanup before the first real setup.
:::

<br/>

## **Think in Synchronization: The Right Mental Model for Effects** {#同步化思維effect-的正確心智模型}

> **"It's all about the destination, not the journey."** — Dan Abramov

Many developers understand `useEffect` through class component lifecycle methods—`componentDidMount`, `componentDidUpdate`, and `componentWillUnmount`. But that leads to the wrong mental model.

### **Responding to Lifecycle Events vs. Synchronizing** {#響應生命週期vs同步化的差異}

Let's compare these two ways of thinking.

**Lifecycle thinking (incorrect):**

- “When the component mounts, I need to do X.”
- “When props change, I need to do Y.”
- “When the component unmounts, I need to do Z.”
- The focus is **which event happens when**.

**Synchronization thinking (correct):**

- “I need the state of external system A to stay in sync with React's state and props.”
- The focus is **what the final state should be**.

For a concrete example, suppose you want to subscribe to a chat room based on `userId`.

```tsx
// ❌ Lifecycle thinking: "Subscribe on mount, resubscribe when userId changes, unsubscribe on unmount"
// This makes you think: I need to handle three different events

// ✅ Synchronization thinking: "Keep the chat subscription in sync with userId"
// This makes you think: however userId changes, the subscription should end up correct
useEffect(() => {
  const connection = ChatAPI.connect(userId);
  return () => connection.disconnect();
}, [userId]);
```

The code might be identical in both approaches, but the **way you think about it** changes. Synchronization keeps your attention on the result, rather than the events along the way.

### **Why the Distinction Matters** {#區別的重要性}

Lifecycle thinking makes it easy to write code like this:

```tsx
// ❌ Lifecycle thinking: "Fetch data once on mount"
useEffect(() => {
  fetchData();
}, []);  // Deliberately empty because "I only want this to run on mount"
```

But if `fetchData` depends on a prop, this introduces a bug. The right way to think about it is:

```tsx
// ✅ Synchronization thinking: "Keep the data in sync with query"
useEffect(() => {
  fetchData(query);
}, [query]);  // When query changes, synchronize the data again
```

Ask **what needs synchronizing**, rather than when the Effect should run.

### **useEffect Is About Synchronization, Not Lifecycle Events** {#useeffect-不是生命週期}

The purpose of `useEffect` is **synchronization**. It keeps systems outside React in sync with the current props and state.

```tsx
function Greeting({ name }) {
  useEffect(() => {
    // Keep document.title in sync with name
    document.title = `Hello, ${name}`;
  });

  return <h1>Hello, {name}</h1>;
}
```

Whether `name` changes from `"Dan"` to `"Yuzhi"` or we render `"Yuzhi"` directly, the final result should be the same. That's synchronization: **we care about the final state, rather than how we got there**.

### **Each Render Has Its Own Effect** {#每次-render-都有自己的-effect}

This is the most important idea for understanding `useEffect`: **each render creates a new Effect function that captures that render's props and state**.

```tsx
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // This Effect captures the count value from this render
    setTimeout(() => {
      console.log(`Count: ${count}`);
    }, 3000);
  });

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
```

Click five times quickly after mounting and the console logs `0` from the mount, then `1, 2, 3, 4, 5` from the clicks. Each timer fires about three seconds after its Effect sets it up, with the `count` from that render.

<br/>

## **How Cleanup Functions Work** {#cleanup-函數的運作機制}

A cleanup function “undoes” an Effect's work, for example by unsubscribing or clearing a timer.

### **When Cleanup Runs** {#執行時機}

React runs the cleanup function:

1. **Before the next Effect setup**, when dependencies change or when the dependency array is omitted.
2. **When the component unmounts**.

The cleanup function also captures the props and state from the render it belongs to:

```tsx
useEffect(() => {
  ChatAPI.subscribeToFriendStatus(props.id, handleStatusChange);
  
  return () => {
    // props.id here is the value from when this cleanup was defined
    ChatAPI.unsubscribeFromFriendStatus(props.id, handleStatusChange);
  };
});
```

### **Execution Order** {#執行順序}

When `props.id` changes from `10` to `20`, the sequence is:

1. React renders and commits the UI for `{id: 20}`.
2. React runs the cleanup for `{id: 10}`, unsubscribing from `id=10`.
3. React runs setup for `{id: 20}`, subscribing to `id=20`.

The browser usually paints before the Effect runs. An Effect triggered by an interaction can run before paint.

This order ensures that cleanup can correctly remove the old subscription.

<br/>

## **Using the Dependency Array Correctly** {#依賴陣列的正確使用}

### **Don't Lie to React** {#不要對-react-說謊}

Dan Abramov emphasizes this repeatedly: **the dependency array must include every reactive value used by the Effect**—props, state, and variables and functions declared inside the component.

:::danger[A Common Mistake]
I used to throw in `[]` just to make an Effect run once. It's an easy way to hide dependencies from React and set yourself up for a bug that's hard to track down. If you want to remove a dependency, change the Effect so it genuinely doesn't need it.
:::

```tsx
// ❌ Incorrect: missing dependency
useEffect(() => {
  const id = setInterval(() => {
    setCount(count + 1);  // Uses count without listing it as a dependency
  }, 1000);
  return () => clearInterval(id);
}, []);  // With no dependencies, count always has its initial value here

// ✅ Correct: use a functional update to remove the dependency
useEffect(() => {
  const id = setInterval(() => {
    setCount(c => c + 1);  // No need to read count
  }, 1000);
  return () => clearInterval(id);
}, []);
```

### **The Right Way to Remove a Dependency** {#移除依賴的正確方式}

To remove a dependency, don't simply delete it from the array. **Refactor the code so the Effect no longer needs it.**

**Approach 1: Use a functional update.**

```tsx
// Use a functional update to avoid depending on count
setCount(c => c + 1);
```

**Approach 2: Move the function inside the Effect.**

```tsx
// ❌ The function is outside the Effect, so it must be a dependency
function SearchResults({ query }) {
  async function fetchData() {
    const result = await fetch(`/api/search?q=${query}`);
    setData(await result.json());
  }

  useEffect(() => {
    fetchData();
  }, [fetchData]);  // fetchData is recreated on every render
}

// ✅ Move the function inside the Effect
function SearchResults({ query }) {
  useEffect(() => {
    async function fetchData() {
      const result = await fetch(`/api/search?q=${query}`);
      setData(await result.json());
    }
    fetchData();
  }, [query]);  // Depends only on query
}
```

**Approach 3: Use useReducer.**

When an Effect needs to calculate a new value from several pieces of state, `useReducer` is a better option:

```tsx
function Counter({ step }) {
  const [count, dispatch] = useReducer(reducer, 0);

  function reducer(state, action) {
    if (action.type === 'tick') {
      return state + step;  // Props can be read inside the reducer
    }
    throw new Error();
  }

  useEffect(() => {
    const id = setInterval(() => {
      dispatch({ type: 'tick' });  // dispatch has a stable identity
    }, 1000);
    return () => clearInterval(id);
  }, []);  // No dependency on step needed

  return <h1>{count}</h1>;
}
```

<br/>

## **Race Conditions and How to Handle Them** {#race-condition-與解決方案}

This has been one of the most frustrating problems I've encountered in real projects. Asynchronous work inside an Effect can create a race condition: a user switches pages quickly, and an older request's result overwrites a newer one.

### **An Example of the Problem** {#問題示例}

```tsx
useEffect(() => {
  async function fetchData() {
    const response = await fetch(`/api/user/${userId}`);
    const data = await response.json();
    setUser(data);  // This data might be stale!
  }
  fetchData();
}, [userId]);
```

If `userId` changes quickly from `1` to `2`, and the request for `userId=1` takes longer, the screen may end up showing the data for `userId=1`.

### **Solution 1: A Boolean Flag** {#解法一boolean-flag}

```tsx
useEffect(() => {
  let active = true;

  async function fetchData() {
    const response = await fetch(`/api/user/${userId}`);
    const data = await response.json();
    
    if (active) {  // Only update state while active
      setUser(data);
    }
  }
  
  fetchData();

  return () => {
    active = false;  // Set the flag to false during cleanup
  };
}, [userId]);
```

### **Solution 2: AbortController (Recommended)** {#解法二abortcontroller推薦}

```tsx
useEffect(() => {
  const abortController = new AbortController();

  async function fetchData() {
    try {
      const response = await fetch(`/api/user/${userId}`, {
        signal: abortController.signal,
      });
      const data = await response.json();
      if (!abortController.signal.aborted) {
        setUser(data);
      }
    } catch (error) {
      if (abortController.signal.aborted) {
        // The request was canceled; nothing to handle
        return;
      }
      // Handle other errors
      console.error(error);
    }
  }

  fetchData();

  return () => {
    abortController.abort();  // Cancel the in-flight request
  };
}, [userId]);
```

The advantage of `AbortController` is that it actually cancels the network request, saving bandwidth and system resources.

:::tip[Practical Advice]
In real projects, I'd recommend a data-fetching library such as [React Query](https://tanstack.com/query/latest) or [SWR](https://swr.vercel.app/). They handle race conditions, caching, retries, and other complicated logic for you, saving a lot of work.
:::

<br/>

## **Common Misuses of useEffect** {#常見的-useeffect-誤用}

Here are a few mistakes I often made when I was starting out. Hopefully, these examples will help you avoid them.

### **1. Values You Can Calculate During Rendering** {#1-可以在-render-時計算的值}

```tsx
// ❌ Unnecessary Effect
function Form() {
  const [firstName, setFirstName] = useState('Taylor');
  const [lastName, setLastName] = useState('Swift');
  const [fullName, setFullName] = useState('');

  useEffect(() => {
    setFullName(firstName + ' ' + lastName);
  }, [firstName, lastName]);
}

// ✅ Calculate directly during rendering
function Form() {
  const [firstName, setFirstName] = useState('Taylor');
  const [lastName, setLastName] = useState('Swift');
  const fullName = firstName + ' ' + lastName;  // Calculate directly
}
```

### **2. Use useMemo for Expensive Calculations** {#2-高成本計算應使用-usememo}

```tsx
// ✅ Cache the calculation result with useMemo
function TodoList({ todos, filter }) {
  const visibleTodos = useMemo(
    () => getFilteredTodos(todos, filter),
    [todos, filter]
  );
}
```

### **3. Use a Key to Reset State When Props Change** {#3-props-變化時重置-state-應使用-key}

```tsx
// ❌ Reset state with an Effect
function ProfilePage({ userId }) {
  const [comment, setComment] = useState('');

  useEffect(() => {
    setComment('');
  }, [userId]);
}

// ✅ Use a key to make React recreate the component
function ProfilePage({ userId }) {
  return <Profile userId={userId} key={userId} />;
}

function Profile({ userId }) {
  const [comment, setComment] = useState('');  // Resets automatically when userId changes
}
```

### **4. Keep Event-Related Logic Out of Effects** {#4-事件相關邏輯不應放在-effect}

```tsx
// ❌ Event logic inside an Effect
function ProductPage({ product, addToCart }) {
  useEffect(() => {
    if (product.isInCart) {
      showNotification(`Added ${product.name} to cart!`);
    }
  }, [product]);

  function handleBuyClick() {
    addToCart(product);
  }
}

// ✅ Event logic inside an event handler
function ProductPage({ product, addToCart }) {
  function handleBuyClick() {
    addToCart(product);
    showNotification(`Added ${product.name} to cart!`);
  }
}
```

### **5. Avoid Chains of Effects** {#5-避免-effect-chain}

Effects that trigger one another cause performance problems and make code difficult to maintain:

```tsx
// ❌ Effect Chain
useEffect(() => {
  if (card !== null) {
    setGoldCardCount(c => c + 1);
  }
}, [card]);

useEffect(() => {
  if (goldCardCount > 3) {
    setRound(r => r + 1);
    setGoldCardCount(0);
  }
}, [goldCardCount]);

// ✅ Handle all the logic together in an event handler
function handleCardClick(card) {
  const newGoldCardCount = goldCardCount + 1;
  setGoldCardCount(newGoldCardCount);
  
  if (newGoldCardCount > 3) {
    setRound(round + 1);
    setGoldCardCount(0);
  }
}
```

<br/>

## **useEffect vs. useLayoutEffect** {#useeffect-vs-uselayouteffect}

| Property | useEffect | useLayoutEffect |
| -------- | --------- | --------------- |
| Timing | After the commit, usually after the browser paints | After the DOM update, before painting |
| Deliberately blocks browser paint | No | Yes |
| Use cases | Most side effects | Synchronous DOM measurement or modification |

```tsx
// Use useLayoutEffect to avoid flicker
function Tooltip({ targetRect }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useLayoutEffect(() => {
    // Calculate the position before painting to avoid tooltip flicker
    setPosition(calculatePosition(targetRect));
  }, [targetRect]);

  return <div style={{ left: position.x, top: position.y }}>...</div>;
}
```

<br/>

## **When Should You Use useEffect?** {#何時該使用-useeffect}

So when do I reach for `useEffect`?

**Good uses for useEffect:**

- Synchronizing with external systems, such as network requests, WebSockets, and third-party libraries.
- Browser APIs, such as `addEventListener` and `setInterval`.
- Operations that need to run after a DOM update.

**Cases where you shouldn't use useEffect:**

- Values you can calculate during rendering → Calculate them directly or use `useMemo`.
- Logic responding to user events → Put it in an event handler.
- Initialization that only needs to run once → Consider module scope.
- Resetting state when props change → Use a `key`.

:::tip[Putting It Together]
When you're about to use `useEffect`, ask yourself: “Am I trying to keep an external system in sync with React's state or props?”

- **Yes** → Use `useEffect` and include all relevant state and props in the dependency array.
- **No** → There's probably a better option, such as a direct calculation, an event handler, or `useMemo`.

Ask what you need to synchronize, rather than what you need to do on mount.
:::

<br/>

## **Reference** {#reference}

- **[React Documentation - useEffect](https://react.dev/reference/react/useEffect)**
- **[React Documentation - You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)**
- **[A Complete Guide to useEffect](https://overreacted.io/a-complete-guide-to-useeffect/)** - Dan Abramov
- **[Fixing Race Conditions in React with useEffect](https://maxrozen.com/race-conditions-fetching-data-react-with-useeffect)** - Max Rozen
