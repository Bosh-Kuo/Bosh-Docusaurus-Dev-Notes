---
title: CSS Grid Layout
sidebar_label: "[CSS] Grid Layout"
description: A complete guide to CSS Grid layout with interactive examples.
last_update:
  date: 2024-11-11
keywords: [CSS, Grid, Layout, Grid Layout]
tags: [CSS]
---

import {
GridExample,
GridItemExample,
GridTemplateAreasExample,
LayoutExample
} from '@site/src/components/ExampleComponents/Grid';

## **Grid Basics** {#grid-基本概念}

### **What Is Grid?** {#什麼是-grid}

CSS Grid is a two-dimensional layout system that handles rows and columns together. Unlike Flexbox's one-dimensional layout, Grid can create complex grid structures, making it a good fit for overall page layouts.

### **Grid Containers and Items** {#grid-容器與項目}

- **Grid container**: The parent element with `display: grid` or `display: inline-grid`.
- **Grid items**: The grid container's direct children.
- **Grid line**: A horizontal or vertical dividing line in the grid.
- **Grid track**: The space between two adjacent grid lines (a row or column).
- **Grid cell**: The smallest unit, enclosed by four grid lines.
- **Grid area**: A rectangular region made up of grid cells.

```
Grid structure:
┌─────────┬─────────┬─────────┐
│ Cell 1  │ Cell 2  │ Cell 3  │ ← Grid Track (Row)
├─────────┼─────────┼─────────┤
│ Cell 4  │ Cell 5  │ Cell 6  │
├─────────┼─────────┼─────────┤
│ Cell 7  │ Cell 8  │ Cell 9  │
└─────────┴─────────┴─────────┘
    ↑         ↑         ↑
Grid Track (Column)
```

<br/>

## **Grid Container Properties** {#grid-container-屬性}

### **1. display** {#1-display}

Enable Grid layout:

```css
.container {
  display: grid; /* or inline-grid */
}
```

### **2. grid-template-columns / grid-template-rows** {#2-grid-template-columns--grid-template-rows}

These two properties form the basis of Grid layout, defining the columns and rows. You can combine different units and functions to build a flexible grid.

```css
.container {
  /* Fixed widths: create three 200px columns */
  grid-template-columns: 200px 200px 200px;
  
  /* fr units (fractions): distribute space proportionally */
  grid-template-columns: 1fr 2fr 1fr; /* Distribute space in a 1:2:1 ratio */
  
  /* Mix fixed and flexible widths */
  grid-template-columns: 200px 1fr 2fr; /* First column: 200px; divide the remaining space 1:2 */
  
  /* repeat(): avoid writing the same pattern repeatedly */
  grid-template-columns: repeat(3, 1fr); /* Equivalent to 1fr 1fr 1fr */
  grid-template-columns: repeat(2, 100px 1fr); /* Equivalent to 100px 1fr 100px 1fr */
  
  /* Responsive grid: fit as many columns as possible */
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  /* auto-fill creates as many columns as possible, each from 200px to 1fr */
  
  /* Define row heights */
  grid-template-rows: 100px auto 100px; /* First row: 100px; second: auto; third: 100px */
  grid-template-rows: repeat(3, 150px); /* Three rows, each 150px */
}
```

:::tip Understanding fr Units
An `fr` unit represents **a fraction of the available space** in the grid container.

**How it is calculated**:
- Subtract fixed widths first (such as px and %).
- Distribute the remaining space in proportion to the fr values.

**Example**: A 1000px-wide container
```css
grid-template-columns: 200px 1fr 2fr;
```
- First column: 200px (fixed)
- Remaining space: 1000px - 200px = 800px
- Second column: 800px × (1/3) ≈ 267px
- Third column: 800px × (2/3) ≈ 533px
:::

:::info The repeat() Function
`repeat()` simplifies repeated grid definitions:

**Syntax**: `repeat(count, track-size)`

**Special keywords**:
- `auto-fill`: Creates as many tracks as possible, retaining empty tracks even when there is no content.
- `auto-fit`: Keeps only the tracks needed and expands the remaining tracks to fill the space.

**Examples**:
```css
/* Basic usage */
repeat(3, 1fr) → 1fr 1fr 1fr

/* A more complex pattern */
repeat(2, 100px 1fr) → 100px 1fr 100px 1fr

/* Responsive */
repeat(auto-fit, minmax(250px, 1fr))
```
:::

<GridExample 
  title="grid-template-columns Example"
  description="Choose different grid-template-columns values to see how the columns change."
  gridTemplateColumns="repeat(3, 1fr)"
  itemCount={9}
  showControls="gridTemplate"
/>

### **3. gap (row-gap, column-gap)** {#3-gap-row-gap-column-gap}

Sets the space between grid items:

```css
.container {
  gap: 20px; /* 20px between both rows and columns */
  gap: 20px 10px; /* 20px between rows, 10px between columns */
  
  /* Or set them separately */
  row-gap: 20px;
  column-gap: 10px;
}
```

<GridExample 
  title="gap Example"
  description="Adjust gap to see how the spacing between grid items changes."
  gridTemplateColumns="repeat(3, 1fr)"
  gap={20}
  itemCount={9}
  showControls="gap"
/>

### **4. justify-items** {#4-justify-items}

Controls the **horizontal alignment** (inline axis) of **all grid items** within their cells. Use `justify-self` to override that alignment for one item.

```css
.container {
  justify-items: stretch; /* Default: stretch to fill the cell's width */
  justify-items: start; /* Align to the left of the cell */
  justify-items: end; /* Align to the right of the cell */
  justify-items: center; /* Center horizontally within the cell */
}
```

:::note How Alignment Works
- **stretch**: Items stretch to fill their cells, provided they have no fixed width.
- **start/end/center**: Items keep their own size and align within their cells.
:::

<GridExample 
  title="justify-items Example"
  description="Adjust justify-items to see how items align horizontally within their cells."
  gridTemplateColumns="repeat(3, 1fr)"
  justifyItems="stretch"
  itemCount={9}
  showControls="justifyItems"
/>

### **5. align-items** {#5-align-items}

Controls the **vertical alignment** (block axis) of **all grid items** within their cells. It works like `justify-items`, but in the vertical direction.

```css
.container {
  align-items: stretch; /* Default: stretch to fill the cell's height */
  align-items: start; /* Align to the top of the cell */
  align-items: end; /* Align to the bottom of the cell */
  align-items: center; /* Center vertically within the cell */
}
```

:::tip justify-items vs align-items
- **justify-items**: Controls **horizontal** (left/right) alignment.
- **align-items**: Controls **vertical** (top/bottom) alignment.
- Both align **items within their cells**, rather than the grid as a whole.
:::

<GridExample 
  title="align-items Example"
  description="Adjust align-items to see how items align vertically within their cells."
  gridTemplateColumns="repeat(3, 1fr)"
  gridTemplateRows="repeat(3, 120px)"
  alignItems="stretch"
  itemCount={9}
  showControls="alignItems"
/>

### **6. justify-content** {#6-justify-content}

Controls the **horizontal alignment** of the **entire grid** within its container. This only takes effect when the **grid's total width is less than the container's width**.

```css
.container {
  justify-content: start; /* Default: align the grid to the container's left */
  justify-content: end; /* Align the grid to the container's right */
  justify-content: center; /* Center the grid horizontally */
  justify-content: stretch; /* Stretch the grid to fill the container */
  justify-content: space-between; /* Flush with both edges, distribute space evenly between tracks */
  justify-content: space-around; /* Equal space on either side of each track */
  justify-content: space-evenly; /* Equal space everywhere */
}
```

:::warning When It Takes Effect
`justify-content` takes effect when:
- The grid tracks use **fixed widths** (such as `100px`).
- The grid's total width is **less than the container's width**.

With `fr` units, the grid automatically fills the container, so this property will have no noticeable effect.
:::

:::info How Space Is Distributed
```
space-between: |[Track1]────[Track2]────[Track3]|
space-around:  |──[Track1]────[Track2]────[Track3]──|
space-evenly:  |───[Track1]───[Track2]───[Track3]───|
```
:::

<GridExample 
  title="justify-content Example"
  description="Adjust justify-content to see how the entire grid aligns horizontally (the grid must be narrower than its container)."
  gridTemplateColumns="repeat(3, 100px)"
  justifyContent="start"
  itemCount={9}
  showControls="justifyContent"
/>

### **7. align-content** {#7-align-content}

Controls the **vertical alignment** of the **entire grid** within its container. Like `justify-content`, it only takes effect when the **grid's total height is less than the container's height**.

```css
.container {
  align-content: start; /* Default: align the grid to the container's top */
  align-content: end; /* Align the grid to the container's bottom */
  align-content: center; /* Center the grid vertically */
  align-content: stretch; /* Stretch the grid to fill the container */
  align-content: space-between; /* Flush with top and bottom, distribute space evenly between tracks */
  align-content: space-around; /* Equal space above and below each track */
  align-content: space-evenly; /* Equal space everywhere */
}
```

:::tip justify-content vs align-content
Here is how these properties differ:

| Property | Aligns | Direction | Takes effect when |
| ------------------- | -------------- | ---- | ------------------- |
| **justify-items** | Items within cells | Horizontal | Always |
| **align-items** | Items within cells | Vertical | Always |
| **justify-content** | The entire grid | Horizontal | Grid width < container width |
| **align-content** | The entire grid | Vertical | Grid height < container height |

**An easy way to remember**:
- **items**: Aligns items **inside their cells**.
- **content**: Aligns the **entire grid** inside the container.
:::

<GridExample 
  title="align-content Example"
  description="Adjust align-content to see how the entire grid aligns vertically."
  gridTemplateColumns="repeat(3, 1fr)"
  gridTemplateRows="repeat(3, 100px)"
  alignContent="start"
  itemCount={9}
  showControls="alignContent"
/>

### **8. grid-template-areas** {#8-grid-template-areas}

Defines a layout with **named grid areas**. This is one of Grid's most useful and intuitive features: the code visually reflects the layout, making it easier to read and maintain.

```css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header header header"   /* Row 1: header spans 3 columns */
    "sidebar main main"      /* Row 2: sidebar spans 1 column, main spans 2 */
    "footer footer footer";  /* Row 3: footer spans 3 columns */
}

/* Assign elements to their areas */
.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.footer { grid-area: footer; }
```

:::tip Use . for Empty Cells
Use `.` to leave a cell empty for a more flexible layout:

```css
grid-template-areas:
  "header header header"
  "sidebar main ."        /* Leave the right side empty */
  "footer footer footer";
```

A run of consecutive dots also marks **one empty cell**. Separate the dots with spaces to mark multiple empty cells:
```css
grid-template-areas:
  "header header header"
  "sidebar main ..."      /* One empty cell, just like "." */
  "footer footer footer";
```
:::

:::info Naming Rules and Constraints
**Naming rules**:
- Area names must be valid CSS identifiers.
- Cells with the same name must form a **rectangle**, not an L shape or disconnected regions.
- Every row must contain the same number of cells.

**Example**:
```css
/* ✅ Valid: header forms a rectangle */
"header header header"
"sidebar main main"

/* ❌ Invalid: header is not rectangular */
"header header sidebar"
"header main main"
```

**Benefits**:
- The layout is easy to see at a glance.
- Layouts are easy to adjust and refactor.
- Areas can be rearranged easily for responsive designs.
:::

<GridTemplateAreasExample 
  title="grid-template-areas Example"
  description="Build common page layouts with named areas. Try the preset template buttons!"
/>

<br/>

## **Grid Item Properties** {#grid-item-屬性}

### **1. grid-column / grid-row** {#1-grid-column--grid-row}

Controls a grid item's **position and size** by specifying the grid lines it spans. These are among the most frequently used item properties in Grid.

```css
.item {
  /* Basic syntax: start line / end line */
  grid-column: 1 / 3;  /* From vertical line 1 to line 3 (spans 2 columns) */
  grid-row: 1 / 2;     /* From horizontal line 1 to line 2 (spans 1 row) */
  
  /* span keyword: start position / number of tracks */
  grid-column: 1 / span 2;  /* Start at line 1 and span 2 columns */
  grid-row: 2 / span 3;     /* Start at line 2 and span 3 rows */
  
  /* Negative numbers count from the end of the explicit grid */
  grid-column: 1 / -1;  /* Span the explicit grid from its first line to its last */
  
  /* Specify only the start to span one track by default */
  grid-column: 2;  /* Equivalent to grid-column: 2 / 3 */
}

/* Longhand properties */
.item {
  grid-column-start: 1;
  grid-column-end: 3;
  grid-row-start: 1;
  grid-row-end: 3;
}
```

:::info Grid Line Numbering
**Positive numbers**: Start at 1, counting left to right and top to bottom.
```
  1    2    3    4
1 ┌────┬────┬────┐
  │    │    │    │
2 ├────┼────┼────┤
  │    │    │    │
3 └────┴────┴────┘
```

**Negative numbers**: Start at -1, counting right to left and bottom to top.
- `-1` is the last line.
- `-2` is the second-to-last line.
- And so on.

**Useful patterns**:
```css
/* Span all columns */
grid-column: 1 / -1;

/* Span the last two columns */
grid-column: -3 / -1;
```
:::

:::tip Why Use span?
`span` can make the code more flexible:

```css
/* Option 1: specify the end line (requires its exact number) */
grid-column: 2 / 5;  /* May need updating if the grid structure changes */

/* Option 2: use span (only requires the number of cells to span) */
grid-column: 2 / span 3;  /* Easier to maintain and understand */
```
:::

<GridItemExample 
  title="grid-column / grid-row Example"
  description="Adjust each item's grid-column and grid-row values to control the columns and rows it spans."
  showControls="all"
/>

### **2. grid-area** {#2-grid-area}

There are two ways to use `grid-area`:

**Option 1: Assign a named area**
```css
.item {
  grid-area: header; /* Matches the name in grid-template-areas */
}
```

**Option 2: Shorthand (row-start / column-start / row-end / column-end)**
```css
.item {
  grid-area: 1 / 1 / 3 / 3; /* Equivalent to */
  /* grid-row-start: 1;
     grid-column-start: 1;
     grid-row-end: 3;
     grid-column-end: 3; */
}
```

### **3. justify-self** {#3-justify-self}

Overrides the container's `justify-items` to set an individual item's horizontal alignment:

```css
.item {
  justify-self: auto; /* Default: use the container's justify-items value */
  justify-self: start;
  justify-self: end;
  justify-self: center;
  justify-self: stretch;
}
```

### **4. align-self** {#4-align-self}

Overrides the container's `align-items` to set an individual item's vertical alignment:

```css
.item {
  align-self: auto; /* Default: use the container's align-items value */
  align-self: start;
  align-self: end;
  align-self: center;
  align-self: stretch;
}
```

<br/>

## **Advanced Grid Techniques** {#grid-進階技巧}

### **1. Responsive Grids: auto-fill vs auto-fit** {#1-響應式網格---auto-fill-vs-auto-fit}

Use `auto-fill` and `auto-fit` to create responsive grids:

```css
/* auto-fill: fit as many columns as possible, including empty ones */
.container {
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
}

/* auto-fit: keep only the columns needed, expanding them to fill the space */
.container {
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}
```

:::tip The Difference
- `auto-fill`: Creates as many tracks as possible, even without content.
- `auto-fit`: Keeps the tracks needed and expands the remaining tracks to fill the space.
:::

<GridExample 
  title="Responsive Grid Example"
  description="Choose repeat(auto-fit, minmax(150px, 1fr)) to create a responsive grid. Resize the browser to see it adapt!"
  gridTemplateColumns="repeat(auto-fit, minmax(150px, 1fr))"
  itemCount={8}
  showControls="gridTemplate"
/>

### **2. The minmax() Function** {#2-minmax-函數}

Defines the minimum and maximum size of a grid track:

```css
.container {
  /* Column width: at least 100px, at most 1fr */
  grid-template-columns: repeat(3, minmax(100px, 1fr));
  
  /* Row height: at least 50px, maximum adjusts to content */
  grid-template-rows: repeat(3, minmax(50px, auto));
}
```

### **3. Named Grid Lines** {#3-命名網格線}

Naming grid lines makes placement more intuitive:

```css
.container {
  grid-template-columns: [start] 1fr [content-start] 2fr [content-end] 1fr [end];
  grid-template-rows: [header-start] auto [header-end main-start] 1fr [main-end footer-start] auto [footer-end];
}

.item {
  grid-column: content-start / content-end;
  grid-row: main-start / main-end;
}
```

### **4. The Implicit Grid** {#4-隱式網格}

Placing an item outside the explicit grid automatically creates an implicit grid:

```css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: repeat(2, 100px);
  
  /* Set the size of implicit rows */
  grid-auto-rows: 150px;
  
  /* Set the size of implicit columns */
  grid-auto-columns: 200px;
  
  /* Set the auto-placement direction */
  grid-auto-flow: row; /* Default: fill by row */
  grid-auto-flow: column; /* Fill by column */
  grid-auto-flow: dense; /* Dense packing: fill gaps */
}
```

<br/>

## **Grid Playground** {#grid-互動遊樂場}

Try adjusting all the Grid properties yourself to see how they interact!

<GridExample 
  title="Full Grid Playground"
  gridTemplateColumns="repeat(3, 1fr)"
  gridTemplateRows="auto"
  justifyItems="stretch"
  alignItems="stretch"
  justifyContent="start"
  alignContent="start"
  gap={20}
  itemCount={9}
  showControls="all"
/>

<br/>

## **Practical Layout Examples** {#實用佈局範例}

### **Holy Grail Layout** {#聖杯佈局holy-grail-layout}

A classic page layout with a header, sidebar, main content, secondary sidebar, and footer:

```css
.container {
  display: grid;
  grid-template-columns: 200px 1fr 200px;
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header header header"
    "sidebar main aside"
    "footer footer footer";
  min-height: 100vh;
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.aside { grid-area: aside; }
.footer { grid-area: footer; }
```

<LayoutExample type="holy-grail" title="Holy Grail Layout" />

### **Card Grid** {#卡片網格佈局}

A responsive card layout that adapts to different screen widths:

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  padding: 1.5rem;
}
```

<LayoutExample type="card-grid" title="Card Grid Layout" />

### **Image Gallery** {#圖片畫廊}

A dynamic image gallery where one in every three items takes up more space:

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  grid-auto-rows: 120px;
  gap: 0.75rem;
}

.gallery-item:nth-child(3n) {
  grid-column: span 2;
  grid-row: span 2;
}
```

<LayoutExample type="gallery" title="Image Gallery Layout" />

<br/>

## **Grid vs Flexbox** {#grid-vs-flexbox}

| Feature | Grid | Flexbox |
| ---------- | ---------------------- | ------------------------ |
| Dimensions | Two-dimensional (rows and columns) | One-dimensional (a row or a column) |
| Good for | Overall page layouts, complex grids | Internal component layouts, navigation bars |
| Alignment | Precise grid placement | Flexible item alignment |
| Starting point | Layout first (define the grid) | Content first (adapt to content) |
| Browser support | Modern browsers | Broader support |

:::tip Choosing a Layout

- Use **Grid** when you need:
  - Two-dimensional layout (control rows and columns together)
  - Complex page structures
  - Precise element placement
  - Overlapping elements

- Use **Flexbox** when you need:
  - One-dimensional layout (a single row or column)
  - Content-driven layout
  - Simple arrangements within a component
  - Broader browser compatibility

- **You can use both!** Grid handles the overall layout; Flexbox handles the inside of components.
:::


<br/>


## **Reference** {#reference}

- **[MDN - CSS Grid Layout](https://developer.mozilla.org/zh-TW/docs/Web/CSS/CSS_Grid_Layout)**
- **[CSS-Tricks - A Complete Guide to Grid](https://css-tricks.com/snippets/css/complete-guide-grid/)**
- **[Grid by Example](https://gridbyexample.com/)**
- **[CSS Grid Garden](https://cssgridgarden.com/)** 
- **[Grid Cheatsheet](https://grid.malven.co/)** 
