---
title: "onClick or handleClick? Event Handler Naming Conventions in React"
sidebar_label: "Event Handler Naming Conventions"
description: "There is no single right answer to naming, but consistent conventions help. Here are common React event handler naming patterns and how I use them to make code easier to follow."
slug: "/React/event-handler-naming-convention"
last_update:
  date: 2024-11-16
keywords: [React event handler naming, React props naming conventions, onClick vs handleClick]
tags: [React]
---

> **Introduction:**  
> As I've gained more experience with React, I've started caring more about consistent naming across a project. While maintaining our codebase at work, I often see event handlers named `onXXX` in one place and `handleXXX` in another. It's especially noticeable in props: a callback goes from component A to B to C, but it's called `onXXX` in B's props and `handleXXX` in C's. I find it frustrating to follow the logic when the name keeps changing.
>
> There isn't one “correct” naming scheme. Still, I wanted to clarify my own thinking and settle on a consistent style. These are the conventions I've seen in the React community, along with my understanding of how they help readability.

## **Events and Event Handlers in React** {#react-中的事件與事件處理}

Before comparing `onXXX` and `handleXXX`, let's separate two concepts: **events** and **event handlers**.

- **Event**  
  An event signals a user action, such as clicking a button, changing an input, or submitting a form. React wraps native browser events in SyntheticEvent to give us consistent behavior across browsers.
- **Event handler**  
  A handler is the code that responds to an event: what should happen after it occurs. For example:

    ```jsx
    function handleClick() {
      console.log('Button was clicked!');
    }
    ```

### **Where Handler Naming Gets Confusing** {#容易引起疑惑的事件處理命名}

Passing handlers between components raises a few naming questions:

1. Should a handler defined by the parent be called `handleClick` or `onClick`?  
   `onClick` can look like an HTML event attribute. With `handleClick`, it's less obvious at a glance what triggers it.
2. Should the child call its prop `onClick` or `handleClick`?  
   `onClick` feels natural as part of the child's public API. If the child also uses names like `handleClick` internally, it can be hard to see which convention we're following.

Here's something I often encounter at work. Take a moment to count how many times the same callback changes names:

```jsx
function GrandParent() {
  const onClick = () => console.log("Button clicked!");  // GrandParent defines a callback named "onClick"

  return <Parent handleClick={onClick} />;  // GrandParent passes "onClick" as the "handleClick" prop Parent expects
}

function Parent({ handleClick }) {
  return <Child handleSuccess={handleClick} />; // Parent forwards "handleClick" as the "handleSuccess" prop Child expects
}

function Child({ handleSuccess }) {
  return <button onClick={handleSuccess}>Click me</button>; // Child binds "handleSuccess" to the button’s onClick
}
```

> Yep, three times...

Without a shared convention, just three components can become confusing. Now imagine tracing that through a production codebase at work. It gets exhausting pretty quickly.

<br/>

## **React Event Naming Conventions** {#react-中的事件命名慣例}

### **The Core Problem: Meaning and Responsibility** {#命名問題的核心語意與責任的混淆}

Handler naming comes down to two things: **meaning** and **clear responsibility**.

- **Meaning**: A name should tell us what the code is for. `handleClick` tells you the function handles a click. `onClick` tells you where to hook into the event.
- **Responsibility**: A name should make it clear what the code is responsible for. When callbacks pass through several layers, inconsistent names add reading overhead and make the event's path harder to follow.

For a function defined in a parent, how do we name the work it performs? For a prop exposed by a child, how do we make the event entry point obvious? Getting these details wrong hurts readability and maintenance.

### **Common Handler Naming Patterns** {#主流的事件處理命名慣例}

The two conventions describe different roles. Use `onXXX` to name the point where an event triggers a callback, and `handleXXX` to name the logic that responds.

1. **`onXXX`: The event entry point**
   - **Where it fits**:
     - **An exposed event interface**: Use `onXXX` for a callback prop the parent can provide, such as `onClick` or `onChange`.
     - **Consistent meaning**: It generally follows HTML event naming, as in `<button onClick={...}>`, making the interface familiar.
   - **What it communicates**:

     > I don't need to know how the supplied function works. I need to know that it follows the interface I defined and when to call it.

2. **`handleXXX`: The handling logic**
   - **Where it fits**:
     - **Internal implementation**: Use `handleXXX` for behavior defined inside a component, such as `handleClick` or `handleSubmit`.
     - **Clear intent**: The name immediately says that the function handles an event.
   - **What it communicates**:

     > I don't need to know which component will use this function. I care about the logic that should run when the event happens.

:::tip
The convention I follow:

- Use `onXXX` where a callback is passed through an interface.
- Use `handleXXX` where the callback's logic is implemented.
:::

Let's make the distinction concrete with two examples.

### **Example 1: A Delete Button in a Table** {#範例-1table-刪除按鈕的事件處理}

Suppose each table row needs a delete button. `onDelete` is the event entry point, and `handleDelete` implements deletion.

1. **The parent defines the deletion logic:**  
   The parent owns the actual operation, so `handleDelete` describes its job.

    ```jsx
    function TableContainer() {
      const handleDelete = (rowId) => {
        console.log(`Deleting row with id: ${rowId}`);
      };
    
      return <Table onDelete={handleDelete} />;
    }
    ```

2. **The child connects the button event:**  
   `Table` sits in the middle and passes the deletion callback to its `columns` configuration. Keeping `onDelete` as the prop name identifies it as the event entry point.

    ```jsx
    function Table({ onDelete }) {
      const columns = [
        {
          key: "action",
          renderElement: (row) => (
            <button onClick={() => onDelete(row.id)}>Delete</button>
          ),
        },
      ];
    
      return <TableRenderer columns={columns} />;
    }
    ```

3. **The final button binding:**  
   In `renderElement`, clicking the button calls `onDelete` through the button's `onClick` handler.

### **Example 2: A Confirmation Dialog** {#範例-2確認對話框的按鈕事件}

A confirmation dialog displays a message and triggers behavior defined by its parent when the user clicks Confirm. Since the event passes through several layers, here's how the naming stays consistent:

1. **The outer component defines the logic:**

   `GrandParent` defines what should happen after the user confirms. The name `handleConfirm` makes that responsibility clear.

    ```jsx
    function GrandParent() {
      const handleConfirm = () => {
        console.log("Form submitted!");
      };
    
      return <Parent onConfirm={handleConfirm} />;
    }
    ```

2. **The parent forwards the event:**

   `Parent` receives `onConfirm` and passes it straight through under the same name. Forwarding the callback is its only job here.

    ```jsx
    function Parent({ onConfirm }) {
      return <Child onConfirm={onConfirm} />;
    }
    ```

3. **The child connects the dialog:**

   `Child` renders the confirmation dialog and passes along `onConfirm`, the callback to run when the user clicks Confirm.

    ```jsx
    function Child({ onConfirm }) {
      return (
        <ConfirmDialog
          message="Are you sure you want to proceed?"
          onConfirm={onConfirm}
        />
      );
    }
    ```

4. **The dialog binds the button:**

   `ConfirmDialog` passes the supplied `onConfirm` callback to the button's `onClick` prop.

    ```jsx
    function ConfirmDialog({ onConfirm, message }) {
      return (
        <div>
          <p>{message}</p>
          <button onClick={onConfirm}>Confirm</button>
        </div>
      );
    }
    ```

<br/>

## **Reference** {#reference}

- [**@stack overflow - What is the right name of event handler? onClick or handleClick? [closed]**](https://stackoverflow.com/questions/60048249/what-is-the-right-name-of-event-handler-onclick-or-handleclick)
- [**How to Handle Events in React – Explained with Code Examples**](https://www.freecodecamp.org/news/how-to-handle-events-in-react-19/)
- [**Responding to Events**](https://react.dev/learn/responding-to-events)
