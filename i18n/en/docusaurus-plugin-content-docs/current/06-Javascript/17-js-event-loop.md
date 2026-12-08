---
title: "Understanding JavaScript’s Event Loop: How Concurrency Works"
sidebar_label: "Event Loop"
description: "Learn how the event loop lets single-threaded JavaScript handle work concurrently."
last_update:
  date: 2023-03-23
keywords:
  - Javascript
  - Event Loop
  - Concurrency
  - Promise
  - Macro Task
  - Micro Task
tags:
  - Javascript
---

## **How JavaScript Runs** {#javascript-的運作方式}

In a browser, JavaScript on the page's **main thread** runs one piece of code at a time. A long-running operation can **block** that thread and leave the whole page unresponsive. The browser provides nonblocking I/O and uses the **event loop** to schedule the work that follows.

### **Single-threaded Execution** {#單線程single-threaded}

On a single thread, the current piece of code has to finish before the next one starts. That makes the order easier to follow. You can still run into a **race condition** when asynchronous operations finish in a different order than you expected.

The downside shows up when the work takes a while. If you make a **synchronous** request to the backend, for example, the main thread is stuck waiting for the response. Nothing else on that thread can run in the meantime.

### **Blocking** {#阻塞blocking}

**Blocking** means a process or thread stops while waiting for an operation and resumes only when it finishes. It can't do other work during that wait. You've probably clicked a button and had a page freeze, with every control becoming unresponsive. That's blocking. A **synchronous network request** blocks JavaScript while the browser sends the request and waits for a response. The user can't interact, and other JavaScript can't run until the response arrives.

Another example is reading a file with **blocking I/O**. Reading a large file from disk blocks the thread until all the data reaches memory, stopping other work and slowing the overall program.

<br/>

## **How Single-threaded JavaScript Achieves Concurrency** {#javascript-單執行緒卻可以並行處理concurrency的祕密}

> For this topic, I strongly recommend [What the Heck Is the Event Loop Anyway? | Philip Roberts | JSConf EU](https://www.youtube.com/watch?v=8aGhZQkoFbQ&ab_channel=JSConf).

The page's main thread can only run one piece of JavaScript at a time, yet the page can still handle work concurrently. You can call `setTimeout` or make an asynchronous request and keep running other code. The browser's **Web APIs** handle the timer or network work, and the **event loop** schedules the corresponding JavaScript callbacks.

The runtime environment provides the event loop. Browsers and Node.js, for example, can implement it differently. Those environments also provide the APIs we use to start asynchronous work from JavaScript.

> The diagram below shows the event-loop components in a JavaScript environment, such as a browser or Node.js.

![event loop](https://res.cloudinary.com/djtoo8orh/image/upload/v1679560181/Docusaurus%20Blog/JS/Event%20Loop/event-loop-in-browser_nil5ob.png)

### **How the Event Loop Works** {#event-loop-的運作方式}

There are four main parts: the call stack, runtime APIs, callback queue, and event loop.

- **Call stack**: A **LIFO (last in, first out)** structure holding JavaScript function calls. A call is pushed when a function starts and popped when it finishes.
- **Runtime APIs** include `document.querySelector`, timers such as `setTimeout`, and `XMLHttpRequest` for AJAX requests. All three are browser **Web APIs**. `document.querySelector` returns its result synchronously. The browser tracks timers and asynchronous network requests, then schedules work when their callbacks are ready to run.
- **Callback queue** is the **FIFO (first in, first out)** queue we use in this simplified model to picture callbacks waiting their turn. Browsers can have several task queues as well as a separate microtask queue.
- **Event loop** ties those pieces together. When the current task finishes, it handles any pending microtasks before picking the next runnable task. If there's nothing to do, it waits for new work.

:::info Loupe
The speaker in [What the Heck Is the Event Loop Anyway? | Philip Roberts | JSConf EU](https://www.youtube.com/watch?v=8aGhZQkoFbQ&ab_channel=JSConf) also built [Loupe](http://latentflip.com/loupe/?code=JC5vbignYnV0dG9uJywgJ2NsaWNrJywgZnVuY3Rpb24gb25DbGljaygpIHsKICAgIHNldFRpbWVvdXQoZnVuY3Rpb24gdGltZXIoKSB7CiAgICAgICAgY29uc29sZS5sb2coJ1lvdSBjbGlja2VkIHRoZSBidXR0b24hJyk7ICAgIAogICAgfSwgMjAwMCk7Cn0pOwoKY29uc29sZS5sb2coIkhpISIpOwoKc2V0VGltZW91dChmdW5jdGlvbiB0aW1lb3V0KCkgewogICAgY29uc29sZS5sb2coIkNsaWNrIHRoZSBidXR0b24hIik7Cn0sIDUwMDApOwoKY29uc29sZS5sb2coIldlbGNvbWUgdG8gbG91cGUuIik7!!!PGJ1dHRvbj5DbGljayBtZSE8L2J1dHRvbj4%3D), an interactive visualization showing where events are in the loop. I highly recommend playing with it!
:::

### **An Asynchronous Example** {#非同步處理範例}

**Example: setTimeout**

```js
console.log('hi');

setTimeout(function () {
  console.log('there');
}, 1000);

console.log('JSConfEU');
// hi
// JSConfEU
// there
```

1. `console.log('hi')` goes onto the call stack, runs, and is removed.
2. `setTimeout` registers a timer with the browser and returns, coming off the stack.
3. `console.log('JSConfEU')` goes onto the stack, runs, and is removed.
4. After the one-second delay, the browser queues a **task**, often called a **macrotask**, to run the timer callback.
5. Once the current JavaScript work and any pending microtasks are done, the event loop can pick that task and run the callback.
6. `console.log('there')` goes onto the stack, runs, and is removed.

```mermaid
sequenceDiagram
    participant Call Stack
    participant Web APIs
    participant Callback Queue

    Call Stack-->>+Call Stack: console.log('hi');
    Call Stack->>+Web APIs: setTimeout
    Call Stack->>+Call Stack: console.log('JSConfEU');
    Web APIs->>-Callback Queue: console.log('there');
    loop Event Loop
        Callback Queue->>+Call Stack: console.log('there');
    end
    Call Stack-->>+Call Stack: console.log('there');

```

<br/>

## **Task Queues: Macrotasks and Microtasks** {#工作佇列task-queue宏任務-macro-task-與微任務-micro-task}

Web APIs often use callbacks to tell us what happened. Think of timers, browser events, and asynchronous `XMLHttpRequest`s. When a callback runs depends on the kind of queue it goes into.

### **What Is a Macrotask?** {#什麼是宏任務macro-task}

The HTML standard calls it a **task**. You'll also see **macrotask**, which makes it easier to distinguish from a microtask. The browser can queue a task to run a timer callback, dispatch a user input event, or report that an asynchronous AJAX request completed. The event loop picks a runnable task, and any JavaScript it calls still runs on its JavaScript thread.

### **What Is a Microtask?** {#什麼是微任務micro-task}

Promise `.then()` callbacks, `MutationObserver` notifications, and callbacks scheduled with `queueMicrotask()` all go through the **microtask queue**. The browser empties that queue before moving on to the next task. In Node.js, `process.nextTick()` uses a separate next-tick queue.

### **Execution Order** {#宏任務-macro-task-與微任務-micro-task的順序}

The browser picks a runnable task. That task might queue microtasks, such as a callback passed to `.then()` on a fulfilled promise. Once the current task is done, the event loop drains the microtask queue before picking the next task. If a microtask adds more microtasks, those run in the same pass.

The simplified flow is:

1. Take a macrotask from its queue and execute it on the stack.
2. Once the stack work finishes, execute pending microtasks in order until the microtask queue is empty.
3. Repeat step 1.

**Let's look at a short example of that order:**

```js
console.log('1');

setTimeout(function() {
  console.log('2');
  Promise.resolve().then(function() {
    console.log('3');
  });
}, 0);

Promise.resolve().then(function() {
  console.log('4');
});

// 1 4 2 3
```

1. The script runs `console.log('1')` and calls `setTimeout` to register a timer. Once the timer is ready, the browser queues a task to run its callback.
2. `Promise.resolve().then()` queues a **microtask** whose callback will print `4`.
3. Once the stack is clear, the event loop checks the microtask queue first, runs the promise handler, and prints `4`.
4. The event loop can now pick the timer task. Its callback prints `2` and calls `Promise.resolve().then()` again, which schedules another **microtask**.
5. After that timer task finishes, the event loop checks the microtask queue again and runs the callback that prints `3`.

<br/>

## **Reference** {#reference}

- [HTML Standard: Event loops](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops)
- [HTML Standard: Timers](https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#timers)
- [Node.js: `queueMicrotask()` and `process.nextTick()`](https://nodejs.org/api/process.html#when-to-use-queuemicrotask-vs-processnexttick)

- [JavaScript For-loop Interview Questions (call stack, web apis, callback queue)](https://www.youtube.com/watch?v=smSZ4spzcrw&t=369s&ab_channel=WeiWei) (@WeiWei Youtube)
- [What the Heck Is the Event Loop Anyway? | Philip Roberts | JSConf EU](https://www.youtube.com/watch?v=8aGhZQkoFbQ&ab_channel=JSConf)
- **[Loupe](http://latentflip.com/loupe/?code=JC5vbignYnV0dG9uJywgJ2NsaWNrJywgZnVuY3Rpb24gb25DbGljaygpIHsKICAgIHNldFRpbWVvdXQoZnVuY3Rpb24gdGltZXIoKSB7CiAgICAgICAgY29uc29sZS5sb2coJ1lvdSBjbGlja2VkIHRoZSBidXR0b24hJyk7ICAgIAogICAgfSwgMjAwMCk7Cn0pOwoKY29uc29sZS5sb2coIkhpISIpOwoKc2V0VGltZW91dChmdW5jdGlvbiB0aW1lb3V0KCkgewogICAgY29uc29sZS5sb2coIkNsaWNrIHRoZSBidXR0b24hIik7Cn0sIDUwMDApOwoKY29uc29sZS5sb2coIldlbGNvbWUgdG8gbG91cGUuIik7!!!PGJ1dHRvbj5DbGljayBtZSE8L2J1dHRvbj4%3D)**
- **[Debounce & Throttle — Things Frontend Developers Should Know, Part 1](https://medium.com/@alexian853/debounce-throttle-%E9%82%A3%E4%BA%9B%E5%89%8D%E7%AB%AF%E9%96%8B%E7%99%BC%E6%87%89%E8%A9%B2%E8%A6%81%E7%9F%A5%E9%81%93%E7%9A%84%E5%B0%8F%E4%BA%8B-%E4%B8%80-76a73a8cbc39)**
- **[[JS] Learn the Event Loop, Stack, Queue, and Concurrency Model of JavaScript in Depth](https://pjchender.dev/javascript/js-event-loop-stack-queue/) (@PJCHENder)**
- **[Javascript : Event Queue & Event Loop](https://vocus.cc/article/62fbb9affd8978000155f039)**
- **[You Know the Event Loop, but How Well Do You Know It?](https://yeefun.github.io/event-loop-in-depth/)**
