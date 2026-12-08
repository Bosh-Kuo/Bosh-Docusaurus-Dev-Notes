---
title: ResizeObserver API
sidebar_label: "ResizeObserver"
description: A practical guide to observing element size changes with ResizeObserver
last_update:
  date: 2025-12-17
keywords: [Web API, JavaScript, ResizeObserver, DOM, responsive design, element size]
tags: [WebAPI]
---

import {
ResizeObserverBasicDemo,
ResizeObserverBoxOptions,
ResponsiveFontDemo
} from '@site/src/components/ExampleComponents/ResizeObserver';

## **Why use ResizeObserver?** {#為什麼需要-resizeobserver}

Before ResizeObserver, these were two common ways to keep track of an element's size:

```javascript
// Option 1: Listen for the window's resize event
window.addEventListener("resize", () => {
  const width = element.offsetWidth;
  // Handle the size change...
});

// Option 2: Poll with a timer
setInterval(() => {
  const width = element.offsetWidth;
  // Handle the size change...
}, 100);
```

Both have drawbacks:

| Approach | Drawback |
| --------------- | ---------------------------------------------------------------------------------------- |
| The `resize` event on `window` | Only fires when the viewport changes size. An element can also resize on its own when content changes, a layout animation runs, or Flexbox or Grid reflows. |
| Polling | Repeated measurements waste CPU and battery, and a change can go unnoticed until the next poll. |

**ResizeObserver** is a browser API that watches **changes to an element's layout dimensions**, whether they come from a window resize, a CSS change, or new content. CSS transforms alone don't change those dimensions.

:::tip[Why ResizeObserver helps]

- **Watch the element directly**. You don't have to infer its size from a window resize.
- **Get batched notifications**. The browser can deliver several size changes in one callback, saving you a separate callback for each one.
- **Catch changes from different sources**. A CSS animation that changes layout, a Flexbox or Grid reflow, and content being added or removed can all resize the element.

:::

<br/>

## **How ResizeObserver works** {#基本概念與運作原理}

The process is pretty straightforward:

![How ResizeObserver works](@site/docs/18-WebAPI/assets/resize-observer-concept.svg)

1. **Create an observer** with `new ResizeObserver(callback)`.
2. **Start observing** an element by calling `observer.observe(element)`.
3. **The observed box changes size**.
4. **The browser calls your callback** with an array of entries for the elements reported in that batch. Each entry is a `ResizeObserverEntry`, which we'll look at in a moment.

### **Basic syntax** {#基本語法}

```javascript
// 1. Create a ResizeObserver and give it a callback
const observer = new ResizeObserver((entries) => {
  // entries is an array of observations from this batch
  // Each entry is a ResizeObserverEntry
  for (const entry of entries) {
    console.log("Element that resized:", entry.target);
    console.log("New content box size:", entry.contentBoxSize);
  }
});

// 2. Start observing the target element
const target = document.querySelector(".my-element");
if (target) observer.observe(target);
// 3. Disconnect when you're done observing
// observer.disconnect();
```

<br/>

## **The ResizeObserver API** {#resizeobserver-api-詳解}

### **Constructor** {#建構函數}

```javascript
new ResizeObserver(callback);
```

This creates a new ResizeObserver instance.

**Callback parameters**

```javascript
function callback(entries, observer) {
  // entries: ResizeObserverEntry[] - entries delivered in this batch
  // observer: ResizeObserver - the observer that invoked the callback
}
```

### **Instance methods** {#實例方法}

| Method | What it does |
| --------------------------- | ------------------ |
| `observe(target, options?)` | Starts observing an element |
| `unobserve(target)` | Stops observing a single element |
| `disconnect()` | Stops observing every element |

**Options for `observe()`**

Pass an optional second argument to `observe()` to choose which box to watch. We'll compare the boxes below.

```javascript
const observer = new ResizeObserver(callback);

// Observe using the default content box
observer.observe(element1);

// Observe the border box instead
observer.observe(element2, { box: "border-box" });

// Stop observing one element when you're done with it
// observer.unobserve(element1);

// Stop observing all elements when you're done
// observer.disconnect();
```

<br/>

## **The ResizeObserverEntry object** {#resizeobserverentry-物件}

The callback receives an array of `ResizeObserverEntry` objects. Each entry describes one observed element and gives you its dimensions:

![Properties of a ResizeObserverEntry](@site/docs/18-WebAPI/assets/resize-observer-entry.svg)

### **Properties** {#屬性說明}

| Property | Type | Description |
| --------------------------- | -------------------- | -------------------------------------------- |
| `target` | Element | The observed element |
| `contentBoxSize` | ResizeObserverSize[] | Content box dimensions, excluding padding and border |
| `borderBoxSize` | ResizeObserverSize[] | Border box dimensions, including padding and border |
| `devicePixelContentBoxSize` | ResizeObserverSize[] | Content box dimensions in device pixels |
| `contentRect` | DOMRectReadOnly | A rectangle for the content box, kept for compatibility with older implementations |

### **The ResizeObserverSize object** {#resizeobserversize-物件}

`contentBoxSize`, `borderBoxSize`, and `devicePixelContentBoxSize` are arrays of `ResizeObserverSize` objects. Each object has two properties:

```javascript
{
  inlineSize: 300,  // Size along the inline axis (width in horizontal writing)
  blockSize: 200    // Size along the block axis (height in horizontal writing)
}
```

:::info[Why inlineSize and blockSize?]

These names work across writing modes. In horizontal writing, `inlineSize` is the width and `blockSize` is the height. In vertical writing, they swap.

:::

### **Example** {#使用範例}

```javascript
const observer = new ResizeObserver((entries) => {
  for (const entry of entries) {
    // Read the content box dimensions (the recommended approach here)
    const { inlineSize, blockSize } = entry.contentBoxSize[0];

    console.log(`Inline size: ${inlineSize}px`);
    console.log(`Block size: ${blockSize}px`);

    // You can also read the border box dimensions
    const borderSize = entry.borderBoxSize[0];
    console.log(`Border box inline size: ${borderSize.inlineSize}px`);
  }
});
```

<br/>

## **Interactive demo: basic usage** {#互動範例基本用法}

Now that we've seen what `contentBoxSize` and `borderBoxSize` measure, drag the bottom-right corner of the box and watch the numbers change.

<ResizeObserverBasicDemo />

<br/>

## **Box options** {#box-選項}

Use `options.box` to tell `observe()` which box to watch. Use one of these calls for each target, depending on what you want to measure:

```javascript
observer.observe(element, { box: "content-box" }); // Default
observer.observe(element, { box: "border-box" });
observer.observe(element, { box: "device-pixel-content-box" });
```

![Comparing the ResizeObserver box options](@site/docs/18-WebAPI/assets/resize-observer-box-options.svg)

### **The three box options** {#三種-box-選項}

| Option | What it measures | When to use it |
| -------------------------- | ------------------------ | ------------------------------- |
| `content-box` | The content area (default) | Most cases |
| `border-box` | The box including padding and border | When padding and border should count toward the size |
| `device-pixel-content-box` | The content area in device pixels | When you need exact device-pixel dimensions, such as for a canvas |

### **Interactive demo: comparing box options** {#互動範例box-選項比較}

<ResizeObserverBoxOptions />

<br/>

## **Practical examples** {#實際應用範例}

### **Responsive font sizing** {#響應式字體大小}

One use is to scale text with the width of its container. The component can respond to the space it actually has, even when the viewport stays the same size.

<ResponsiveFontDemo />

### **How the demo works** {#核心程式碼}

```tsx
import { useEffect, useRef, useState } from "react";

const ResponsiveText = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fontSize, setFontSize] = useState(16);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const width = entry.contentBoxSize[0].inlineSize;
        // Scale from 12px at 200px wide to 32px at 600px wide
        const newSize = Math.round(Math.min(32, Math.max(12, 12 + (width - 200) / 20)));
        setFontSize(newSize);
      }
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef}>
      <p style={{ fontSize }}>Responsive text</p>
    </div>
  );
};
```

### **Other uses** {#其他應用場景}

- **Redraw charts** when their container changes size.
- **Virtualize a list** by using the container height to decide how many items to render.
- **Switch component layouts** based on the available space.
- **Resize a Canvas or WebGL drawing surface** along with its container.

<br/>

## **Things to watch out for** {#注意事項與最佳實踐}

### **1. Avoid resize feedback loops** {#1-避免在回調中觸發無限迴圈}

Changing an observed element's size inside the callback can set up a feedback loop:

```javascript
// ⚠️ This can cause a resize feedback loop
const observer = new ResizeObserver((entries) => {
  for (const entry of entries) {
    // Every notification adds 10px, which triggers another resize
    entry.target.style.width = `${entry.contentBoxSize[0].inlineSize + 10}px`;
  }
});
```

To keep a resize loop from blocking rendering, the browser defers undelivered notifications and reports the error `ResizeObserver loop completed with undelivered notifications`. The updates can still keep repeating across frames.

**How to avoid it**

Observe a container whose size doesn't depend on the change you're making, or check whether the element is already at the intended size before writing. You can also schedule work for the next frame with `requestAnimationFrame`. That moves the work out of the current notification cycle, but a change that keeps growing the element will still loop.

```javascript
// Schedule work for the next animation frame
const observer = new ResizeObserver((entries) => {
  requestAnimationFrame(() => {
    for (const entry of entries) {
      // Respond to the new size without resizing the observed box...
    }
  });
});
```

### **2. Clean up the observer** {#2-記得清理觀察者}

In a framework like React, disconnect the observer when the component unmounts:

```tsx
useEffect(() => {
  const observer = new ResizeObserver(callback);
  observer.observe(element);

  // Cleanup
  return () => observer.disconnect();
}, []);
```

### **3. The observer also reports an initial size** {#3-回調會在初始觀察時立即觸發}

For a rendered element with a nonzero size, the browser normally delivers an initial notification as part of rendering. That gives you the starting dimensions through the same callback, though they're unavailable synchronously from `observe()`.

```javascript
const observer = new ResizeObserver((entries) => {
  console.log("Inline size:", entries[0].contentBoxSize[0].inlineSize);
});

// The callback runs when the browser delivers the initial observation
observer.observe(element);

// Example output: Inline size: 300 (for a 300px-wide horizontal box)
```

### **4. Changes to multiple elements can arrive together** {#4-多個元素變化會批次處理}

If you're watching several elements and they resize together, say after a window resize, the browser can collect their entries and deliver them in one callback.

```javascript
const observer = new ResizeObserver((entries) => {
  // One batch can contain entries for several elements
  console.log(`${entries.length} elements resized`);

  for (const entry of entries) {
    console.log(entry.target.id, entry.contentBoxSize[0].inlineSize);
  }
});

observer.observe(box1); // id="box1"
observer.observe(box2); // id="box2"
observer.observe(box3); // id="box3"

// If a window resize changes all three boxes, a batch might log:
// 3 elements resized
// box1 250
// box2 180
// box3 320
```

Batching cuts down on callback overhead. Code inside the callback can still trigger further layout and observation work.

<br/>

## **Reference**

- **[Resize Observer specification](https://drafts.csswg.org/resize-observer/)**
- **[MDN - ResizeObserver](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserver)**
- **[MDN - ResizeObserverEntry](https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverEntry)**
- **[Web.dev - ResizeObserver](https://web.dev/resize-observer/)**
- **[LogRocket - Using the ResizeObserver API in React for responsive designs](https://blog.logrocket.com/using-resizeobserver-react-responsive-designs/)**
