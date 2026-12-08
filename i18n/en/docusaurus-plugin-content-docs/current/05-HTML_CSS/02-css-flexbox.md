---
title: CSS Flexbox
sidebar_label: "[CSS] Flexbox"
description: A complete guide to CSS Flexbox layout with interactive examples.
last_update:
  date: 2024-11-09
keywords: [CSS, Flexbox, Layout, Flexible Box]
tags: [CSS]
---

import {
FlexboxExample,
FlexItemExample,
AlignSelfExample,
OrderExample
} from '@site/src/components/ExampleComponents/Flexbox';

## **Flexbox Basics** {#flexbox-基本概念}

### **The Main Axis and Cross Axis** {#主軸與交叉軸}

Flexbox layout works along two axes:

- **Main axis**: Defined by `flex-direction`. Flex items are laid out along this axis.
- **Cross axis**: Perpendicular to the main axis.

```
flex-direction: row (default)
┌─────────────────────────────────┐
│  ↓ Cross Axis                   │
│  ┌───┐ ┌───┐ ┌───┐              │
│  │ 1 │ │ 2 │ │ 3 │ → Main Axis  │
│  └───┘ └───┘ └───┘              │
└─────────────────────────────────┘

flex-direction: column
┌─────────────────┐
│  → Cross Axis   │
│  ┌───┐          │
│  │ 1 │ ↓        │
│  └───┘          │
│  ┌───┐ Main     │
│  │ 2 │ Axis     │
│  └───┘          │
│  ┌───┐          │
│  │ 3 │          │
│  └───┘          │
└─────────────────┘
```

### **Containers and Items** {#容器與項目}

- **Flex container**: The parent element with `display: flex` or `display: inline-flex`.
- **Flex items**: The flex container's direct children.

## **Flex Container Properties** {#flex-container-屬性}

### **1. display** {#1-display}

Enable Flexbox layout:

```css
.container {
  display: flex; /* or inline-flex */
}
```

### **2. flex-direction** {#2-flex-direction}

Sets the direction of the main axis, which determines how flex items are laid out:

```css
.container {
  flex-direction: row; /* Default: horizontally, left to right */
  flex-direction: row-reverse; /* Horizontally, right to left */
  flex-direction: column; /* Vertically, top to bottom */
  flex-direction: column-reverse; /* Vertically, bottom to top */
}
```

<FlexboxExample 
  title="flex-direction Example"
  description="See how different flex-direction values change the direction of the items."
  flexDirection="row"
  alignItems="center"
  itemCount={4}
  showControls="flexDirection"
/>

### **3. justify-content** {#3-justify-content}

Sets how flex items align along the main axis:

```css
.container {
  justify-content: flex-start; /* Default: align to the start of the main axis */
  justify-content: flex-end; /* Align to the end of the main axis */
  justify-content: center; /* Center the items */
  justify-content: space-between; /* Flush with both edges, equal space between items */
  justify-content: space-around; /* Equal space on either side of each item */
  justify-content: space-evenly; /* Equal space everywhere */
}
```

:::note[Spacing at a Glance]

```
space-between: [1]────[2]────[3]
space-around:  ──[1]────[2]────[3]──
space-evenly:  ───[1]───[2]───[3]───
```

:::

<FlexboxExample 
  title="justify-content Example"
  description="Adjust justify-content to see how items align along the main axis."
  justifyContent="flex-start"
  alignItems="center"
  itemCount={4}
  showControls="justifyContent"
/>

### **4. align-items** {#4-align-items}

Sets how flex items align along the cross axis:

```css
.container {
  align-items: stretch; /* Default behavior: stretch across the flex line */
  align-items: flex-start; /* Align to the start of the cross axis */
  align-items: flex-end; /* Align to the end of the cross axis */
  align-items: center; /* Center on the cross axis */
  align-items: baseline; /* Align baselines */
}
```

<FlexboxExample 
  title="align-items Example"
  description="Adjust align-items to see how items align along the cross axis."
  alignItems="stretch"
  itemCount={4}
  showControls="alignItems"
/>

### **5. flex-wrap** {#5-flex-wrap}

Controls whether flex items wrap:

```css
.container {
  flex-wrap: nowrap; /* Default: no wrapping */
  flex-wrap: wrap; /* Wrap, with the first line at the top */
  flex-wrap: wrap-reverse; /* Wrap, with the first line at the bottom */
}
```

:::info An Important Distinction
The value of `flex-wrap` determines whether a flex container is **single-line** or **multi-line**:

- `flex-wrap: nowrap` → **Single-line container** (items stay on one line, regardless of how many there are)
- `flex-wrap: wrap` or `wrap-reverse` → **Multi-line container** (even when only one line is visible)

This distinction determines whether `align-content` takes effect. See [MDN - flex-wrap](https://developer.mozilla.org/en-US/docs/Web/CSS/flex-wrap).
:::

<FlexboxExample
  title="flex-wrap Example"
  description="See how flex-wrap handles items when the container is too narrow. Try nowrap and wrap-reverse to compare!"
  flexWrap="wrap"
  gap={30}
  itemCount={12}
  showControls="flexWrap"
/>

### **6. gap (row-gap, column-gap)** {#6-gap-row-gap-column-gap}

Sets the space between flex items:

```css
.container {
  gap: 20px; /* 20px between both rows and columns */
  gap: 20px 10px; /* 20px between rows, 10px between columns */

  /* Or set them separately */
  row-gap: 20px;
  column-gap: 10px;
}
```

<FlexboxExample 
  title="gap Example"
  description="Adjust gap to see how the spacing between items changes."
  gap={30}
  flexWrap="wrap"
  itemCount={8}
  showControls="gap"
/>

### **7. align-content** {#7-align-content}

Sets how lines align and distribute space along the cross axis in a multi-line flex container:

```css
.container {
  flex-wrap: wrap;
  align-content: stretch; /* Default */
  align-content: flex-start;
  align-content: flex-end;
  align-content: center;
  align-content: space-between;
  align-content: space-around;
  align-content: space-evenly;
}
```

:::warning What the Specification Says
As [MDN’s align-content reference](https://developer.mozilla.org/en-US/docs/Web/CSS/align-content) explains, the behavior depends on whether the flex container can wrap:

- ✅ **Multi-line container** (`flex-wrap: wrap` or `wrap-reverse`) → `align-content` **takes effect**
  - A container with `flex-wrap: wrap` is multi-line even if it currently displays only one line.
- ❌ **Single-line container** (`flex-wrap: nowrap`) → `align-content` **has no effect**
  - Use `align-items` for a single-line container.

Check the value of `flex-wrap` to tell whether the container is single-line or multi-line. Counting the visible lines can be misleading.
:::

<FlexboxExample
  title="align-content Example"
  description="Adjust align-content to see how multiple lines align (requires flex-wrap: wrap)."
  flexWrap="wrap"
  alignContent="stretch"
  gap={10}
  itemCount={12}
  showControls="alignContent"
/>

## **Flex Item Properties** {#flex-item-屬性}

### **1. flex-grow** {#1-flex-grow}

Sets a flex item's grow factor. The default is 0 (no growth):

```css
.item {
  flex-grow: 0; /* Default: do not grow */
  flex-grow: 1; /* Grow factor of 1 */
  flex-grow: 2; /* Grow factor of 2 */
}
```

**How it is calculated**: When the container has free space, that space is distributed in proportion to the items' `flex-grow` values.

```
Container width: 600px
Item 1: flex-grow: 1, base width: 100px
Item 2: flex-grow: 2, base width: 100px
Item 3: flex-grow: 1, base width: 100px

Free space: 600 - 300 = 300px
Total grow factors: 1 + 2 + 1 = 4

Item 1 final width: 100 + (300 × 1/4) = 175px
Item 2 final width: 100 + (300 × 2/4) = 250px
Item 3 final width: 100 + (300 × 1/4) = 175px
```

<FlexItemExample 
  title="flex-grow Example"
  description="Adjust each item's flex-grow value to see how free space is distributed. Larger values receive more of the free space."
  showControls="flexGrow"
  initialFlexGrow1={1}
  initialFlexGrow2={2}
  initialFlexGrow3={1}
/>

### **2. flex-shrink** {#2-flex-shrink}

Sets a flex item's shrink factor. The default is 1 (it can shrink):

```css
.item {
  flex-shrink: 1; /* Default: allow shrinking */
  flex-shrink: 0; /* Do not shrink */
  flex-shrink: 2; /* Shrink factor of 2 */
}
```

<FlexItemExample 
  title="flex-shrink Example"
  description="Adjust each item's flex-shrink value to see how it shrinks when space is limited. The container is 500px wide; the three items each need 200px (600px total). A larger flex-shrink value takes on more of the reduction."
  showControls="flexShrink"
  initialFlexShrink1={0}
  initialFlexShrink2={1}
  initialFlexShrink3={3}
  initialFlexBasis1={200}
  initialFlexBasis2={200}
  initialFlexBasis3={200}
  basisUnit="px"
/>

### **3. flex-basis** {#3-flex-basis}

Sets a flex item's initial size. The default is `auto`:

```css
.item {
  flex-basis: auto; /* Default: based on content */
  flex-basis: 200px; /* Fixed initial width */
  flex-basis: 50%; /* Percentage width */
  flex-basis: 0; /* Rely entirely on flex-grow to distribute space */
}
```

<FlexItemExample 
  title="flex-basis Example"
  description="Adjust each item's flex-basis to set its initial size, before any free space is distributed."
  showControls="flexBasis"
  initialFlexBasis1={100}
  initialFlexBasis2={200}
  initialFlexBasis3={150}
  basisUnit="px"
/>

### **4. flex (Shorthand)** {#4-flex-簡寫}

`flex` is shorthand for `flex-grow`, `flex-shrink`, and `flex-basis`:

```css
.item {
  flex: 0 1 auto; /* Default */
  flex: 1; /* Equivalent to flex: 1 1 0% */
  flex: 2; /* Equivalent to flex: 2 1 0% */
  flex: auto; /* Equivalent to flex: 1 1 auto */
  flex: none; /* Equivalent to flex: 0 0 auto */
}
```

:::tip Recommendation
Use the `flex` shorthand rather than setting all three properties separately. It is more concise and less error-prone.
:::

### **5. align-self** {#5-align-self}

Allows an individual flex item to override `align-items`:

```css
.item {
  align-self: auto; /* Default: use the container's align-items value */
  align-self: flex-start;
  align-self: flex-end;
  align-self: center;
  align-self: stretch;
  align-self: baseline;
}
```

<AlignSelfExample 
  title="align-self Example"
  description="Adjust each item's align-self value to give it a different cross-axis alignment. The container uses align-items: stretch by default."
/>

### **6. order** {#6-order}

Sets a flex item's display order. The default is 0:

```css
.item {
  order: 0; /* Default */
  order: 1; /* Place later */
  order: -1; /* Place earlier */
}
```

Lower values appear first. Items with equal values follow their HTML order.

<OrderExample 
  title="order Example"
  description="Adjust each item's order value to change its visual order. Try different numbers, including negative values!"
/>

:::caution Accessibility
`order` changes the visual order without changing DOM order. This can affect keyboard navigation and screen reader users, so use it carefully.
:::

## **Flexbox Playground** {#flexbox-互動遊樂場}

Try adjusting all the Flexbox properties yourself to see how they interact!

<FlexboxExample 
  title="Full Flexbox Playground"
  justifyContent="center"
  alignItems="center"
  alignContent="flex-start"
  flexWrap="nowrap"
  gap={20}
  itemCount={6}
  showControls="all"
/>

## **Flexbox vs Grid** {#flexbox-vs-grid}

| Feature | Flexbox | Grid |
| -------- | ------------------------ | ---------------------- |
| Dimensions | One-dimensional (a row or a column) | Two-dimensional (rows and columns) |
| Good for | Navigation bars, rows of cards, toolbars | Overall page layouts, complex grids |
| Alignment | Flexible item alignment | Precise grid placement |
| Responsive behavior | Automatic wrapping, flexible sizing | Explicit grid areas |

:::tip Choosing a Layout

- Use **Flexbox** when you need to arrange items in one direction.
- Use **Grid** when you need to control rows and columns together.
- You can use both in the same layout!
  :::

## **Reference** {#reference}

- **[MDN - Flexbox](https://developer.mozilla.org/zh-TW/docs/Web/CSS/CSS_Flexible_Box_Layout)**
- **[CSS-Tricks - A Complete Guide to Flexbox](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)**
- **[Flexbox Froggy](https://flexboxfroggy.com/)**
- **[Flexbox Defense](http://www.flexboxdefense.com/)**
