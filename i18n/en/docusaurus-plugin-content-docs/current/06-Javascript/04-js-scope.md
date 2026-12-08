---
title: Scope in JavaScript
sidebar_label: "Scope"
description: Notes on JavaScript scope categories, how to use them, and common mistakes.
last_update:
  date: 2023-03-19
keywords:
  - Javascript
  - Scope
  - ES6
tags:
  - Javascript
---


## **What Is Scope?** {#什麼是-scope}
Scope determines where a variable is visible and can be accessed. JavaScript has `global scope`, `function scope`, and `block scope`, introduced by let and const.


<br/>


## **Global Scope** {#global-scope}
In this classic script, `message` is declared at the top level, so other functions in the script can read it:
```js
var message = "Hello, world!";

function showMessage() {
  console.log(message);
}

showMessage(); // "Hello, world!"
```

`message` lives in the script’s global scope, so `showMessage()` can read it.


<br/>


## **Function Scope** {#function-scope}
Defining a function creates a new function scope. Variables declared inside it can only be used within that function, not from outside:

```js
function showMessage() {
  var message = "Hello, world!";
  console.log(message);
}

showMessage(); // "Hello, world!"
console.log(message); // ReferenceError: message is not defined
```

Here, **message** is declared inside the function. Accessing it outside the function produces a ReferenceError.


<br/>


## **Block Scope** {#block-scope}
ES6 introduced let and const for block-scoped variables. A block is a region enclosed in braces `{}`, such as an if statement or a for loop. These variables are visible only inside the block where they are declared:

```js
if (true) {
  let x = 1;
  const y = 2;
  var z = 3;
  console.log(x, y, z); // 1 2 3
}

console.log(x, y, z); // ReferenceError: x is not defined
```

`x` and `y` are scoped to the `if` block. `var` has no block scope, so `z` remains accessible after the block.

:::tip
A common misunderstanding is that `var` creates a global variable because it is accessible outside `{ }`. When you declare a `var` inside a function, it belongs to that enclosing function. Other functions outside that scope cannot read it.

:::


<br/>


## **Common Mistakes** {#常見的使用錯誤}
### **Assigning to an Undeclared Variable** {#在未宣告變數時賦值}
```js
function myFunction() {
  x = 1;
  console.log(x);
}

myFunction(); // 1
console.log(x); // 1

```

`x` is not declared with `var`, `let`, or `const`, so in a non-strict script the assignment creates a property on the global object. Other functions can accidentally overwrite it. In strict mode the assignment throws a `ReferenceError`.


### **Hoisting** {#變數提升hoisting}
A `var` binding exists before execution reaches its declaration. If no value has been assigned yet, reading it gives you `undefined`. That is the effect of hoisting in this example.
```js
console.log(a); // undefined
var a = 1;
```









<br/>

## **Reference** {#reference}
- **[Advanced JavaScript: Closures and the Scope Chain](https://hackmd.io/@Heidi-Liu/note-js201-closure)**
- **[Do You Know JavaScript? #12 Function vs Block Scope](https://www.cythilya.tw/2018/10/19/function-vs-block-scope/)**




