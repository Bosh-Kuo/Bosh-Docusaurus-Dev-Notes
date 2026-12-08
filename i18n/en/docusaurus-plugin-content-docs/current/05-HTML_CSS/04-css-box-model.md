---
title: The CSS Box Model
sidebar_label: "[CSS] Box Model"
description: A complete guide to the CSS box model with interactive examples.
last_update:
  date: 2024-11-15
keywords: [CSS, Box Model, Layout, CSS Box Model, box-sizing, margin, padding, border]
tags: [CSS]
---

import {
BoxModelVisualization,
BoxSizingComparison,
MarginCollapseDemo
} from '@site/src/components/ExampleComponents/BoxModel';

## **Box Model Basics** {#box-model-基本概念}

The CSS box model underpins every web layout. It determines how each HTML element's size is calculated and how much space it occupies on the page. Understanding it is one of the first steps toward getting comfortable with CSS layout: it affects how we set widths and heights, arrange elements, and keep them from crowding or overlapping each other.

### **The Parts of the Box Model** {#box-model-的組成}

Think of each HTML element as a rectangular box with four layers, from the inside out:

![The layers of the box model](@site/docs/05-HTML_CSS/assets/box-model-diagram.svg#en)

1. **Content**: The area displaying the actual content, such as text or images.
2. **Padding**: The space between the content and border. The background color extends into this area.
3. **Border**: The line surrounding the padding.
4. **Margin**: The transparent space around the outside of the border.

## **Interactive Box Model Visualization** {#互動式-box-model-視覺化}

Adjust the properties below to see the box model change in real time:

<BoxModelVisualization />

## **Box Model Properties in Detail** {#box-model-屬性詳解}

### **1. Content** {#1-content-內容區域}

The content area is where the element displays its content. Its size is controlled by `width` and `height`.

```css
.box {
  width: 300px;
  height: 200px;
}
```

:::tip[Key Points]

- By default, `width` and `height` set only the content area's size.
- You can use units such as px, %, em, rem, vw, and vh.
- The default is `auto`, which adjusts to the content.

:::

### **2. Padding** {#2-padding-內距}

Padding is the space inside the border, around the element's content. It gives the content breathing room and keeps the layout readable.

```css
/* Same on all four sides */
.box {
  padding: 20px;
}

/* Vertical | horizontal */
.box {
  padding: 10px 20px;
}

/* Top | horizontal | bottom */
.box {
  padding: 10px 20px 30px;
}

/* Top | right | bottom | left (clockwise) */
.box {
  padding: 10px 20px 30px 40px;
}

/* Set each side separately */
.box {
  padding-top: 10px;
  padding-right: 20px;
  padding-bottom: 30px;
  padding-left: 40px;
}
```

:::tip[Key Points]

- Padding cannot be negative.
- Background colors and images extend into the padding area.
- Padding adds to the element's total size in content-box mode.

:::

### **3. Border** {#3-border-邊框}

The border surrounds the padding. You can set its width, style, and color.

```css
/* Shorthand */
.box {
  border: 2px solid #3b82f6;
}

/* Longhand properties */
.box {
  border-width: 2px;
  border-style: solid; /* solid (continuous), dashed, dotted, double (two lines), none (no border) */
  border-color: #3b82f6;
}

/* Set individual sides */
.box {
  border-top: 1px solid red;
  border-right: 2px dashed blue; /* A dashed line */
  border-bottom: 3px dotted green; /* A dotted line */
  border-left: 4px double orange; /* A double line */
}

/* Other styles: groove (3D groove), ridge (3D ridge), inset (recessed), outset (raised) */

/* Rounded corners */
.box {
  border-radius: 8px;
}
```

### **4. Margin** {#4-margin-外距}

Margin is the space between an element and other elements. It is fully transparent and unaffected by the background color.

```css
/* Same on all four sides */
.box {
  margin: 20px;
}

/* Vertical | horizontal */
.box {
  margin: 10px 20px;
}

/* Top | horizontal | bottom */
.box {
  margin: 10px 20px 30px;
}

/* Top | right | bottom | left (clockwise) */
.box {
  margin: 10px 20px 30px 40px;
}

/* Set each side separately */
.box {
  margin-top: 10px;
  margin-right: 20px;
  margin-bottom: 30px;
  margin-left: 40px;
}

/* Center horizontally */
.box {
  margin: 0 auto;
}

/* Negative margin */
.box {
  margin-top: -10px; /* Negative values are allowed */
}
```

:::tip[Key Points]

- Margins can be negative, allowing elements to overlap or shift position.
- `margin: 0 auto` centers a block element horizontally (a width must be set).
- Vertical margins can collapse.

:::

## **Calculating Box Model Dimensions** {#box-model-尺寸計算}

### **The Default Calculation (content-box)** {#預設計算方式-content-box}

With the default `box-sizing: content-box`:

```
Total width = width + padding-left + padding-right + border-left + border-right + margin-left + margin-right
Total height = height + padding-top + padding-bottom + border-top + border-bottom + margin-top + margin-bottom
```

**Example:**

```css
.box {
  width: 300px;
  padding: 20px;
  border: 5px solid black;
  margin: 10px;
}
```

The calculation gives us:

- Content width: 300px
- Box width (excluding margin): 300 + 40 + 10 = **350px**
- Total width (including margin): 350 + 20 = **370px**

### **A Visual Example** {#實際範例圖示}

```
┌──────────────────────────────────────────┐ ← Total width: 370px
│ Margin: 10px                             │
│ ┌────────────────────────────────────┐   │
│ │ Border: 5px                        │   │ ← Box width: 350px
│ │ ┌──────────────────────────────┐   │   │
│ │ │ Padding: 20px                │   │   │
│ │ │ ┌────────────────────────┐   │   │   │
│ │ │ │ Content: 300px         │   │   │   │ ← Content width: 300px
│ │ │ └────────────────────────┘   │   │   │
│ │ └──────────────────────────────┘   │   │
│ └────────────────────────────────────┘   │
└──────────────────────────────────────────┘
```

## **The box-sizing Property** {#box-sizing-屬性}

`box-sizing` changes how `width` and `height` are calculated. It is an important part of working with modern CSS layouts.

### **content-box (Default)** {#content-box-預設值}

```css
.box {
  box-sizing: content-box; /* Default */
  width: 300px;
  padding: 20px;
  border: 5px solid black;
}
/* Actual width = 300 + 40 + 10 = 350px */
```

- `width` and `height` set only the content area.
- Padding and border add to the total size.
- This is CSS's default behavior.

### **border-box (Recommended)** {#border-box-推薦使用}

```css
.box {
  box-sizing: border-box;
  width: 300px;
  padding: 20px;
  border: 5px solid black;
}
/* Actual width = 300px (fixed) */
/* Content width = 300 - 40 - 10 = 250px */
```

- `width` and `height` include content, padding, and border.
- The total size stays fixed, making layouts easier to control.
- This is the usual best practice in modern development.

### **Setting border-box Globally** {#全域設定-border-box}

I recommend setting `box-sizing` globally at the start of a project:

```css
/* Recommended global setting */
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

Or use inheritance:

```css
html {
  box-sizing: border-box;
}

*,
*::before,
*::after {
  box-sizing: inherit;
}
```

### **Interactive Comparison** {#互動式比較}

Compare the two modes directly with this interactive example:

![Comparing box-sizing modes](@site/docs/05-HTML_CSS/assets/box-sizing-comparison.svg#en)

<BoxSizingComparison />

:::tip[The Main Difference]

- `content-box`: `width` covers only the content; padding and border add to the total width.
- `border-box`: `width` already includes content, padding, and border, so the total width stays fixed.
- Use `border-box` by default for more intuitive layout calculations and fewer unexpectedly wide components.

:::

## **Margin Collapse** {#margin-collapse-外距折疊}

Margin collapse is a particular CSS behavior: when two vertical margins meet, they combine into a single margin.

### **When Does It Happen?** {#發生條件}

Margin collapse occurs under these conditions:

1. **Vertical direction**: Only top and bottom margins collapse; left and right margins do not.
2. **Block-level elements**: Only block-level elements are affected.
3. **Adjacent elements**: No border, padding, or content separates them.

### **Collapsing Rules** {#折疊規則}

When two nonnegative margins collapse, the larger one sets the gap:

```
Actual spacing = max(margin-bottom, margin-top)
```

:::tip[Margin Collapse Rules]

- Only vertical (top/bottom) margins between block-level elements collapse. Horizontal margins are unaffected.
- A parent's margins can also collapse with those of its first or last child.
- Separating elements with padding, border, content, or a BFC/Flexbox/Grid prevents collapsing.
- When all the margins are nonnegative, the largest value sets the gap.

:::

**Example:**

```css
.box1 {
  margin-bottom: 40px;
}

.box2 {
  margin-top: 30px;
}

/* Actual spacing = max(40px, 30px) = 40px */
/* Rather than 40px + 30px = 70px */
```

### **Visual Comparison** {#視覺化示意圖}

![How margins collapse](@site/docs/05-HTML_CSS/assets/margin-collapse.svg#en)

### **Three Cases of Margin Collapse** {#三種-margin-collapse-情況}

#### **1. Adjacent Siblings** {#1-相鄰兄弟元素}

```html
<div class="box1">Box 1</div>
<div class="box2">Box 2</div>
```

```css
.box1 {
  margin-bottom: 30px;
}
.box2 {
  margin-top: 20px;
}
/* Actual spacing: 30px (the larger value) */
```

#### **2. Parent and Child** {#2-父子元素}

```html
<div class="parent">
  <div class="child">Child</div>
</div>
```

```css
.parent {
  margin-top: 20px;
}
.child {
  margin-top: 30px;
}
/* The parent's margin-top collapses with the child's margin-top */
/* Actual margin-top: 30px */
```

#### **3. Empty Elements** {#3-空元素}

```html
<div class="empty"></div>
```

```css
.empty {
  margin-top: 20px;
  margin-bottom: 30px;
}
/* If the element has no height, padding, or border */
/* margin-top and margin-bottom collapse */
/* Actual margin: 30px */
```

### **Preventing Margin Collapse** {#如何防止-margin-collapse}

There are several ways to prevent margin collapse:

#### **1. Use Padding or Border** {#1-使用-padding-或-border}

```css
.parent {
  padding-top: 1px; /* or border-top: 1px solid transparent; */
}
```

#### **2. Create a BFC (Block Formatting Context)** {#2-建立-bfc-block-formatting-context}

```css
.parent {
  overflow: hidden; /* or auto */
}

.parent {
  display: flow-root; /* The modern approach */
}

.parent {
  float: left; /* or right */
}

.parent {
  position: absolute; /* or fixed */
}
```

#### **3. Use Flexbox or Grid** {#3-使用-flexbox-或-grid}

```css
.parent {
  display: flex;
  flex-direction: column;
}

.parent {
  display: grid;
}
```

Children of Flexbox and Grid containers do not have collapsing margins.

### **Interactive Demo** {#互動式示範}

<MarginCollapseDemo />

<br/>

## **Reference** {#reference}

- **[MDN - Box Model](https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model)**
- **[MDN - box-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/box-sizing)**
- **[MDN - Mastering Margin Collapsing](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model/Mastering_margin_collapsing)**
- **[CSS Tricks - Box Sizing](https://css-tricks.com/box-sizing/)**
- **[CSS Practice: How the Box Model Works and When to Use Padding or Margin](https://vocus.cc/article/648aad14fd89780001ab7850)**
