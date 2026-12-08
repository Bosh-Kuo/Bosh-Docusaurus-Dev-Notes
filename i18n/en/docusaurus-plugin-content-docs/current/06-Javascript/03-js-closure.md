---
title: Understanding JavaScript Closures
sidebar_label: "Closures"
description: Notes on closures, their benefits and limitations, implementation patterns, and practical uses, with examples and points to watch for.
last_update:
  date: 2023-03-19
keywords:
  - Javascript
  - Closure
tags:
  - Javascript
---


Closures are an important JavaScript concept, and one of the trickier ones to understand. These notes cover what they are, their benefits and limitations, common patterns, and how closures compare across programming languages. I hope the examples make closures easier to recognize and use in your own code.

## **What Is a Closure?** {#什麼是閉包}
A closure combines a function with the environment containing the outer variables it references. Think of the function as carrying access to those outer variables with it. Here's a simple example:

```js
function outer() {
  const outerVar = 'Hello';  // A variable used by the function we want to run

  // The function we want to run
  function inner() {
    const innerVar = 'World';
    console.log(`${outerVar} ${innerVar}`);
  }

  return inner;  // Return the inner function
}

const fn = outer();
fn(); // output: "Hello World"

```

:::tip
**When a function returns another function, a closure is usually involved.**
:::


<br/>


## **Benefits and Uses of Closures** {#閉包的優點和應用}
Closures can preserve state, provide private variables and methods, implement currying, and defer computation.

### **Preserving State** {#保存狀態}
A closure can remember its previous state between calls. This is useful for **counters, caches**, and similar tasks.

Here's a counter:
```js
function counter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const fn = counter();
fn();  //output: "1"
fn();  //output: "2"
fn();  //output: "3"
```

The `counter` function returns a closure that keeps track of `count`. Each time we call `fn()`, it adds 1 and logs the result. **The closure keeps the count between calls**, so the number keeps going up.


### **Private Variables and Methods** {#實現私有變數和方法}
Closures can provide private variables and methods because names inside the closure can be accessed there, but not from outside it.

For example:

```js
function createPerson(name) {
  let age = 0;

  function grow() {
    age++;
  }

  function getAge() {
    return age;
  }

  return {
    getName: function () {
      return name;
    },
    getAge: getAge,
    grow: grow,
  };
}

const person = createPerson('John');
person.grow();
console.log(`${person.getName()} is ${person.getAge()} years old.`);

```

`createPerson` returns three methods. `getName` reads `name`, `getAge` reads `age`, and `grow` increments `age`. Code outside the closure can call the methods on `person`, but it can only reach the private `age` binding through them.


### **Currying Functions** {#實現函式柯里化-currying}
Closures can implement **currying**: converting a function with several parameters into a sequence of functions that each take one parameter. Each returns another function until the final call produces the result. The idea is to **accept some arguments early and defer execution rather than returning the result immediately.**

Here's an implementation:
```js
function add(a, b, c) {
  return a + b + c;
}

function curry(fn) {
  const len = fn.length;
  let args = [];

  return function curryFn(...curryArgs) {
    args = [...args, ...curryArgs];

    if (args.length >= len) {
      const result = fn.apply(this, args);
      args = [];
      return result;
    } else {
      return curryFn;
    }
  };
}

const curriedAdd = curry(add);
console.log(curriedAdd(1)(2)(3)); // output: 6
console.log(curriedAdd(1, 2)(3)); // output: 6
console.log(curriedAdd(1, 2, 3)); // output: 6
```
add takes three arguments and returns their sum. curry accepts a function fn and returns `curryFn`. `curryFn` accepts `curryArgs` and appends them to **args**. Once **args** contains at least fn's expected number of arguments, len, it calls fn and returns the result. Otherwise, it returns `curryFn`. This turns a function accepting multiple arguments into a sequence of single-argument calls.

The closure preserves args and curryFn, so curryFn can keep accumulating arguments until the final call returns a result.


<br/>

## **Drawbacks and Limitations** {#閉包的缺點和限制}
Closures are useful, but there are a few costs and limitations to keep in mind.

**1. Memory usage:**
A closure retains the outer function's environment, which uses additional memory. Keeping many variables in a closure can increase memory consumption and affect performance.

**2. Memory leaks:**
Variables remain in memory until the closure is destroyed. Careless use can therefore cause memory leaks and hurt application performance.

**3. Passing arguments:**
A closure captures bindings from where the function was created. If the value of a captured variable changes, the function reads its current value the next time it runs. Keep that in mind when closing over a variable that can change.


<br/>


## **Implementation Patterns and Tips** {#閉包的實現方式和技巧}
There are several ways to use closures. Here are some common patterns.

### **Define the Function to Run Inside Another Function** {#在函數內部定義真正要運行的執行函數}
Defining an inner function is the simplest closure pattern. It encapsulates variables and preserves their values between calls.
```js
function outer() {
  var count = 0;
  function inner() {
    count++;
    console.log(count);
  }
  return inner;
}
var counter = outer();
counter(); // 1
counter(); // 2
counter(); // 3
```


### **Event Callbacks** {#綁定事件的-callback-function}
Sometimes we want each button to produce a different result based on its contents. This example uses closures to create three callbacks from **the same function definition**, each with a different value to log:


```html
<button id="first">First</button>
<button id="second">Second</button>
<button id="third">Third</button>
```

```js
// Create a closure to store data for this function
function saveButtonName(buttonName) {
  // buttonName is stored in the closure
  var buttonName = buttonName;
  return function () {
    console.log(buttonName);
  };
}

var buttons = document.getElementsByTagName('button');
for (var i = 0; i < buttons.length; i++) {
  var buttonName = buttons[i].innerHTML;
  buttons[i].addEventListener('click', saveButtonName(buttonName));
}
```

Alongside preserving **buttonName** in a closure, we can declare it with `let buttonName` to keep it inside `{ }` and avoid exposing it in the global environment.





### **Using an IIFE** {#使用-iife}
An `IIFE (Immediately Invoked Function Expression)` is a common JavaScript pattern for executing a function immediately, without a separate call. It often wraps private variables or functions to keep them out of the global namespace.

An IIFE can create a closure containing private variables and functions, hiding and protecting that information. For example:
```js
var counter = (function () {
  var count = 0;
  return {
    increment: function () {
      count++;
      console.log(count);
    },
    reset: function () {
      count = 0;
      console.log(count);
    }
  };
})();

counter.increment(); // 1
counter.increment(); // 2
counter.reset(); // 0
```
Here, the `IIFE` creates a closure with a private count variable and two public methods, **increment** and **reset**. Outside code can call those methods but cannot access count directly. `increment` increases `count` and logs it. `reset` sets it back to 0.

**An IIFE and a closure are different concepts.** A closure consists of a function and its referenced environment; an IIFE is a particular way to invoke a function. **They often appear together because IIFEs are commonly used to create closures with private variables and functions.**


<br/>


## **Reference** {#reference}

- **[Closures](https://developer.mozilla.org/zh-TW/docs/Web/JavaScript/Closures) (@MDN)**
- **[[JS] Understanding JavaScript Closures](https://pjchender.dev/javascript/js-closure/) (@PJCHENder)**
- **[So That's What a Closure Is!](https://www.casper.tw/development/2020/09/26/js-closure/) (@Casper's Blog)**
- **[Day 19 [Other 03] Currying and Uncurrying](https://ithelp.ithome.com.tw/articles/10248416)**
