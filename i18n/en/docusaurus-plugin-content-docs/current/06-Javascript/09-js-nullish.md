---
title: "Nullish Values in JavaScript: Understanding undefined and null"
sidebar_label: "Nullish Values (undefined & null)"
description: "Explore undefined and null in JavaScript, the historical typeof bug, falsy values, NaN, and modern ways to handle missing values."
last_update:
  date: 2024-12-12
keywords: ["Javascript", "undefined", "null", "nullish", "falsy", "NaN", "typeof"]   
tags: ["Javascript"] 
---

## **What’s the Difference Between `undefined` and `null`?** {#undefined-vs-null-的核心差異}

![An illustration comparing null and undefined](https://res.cloudinary.com/djtoo8orh/image/upload/v1765552182/Docusaurus%20Blog/JS/null%20vs%20undefined/undefined_and_null_nezpea.png)

`undefined` and `null` are two JavaScript primitive types that are often confused. Both represent the absence of a value, but with different meanings: the language commonly supplies `undefined` for a missing value, while `null` is often used to mark an intentional absence.

Understanding the difference helps us write clearer logic, and it's a common JavaScript interview topic too. Here's a quick comparison:

| Feature | undefined | null |
| ------------------ | ------------------------------ | ------------------------------ |
| **Meaning** | Not assigned yet, or absent | Deliberately empty, or no object |
| **Where it comes from** | Usually supplied automatically by the JavaScript engine | Explicitly assigned by a developer |
| **typeof result** | `'undefined'` | `'object'` (a historical bug) |
| **Arithmetic** | Converts to `NaN` | Converts to `0` |
| **JSON.stringify** | The property is omitted | Preserved as `null` |

<br/>

## **undefined: An Undefined Value** {#undefined未定義的值}

`undefined` is a JavaScript **primitive type** representing a value that hasn't been assigned or doesn't exist. The engine usually supplies it automatically rather than the developer assigning it explicitly.

### **When Do We Get undefined?** {#什麼情況會產生-undefined}

Common cases include:

**1. Declaring a variable without assigning a value**

```javascript
let x;
console.log(x);  // undefined
```

**2. Accessing an object property that doesn't exist**

```javascript
const obj = { name: 'Bosh' };
console.log(obj.age);  // undefined
```

**3. Accessing an array index that doesn't exist**

```javascript
const arr = [1, 2, 3];
console.log(arr[10]);  // undefined
```

**4. Calling a function without an explicit return value**

```javascript
function doSomething() {
  // No return statement
}
console.log(doSomething());  // undefined
```

**5. Omitting a function argument**

```javascript
function greet(name) {
  console.log(name);
}
greet();  // undefined
```

### **Properties of undefined** {#undefined-的特性}

```javascript
// typeof returns 'undefined'
console.log(typeof undefined);  // 'undefined'

// undefined is a read-only property of the global object
console.log(window.undefined);  // undefined (in a browser)

// undefined becomes false in a Boolean conversion
console.log(Boolean(undefined));  // false

// Arithmetic with undefined produces NaN
console.log(1 + undefined);  // NaN
```

### **Handling undefined in Practice** {#實務上如何處理-undefined}

Even when `undefined` doesn't crash the whole program, handle it explicitly so it doesn't cause unexpected bugs further along.

```javascript
// ✅ Use a default parameter
function greet(name = 'Guest') {
  console.log(`Hello, ${name}!`);
}

// ✅ Use defaults in destructuring
const { name = 'Unknown', age = 0 } = user ?? {};

// ✅ Check undefined with typeof to avoid a ReferenceError
if (typeof someVariable === 'undefined') {
  // The variable is undefined
}

// ❌ Avoid explicitly assigning undefined
let value = undefined;  // Not recommended; let it be undefined naturally
```

<br/>

## **null: An Intentionally Empty Value** {#null刻意設定的空值}

`null` is also a JavaScript primitive type. Unlike `undefined`, it means deliberately empty or no object. A developer assigns it explicitly to communicate that the variable is intentionally empty.

### **When Do We Use null?** {#什麼情況會使用-null}

**1. Initializing a variable that will later hold an object**

```javascript
let user = null;  // Will hold a user object later

// After login
user = { name: 'Bosh', email: 'bosh@example.com' };
```

**2. Clearing a variable's reference**

```javascript
let data = { items: [1, 2, 3] };
// Clear the reference after use so garbage collection can reclaim the memory
data = null;
```

**3. A DOM API returning null when it can't find an element**

```javascript
const element = document.querySelector('.not-exist');
console.log(element);  // null
```

**4. A regular expression returning null when there is no match**

```javascript
const result = 'hello'.match(/xyz/);
console.log(result);  // null
```

### **Properties of null** {#null-的特性}

```javascript
// typeof returns 'object' (a historical bug)
console.log(typeof null);  // 'object'

// null becomes false in a Boolean conversion
console.log(Boolean(null));  // false

// Arithmetic converts null to 0
console.log(1 + null);  // 1
console.log(null * 5);  // 0
```

:::tip[Common Interview Question]
Q: What does `typeof null` return, and why?

A: `'object'`. This is a historical bug from JavaScript's early implementation: null had the same type tag as objects, `000`, so it was misidentified as an object. Use `value === null` to check for null correctly.
:::

### **Using null in Practice** {#實務上如何使用-null}

Here’s when I reach for `null` in my own code:

```javascript
// ✅ Initialize a variable that will later hold an object
let currentUser = null;  // Explicitly indicate that there is no current user

// ✅ Clear an object reference to help garbage collection
let heavyData = { /* A large amount of data */ };
// After use
heavyData = null;

// ✅ Return null for a missing API result, matching DOM APIs
function findUserById(id) {
  const user = users.find(u => u.id === id);
  return user ?? null;  // Explicitly return null instead of undefined
}
```

<br/>

## **The Historical typeof null Bug** {#typeof-null-的歷史-bug}

If you've entered `typeof null` in the console, you've seen this confusing result:

```javascript
typeof null  // 'object'
```

That result really does go all the way back to JavaScript 1.1, when `typeof` first appeared.

### **What Caused the Bug?** {#bug-的技術成因}

To understand it, we need to look at JavaScript's original implementation. When Brendan Eich created JavaScript in ten days in 1995, he used a common low-level optimization: **tagged pointers**.

The early engine stored each value in 32 bits, using the lowest one to three bits as a **type tag**:

| Type tag | Data type |
| -------- | ---------------------- |
| `000` | Object |
| `1` | Int (31-bit signed integer) |
| `010` | Double (floating-point number) |
| `100` | String |
| `110` | Boolean |

The problem was how `null` was represented: **as a null pointer, `0x00` on most platforms**. All 32 bits were zero, including **the low bits used for the type tag**.

![How the typeof null bug arose](https://res.cloudinary.com/djtoo8orh/image/upload/v1765551895/Docusaurus%20Blog/JS/null%20vs%20undefined/typeof_null_history_kslnbz.png)

`typeof` first read the type tag. Since null's `000` matched **Object**, `typeof null` returned `'object'`.

### **Why Hasn't It Been Fixed?** {#為什麼至今仍未修復}

The ECMAScript committee, TC39, has considered fixing it. A change to `typeof null` appears in the 2011 list of Harmony proposals.

It was rejected for a simple reason: **backward compatibility**.

After more than a decade, a lot of code depended on `typeof null === 'object'`. Developers often wrote:

```javascript
// A lot of older code relies on this behavior
if (typeof value === 'object') {
  // This logic may handle both objects and null
}
```

Changing the result would break code like this. TC39 kept the old behavior, and JavaScript carried a little more of its history along with it.

### **How Should We Check for null?** {#如何正確判斷-null}

Since `typeof` can't identify `null` correctly, use another approach:

```javascript
const value = null;

// Method 1: strict equality (the most common and direct approach)
value === null  // true

// Method 2: see what Object.prototype.toString returns for null
Object.prototype.toString.call(null)  // '[object Null]'

// Method 3: check both null and undefined
value == null  // true (true for both null and undefined)
```

:::tip[Common Interview Question]
Q: Why does `typeof null` return `'object'`?

A: It's a bug from JavaScript's earliest implementation. Values occupied 32 bits, with low bits used as type tags and `000` meaning object. A null pointer has all-zero bits, so null's tag also appeared as `000` and was mistaken for an object. TC39 kept the behavior because changing it would break backward compatibility.
:::

<br/>

## **More Comparisons Between undefined and null** {#更多-undefined-vs-null-的比較}

We've covered the main distinction. Here are a few other comparisons that come up in practice.

### **Equality** {#相等性比較}

```javascript
// Loose equality (==): performs type conversion
console.log(null == undefined);   // true

// Strict equality (===): no type conversion
console.log(null === undefined);  // false

// Comparing each value with itself
console.log(null === null);       // true
console.log(undefined === undefined);  // true
```

#### The Special Loose Equality Rule for null and undefined {#null-和-undefined-的寬鬆相等特殊規則}

Here's the easy-to-miss part. **Loose equality treats `null` and `undefined` as equal to each other. Comparisons with falsy values such as `0`, `''`, and `false` return `false`.** Browsers make a special case for the legacy `document.all`, which also compares loosely equal to both.

| Expression | Result | Reason |
| -------------------- | :-----: | ---------------------------- |
| `null == undefined` | `true` | A special ECMAScript rule |
| `null == 0` | `false` | null is loosely equal only to undefined |
| `null == ''` | `false` | null is loosely equal only to undefined |
| `null == false` | `false` | null is loosely equal only to undefined |
| `undefined == 0` | `false` | undefined is loosely equal only to null |
| `undefined == ''` | `false` | undefined is loosely equal only to null |
| `undefined == false` | `false` | undefined is loosely equal only to null |

```javascript
// These results may surprise you
console.log(null == 0);         // false (not true!)
console.log(null == '');        // false
console.log(null == false);     // false
console.log(undefined == 0);    // false
console.log(undefined == '');   // false
console.log(undefined == false); // false

// Only this one is true
console.log(null == undefined); // true
```

### **A Useful Idiom: `value != null`** {#實用技巧value--null-的妙用}

That special rule makes `value != null` a useful idiom.

We generally recommend strict equality (`===`) over loose equality (`==`), but this is a widely accepted exception:

```javascript
// ✅ Recommended: use != null to check both null and undefined
if (value != null) {
  // Runs only when value is neither null nor undefined
  console.log(value);
}

// Equivalent to this longer version
if (value !== null && value !== undefined) {
  console.log(value);
}
```

**Why does it work?**

1. `null == undefined` is `true` under the special rule.
2. Aside from the legacy `document.all` browser exception, loose comparisons of `null` or `undefined` with other values such as `0`, `''`, or `false` return `false`.
3. Therefore, `value != null` is equivalent to `value !== null && value !== undefined`.

**Benefits:**

- **Concise**: Shorter than two strict inequality checks.
- **Clear intent**: Useful when you don't care whether the missing value is `null` or `undefined`, only that a value is present.

**When to use it:**

Use it when you want to accept any present value, including `0`, `''`, or `false`:

```javascript
function processValue(value) {
  // Process value unless it is null or undefined
  if (value != null) {
    return value.toString();
  }
  return 'No value';
}

processValue(0);         // '0' (0 is valid)
processValue('');        // '' (an empty string is valid)
processValue(false);     // 'false' (false is valid)
processValue(null);      // 'No value'
processValue(undefined); // 'No value'
```

:::tip[Common Interview Question]
Q: What does `null == 0` return, and why?

A: `false`. Arithmetic converts null to zero, as in `null + 1 === 1`, but ECMAScript's loose equality rule specifically makes null equal only to undefined, not other values. This is a special rule, not a result of type conversion.
:::

### **Numeric Conversion** {#數值轉換的差異}

JavaScript attempts to convert `null` and `undefined` to numbers during arithmetic. The results differ, which can create subtle bugs.

```javascript
// null converts to the number 0
console.log(Number(null));      // 0
console.log(null + 1);          // 1
console.log(null * 10);         // 0

// undefined converts to NaN
console.log(Number(undefined)); // NaN
console.log(undefined + 1);     // NaN
console.log(undefined * 10);    // NaN
```

Here’s how those two results can play out in the same calculation.

**The risk with null: silent errors**

Converting `null` to `0` doesn't stop the program, but it may produce an incorrect calculation:

```javascript
// Assume this comes from an API and price can be null
const items = [
  { name: 'A', price: 100 },
  { name: 'B', price: null },  // Missing price
  { name: 'C', price: 200 }
];

// Calculate the total
const total = items.reduce((sum, item) => sum + item.price, 0);
console.log(total);  // 300 (looks right, but excludes the missing price of B)

// Calculate the average
const avg = total / items.length;
console.log(avg);    // 100 (wrong: null was treated as 0)
```

**The advantage of undefined: an obvious failure**

`undefined` becomes `NaN`, and subsequent arithmetic stays `NaN`, making the problem easier to spot:

```javascript
const items = [
  { name: 'A', price: 100 },
  { name: 'B' },  // No price property; accessing it returns undefined
  { name: 'C', price: 200 }
];

const total = items.reduce((sum, item) => sum + item.price, 0);
console.log(total);  // NaN — The problem is immediately visible!
```

:::tip[Common Interview Question]
Q: What are `null + 1` and `undefined + 1`?

A: `1` and `NaN`, respectively, because `Number(null)` is `0` while `Number(undefined)` is `NaN`. This matters in practice: null can lead to a silent calculation error, whereas undefined exposes it immediately.
:::

### **JSON Serialization** {#json-序列化的差異}

```javascript
const obj = {
  a: undefined,
  b: null,
  c: 'hello'
};

console.log(JSON.stringify(obj));
// '{"b":null,"c":"hello"}'
// Properties with undefined are omitted; null is retained
```

<br/>

## **A Related Point: NaN Isn't a Nullish Value** {#補充nan-不是空值}

`NaN` (Not a Number) is a special value that's easy to confuse with an empty value. It often appears with invalid data, but **it isn't nullish**. Its `typeof` is `'number'`: a special numeric value representing a failed mathematical operation.

### **When Do We Get NaN?** {#什麼情況會產生-nan}

```javascript
// Strings that cannot be parsed as numbers
console.log(parseInt('hello'));  // NaN
console.log(Number('abc'));      // NaN

// Failed mathematical operations
console.log(0 / 0);              // NaN
console.log(Math.sqrt(-1));      // NaN

// Arithmetic with undefined
console.log(1 + undefined);      // NaN

// Operations involving NaN
console.log(NaN + 1);            // NaN
```

### **NaN's Unusual Property** {#nan-的特殊性質}

**NaN isn't equal to any value, including itself.**

```javascript
console.log(NaN === NaN);  // false
console.log(NaN == NaN);   // false

// The only JavaScript value that is not equal to itself
const x = NaN;
console.log(x !== x);  // true (this can identify NaN)
```

:::tip[Common Interview Question]
**Q: What does `NaN === NaN` return? How should we check whether a value is NaN?**

A: `false`. IEEE 754 specifies that NaN isn't equal to any value. Use `Number.isNaN(value)` rather than the global `isNaN()`, which performs type conversion first.
:::

### **Checking for NaN Correctly** {#如何正確判斷-nan}

```javascript
const value = NaN;

// Method 1: Number.isNaN() (recommended)
console.log(Number.isNaN(value));  // true

// Method 2: global isNaN() (not recommended; coerces first)
console.log(isNaN(value));         // true
console.log(isNaN('hello'));       // true (the string converts to NaN)
console.log(Number.isNaN('hello')); // false (no conversion)

// Method 3: use the fact that NaN differs from itself
console.log(value !== value);      // true
```

:::warning[Things to Watch For]
`isNaN()` and `Number.isNaN()` behave differently:

- `isNaN()` converts its argument to a number before checking.
- `Number.isNaN()` doesn't convert it; it returns true only when the argument really is NaN.

Prefer `Number.isNaN()` to avoid unexpected coercion.
:::

<br/>

## **Handling Nullish Values in Modern JavaScript** {#現代-javascript-的空值處理}

Before ES2020, handling missing values was cumbersome. We often needed long conditions or used `||` for defaults, which could introduce unexpected bugs.

ES2020 added two operators specifically for `null` and `undefined`: **nullish coalescing (`??`)** and **optional chaining (`?.`)**. They changed how we handle missing values, making the code shorter, safer, and clearer in intent.

### **First, Separate Falsy from Nullish** {#先釐清falsy-vs-nullish}

Before we get to `??`, it helps to know which values are **falsy** and which are **nullish**.

- **Nullish**: Only `null` and `undefined`.
- **Falsy** values become `false` in a Boolean conversion. The diagram and table show the eight falsy primitive values. The browser's legacy `document.all` also converts to `false`.

![The relationship between falsy and nullish values](@site/docs/06-Javascript/assets/falsy-vs-nullish.svg)

| Value | Falsy? | Nullish? |
| ----------- | :----: | :------: |
| `null` | ✓ | ✓ |
| `undefined` | ✓ | ✓ |
| `0` | ✓ | ✗ |
| `''` | ✓ | ✗ |
| `false` | ✓ | ✗ |
| `NaN` | ✓ | ✗ |
| `-0` | ✓ | ✗ |
| `0n` | ✓ | ✗ |

This matters because `||` checks for **falsy** values, while `??` checks for **nullish** values. Confusing them creates bugs that are easy to miss.

### **Nullish Coalescing Operator (??)** {#nullish-coalescing-operator}

#### Why Do We Need `??`? {#為什麼需要-}

Before `??`, a common way to supply a default was `||`:

```javascript
const userInput = 0;
const value = userInput || 100;
console.log(value);  // 100 — But 0 was intentional, valid input!
```

But `||` returns the right side for **any falsy value**, including potentially valid inputs such as `0`, `''`, and `false`.

#### How `??` Solves It {#-的解決方案}

`??` returns the right side **only when the left side is `null` or `undefined`**:

```javascript
const userInput = 0;
const value = userInput ?? 100;
console.log(value);  // 0 — The valid input is preserved!
```

#### Comparing `||` and `??` {#-vs--完整比較}

| Left-hand value | `value \|\| 'Default'` | `value ?? 'Default'` |
| ----------- | ------------------ | ---------------- |
| `null` | `'Default'` | `'Default'` |
| `undefined` | `'Default'` | `'Default'` |
| `0` | `'Default'` ❌ | `0` ✓ |
| `''` | `'Default'` ❌ | `''` ✓ |
| `false` | `'Default'` ❌ | `false` ✓ |
| `NaN` | `'Default'` | `NaN` |

```javascript
// In practice: form defaults
function processForm(data) {
  const age = data.age ?? 0;        // Allow age to be 0
  const name = data.name ?? 'Anonymous';  // Allow name to be an empty string, ''
  const active = data.active ?? true; // Allow active to be false
  
  return { age, name, active };
}

processForm({ age: 0, name: '', active: false });
// { age: 0, name: '', active: false } — All values are preserved correctly
```

### **Optional Chaining (?.)** {#optional-chaining}

#### The Problem: Accessing Deeply Nested Properties {#問題深層屬性存取的痛苦}

We often need properties deep inside nested objects. If an intermediate value is `null` or `undefined`, a normal access throws:

```javascript
const user = {
  name: 'Bosh',
  // No address property
};

// 💥 TypeError: Cannot read property 'city' of undefined
const city = user.address.city;
```

The traditional approach checks every level, but gets verbose and harder to read:

```javascript
// Traditional defensive checks
const city = user && user.address && user.address.city;

// Or use a ternary expression
const city = user ? (user.address ? user.address.city : undefined) : undefined;
```

#### A Cleaner Approach with `?.` {#-的優雅解法}

Optional chaining lets us work with properties that may be missing. When the value just before a `?.` is `null` or `undefined`, that optional chain short-circuits to `undefined`:

```javascript
const user = {
  name: 'Bosh',
  // No address property
};

// ✅ Safe access returns undefined
const city = user?.address?.city;
console.log(city);  // undefined (does not throw)
```

#### Three Forms of `?.` {#-的三種使用方式}

```javascript
// 1. Property access
obj?.prop          // Equivalent to obj == null ? undefined : obj.prop

// 2. Computed property access
obj?.[expr]        // Equivalent to obj == null ? undefined : obj[expr]

// 3. Function calls
func?.()           // Equivalent to func == null ? undefined : func()
```

```javascript
// A practical example
const user = {
  name: 'Bosh',
  greet() {
    return `Hello, ${this.name}!`;
  }
};

// Property access
console.log(user?.name);           // 'Bosh'
console.log(user?.address?.city);  // undefined

// Computed property access
const key = 'name';
console.log(user?.[key]);          // 'Bosh'

// Function calls
console.log(user?.greet?.());      // 'Hello, Bosh!'
console.log(user?.nonExistent?.()); // undefined (does not throw)
```

### **Combining `??` and `?.`** {#-與--的黃金組合}

These operators often work together as **safe access + a default value**:

```javascript
// Pattern: object?.property ?? defaultValue

const user = null;
const userName = user?.name ?? 'Guest';
console.log(userName);  // 'Guest'
```

#### A Practical Example: API Responses {#實務範例api-回應處理}

```javascript
// Assume this is an API response
const response = {
  data: {
    user: {
      profile: null  // profile may be missing
    }
  }
};

// Safely read the avatar, with a default image if missing
const avatar = response?.data?.user?.profile?.avatar ?? '/images/default-avatar.png';

// Safely read settings, with defaults if missing
const settings = {
  theme: response?.data?.user?.settings?.theme ?? 'light',
  language: response?.data?.user?.settings?.language ?? 'zh-TW',
  notifications: response?.data?.user?.settings?.notifications ?? true
};
```

:::tip[Common Interview Question]
Q: How do `??` and `||` differ? When should I use each?

A: `||` returns the right side when the left is any falsy value, such as `false`, `0`, `''`, `null`, `undefined`, or `NaN`. `??` only does so for null or undefined. Use `??` when `0`, `''`, and `false` are valid values, and `||` when you want to exclude every falsy value.
:::

<br/>

## **Reference** {#reference}

- **[MDN - null](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null)**
- **[MDN - undefined](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/undefined)**
- **[MDN - Nullish coalescing operator (??)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)**
- **[MDN - Optional chaining (?.)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Optional_chaining)**
- **[The history of "typeof null" - 2ality](https://2ality.com/2013/10/typeof-null.html)**
- [Allen Wirfs-Brock and Brendan Eich: JavaScript's First 20 Years](https://www.wirfs-brock.com/allen/jshopl.pdf)
- [ECMAScript: Legacy `document.all` behavior](https://tc39.es/ecma262/multipage/additional-ecmascript-features-for-web-browsers.html#sec-IsHTMLDDA-internal-slot)
- **[MDN - Falsy](https://developer.mozilla.org/en-US/docs/Glossary/Falsy)**
