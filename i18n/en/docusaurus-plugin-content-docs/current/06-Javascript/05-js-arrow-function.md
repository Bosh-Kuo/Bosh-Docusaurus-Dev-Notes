---
title: Arrow Functions
sidebar_label: "Arrow Functions"
description: Notes on using arrow functions and avoiding common mistakes.
last_update:
  date: 2023-03-19
keywords:
  - Javascript
  - Arrow Function
  - ES6
tags:
  - Javascript
---


Arrow functions were introduced in ES6 as a concise way to define functions.

## **Basic Syntax** {#基本語法}

The basic forms are:

```jsx
// An arrow function with no parameters
const func1 = () => {
  // Function body
}

// An arrow function with one parameter
const func2 = x => {
  // Function body
}

// An arrow function with multiple parameters
const func3 = (x, y) => {
  // Function body
}
```

## **Features** {#特點}

### **1. Concise Syntax** {#1-簡潔}

Arrow functions let us define functions more concisely, without the `function` keyword or braces.

### **2. Implicit Return** {#2-隱式返回值}

When the function body is a single expression, omit the braces and `return` to return the expression’s result automatically.

```jsx
// A traditional function
function add(x, y) {
  return x + y;
}

// An arrow function
const add = (x, y) => x + y;
```

### **3. Lexically Bound `this`** {#3-靜態綁定-this}

An arrow function gets its this value from the scope where it is defined. Unlike a traditional function, its this does not change with the way it is called.

```jsx
const person = {
  name: 'Alice',
  age: 20,
  sayHi: function () {
    console.log(`Hi, my name is ${this.name}.`);
  },
  sayHiArrow: () => {
    console.log(`Hi, my name is ${this.name}.`);
  },
};
person.sayHi(); // Hi, my name is Alice.
person.sayHiArrow(); // Uses window.name (usually an empty string)
```
In a classic browser script, `sayHiArrow` gets `this` from the surrounding scope, which is the global object here. It reads the global object's `name` property instead of `person.name`.

## **Points to Keep in Mind** {#注意事項}

Besides **this**, there are a few other limitations:

1. Arrow functions cannot be used as **constructors**. Calling one with `new` throws an error.
2. Arrow functions cannot use `call`, `apply`, or `bind` to change this. They have no this of their own, so the rebinding performed by these methods has no effect.
3. Arrow functions have no `arguments` object of their own. They can use an enclosing regular function's `arguments` object, where one exists. Use a rest parameter to collect arguments passed to the arrow function itself.
4. An arrow function has no generator form, so its body cannot use a `yield` expression.

## **Common Misuses of Arrow Functions** {#箭頭函數常見的誤用}

Most mistakes come from misunderstanding `this`. Here are some common examples.

### **1. When `this` Needs to Refer to the Object Itself** {#1-將箭頭函數用在需要-this-指向物件本身的場景}

```jsx
const obj = {
  name: "John",
  greet: () => console.log(`Hello, ${this.name}!`)
}

obj.greet(); // Uses window.name instead of obj.name
```

Use a traditional function so `this` refers to the object:

```jsx
const obj = {
  name: "John",
  greet() {
    console.log(`Hello, ${this.name}!`);
  }
}

obj.greet(); // Hello, John!
```

### **2. Event Listeners That Need Their Own `this`** {#2-將箭頭函數用在需要繫結到-this-的事件監聽器上}
Suppose we want to display a button's text when the user clicks it.
```js
const button = document.querySelector('button');

// this refers to Window when the function is created
const arrowfn = () => {
  console.log(this.textContent); 
};

// this still refers to Window at execution time, so this.textContent is undefined
button.addEventListener('click', arrowfn);
```
An arrow function's `this` is lexical and does not change with the calling context. This example assumes a classic browser script. The arrow function captures the surrounding `this`, so it still refers to `window` when the event fires.



```js
const button = document.querySelector('button');

const fn = function(){
  console.log(this.textContent);
};
// At execution time, this refers to the HTMLButtonElement, giving access to the button text
button.addEventListener('click', fn);
```

`addEventListener()` registers the callback for a later event. When the listener runs, a regular function gets the button as `this`. The arrow function keeps the `this` from where it was defined.





### **3. When `this` Needs to Be Bound Dynamically** {#3-將箭頭函數用在需要動態繫結-this-的場景}

An arrow function's `this` is lexical, so `call`, `apply`, and `bind` cannot rebind it.

```jsx
const obj1 = {
  name: "John",
  greet: () => console.log(`Hello, ${this.name}!`)
}

const obj2 = {
  name: "Mary"
}

obj1.greet.call(obj2); // Still uses window.name in a classic browser script
```

Use a traditional function, then bind `this` dynamically with `call`, `apply`, or `bind`:

```jsx
const obj1 = {
  name: "John",
  greet: function() {
    console.log(`Hello, ${this.name}!`);
  }
}

const obj2 = {
  name: "Mary"
}

obj1.greet.call(obj2); // Hello, Mary!
```


### **4. Accessing Object Properties Through `this` in an Arrow Method** {#4-在物件中以箭頭函數定義成員函數時使用-this-呼叫物件成員變數}
```js
globalThis.s = 21;

const obj = {
  s: 42,
  m: () => console.log(this.s)
};

obj.m() // 21
```

You can think of this as creating the arrow function in the surrounding scope and then assigning it to `obj.m`. In this classic browser script, `this` still refers to `window`:

```js
globalThis.s = 21;
globalThis.m = () => console.log(this.s);

const obj = {
  s: 42,
  m: globalThis.m
};

obj.m() // 21
```






## **Reference** {#reference}

- **[Arrow Functions](https://es6.ruanyifeng.com/#docs/function#%E7%AE%AD%E5%A4%B4%E5%87%BD%E6%95%B0) (@[Introduction to ECMAScript 6](https://es6.ruanyifeng.com/))**
- **[[JS] Arrow Functions and Their Effect on this](https://pjchender.dev/javascript/js-arrow-function/) (@PJCHENder)**
