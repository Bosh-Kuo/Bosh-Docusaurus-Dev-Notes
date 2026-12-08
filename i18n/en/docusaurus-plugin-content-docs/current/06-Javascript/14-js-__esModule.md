---
title: "The Role of __esModule in JavaScript Module Systems"
sidebar_label: "__esModule"
description: "Compare ESM and CommonJS and examine how __esModule helps transpilation and interoperability, including the ways Webpack and TypeScript handle imports and exports."
last_update:
  date: 2024-05-25
keywords:
  - Javascript
  - ECMAScript Module
  - ESM
  - CommonJS
  - CJS
  - __esModule
tags:
  - Javascript
---

## **Introduction** {#引言}

JavaScript's module systems can be a stumbling block when you're starting out. Splitting code into reusable pieces makes dependencies easier to manage, but there are two module systems you're likely to meet, ECMAScript modules (ESM) and CommonJS (CJS). The differences become especially visible when you try to convert ESM to CJS.

### **A Brief Introduction to ESM and CJS** {#簡單介紹-esm-和-cjs-模組系統}

**`ECMAScript Modules (ESM)`** is JavaScript's standard module system, introduced in **ES6 (ECMAScript 2015)**. It uses **import** and **export** and supports static analysis, letting tools optimize code at compile time. A simple ESM module looks like this:

```jsx
// foo.js
export default function foo() {
  console.log('Hello from ESM module');
}

// main.js
import foo from './foo.js';
foo();
```

**`CommonJS (CJS)`** is widely used in Node.js and uses **require** and **module.exports**:

```jsx
// foo.js
module.exports = function foo() {
  console.log('Hello from CJS module');
}

// main.js
const foo = require('./foo.js');
foo();

```

### **Why Convert Between Module Systems?** {#為什麼需要進行模組轉換}

Whether you need to convert a module depends on what will load it. Before ES6, CommonJS was the standard choice in Node.js, and plenty of older npm packages and projects still use it. Modern Node.js can load ESM from CommonJS with `import()`, and `require()` can load compatible ES modules without top-level `await`. You may still need to ship CommonJS for older Node.js versions or tooling that only accepts CJS.

One key part is handling the difference between **default exports (`export default`)** and **named exports (`export`)**. CJS has no native default-export concept, so conversion needs special handling. Adding **`__esModule`** correctly also helps the converted module interoperate between ESM and CJS with fewer errors.

<br/>

## **Problems Caused by ESM/CJS Incompatibility** {#esm-與-cjs-不相容造成的問題}

### **What Does ESM's export default Become in CJS?** {#esm-的-export-default-轉譯成-cjs-後會變成什麼}

When transpiling ESM to CJS, a default export needs special handling because CJS has no direct equivalent. Tools such as **Babel** commonly simulate it with a `default` property. Babel also adds `__esModule` to indicate that the module was converted from ESM.

**Original ESM module**

```jsx
// esmModule.js
export default function foo() {
  console.log('Hello from ESM module');
}
```

**CJS after Babel transpilation**

```jsx
// cjsModule.js
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = function foo() {
  console.log('Hello from ESM module');
};
```

The converted module adds `default` to `exports` and uses `__esModule` to mark its ESM origin. Tools and developers in a CJS environment can then recognize and handle the default export.

### **What Happens When You Default-import a Converted CJS Module?** {#在-esm-中默認導入轉譯成-cjs-的模組會發生什麼事}

Let's start with a CommonJS module that puts a function on `exports.default`. For both sets of imports below, we'll run the importing code after compiling it to CJS with Babel's CommonJS plugin and its default `importInterop: "babel"` setting.

```jsx
// cjsModuleNoEsModule.cjs
exports.default = function() {
  console.log('Hello from default export');
};
exports.name = 'Jony';
exports.age = 16;
```

```jsx
// esmUsageNoEsModule.mjs
import myModule from './cjsModuleNoEsModule.cjs';

console.log(myModule);        // Output: { default: [Function], name: 'Jony', age: 16 }
console.log(myModule.default); // Output: [Function]
myModule.default();            // Output: 'Hello from default export'
console.log(myModule.name);    // Output: 'Jony'
console.log(myModule.age);     // Output: 16
```

Without `__esModule`, Babel treats the whole `module.exports` value as the default import. `myModule.default` is the function inside it, and `myModule.name` and `myModule.age` are properties on the same object.

<br/>

## **The __esModule Property** {#__esmodule-屬性}

### **What __esModule Does** {#__esmodule-屬性的作用}

`__esModule` marks a module as converted from ESM. Adding it during ESM-to-CJS conversion helps handle default exports correctly in a CJS environment.

Continuing the example, add **__esModule** to **exports**:

**CJS module definition**

```jsx
// cjsModuleWithEsModule.cjs
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = function() {
  console.log('Hello from default export');
};
exports.name = 'Jony';
exports.age = 16;
```

**Default-importing it with ESM syntax and compiling with Babel**

```jsx
// esmUsageWithEsModule.mjs
import myModule from './cjsModuleWithEsModule.cjs';

console.log(typeof myModule); // Output: 'function'
myModule();                   // Output: 'Hello from default export'
console.log(myModule.age);    // Output: undefined
```

With `__esModule` present, the code Babel generates takes `myModule` from `exports.default`, so we can call it directly. The original `name` and `age` properties are on `module.exports`. With the same Babel setting, we can get to them through named imports.

```jsx
// esmUsageNamedImport.mjs
import { default as myModule, name, age } from './cjsModuleWithEsModule.cjs';

myModule();                   // Output: 'Hello from default export'
console.log(name);            // Output: 'Jony'
console.log(age);             // Output: 16
```

If you run the import through Node.js's native ESM loader, the default import is the whole `module.exports` value. Even with the `__esModule` marker, you would still call `myModule.default()` in this example.

### **How Webpack Uses __esModule for Imports** {#webpack-如何根據-__esmodule-處理模組引入}

Babel's generated code used `__esModule` to decide what to import as the default. Let's look at how **Webpack** handles a similar problem inside a bundle.

Here's a simplified excerpt of the **`__webpack_require__.r`** and **`__webpack_require__.n`** helpers Webpack 4 emits.

```jsx
// An excerpt of Webpack’s transpiled code
__webpack_require__.r = function(exports) {
  Object.defineProperty(exports, '__esModule', { value: true });
};
__webpack_require__.n = function(module) {
  var getter = module && module.__esModule ? 
    function getDefault() { return module['default']; } : 
    function getModuleExports() { return module; };
  __webpack_require__.d(getter, 'a', getter);
  return getter;
};

```

`__webpack_require__.r` sets the marker. `__webpack_require__.n` checks it and returns a getter. If the marker is set, `getDefault` reads `.default`. Otherwise, `getModuleExports` returns the entire export value.

### **How TypeScript Uses __esModule for Imports** {#typescript-如何根據-__esmodule-處理模組引入}

TypeScript adds an `__esModule` marker when it compiles ESM to CJS. With `esModuleInterop` enabled, the default import below uses a helper called `__importDefault`. It checks the imported module's marker to decide what to use as the default.

Suppose **bar.ts** contains this ESM module:

```jsx
export const bar = 'bar';
export default 'default bar';
```

TypeScript compiles it to CJS:

```jsx
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bar = 'bar';
exports.default = 'default bar';

```

Another TypeScript file imports it with ESM syntax:

```jsx
import bar from './bar';
import { bar as namedBar } from './bar';
console.log(bar); // 'default bar'
console.log(namedBar); // 'bar'
```

The compiled CJS looks like this:

```jsx
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bar_1 = __importDefault(require("./bar"));
const bar_2 = require("./bar");
console.log(bar_1.default); // 'default bar'
console.log(bar_2.bar); // 'bar'

```

`__importDefault` checks the imported value, `mod`. If `mod.__esModule` is truthy, the helper returns `mod` as is. Otherwise, it wraps the whole export value in `{ default: mod }`.

The helper lets us use `import bar from './bar'` to import bar's default export correctly even in a CJS environment.

The default import reads `.default` from the helper's return value. The named import reads `.bar` straight from `require()`.

:::info
You can still use default import syntax with `esModuleInterop` disabled. `bar.ts` already declares a default export, and the compiled CJS has `exports.default`. The difference is that the importer reads `require('./bar').default` directly. This distinction matters when you import a CJS module that assigns the value to `module.exports` itself.
:::

<br/>

## **Reference** {#reference}

- [Node.js: Interoperability with CommonJS](https://nodejs.org/api/esm.html#interoperability-with-commonjs)
- [Babel: CommonJS module transform](https://babeljs.io/docs/babel-plugin-transform-modules-commonjs#importinterop)
- [Webpack 4: MainTemplate](https://github.com/webpack/webpack/blob/v4.46.0/lib/MainTemplate.js)
- [TypeScript: `esModuleInterop`](https://www.typescriptlang.org/tsconfig/esModuleInterop.html)
- **[A Closer Look at __esModule](https://juejin.cn/post/7063002055308214302)**
- **[What __esModule Does](https://toyobayashi.github.io/2020/06/29/ESModule/)**
- **[What's the purpose of `Object.defineProperty(exports, "__esModule", { value: !0 })`?](https://stackoverflow.com/questions/50943704/whats-the-purpose-of-object-definepropertyexports-esmodule-value-0)**
