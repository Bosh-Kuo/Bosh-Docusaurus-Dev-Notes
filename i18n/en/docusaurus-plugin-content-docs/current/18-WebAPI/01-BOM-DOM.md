---
title: "JavaScript in the Browser: BOM vs. DOM"
sidebar_label: "BOM & DOM"
description: Why browser JavaScript can work with windows and documents, what the Browser Object Model and Document Object Model each cover, and which APIs differ in Node.js.
last_update:
  date: 2024-05-04
keywords: [WebAPI, Javascript, browser, BOM, DOM]
tags: [WebAPI]
---

## **Introduction** {#前言}

When I was learning JavaScript, I wondered why I could use `window.location` and `document.getElementById()` all the time on the frontend, then couldn't use either when I wrote backend code in Node.js. Maybe you've wondered the same thing. The difference comes down to where the code runs. The browser and Node.js both implement JavaScript as specified by ECMAScript, and each host provides APIs for its own environment.

- In the **browser**, you can change the page, listen for user interactions, and work with the browser window through objects such as `window`, `document`, and `navigator`.
- **Node.js** provides modules like `fs`, `http`, and `path` for tasks such as working with files or running a server. It doesn't provide a browser window or document tree, though some APIs, such as `fetch()`, are available in both environments.

![JavaScript running in a browser](https://res.cloudinary.com/djtoo8orh/image/upload/v1714833655/Docusaurus%20Blog/JS/BOM%20vs.%20DOM/runtime_in_browser_perwq9.jpg)

> Browser runtime diagram from **[The JavaScript Engine and Runtime](https://medium.com/@firatatalay/the-javascript-engine-and-runtime-708a3e56736a)**

![JavaScript running in Node.js](https://res.cloudinary.com/djtoo8orh/image/upload/v1714833654/Docusaurus%20Blog/JS/BOM%20vs.%20DOM/runtime_in_Node_csg3su.jpg)

> Node.js runtime diagram from **[The JavaScript Engine and Runtime](https://medium.com/@firatatalay/the-javascript-engine-and-runtime-708a3e56736a)**

That brings us back to the browser. The APIs for working with the page and window come from the browser itself and generally fall under one of two names.

- **BOM (Browser Object Model)**
- **DOM (Document Object Model)**

<br/>

## **BOM**

```mermaid
graph TD;
    window --> document
    window --> navigator
    window --> location
    window --> screen
    window --> history
    document --> DOM["DOM Tree"]

```

The **Browser Object Model**, or BOM, is a name for APIs that let JavaScript interact with the browser. The main entry point on a page is `window`, which represents the window or tab containing the document. Here are some of the properties and methods you'll see often.

- **[window.navigator](https://developer.mozilla.org/en-US/docs/Web/API/Window/navigator)** exposes information and capabilities from the browser. For example, `navigator.userAgent` describes the user agent, and `navigator.geolocation` can request the user's location with permission.
- **[window.location](https://developer.mozilla.org/en-US/docs/Web/API/Window/location)** lets you inspect the current URL or navigate to another one.
- **[window.origin](https://developer.mozilla.org/en-US/docs/Web/API/Window/origin)** returns the serialized origin. A typical HTTP(S) origin has a scheme, hostname, and port.
- **[window.history](https://developer.mozilla.org/en-US/docs/Web/API/Window/history)** lets you work with the tab's session history.
- **[window.screen](https://developer.mozilla.org/en-US/docs/Web/API/Window/screen)** provides screen information such as width and height.
- **[window.alert](https://developer.mozilla.org/en-US/docs/Web/API/Window/alert)** displays an alert dialog.
- **[window.open](https://developer.mozilla.org/en-US/docs/Web/API/Window/open)** can open a window or tab, subject to the browser's popup rules.
- **[window.close](https://developer.mozilla.org/en-US/docs/Web/API/Window/close)** can close a window that scripts are allowed to close, such as one opened with `window.open()`.
- **[window.scrollTo](https://developer.mozilla.org/en-US/docs/Web/API/Window/scrollTo)** scrolls the window to a given position.
- **[window.setTimeout](https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/setTimeout)** schedules a callback after a delay.
- **[window.setInterval](https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/setInterval)** schedules a callback to repeat at a given interval.
- **[window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)** reads, writes, and removes data stored locally in the browser.
- **[window.sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage)** offers similar storage for the duration of a page session.
- **[window.addEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)** registers an event handler on the window. Documents and elements also expose this method through `EventTarget`.
- **[window.removeEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener)** removes an event handler from its event target.
- **[window.fetch](https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/fetch)** makes asynchronous HTTP requests and is a modern alternative to `XMLHttpRequest`.

These APIs let the page interact with the browser around it. Most modern browsers implement the common APIs, although support and behavior can still vary by feature.

<br/>

## **DOM**

```mermaid
graph TD;
    document --> html
    html --> head
    html --> body
    head --> title
    head --> meta
    body --> h1
    body --> p
    body --> div

```

The **Document Object Model**, or DOM, represents documents such as HTML, XML, and SVG as a tree of nodes. JavaScript can read and change that tree.

### **How the DOM is structured** {#dom-的結構}

- **Nodes** are the basic objects in the DOM. The document, elements, and text are all types of nodes. Attributes also have a node type, but they belong to elements rather than appearing as children in the document tree.
- **Elements** represent the structure of the document. Tags such as `<div>`, `<p>`, and `<a>` give rise to element nodes.
- **Attributes** such as `class`, `id`, and `href` carry extra information about an element.

### **Working with the DOM** {#dom-的操作}

- **Find nodes** using methods such as `getElementById()`, `getElementsByTagName()`, or `querySelector()`.
- **Create or change nodes** using methods such as `createElement()`, `createTextNode()`, `appendChild()`, and `removeChild()`.
- **Handle events** such as clicks, mouse movements, and key presses with `addEventListener()` and `removeEventListener()`.

## **How the BOM and DOM differ** {#bom-與-dom-的區別}

**1. What they're for**

- **BOM.** Work with the browser window and its surroundings, including window dimensions, the URL, history, and timers.
- **DOM.** Inspect and modify a document's structure and content.

**2. What they operate on**

- **BOM.** Browser-level objects such as `window`, `location`, and `history`.
- **DOM.** The document and objects within it, such as elements, text nodes, and attributes. On a web page, `window.document` is the bridge between the two.

**3. How they're standardized**

- **BOM.** An informal umbrella term. Individual APIs are defined in specifications such as the HTML Standard.
- **DOM.** A formal model and set of APIs defined in the WHATWG DOM Standard.

## **Reference**

- **[Rethinking JavaScript, Day 11: JavaScript in the browser](https://ithelp.ithome.com.tw/articles/10191666)**
- **[Differences between Node.js and the Browser](https://nodejs.org/en/learn/getting-started/differences-between-nodejs-and-the-browser#differences-between-nodejs-and-the-browser)**
- [**MDN: Document Object Model (DOM)**](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)
- [**MDN: Window**](https://developer.mozilla.org/en-US/docs/Web/API/Window)
- [**WHATWG DOM Standard**](https://dom.spec.whatwg.org/)
