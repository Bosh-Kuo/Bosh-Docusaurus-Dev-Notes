---
title: Javascript 的作用域(Scope)
sidebar_label: "作用域(Scope)"
description: 本篇為紀錄 JS 的 Scope 分級用法以及常見錯誤
last_update:
  date: 2023-03-19
keywords:
  - Javascript
  - Scope
  - ES6
tags:
  - Javascript
---


## **什麼是 Scope?**
Scope 是定義變數的可見性或作用域的範圍，它確定了變數在哪裡可以被訪問或使用。在 JavaScript 中，作用域分為`全域作用域(Global Scope)`和`函式作用域(Function Scope)`，以及由 let 和 const 創建的`區塊作用域(Block Scope)`。


<br/>


## **Global Scope**
在這個一般 script 範例中，`message` 宣告在最外層，因此 script 裡的其他函式也能讀到：
```js
var message = "Hello, world!";

function showMessage() {
  console.log(message);
}

showMessage(); // "Hello, world!"
```

`message` 位於這個 script 的全域作用域，因此 `showMessage()` 可以讀取它。


<br/>


## **Function Scope**
在 JavaScript 中，每當定義一個函式時，都會創建一個新的函式作用域。在函式中宣告的變數只能在函式內部使用，不能在函式外部訪問。例如：

```js
function showMessage() {
  var message = "Hello, world!";
  console.log(message);
}

showMessage(); // "Hello, world!"
console.log(message); // ReferenceError: message is not defined
```

在這裡， **message** 變數是在函式中宣告的，它只能在該函式內部使用，如果在函式之外嘗試訪問它，則會出現引用錯誤。


<br/>


## **Block Scope**
在 ES6 中，可以使用 let 和 const 關鍵字來宣告區塊作用域的變數。區塊是指花括號 {} 中的任何程式碼區域，例如 if 語句或 for 循環。這意味著變數的可見範圍僅限於宣告該變數的區塊內。例如：

```js
if (true) {
  let x = 1;
  const y = 2;
  var z = 3;
  console.log(x, y, z); // 1 2 3
}

console.log(x, y, z); // ReferenceError: x is not defined
```

在上述範例中，x 和 y 僅存在於 if 區塊內部，因此在區塊外部無法存取。`var` 不受這個 `if` 區塊的限制，因此在區塊外部仍可存取 `z`。

:::tip
很多人常常搞混 `var` 的變數範圍，以為 `var` 可以在 { } 外存取所以 `var` 是全域變數，在函式裡用 `var` 宣告變數時，它屬於外層函式的作用域，作用域之外的其他函式讀不到它。

:::


<br/>


## **常見的使用錯誤**
### **在未宣告變數時賦值**
```js
function myFunction() {
  x = 1;
  console.log(x);
}

myFunction(); // 1
console.log(x); // 1

```

在上述範例中，變數 `x` 並沒有使用 `var` `let` 或 `const`等方式宣告，因此在非嚴格模式下，賦值會在全域物件上建立一個屬性，其他函式也可能不小心改到它。在嚴格模式下，這行則會拋出 `ReferenceError`。


### **變數提升(Hoisting)**
在這個範例中，`var` 綁定在程式執行到宣告前就已存在，因此還沒被賦值時就讀到的是 `undefined`。這就是這裡的變數提升（hoisting）。
```js
console.log(a); // undefined
var a = 1;
```









<br/>

## **Reference**
- **[JavaScript 進階 - 什麼是閉包？探討 Closure & Scope Chain](https://hackmd.io/@Heidi-Liu/note-js201-closure)**
- **[你懂 JavaScript 嗎？#12 函式範疇與區塊範疇（Function vs Block Scope）](https://www.cythilya.tw/2018/10/19/function-vs-block-scope/)**




