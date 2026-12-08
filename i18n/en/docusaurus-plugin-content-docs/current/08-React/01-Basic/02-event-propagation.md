---
title: "React Events and Propagation: Bubbling, Capturing, and Stopping Events"
sidebar_label: "Event Propagation: Bubbling and Capturing"
description: "Learn React event handling, the capture and bubble phases, and practical situations where you need to stop propagation or prevent default browser behavior."
slug: "/React/event-propagation"
last_update:
  date: 2024-11-17
keywords: [React propagation, Event Propagation, Event Bubbling, Event Capturing, event.stopPropagation(), event.preventDefault()]
tags: [React]
---

> **Introduction:**  
> If you work with React, you deal with events all the time. Every button click, form submission, and interaction with a control has an event behind it. If you're new to React, you may wonder:
>
> - Why does clicking a button also trigger its parent's handler?
> - What are bubbling and capturing?
> - How do I stop propagation or prevent default behavior?
>
> Let's start with how React handles events, then look at how they propagate and when that matters in practice.

## **React Event Handling Basics** {#react-的事件處理基礎}

### **What Is an Event?** {#什麼是事件}

As described in [**@MDN Web Docs - Introduction to events**](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Building_blocks/Events), an event is a signal the browser uses to respond to user actions. Clicking a button, typing, or moving the mouse generates an event for the application to handle.

Common types include:

- **Mouse events**: `click`, `dblclick`, `mousedown`, `mouseup`, `mousemove`, `mouseover`, `mouseout`
- **Keyboard events**: `keydown`, `keyup`, `keypress`
- **Form events**: `submit`, `change`, `input`, `focus`, `blur`

In JavaScript, the browser represents an event with an **event object** containing interaction details, such as the HTML element involved, pointer coordinates, or key pressed.

Here's an event object and a few useful properties:

```jsx
document.querySelector('button').addEventListener('click', (event) => {
    console.log(event.type); // Event type, such as "click"
    console.log(event.target); // DOM element that triggered the event
    console.log(event.currentTarget); // DOM element with the listener
    console.log(event.clientX, event.clientY); // Mouse X and Y coordinates
});
```

### **Handling Events in HTML and JavaScript** {#htmljs-的事件處理方式}

Before we get to React, let's look at two ways to handle events in plain HTML and JavaScript.

1. **Inline attributes**

   Attach the logic directly to an HTML element. This is straightforward but harder to maintain, so it isn't recommended.

    ```html
    <button onclick="alert('Hello!')">Click me</button>
    ```

1. **DOM `addEventListener`**

   With `addEventListener`, you can keep the event logic separate from your HTML. That makes it easier to read and reuse.

    ```jsx
    const button = document.querySelector('button');
    button.addEventListener('click', () => {
        alert('Hello!');
    });
    ```

### **Handling Events in React** {#react-的事件處理方式}

React differs from native HTML in a few important ways:

1. **Synthetic events**

   React wraps browser events in **synthetic events**, providing a consistent cross-browser interface. React delegates most events. Since React 17, it has attached the delegated listeners to the React root container. Earlier versions attached them to `document`.

   The benefits are:

   - **Browser compatibility**: Differences between browsers are handled for us.
   - **Performance**: Delegating most events to the root reduces the number of individual DOM listeners React needs to attach.

    ```jsx
    function handleClick(event) {
        console.log(event.type); // "click"
    }
    <button onClick={handleClick}>Click me</button>
    ```

2. **camelCase names**

   React event props use camelCase, such as `onClick` and `onMouseOver`.

3. **Function references as handlers**

   Pass a function reference, not the result of calling it. Otherwise, it runs too early, during rendering.

   **Incorrect:**

    ```jsx
    function handleClick() {
        alert('Clicked!');
    }
    <button onClick={handleClick()}>Click me</button> // Incorrect: handleClick runs immediately!
    ```

   **Correct:**

    ```jsx
    <button onClick={handleClick}>Click me</button>
    ```

<br/>

## **What Is Event Propagation? Capturing and Bubbling** {#什麼是事件傳遞捕獲與冒泡解讀}

An event doesn't affect only its target. It travels through elements in a defined order, with two main propagation phases: **capturing** and **bubbling**.

### **The Propagation Phases** {#事件傳遞的階段}

A DOM event that bubbles goes through three phases:

1. **Capture phase**

   From window down the DOM tree toward the target.

2. **Target phase**

   At the target, the handlers associated with that element run.

3. **Bubble phase**

   From the target back up the DOM tree toward window.

We can run logic at different stages of that journey.

### **Bubble Phase** {#冒泡階段bubble-phase}

**Bubbling** moves an event from the target through its ancestors up to window. It's useful when a parent should handle its children's interactions centrally.

:::caution
A React handler like `onClick`, with no `Capture` suffix, runs during the bubble phase by default. `onScroll` is an exception because it doesn't bubble.
:::

**Example: a parent receives clicks from its children**

```jsx
function handleParentClick(event) {
    console.log('Parent handler triggered');
    console.log('Clicked child:', event.target);
}

<div onClick={handleParentClick}>
    <button>Button 1</button><button>Button 2</button>
</div>
```

**What happens:**

1. Clicking Button 1 sets `event.target` to the `<button>`, even though the handler is on the `<div>`.
2. Bubbling lets one parent listen for child clicks, including clicks on dynamically added elements.

### **Capture Phase** {#捕獲階段capture-phase}

**Capturing** travels downward from window to the target. It lets us handle an event early when we need to intercept it.

A React handler such as `onClick` runs during bubbling. For the capture phase, add `Capture` to the prop name, as in `onClickCapture`.

**Example: a capture handler**

```jsx
function handleCapture(event) {
    console.log('Capture phase');
}

function handleBubble(event) {
    console.log('Bubble phase');
}

<div onClickCapture={handleCapture} onClick={handleBubble}>
    <button>Click me</button>
</div>
```

**Execution order:**

1. handleCapture runs in the capture phase.
2. handleBubble runs in the bubble phase.

<br/>

## **Capturing and Bubbling in Practice** {#捕獲與冒泡的實際應用}

You might be thinking, “Do I really need to care about these phases? Can't I just use `onClick` for everything?” **It depends.** Here are some common cases.

### **Uses for Bubbling** {#冒泡階段的應用}

Bubbling is especially useful for:

**1. Handling child events in one parent**

This pattern is **event delegation**. It reduces listener count and supports children added or removed dynamically.

**Example: clicks in a list**

For a dynamic list where every item responds to clicks, attach the listener to the parent `<ul>` and use `event.target` to identify the clicked item.

```jsx
function handleItemClick(event) {
    console.log('Clicked item:', event.target.textContent);
}

<ul onClick={handleItemClick}>
    <li>Item 1</li>
    <li>Item 2</li>
    <li>Item 3</li>
</ul>

```

**2. Page-wide event handling**

Sometimes we need to listen for a kind of event across the page, such as closing a popup only when the user clicks the area outside it.

**Example: close on a background click**

```jsx
function Modal({ onClose }) {
    function handleOutsideClick(event) {
        if (event.target.id === 'modal-background') {
            onClose(); // Only trigger on a background click
        }
    }

    return (
        <div id="modal-background" onClick={handleOutsideClick}>
            <div className="modal-content">
                <p>This is a popup</p>
            </div>
        </div>
    );
}
```

### **Uses for Capturing** {#捕獲階段的應用}

Capture lets particular logic run before other handlers.

**1. Intercepting global events**

Handle an event before it reaches the target, for example with a global keyboard listener.

**Example: Escape closes a modal**

```jsx
useEffect(() => {
    function handleKeyDown(event) {
        if (event.key === 'Escape') {
            closeModal(); // Close the modal
        }
    }
    document.addEventListener('keydown', handleKeyDown, true); // Capture phase
    return () => document.removeEventListener('keydown', handleKeyDown, true);
}, []);
```

**How it works:**

- Passing `true` makes the listener run during capture.
- This suits logic that must run early, such as intercepting keyboard actions.

**2. Giving specific logic priority**

We may want to process an event before target-element logic, such as recording user interactions for analytics during capture.

**Example: interaction tracking**

```jsx
function handleCapture(event) {
    console.log('Captured event:', event.type, event.target);
}

<div onClickCapture={handleCapture}>
    <button>Click me</button>
</div>

```

<br/>

## **Stopping Event Propagation** {#如何阻止事件傳遞}

Events travel through capture and bubble phases according to the event model. Sometimes we want propagation to end after particular logic runs so it doesn't affect other elements. JavaScript provides `event.stopPropagation()` for that.

Here are a couple of practical situations.

**1. Preventing a parent handler from firing**

A child may need to handle a click without letting it bubble to the parent. A button inside a modal, for example, shouldn't trigger the background's closing handler.

**Example: keep the modal open when its button is clicked**

```jsx
function Modal({ onClose }) {
    function handleBackgroundClick() {
        onClose();
    }

    function handleButtonClick(event) {
        event.stopPropagation(); // Stop the event from bubbling to the background
        console.log('Button clicked');
    }

    return (
        <div onClick={handleBackgroundClick} style={{ padding: '50px', background: 'rgba(0, 0, 0, 0.5)' }}>
            <div style={{ padding: '20px', background: 'white' }}>
                <p>This is a modal</p>
                <button onClick={handleButtonClick}>Button</button>
            </div>
        </div>
    );
}
```

- A background click calls handleBackgroundClick and closes the modal.
- A button click calls handleButtonClick, which calls `event.stopPropagation()` to keep the click from reaching the background.

**2. Avoiding page-wide handling for an inner interaction**

When a page has a global listener, some interactions shouldn't trigger it. For example, a form's submit button might need to handle its own click without triggering a click handler on a surrounding region.

**Example: control an inner button's behavior**

```jsx
function App() {
    function handleGlobalClick() {
        console.log('Global click handler');
    }

    function handleInnerClick(event) {
        event.stopPropagation(); // Stop bubbling
        console.log('Inner button handler');
    }

    return (
        <div onClick={handleGlobalClick} style={{ padding: '20px', border: '2px solid blue' }}>
            <p>Outer click area</p>
            <button onClick={handleInnerClick}>Inner button</button>
        </div>
    );
}
```

- Clicking the button triggers only handleInnerClick.
- Clicking the outer region triggers handleGlobalClick.

<br/>

## **Preventing Default Browser Behavior** {#如何阻止瀏覽器的預設行為}

We've seen how `event.stopPropagation()` can keep an event from reaching other handlers. The browser can still take its **default action** for that event.

Examples include:

- **Form submission**: The browser navigates to the form's destination by default, which may reload the current page.
- **Link clicks**: An `<a>` navigates to its href.
- **Keyboard input**: Enter may submit a form.

When those defaults don't fit, `event.preventDefault()` stops the browser's associated action without changing propagation.

Here are some uses.

**1. Avoiding a page refresh on form submission**

We often prevent normal form submission to run custom logic, such as an AJAX request.

**Example: custom form submission**

```jsx
function handleSubmit(event) {
    event.preventDefault(); // Prevent default form submission
    alert('Form submission intercepted');
    // Run custom submission logic here
}

<form onSubmit={handleSubmit}>
    <input type="text" placeholder="Enter some text" /><button type="submit">Submit</button>
</form>
```

**2. Preventing link navigation**

If clicking a link should switch views or perform another custom action, you can intercept the browser's default navigation.

**Example: a link with custom navigation**

```jsx
function handleClick(event) {
    event.preventDefault(); // Prevent navigation
    console.log('Run custom route navigation');
}

<a href="/example" onClick={handleClick}>
    Click me
</a>
```

- preventDefault stops navigation to `/example`.
- handleClick can run custom routing logic, such as React Router's useNavigate.

**3. Intercepting keyboard shortcuts**

We may need to prevent defaults such as F5 refreshing the page or Ctrl+S saving it.

**Example: custom shortcuts**

```jsx
useEffect(() => {
    function handleKeyDown(event) {
        if (event.key === 'F5') {
            event.preventDefault(); // Prevent page refresh
            console.log('Custom refresh behavior');
        } else if (event.ctrlKey && event.key === 's') {
            event.preventDefault(); // Prevent the browser’s Save action
            console.log('Save data to the server');
        }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
}, []);
```

- F5 and Ctrl+S defaults are intercepted.
- Custom behavior, such as saving data automatically or preventing a refresh, takes their place.

<br/>

## **Reference** {#reference}

- [**React documentation: Responding to Events**](https://react.dev/learn/responding-to-events)
- [**MDN: JavaScript Event Capturing and Bubbling**](https://developer.mozilla.org/zh-CN/docs/Learn/JavaScript/Building_blocks/Events)
