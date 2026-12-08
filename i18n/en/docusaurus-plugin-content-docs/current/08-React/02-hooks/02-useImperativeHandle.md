---
title: "A Closer Look at useImperativeHandle"
sidebar_label: "useImperativeHandle"
description: "A closer look at when to use React useImperativeHandle, how it works, and practical examples of this less familiar but useful Hook."
slug: "/React/useImperativeHandle"
last_update:
  date: 2025-12-11
keywords: [React, Hook, useImperativeHandle, forwardRef, ref, Imperative]
tags: [React, Hook]
---

## **Introduction** {#前言}

`useImperativeHandle` is probably one of React's least-used Hooks. I barely touched it during my first two years of learning React. Then I built a feature to keep subtitles in sync with a video. I needed the parent component to jump to a specific time in the child player. That's when I reached for `useImperativeHandle` and saw what it was for. **It gives a parent an imperative way to tell a child component what to do.** Here's what I learned in case you run into something similar.

<br/>

## **What Does “Imperative” Mean?** {#什麼是-imperative命令式}

Before getting into `useImperativeHandle`, let's look at the difference between imperative and declarative programming. That distinction helps explain where this Hook fits.

### **Declarative vs. Imperative** {#宣告式-vs-命令式}

Here's an everyday example of the two styles.

**Scenario: You want a cup of coffee.**

```
// Imperative: Tell the barista what to do at every step
1. Get a cup
2. Grind 20 grams of coffee beans
3. Heat water to 92 degrees Celsius
4. Pour the hot water into the dripper
5. Wait 3 minutes
6. Pour the coffee into the cup

// Declarative: Just tell the barista what you want
"I would like an Americano."
```

- **Imperative**: Describe **how** to do something, telling the computer which operations to perform, step by step.
- **Declarative**: Describe **what** you want—the final result—and let the system work out how to get there.

Now for a code example. Suppose we want to double every number in an array:

```tsx
const numbers = [1, 2, 3, 4, 5];

// Imperative: Tell the computer what to do at every step
const doubled1 = [];
for (let i = 0; i < numbers.length; i++) {
  doubled1.push(numbers[i] * 2);
}

// Declarative: Tell the computer what result you want
const doubled2 = numbers.map(n => n * 2);
```

### **React's Declarative Design** {#react-的宣告式設計哲學}

With that distinction in mind, let's look at how React uses declarative design.

React's core approach is **declarative**: you describe **what the UI should look like**, and React handles **how to update the DOM**. You don't need to manipulate the DOM manually. Change the state, and React takes care of the UI update.

```tsx
// ✅ Declarative: Describe the state; React handles the UI
function Modal({ isOpen }) {
  if (!isOpen) return null;
  return <div className="modal">...</div>;
}

// Usage: Control it by changing state
<Modal isOpen={showModal} />
```

In this example, we don't need imperative code like `document.getElementById('modal').style.display = 'block'`. Changing the `showModal` state is enough for React to show or hide the modal.

### **Some Operations Are Inherently Imperative** {#但有些操作天生就是命令式的}

Although React favors a declarative approach, some operations are inherently **imperative**:

- `input.focus()` — Focus an input.
- `video.play()` / `video.pause()` — Play or pause a video.
- `video.currentTime = 30` — Seek to 30 seconds into a video.
- `element.scrollIntoView()` — Scroll to a particular element.

The browser gives us imperative DOM APIs for these operations. You can still wrap them in props or state at the component level. For example, seeking is an action you trigger, rather than a state you can describe with a boolean.

### **Where useImperativeHandle Fits** {#useimperativehandle-的定位}

`useImperativeHandle` comes in handy when **a parent needs to tell a child component to do something**.

It lets you customize the interface a child exposes to its parent through a ref, rather than hand over the entire DOM node. The parent can call the child's methods while the child keeps its internals encapsulated.

```tsx
// The parent wants to tell the child to do something
videoPlayerRef.current.play();           // Play the video
videoPlayerRef.current.pause();          // Pause the video
videoPlayerRef.current.seek(30);         // Seek to 30 seconds
videoPlayerRef.current.getCurrentTime(); // Get the current playback time
```

<br/>

## **Basic Syntax** {#基本語法}

### **API** {#api}

```tsx
function useImperativeHandle<T>(
  ref: React.Ref<T> | undefined,
  createHandle: () => T,
  dependencies?: React.DependencyList
): void;
```

### **Parameters** {#參數說明}

| Parameter | Type | Required | Description |
| --------- | ---- | -------- | ----------- |
| `ref` | `React.Ref<T>` | ✅ | The ref passed by the parent, usually received through props in React 19+ or as the second argument to `forwardRef` in React 18 and earlier. |
| `createHandle` | `() => T` | ✅ | A function returning an object that defines the methods and properties to expose to the parent. |
| `dependencies` | `DependencyList` | ❌ | The dependency array, which determines when to recreate the handle. It works like the dependency array for `useEffect`. |

### **The Object Returned by createHandle** {#createhandle-回傳的物件}

The `createHandle` function should return an object. It can contain:

```tsx
useImperativeHandle(ref, () => ({
  // Methods the parent can call
  focus: () => { /* ... */ },
  scrollIntoView: () => { /* ... */ },
  
  // Getter functions can also expose values
  getValue: () => inputRef.current?.value,
  
  // Or expose properties directly (methods are usually recommended)
  isValid: true,
}), []);
```

:::warning[Things to Keep in Mind]
- The object returned by `createHandle` becomes the value of the parent's `ref.current`.
- That object **replaces** the DOM node the ref would otherwise point to, so the parent can't access the DOM directly.
- When a dependency changes, or if you omit the dependency array, React runs `createHandle` again and assigns the new handle.
:::

<br/>

## **Why Do We Need useImperativeHandle?** {#為什麼需要-useimperativehandle}

You might be wondering, “If the parent needs to operate on the child, why not just pass its ref to the child's DOM element?” You can, and that's enough in many cases. But `useImperativeHandle` gives you better encapsulation and a safer interface.

### **Approach 1: Expose the DOM Node Directly (Works, but Has Risks)** {#方法一直接暴露-dom-節點可行但有風險}

The simplest approach is to expose the DOM node directly to the parent:

```tsx
// Child: Pass the ref directly to the input
function CustomInput({ ref }) {
  return <input ref={ref} />;
}

// Parent
function Parent() {
  const inputRef = useRef(null);
  
  const handleClick = () => {
    inputRef.current.focus();  // ✅ Can focus the input
    inputRef.current.value = 'hacked';  // ⚠️ Can also change the value directly!
    inputRef.current.style.display = 'none';  // ⚠️ Can even hide the element!
  };
  
  return <CustomInput ref={inputRef} />;
}
```

The problem is that the parent can do **anything** to the DOM node, breaking component encapsulation. The child loses control over its own internal DOM.

### **Approach 2: Use useImperativeHandle (A Better Approach)** {#方法二使用-useimperativehandle更好的做法}

`useImperativeHandle` lets you control exactly what to expose:

```tsx
function CustomInput({ ref }) {
  const inputRef = useRef(null);
  
  useImperativeHandle(ref, () => ({
    // Expose only focus, nothing else
    focus: () => inputRef.current.focus(),
  }), []);
  
  return <input ref={inputRef} />;
}

// Parent
function Parent() {
  const inputRef = useRef(null);
  
  const handleClick = () => {
    inputRef.current.focus();  // ✅ Allowed
    // The handle has no value property for reading or writing the DOM input.
  };
  
  return <CustomInput ref={inputRef} />;
}
```

### **Comparing the Two Approaches** {#兩種方法的比較}

| Aspect | Expose the DOM directly | Use useImperativeHandle |
| ------ | ----------------------- | ----------------------- |
| Implementation complexity | Simple | Slightly more complex |
| Encapsulation | ❌ Poor: the parent can do anything | ✅ Good: only necessary methods are exposed |
| API clarity | ❌ Unclear: the parent needs to understand the DOM structure | ✅ Clear: methods are explicitly defined |
| Refactoring flexibility | ❌ Poor: changing the DOM structure may affect the parent | ✅ Good: keep the same method interface |
| Use cases | Simple operations on a single DOM node | Complex components, component libraries, and cases requiring encapsulation |

:::tip[Encapsulation]
The main value of `useImperativeHandle` is **encapsulation**. The child decides which capabilities to expose to its parent instead of handing over the entire DOM node. This makes the component's API clearer, safer, and easier to maintain and refactor.
:::

<br/>

## **React 18 vs. React 19** {#react-18-vs-react-19-的差異}

Before React 19, a child component needed `forwardRef` to receive a ref:

```tsx
// React 18 and earlier
import { forwardRef, useImperativeHandle, useRef } from 'react';

const CustomInput = forwardRef((props, ref) => {
  const inputRef = useRef(null);
  
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
  }), []);
  
  return <input {...props} ref={inputRef} />;
});
```

Starting in React 19, `ref` can be passed directly as a prop:

```tsx
// React 19+
import { useImperativeHandle, useRef } from 'react';

function CustomInput({ ref, ...props }) {
  const inputRef = useRef(null);
  
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
  }), []);
  
  return <input {...props} ref={inputRef} />;
}
```

:::note[Version Compatibility]
If your project uses React 18 or earlier, remember to wrap the component in `forwardRef`. The rest of this article primarily uses React 19 syntax.
:::

<br/>

## **Practical Use Cases** {#實際應用場景}

### **Understanding the Different Refs in the Examples** {#理解範例中的多個-ref}

Examples using `useImperativeHandle` contain several refs, which can be confusing at first. This diagram shows how they relate:

![Relationships between refs in useImperativeHandle](@site/docs/08-React/assets/useImperativeHandle-ref-relationship.svg#en)

**The key points:**

| Ref | Where it's defined | Purpose |
| --- | ------------------ | ------- |
| `inputRef` (parent) | The parent's `useRef` | Holds the methods object exposed by the child |
| `ref` (prop) | Passed by the parent | The first argument to `useImperativeHandle` |
| `localRef` (child) | A `useRef` inside the child | Points to the actual DOM node |

### **Use Case 1: A Custom Input Component** {#場景一自訂-input-元件}

A common use is a reusable input component that exposes only the methods its parent needs.

**Component relationships:**

![LoginForm component relationships](@site/docs/08-React/assets/useImperativeHandle-login-form.svg)

**Complete code:**

```tsx
import { useRef, useImperativeHandle } from 'react';

// Define the type of the methods exposed to the parent
interface CustomInputHandle {
  focus: () => void;
  blur: () => void;
  scrollIntoView: () => void;
}

// Child
type CustomInputProps = Omit<React.ComponentProps<'input'>, 'ref'> & {
  ref: React.Ref<CustomInputHandle>;
};

function CustomInput({ ref, ...props }: CustomInputProps) {
  // ② The child's internal ref points to the actual <input> DOM node
  const localRef = useRef<HTMLInputElement>(null);
  
  // ③ Use useImperativeHandle to expose operations on localRef to the parent
  useImperativeHandle(ref, () => ({
    focus: () => localRef.current?.focus(),
    blur: () => localRef.current?.blur(),
    scrollIntoView: () => localRef.current?.scrollIntoView({ behavior: 'smooth' }),
  }), []);
  
  return (
    <div className="input-wrapper">
      {/* localRef points to this input */}
      <input ref={localRef} {...props} />
    </div>
  );
}

// Parent
function LoginForm() {
  // 1. The parent creates refs to hold the methods exposed by the child
  const emailRef = useRef<CustomInputHandle>(null);
  const passwordRef = useRef<CustomInputHandle>(null);
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Focus the corresponding field when validation fails
    const emailInput = e.currentTarget.elements.namedItem('email');
    const isValidEmail = emailInput instanceof HTMLInputElement && emailInput.checkValidity();
    if (!isValidEmail) {
      // The parent calls the child's exposed focus method through the ref
      emailRef.current?.focus();
      return;
    }
  };
  
  return (
    <form noValidate onSubmit={handleSubmit}>
      {/* Pass emailRef to the child */}
      <CustomInput ref={emailRef} name="email" type="email" required placeholder="Email" />
      <CustomInput ref={passwordRef} type="password" placeholder="Password" />
      <button type="submit">Log in</button>
    </form>
  );
}
```

### **Use Case 2: A Video Player Component** {#場景二影片播放器元件}

This is the case that sent me looking for the Hook. When someone clicked a subtitle, the parent had to tell the video player to jump to that point and start playing.

**Component relationships:**

![VideoPlayer component relationships](@site/docs/08-React/assets/useImperativeHandle-video-player.svg#en)

**Complete code:**

```tsx
import { useRef, useImperativeHandle, useState } from 'react';

// Define the type of the methods exposed to the parent
interface VideoPlayerHandle {
  play: () => Promise<void>;
  pause: () => void;
  seek: (time: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
}

// Child: Video player
function VideoPlayer({ ref, src }: { ref: React.Ref<VideoPlayerHandle>; src: string }) {
  // 2. The child's internal ref points to the actual <video> DOM node
  const videoElementRef = useRef<HTMLVideoElement>(null);
  // Another internal ref points to the progress bar
  const progressRef = useRef<HTMLDivElement>(null);
  
  // 3. Use useImperativeHandle to expose video operations to the parent
  useImperativeHandle(ref, () => ({
    play: async () => { await videoElementRef.current?.play(); },
    pause: () => videoElementRef.current?.pause(),
    seek: (time: number) => {
      if (videoElementRef.current) {
        videoElementRef.current.currentTime = time;
      }
    },
    getCurrentTime: () => videoElementRef.current?.currentTime ?? 0,
    getDuration: () => {
      const duration = videoElementRef.current?.duration ?? 0;
      return Number.isNaN(duration) ? 0 : duration;
    },
  }), []);
  
  return (
    <div className="video-player">
      {/* videoElementRef points to this video */}
      <video ref={videoElementRef} src={src} />
      <div ref={progressRef} className="progress-bar">...</div>
    </div>
  );
}

// Parent: Subtitle player
function SubtitlePlayer() {
  // 1. The parent creates refs to hold the methods exposed by the child
  const videoRef = useRef<VideoPlayerHandle>(null);
  const [subtitles] = useState([
    { time: 0, text: 'Welcome' },
    { time: 5, text: 'This is the second subtitle' },
    { time: 10, text: 'This is the third subtitle' },
  ]);
  
  // Seek to the corresponding video time when a subtitle is clicked
  const handleSubtitleClick = async (time: number) => {
    // The parent calls the child's exposed seek method through the ref
    videoRef.current?.seek(time);
    try {
      await videoRef.current?.play();
    } catch (error) {
      console.error(error);
    }
  };
  
  return (
    <div>
      {/* Pass videoRef to the child */}
      <VideoPlayer ref={videoRef} src="/video.mp4" />
      
      <div className="subtitles">
        {subtitles.map((subtitle, index) => (
          <button key={index} onClick={() => handleSubtitleClick(subtitle.time)}>
            {subtitle.time}s: {subtitle.text}
          </button>
        ))}
      </div>
    </div>
  );
}
```

<br/>

## **Best Practice: TypeScript Type Definitions** {#best-practice-typescript-型別定義}

When using `useImperativeHandle` in TypeScript, explicitly define the handle's type:

```tsx
// Define the handle type
interface CustomInputHandle {
  focus: () => void;
  blur: () => void;
  validate: () => boolean;
}

// Child
function CustomInput({ ref }: { ref: React.Ref<CustomInputHandle> }) {
  const inputRef = useRef<HTMLInputElement>(null);
  
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    blur: () => inputRef.current?.blur(),
    validate: () => {
      // Validation logic
      return true;
    },
  }), []);
  
  return <input ref={inputRef} />;
}

// Parent
function Parent() {
  const inputRef = useRef<CustomInputHandle>(null);
  
  const handleClick = () => {
    inputRef.current?.focus();  // TypeScript knows this is valid
    inputRef.current?.validate();  // TypeScript knows this is valid
  };
  
  return <CustomInput ref={inputRef} />;
}
```

<br/>

## **Using the Dependency Array** {#依賴陣列的使用}

The third argument to `useImperativeHandle` is its dependency array. It works like the one in `useEffect`:

```tsx
useImperativeHandle(ref, () => ({
  getValue: () => value,  // Uses value
  validate: () => validateFn(value),  // Uses value and validateFn
}), [value, validateFn]);  // Include all reactive values used
```

:::danger[A Common Mistake]
If `createHandle` uses state or props that aren't included in the dependency array, the methods the parent receives will capture stale values, leading to bugs that are hard to track down.
:::

<br/>

## **When to Use It and What to Watch For** {#使用時機與注意事項}

Before using `useImperativeHandle`, ask yourself, “Is this operation inherently imperative?” If the answer is yes, go ahead. If you're unsure, there's probably a better declarative solution.

### **Good Use Cases** {#適合使用的情況}

- **Inherently imperative operations**: `focus()`, `scroll()`, `play()`, `pause()`, and `seek()` are actions, rather than state.
- **One-off actions**: Sometimes you need to call `focus()` at a particular moment to move focus.
- **Exposing operations on several DOM nodes**: The child contains multiple elements that need to be operated on.
- **Encapsulating DOM nodes**: Expose specific methods without giving the parent direct DOM access.
- **Building a reusable component library**: Provide a clear, stable API.

### **When You Shouldn't Use It** {#不應該使用的情況}

The official documentation specifically warns: **don't overuse refs**. If you can express a behavior through props, you shouldn't use a ref for it.

```tsx
// ❌ Poor approach: Use a ref to open and close a modal
function Modal({ ref }) {
  const [isOpen, setIsOpen] = useState(false);
  
  useImperativeHandle(ref, () => ({
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  }), []);
  
  if (!isOpen) return null;
  return <div className="modal">...</div>;
}

// Parent
modalRef.current.open();
modalRef.current.close();
```

```tsx
// ✅ Good approach: Control it through props
function Modal({ isOpen, onClose }) {
  if (!isOpen) return null;
  return <div className="modal">...</div>;
}

// Parent
<Modal isOpen={showModal} onClose={() => setShowModal(false)} />
```

Opening and closing a modal can be represented by boolean state, so props are the appropriate way to control it.

:::tip[A Rule of Thumb]
**Avoid `useImperativeHandle` when:**

- **Props can control the behavior** → Use props, for example for open/closed, shown/hidden, or selected state.
- **Callback props can handle the event** → Use callbacks, such as `onSubmit` and `onChange`.
- **You're using it only because it seems convenient** → Rethink the component design.

If you can describe the behavior with a boolean or another state value, use props rather than a ref.
:::

<br/>

<br/>

## **Reference** {#reference}

- **[React Documentation - useImperativeHandle](https://react.dev/reference/react/useImperativeHandle)**
- **[useImperativeHandle Hook Ultimate Guide](https://blog.webdevsimplified.com/2022-06/use-imperative-handle/)**
- **[React Documentation - forwardRef](https://react.dev/reference/react/forwardRef)**
