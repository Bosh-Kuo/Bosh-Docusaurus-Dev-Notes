---
title: CSS Scroll Boundaries and Element Dimensions
sidebar_label: "[CSS] Scroll Boundaries"
description: Understand client, scroll, and offset measurements, scroll chaining, and scroll-padding through diagrams and interactive examples.
last_update:
  date: 2025-11-18
keywords:
  [
    HTML,
    CSS,
    Scroll,
    clientHeight,
    scrollHeight,
    overscroll-behavior,
    scroll-padding,
  ]
tags: [CSS]
---

import {
OverscrollBoundaryDemo,
ElementBoundaryVisualizer,
LazyLoadInfiniteListDemo,
ScrollPaddingDemo,
ScrollSnapDemo,
} from '@site/src/components/ExampleComponents/Scroll';

## **Element Dimensions: client / scroll / offset** {#元素尺寸client--scroll--offset}

When the browser renders a DOM box, it exposes three common sets of measurements: `client*`, `scroll*`, and `offset*`. Each measures from a different set of boundaries.

![Overview of element dimensions](@site/docs/05-HTML_CSS/assets/element-dimensions-overview.svg)

### **clientWidth / clientHeight** {#clientwidth--clientheight}

![clientWidth and clientHeight](@site/docs/05-HTML_CSS/assets/element-client-dimensions.svg#en)

`clientWidth` and `clientHeight` measure the visible content area: **content + padding**, excluding borders and scrollbars.

### **offsetWidth / offsetHeight** {#offsetwidth--offsetheight}

![offsetWidth and offsetHeight](@site/docs/05-HTML_CSS/assets/element-offset-dimensions.svg#en)

`offsetWidth` / `offsetHeight` include **content + padding + border + scrollbar**. They measure the space the element occupies, excluding margin.

### **scrollWidth / scrollHeight** {#scrollwidth--scrollheight}

![scrollWidth and scrollHeight](@site/docs/05-HTML_CSS/assets/element-scroll-dimensions.svg#en)

`scrollWidth` / `scrollHeight` measure the full extent of the content, including anything clipped outside the visible area. When `scrollHeight > clientHeight`, the list can scroll.

### **Interactive Example: Element Boundary Inspector** {#互動範例元素邊界觀察器}

<ElementBoundaryVisualizer />

Choose a scenario and scroll inside the box. The client / scroll / offset measurements on the right update in real time. Here is what to look for in each scenario:

1. **Fixed height**: The client and scroll dimensions are similar, leaving little room to scroll.
2. **Overflowing content**: scrollHeight is much larger than clientHeight. Scroll to see how scrollTop increases.
3. **Thick borders**: Borders and padding make the offset measurements larger than the client measurements.

Match each readout to its layer in the diagram to get a feel for what these measurements actually count.

<br/>

## **Relative Element Positions: client / scroll / offset** {#元素相對位置client--scroll--offset}

### **clientLeft / clientTop** {#clientleft--clienttop}

![clientLeft and clientTop](@site/docs/05-HTML_CSS/assets/element-client-position.svg#en)

`clientLeft` / `clientTop` describe the inset from the element's left/top edge to its inner area. In most cases, this equals the border thickness (with the scrollbar width also contributing). These values are useful when positioning a tooltip or caret and you need the precise starting point of the content.

### **offsetLeft / offsetTop** {#offsetleft--offsettop}

![offsetLeft and offsetTop](@site/docs/05-HTML_CSS/assets/element-offset-position.svg#en)

`offsetLeft` / `offsetTop` measure an element's position relative to its `offsetParent`, the coordinate system used for CSS positioning (`position`). In practice, the offsetParent is usually the nearest positioned ancestor (`position: relative/absolute/fixed`).

- With no positioned ancestor, offsetParent falls back to `body`.
- Because borders are included, these measurements can align overlays and draggable objects more closely with their visual positions than `getBoundingClientRect()`.

### **scrollLeft / scrollTop** {#scrollleft--scrolltop}

![scrollLeft and scrollTop](@site/docs/05-HTML_CSS/assets/element-scroll-position.svg#en)

`scrollTop` / `scrollLeft` record how far the content has scrolled. A value of 0 means it has not scrolled. For a typical vertical list, `scrollTop` tops out at about `scrollHeight - clientHeight`. We can assign `element.scrollTop = 200` to scroll directly, or listen for `scroll` events and use Intersection Observer or `requestAnimationFrame()` to drive animations.

:::tip[How the Measurements Relate]

- `client* ≤ offset*`, because offset includes borders and scrollbars.
- Without overflowing content, `scroll* = client*`.
- Scrolling changes `scrollTop` / `scrollLeft`, not the client / offset / scroll dimensions.

:::

<br/>

## **Scroll Chaining and overscroll-behavior: What Happens at the Boundary** {#scroll-chaining-與-overscroll-behavior邊界碰撞時的外溢效果}

![Scroll chaining vs overscroll-behavior: contain](@site/docs/05-HTML_CSS/assets/overscroll-boundary.svg#en)

By default, when an inner container's scrollport reaches its boundary, wheel or gesture input passes along the scroll chain to its ancestors, causing the outer container to scroll too. CSS `overscroll-behavior` offers three strategies:

- `auto` (default): Scrolling can carry over to the parent.
- `contain`: Keeps the bounce effect but prevents scrolling from passing to the parent.
- `none`: Prevents overscroll effects entirely, including browser pull-to-refresh.

This often comes up in modals, sidebars, and map viewers. Users reach the end of an inner list and keep swiping, accidentally moving the page behind it. The Chrome DevRel [guide](https://developer.chrome.com/blog/overscroll-behavior/) recommends trying `contain` first and using `none` only when you need it.

### **Interactive Example: Overscroll Boundary Demo** {#互動範例overscroll-boundary-demo}

<OverscrollBoundaryDemo />

The left panel uses the default `auto`: keep scrolling after the inner content reaches the bottom, and the outer "page" moves too. The right panel uses `contain`, keeping the scroll inside the inner container so the outer page stays still.

<br/>

## **scroll-padding: Leave Room Around Scrolled Content** {#scroll-padding為滾動容器的內容設置一個緩衝區}

`scroll-padding` reserves space inside a scroll container. Combined with `scrollIntoView()` or scroll snapping, it keeps the destination from sitting right against the container's edge.

With `scrollIntoView()` or anchor navigation, the target normally aligns directly with the container's edge. That can make content hard to read beneath a fixed header or when the design needs some breathing room. Set `scroll-padding` on the scroll container to leave that space when scrolling stops.

### **Interactive Example: Scroll Padding Demo** {#互動範例scroll-padding-demo}

<ScrollPaddingDemo />

### **Core Code** {#核心程式碼}

Set `scroll-padding` on the scroll container:

```css
.scrollContainer {
  height: 300px;
  overflow-y: auto;
  scroll-padding: 2rem; /* Leave 2rem of space when scrolling */
}
```

Use it with `scrollIntoView()`:

```tsx
const scrollToSection = (
  containerRef: React.RefObject<HTMLDivElement>,
  sectionId: string
) => {
  const container = containerRef.current;
  if (!container) return;

  const section = container.querySelector(`#${sectionId}`);
  if (section) {
    section.scrollIntoView({
      behavior: "smooth", // Scroll smoothly
      block: "start", // Align with the start of the container
    });
  }
};
```

**Key points:**

- Set `scroll-padding` on the **scroll container**, rather than its items.
- Each side can be set independently: `scroll-padding-top`, `scroll-padding-right`, `scroll-padding-bottom`, `scroll-padding-left`.
- It is especially useful for keeping content clear of fixed headers and navigation bars.
- With `scrollIntoView({ block: 'start' })`, the target stops at the `scroll-padding` distance from the container's top.

<br/>

## **scroll-snap: Snap to Specific Positions** {#scroll-snap自動吸附至特定位置}

`scroll-snap-type` / `scroll-snap-align` define the direction, mode, and alignment of scroll snapping. Once the CSS is configured, scrolling can stop automatically at card boundaries.

Scroll Snap lets a scroll container snap to particular positions, as commonly seen in carousels, card lists, and full-screen paged layouts. CSS handles the snapping without JavaScript.

### **Interactive Example: Scroll Snap Demo** {#互動範例scroll-snap-demo}

<ScrollSnapDemo />

### **Core Code** {#核心程式碼-1}

Set `scroll-snap-type` on the scroll container:

```css
.scrollContainer {
  display: flex;
  overflow-x: auto;
  /* 
   * scroll-snap-type: [direction] [mode]
   * Direction: x (horizontal) | y (vertical) | both
   * Mode:
   *   - mandatory: always stop at a snap point when scrolling ends
   *   - proximity: snap only near a snap point; users can stop elsewhere
   *   - none: disable snapping
   */
  scroll-snap-type: x mandatory;
}
```

Set `scroll-snap-align` on each scroll item:

```css
.card {
  flex: 0 0 280px;
  /*
   * scroll-snap-align: [alignment]
   * - start: align the item's start edge with the container's start edge
   * - center: align the item's center with the container's center
   * - end: align the item's end edge with the container's end edge
   */
  scroll-snap-align: start;
}
```

**Key points:**

- Set `scroll-snap-type` on the **scroll container** and `scroll-snap-align` on the **scroll items**.
- `mandatory` enforces snapping, useful when precise alignment matters, as in carousels.
- `proximity` is more relaxed, making it suitable for long lists and browsing content.
- **In this example**, the cards (280px) are nearly as wide as the container, so the difference between `mandatory` and `proximity` is subtle. In practice, with smaller or more numerous items, `proximity` allows users to stop between snap points, while `mandatory` forces alignment with the nearest one.
- Combine it with `scroll-padding` to offset the snap position.

<br/>

## **Intersection Observer API** {#intersection-observer-api}

Intersection Observer lets us detect when an element enters a particular visible region without constantly handling `scroll` events. For lazy loading or infinite scrolling, place a sentinel at the end of the list to load the next batch as the user approaches the bottom.

### **Understanding threshold** {#理解-threshold-參數}

`threshold` determines how much of the target must be visible to trigger the callback. Values range from 0.0 to 1.0:

- `threshold: 0` → Trigger as soon as the target enters the viewport, even by 1px.
- `threshold: 0.5` → Trigger when 50% of the target is visible.
- `threshold: 0.6` → Trigger when 60% of the target is visible.
- `threshold: 1.0` → Trigger when the entire target is visible.

You can also provide an array of thresholds. The callback runs each time a threshold is crossed:

```javascript
threshold: [0, 0.25, 0.5, 0.75, 1.0];
```

![Visualizing Intersection Observer thresholds](@site/docs/05-HTML_CSS/assets/intersection-threshold.svg#en)

### **Interactive Example: Lazy Loading / Infinite Scrolling** {#互動範例lazy-loading無限滾輪}

<LazyLoadInfiniteListDemo />

How it works:

1. Use `IntersectionObserver` to observe a sentinel at the end of the list, with the list element itself as `root`. With a `threshold` of `0.6`, the observer reports when the sentinel crosses 60% visibility within that root.
2. When the observer fires, call `loadMore()` to append the next batch and update the batch count. The demo uses `setTimeout` to simulate API latency; to connect a backend, replace that section with `await fetch(...)` and a state update.
3. The `hasMore` flag controls whether observation should continue. Stop observing once all data has loaded to avoid triggering indefinitely.

Core code (inside a React component):

```tsx
const listRef = useRef<HTMLDivElement | null>(null);
const sentinelRef = useRef<HTMLDivElement | null>(null);

const loadMore = useCallback(() => {
  if (!hasMore || isLoading) return; // Skip if everything is loaded or a request is in progress
  setIsLoading(true);

  // Simulate API latency with setTimeout; replace with fetch/axios for a backend
  setTimeout(() => {
    setItems((prev) => [...prev, ...createBatch(batchIndex)]);
    setBatchIndex((prev) => prev + 1);
    setHasMore(batchIndex + 1 <= MAX_BATCH);
    setIsLoading(false);
  }, 600);
}, [batchIndex, hasMore, isLoading]);

useEffect(() => {
  const root = listRef.current;
  const sentinel = sentinelRef.current;
  if (!root || !sentinel) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        loadMore(); // Sentinel enters the view → append a batch
      }
    },
    {
      root, // Use the list itself as the observation viewport
      threshold: 0.6, // Notify when the sentinel crosses 60% visibility
    }
  );

  observer.observe(sentinel);
  return () => observer.disconnect(); // Clean up on unmount
}, [loadMore]);
```

Try scrolling to the bottom or clicking **Load manually**. Watch the counters above and the sentinel's status change. This works well with scroll boundaries: load more only when the user actually approaches the content boundary, rather than rendering too many items at once.

## **Reference** {#reference}

- **[Element size and scrolling（shubo.io）](https://www.shubo.io/element-size-scrolling/)**
- **[Size and scroll (javascript.info)](https://javascript.info/size-and-scroll)**
- **[Overscroll behavior（Chrome Developers）](https://developer.chrome.com/blog/overscroll-behavior/)**
- **[CSS Scroll Snap（MDN）](https://developer.mozilla.org/docs/Web/CSS/CSS_scroll_snap)**
