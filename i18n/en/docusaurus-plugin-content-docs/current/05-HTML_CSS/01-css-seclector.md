---
title: CSS Selector Cheat Sheet
sidebar_label: "[CSS] Selector Cheat Sheet"
description: A quick reference to CSS selectors, syntax, and examples.
last_update:
  date: 2023-02-28
keywords:
  - CSS
  - Selector
tags:
  - CSS
---



## **Element Selectors** {#元素選擇器}

| Selector | Syntax | Example | Description |
| --- | --- | --- | --- |
| Element | element | p | Selects all `<p>` elements |
| Class | .class | .example | Selects all elements with the example class |
| ID | #id | #main-heading | Selects the element with the main-heading ID |
| Universal | * | * | Selects all elements |

## **Combining Selectors** {#複合選擇器}

| Selector | Syntax | Example | Description |
| --- | --- | --- | --- |
| Descendant | A B | div p | Selects all `<p>` elements inside a `<div>` |
| Child | A > B | div > p | Selects all `<p>` elements that are direct children of a `<div>` |
| Adjacent sibling | A + B | div + p | Selects a `<p>` immediately after a `<div>` with the same parent |
| General sibling | A ~ B | p ~ ul | Selects any `<ul>` that follows a `<p>` with the same parent |
| Selector list | A, B | div, span | Selects all `<div>` and `<span>` elements |
| Multiple classes | .class1.class2 | .example.warning | Selects elements with both the class1 and class2 classes |
| Element and class | element.class | p.example | Selects `<p>` elements with the example class |

## **Attributes and Attribute Values** {#屬性與屬性值}

| Selector type | Syntax | Example | Description |
| --- | --- | --- | --- |
| Exact match | [attribute=value] | [target=_blank] | Selects elements whose target attribute equals _blank |
| Contains | [attribute*=value] | [title*=flower] | Selects elements whose title attribute contains "flower" |
| Starts with | [attribute^=value] | a[href^="https"] | Selects `<a>` elements whose href starts with "https" |
| Ends with | [attribute$=value] | a[href$=".pdf"] | Selects `<a>` elements whose href ends with ".pdf" |
| Literal attribute value | [attribute=undefined] | a[target=undefined] | Selects `<a>` elements whose target attribute equals the literal string "undefined" |
| Multiple attributes | [attribute1][attribute2] | [target][rel] | Selects elements with both target and rel attributes |

## **Pseudo-classes and Pseudo-elements** {#偽類與偽元素}

| Selector type | Syntax | Example | Description |
| --- | --- | --- | --- |
| Pseudo-class | :link | a:link | Selects unvisited links |
| Pseudo-class | :visited | a:visited | Selects visited links |
| Pseudo-class | :hover | a:hover | Selects the element the pointer is hovering over |
| Pseudo-class | :active | a:active | Selects an element while it is being activated by the user |
| Pseudo-class | :focus | input:focus | Selects an input with keyboard focus |
| Pseudo-class | :not(selector) | :not(p) | Selects all elements except `<p>` elements |
| Pseudo-class | :nth-child(n) | p:nth-child(2) | Selects a `<p>` that is the second child of its parent |
| Pseudo-class | :nth-of-type(n) | p:nth-of-type(2) | Selects the second `<p>` among its parent's `<p>` children |
| Pseudo-class | :first-child | p:first-child | Selects a `<p>` that is its parent's first child |
| Pseudo-class | :last-child | p:last-child | Selects a `<p>` that is its parent's last child |
| Pseudo-class | :nth-last-child(n) | p:nth-last-child(2) | Selects a `<p>` that is its parent's second-to-last child |
| Pseudo-class | :only-child | p:only-child | Selects a `<p>` that is its parent's only child |
| Pseudo-element | ::before | p::before | Inserts content before an element's content |
| Pseudo-element | ::after | p::after | Inserts content after an element's content |
| Pseudo-element | ::first-letter | p::first-letter | Selects the first letter of an element's content |
| Pseudo-element | ::first-line | p::first-line | Selects the first line of an element's content |
| Pseudo-element | ::selection | ::selection | Selects text highlighted by the user |

## **Reference** {#reference}

- **[CSS Selectors](https://developer.mozilla.org/zh-TW/docs/Glossary/CSS_Selector)**
- **[CSS Selector Reference](https://www.w3school.com.cn/cssref/css_selectors.asp)**
- **[[CSS] Selector Table](https://ithelp.ithome.com.tw/articles/10243699)**
