---
title: "Making Sense of JavaScript’s this: A Practical Guide"
sidebar_label: "this"
description: "Why does JavaScript’s this keep changing? Work through object methods, arrow functions, lexical scope, and dynamic call contexts to understand the most common cases."
last_update:
  date: 2024-12-19
keywords: [JavaScript, this, bind, call, apply]
tags: [Javascript]
---

## **Introduction** {#前言}

Here's a question that trips up beginners and can make experienced JavaScript developers nervous too. **What exactly is `this`?**

> **“Why is `this` undefined in this function?”**  
> **“This object method worked fine. Why does `this` suddenly point to window?”**  
> **“Arrow functions handle this differently from regular functions? How am I supposed to tell?”**

If you've run into those questions, you're not alone 😿

There are already plenty of articles about `this`. I wanted to share the way it finally started to make sense to me. For every last rule, there's always the ECMAScript spec. My aim here is to help you work out `this` quickly in the cases you're most likely to run into and understand why it works that way.

:::note
This article is for developers with **some JavaScript experience**. It builds on:

1. **Basic syntax**, such as objects, functions, and `class`.
2. **Scope and closures**. I'll touch on them briefly as we go.

If these are unfamiliar, spend some time on them first, or the later examples may leave you more confused.
:::

<br/>

## **Why Is JavaScript's this So Confusing?** {#為什麼-js-的-this-這麼難懂}

JavaScript's `this` differs from its counterpart in other object-oriented languages:

- **A function can be called separately from its object.**
- **We can change its `this` manually with `call`, `apply`, and `bind`.**
- **Arrow functions inherit `this` from their enclosing scope.**

The main idea is:

> **For a regular function, `this` depends on how you call it. An arrow function takes its `this` from the surrounding scope.**

That flexibility gives us freedom, but also makes `this` more complicated and error-prone.

<br/>

## **The Purpose of this: Beyond Object-oriented Programming** {#this-的本質物件導向的延伸}

In most object-oriented languages, `this` is straightforward: **it represents the current instance**, making its properties and methods accessible within a class. JavaScript isn't quite so simple.

### **this in Object-oriented Code** {#物件導向語言裡的-this}

Start with a simple example:

```js
class Car {
  setName(name) {
    this.name = name; // this refers to the current instance
  }

  getName() {
    return this.name;
  }
}

const myCar = new Car();
myCar.setName('Tesla');
console.log(myCar.getName()); // Tesla
```

Here we need `this` as a way to refer to **the current object's properties or methods**.

- `this.name = name` sets the **current instance's** name property to the supplied name.
- Calling `myCar.setName('Tesla')` makes `this` refer to `myCar`, so `this.name` means `myCar.name`.

That's intuitive in object-oriented code: `this` is essentially a pronoun for the object itself.

### **this Outside Objects and Classes** {#脫離物件導向的-this}

In JavaScript, `this` isn't restricted to objects and classes. It can appear anywhere!

- **In a function**, it may refer to the global object, `window` or `global`.
- **In a regular function used as a DOM event listener**, it refers to the element currently handling the event, `event.currentTarget`.
- **In setTimeout callbacks, arrow functions, and other contexts**, its behavior differs again.

For example:

```js
function hello() {
  console.log(this);
}

hello();
```

*What do you think `this` is here?*

Other languages might not allow this code because `this` only makes sense inside a class or object. JavaScript gives it a default value based on the execution environment:

1. **Non-strict mode**: The **global object**, `window` in a browser or `global` in Node.js.
2. **Strict mode**: `undefined`.

```js
"use strict";
function hello() {
  console.log(this);
}

hello(); // undefined
```

:::tip **The takeaway:**
**Outside an object, in a regular function, this doesn't have much inherent meaning. The language simply supplies a default value.**

Adapted from [**JavaScript's this: Not a Complete Guide, but an Understandable One**](https://blog.techbridge.cc/2019/02/23/javascript-this/).
:::

<br/>

## **Rules for Determining this** {#this的指向規則}

For a regular function, **how you call it** determines `this`. Start by finding the call.

> **To work out `this`, look at who called the function and where.**

### **this in the Global Environment** {#全域環境中的-this}

Let's start with the simplest case: what is `this` at global scope?

**Example:**

```js
console.log(this);
```

**Result:**

1. In a classic **browser script**, top-level `this` is `window`. In an ES module, it's `undefined`.
2. In a **Node.js CommonJS file**, top-level `this` is `module.exports`, which starts out as `{}`. In an ES module, it's `undefined`.

### **this in a Regular Function** {#一般函式中的-this}

When you call a regular function on its own, `this` depends on whether the function itself is in strict mode.

**Example:**

```js
function hello() {
  console.log(this);
}

hello(); // Non-strict mode
```

**Result:**

1. **Non-strict mode**: The global object, `window` or `global`.
2. **Strict mode**: `undefined`.

**Strict-mode example:**

```js
"use strict";

function hello() {
  console.log(this);
}

hello(); // undefined
```

> In a regular function, strict mode determines this. Without an object, it has little meaning beyond the default value.

### **this in an Object Method** {#物件方法中的-this}

When a function is called as an object's method, `this` refers to the object making the call.

**Example:**

```js
const obj = {
  name: 'Alice',
  sayName() {
    console.log(this.name);
  }
};

obj.sayName();
```

**Result:**

- `this` refers to `obj`, so the output is `Alice`.

### **this in an Arrow Function** {#箭頭函式中的-this}

Arrow functions are an exception: **they don't create their own this**, but inherit it from their enclosing scope at definition time.

**Example:**

```js
const obj = {
  name: 'Alice',
  sayName() {
    const arrowFunc = () => {
      console.log(this.name);
    };
    arrowFunc();
  }
};

obj.sayName();
```

**Result:**

- The arrow inherits `this` from `sayName`, which is `obj`, so the output is `Alice`.

> An arrow function's this is lexical: it depends on the scope where the function is defined.

### **this in setTimeout** {#settimeout-中的-this}

In a browser, `setTimeout` supplies `this` to a **regular function** callback. An **arrow function** takes its `this` from the surrounding code.

**Example:**

```js
const obj = {
  name: 'Alice',
  sayName() {
    setTimeout(function() {
      console.log(this === window); // true
    }, 1000);
  }
};

obj.sayName();
```

**Result:**

- The browser calls the regular function with `this` set to `window`, so it prints `true`. [HTML Standard, Timers](https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#timers)

**Use an arrow function inside `sayName` to read `obj.name`.**

```js
setTimeout(() => {
  console.log(this.name);
}, 1000);
```

- It inherits `this` from `sayName`, producing `Alice`.

### **this in Event Handlers** {#事件處理中的-this}

When you register a regular function with `addEventListener`, the DOM sets `this` to `event.currentTarget`, the element the listener is attached to. [DOM Standard, Dispatching events](https://dom.spec.whatwg.org/#concept-event-listener-invoke)

**Example:**

```js
const button = document.createElement('button');
button.innerText = 'Click me';

button.addEventListener('click', function() {
  console.log(this); // The element the listener is attached to
});

document.body.appendChild(button);
```

**Result:**

- `this` refers to the `button` element.

What if we use an arrow function instead?

```js
button.addEventListener('click', () => {
  console.log(this);
});
```

- The arrow takes `this` from where we defined it. At the top level of a classic browser script, that's `window`.

<br/>

## **Changing this with call, apply, and bind** {#改變-this-的方法callapply-和-bind}

When JavaScript's default `this` doesn't suit what we need, **call**, **apply**, and **bind** let us choose it manually.

### **Why Change this?** {#為什麼要改變-this}

Here's a common problem:

```js
const obj = {
  value: 42,
  getValue() {
    console.log(this.value);
  }
};

const extracted = obj.getValue;
extracted(); // undefined
```

> *Why does it print undefined? Can you spot the problem?*

Extracting `obj.getValue` turns it into a standalone function. Since **it isn't called through the object**, `this` points to the global object, `window` in non-strict mode.

We can use **call**, **apply**, or **bind** to supply `this` explicitly.

- `call` and `apply` return the function's execution result.
- `bind` returns a **new function** with `this` bound.

### **call()** {#call-方法}

**Syntax:**

`fn.call(thisArg, arg1, arg2, ...argN)`

- `thisArg`: The value for `this`.
- `arg1, arg2, ...`: Arguments passed individually in order.

**Example:**

```js
function greet(greeting, punctuation) {
  console.log(`${greeting}, ${this.name}${punctuation}`);
}

const person = { name: 'Alice' };

greet.call(person, 'Hello', '!'); // Hello, Alice!
```

- `call` makes `this` refer to `person` and runs `greet` immediately.

### **apply()** {#apply-方法}

**Syntax:**

`fn.apply(thisArg, argsArray)`

- `thisArg`: The value for `this`.
- `argsArray` is an array or an array-like object containing the arguments.

**Example:**

```js
greet.apply(person, ['Hi', '!']); // Hi, Alice!
```

- `call` takes the arguments individually. `apply` reads them from an array or array-like object.

### **bind()** {#bind-方法}

**Syntax:**

`fn.bind(thisArg[, arg1[, arg2[, ...]]])`

- `thisArg`: The value for `this`.
- `arg1, arg2, ...`: Optional arguments to preset.

**Example:**

```js
const boundGreet = greet.bind(person, 'Hey');
boundGreet('!'); // Hey, Alice!
```

- `bind` creates a **new bound function**. When you call it as a regular function, it uses the original `thisArg` even if you try calling it with `call` or binding it again. If the bound function can be called with `new`, that call uses the newly constructed object as `this`.
- Arguments you pass later come after the preset ones. That's why `boundGreet('!')` still passes the exclamation point to `greet`.

### **Other Uses** {#其他應用場景}

Here are a couple more situations where choosing `this` helps:

1. **Fixing this in event handlers**

    ```js
    const obj = {
      value: 'Hello',
      showValue() {
        console.log(this.value);
      }
    };
    
    const button = document.createElement('button');
    button.innerText = 'Click me';
    
    // The button is the listener's current target
    button.addEventListener('click', obj.showValue); // '' (the default button.value)
    
    // Bind this to obj
    button.addEventListener('click', obj.showValue.bind(obj)); // Hello
    document.body.appendChild(button);
    ```

2. **Preset arguments: partial application**

    ```js
    function multiply(a, b) {
      return a * b;
    }
    
    const double = multiply.bind(null, 2); // Preset a = 2
    console.log(double(5)); // 10
    ```

<br/>

## **A Trick for Working Out this: Rewrite the Call as call** {#判斷-this-的小技巧轉成-call-形式}

We've established that `this` depends on how a function is called. Here's a simple technique I learned from [**JavaScript's this: Not a Complete Guide, but an Understandable One**](https://blog.techbridge.cc/2019/02/23/javascript-this/): **rewrite the function invocation using call**.

Since `call` takes `this` as its first argument, that form tells us the value explicitly.

### **How Do We Rewrite It?** {#怎麼轉成-call}

The rule is simple: *take the expression before the function being called and use it as call's first argument.*

For example:

```js
const obj = {
  value: 1,
  hello() {
    console.log(this.value);
  }
};

const hey = obj.hello;

obj.hello(); // 1, equivalent to obj.hello.call(obj)
hey();       // undefined, equivalent to hey.call(undefined) (points to window in non-strict mode)
```

Now a slightly more involved example:

```js
const obj = {
  value: 1,
  hello() {
    console.log(this.value);
  },
  inner: {
    value: 2,
    hello() {
      console.log(this.value);
    }
  }
};

const obj2 = obj.inner;
const hello = obj.inner.hello;

obj.inner.hello(); // 2, equivalent to obj.inner.hello.call(obj.inner)
obj2.hello();      // 2, equivalent to obj2.hello.call(obj2)
hello();           // undefined, equivalent to hello.call(undefined) (points to window in non-strict mode)
```

<br/>

## **Closing Thoughts** {#結語}

Honestly, `this` drove me a little crazy at first. I could never tell what it referred to. After making the same mistakes a few times and reading my way through a pile of articles, I found that a different way of looking at it made things click. I hope it does the same for you. If you can look at some code with `this` one day and confidently explain what it'll do, this article has done its job!
