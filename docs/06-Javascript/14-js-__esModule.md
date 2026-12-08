---
title: "淺談 __esModule 屬性在 JavaScript 模組系統中的作用"
sidebar_label: "__esModule"
description: 探討 JavaScript 模組系統中 ESM 和 CJS 的差異，並深入解析 __esModule 屬性在模組轉換及相容性處理中的關鍵作用。本文將介紹 __esModule 屬性的工作原理，並分析 Webpack 和 TypeScript 如何利用該屬性實現不同模組系統引入導出的兼容性處理。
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


## **引言**

**模組系統**是 JavaScript 中一個相對複雜且容易混淆的概念，因此常成為初學者最容易碰壁的部分。在現代 JavaScript 開發中，模組系統允許開發者將程式碼分解成可重用的部分，並更輕鬆地管理依賴關係。目前最主要的模組系統有 `ECMAScript Modules(ESM)` 和 `CommonJS(CJS)`，它們在設計理念和實作方式上有所不同，因此經常造成互操作性的問題。特別是在需要將 **ESM** 模組轉換為 **CJS** 模組時，常常出現不相容的問題。

### **簡單介紹 ESM 和 CJS 模組系統**

**`ECMAScript Modules（ESM)`** 是 JavaScript 的標準模組系統，由 **ES6（ECMAScript 2015）** 引入。**ESM** 使用 **import** 和 **export** 關鍵字來進行模組的匯入和匯出，並且支援靜態分析，使得工具能夠在編譯階段最佳化程式碼。以下是一個簡單的 **ESM** 模組範例：

```jsx
// foo.js
export default function foo() {
  console.log('Hello from ESM module');
}

// main.js
import foo from './foo.js';
foo();
```

**`CommonJS（CJS）`** 是 Node.js 中廣泛使用的模組系統，使用 **require** 和 **module.exports** 來進行模組的匯入和匯出。以下是一個簡單的 **CJS** 模組範例：

```jsx
// foo.js
module.exports = function foo() {
  console.log('Hello from CJS module');
}

// main.js
const foo = require('./foo.js');
foo();

```

### **為什麼需要進行模組轉換？**

模組需要怎麼轉換，取決於使用方支援什麼。在 **ES6** 之前，**CJS** 是 Node.js 生態系的主流，許多較早的 npm 套件和專案都以 CJS 開發。新版 Node.js 已支援從 CJS 使用 `import()` 載入 ESM，也能用 `require()` 載入符合條件、沒有頂層 `await` 的 ESM。不過，若要支援較舊的 Node.js 版本，或只接受 CJS 的工具，仍可能需要將 ESM 轉成 CJS。

模組轉換過程中，處理**默認匯出(export default)**和**命名匯出(export)** 的差異是關鍵之一。**CJS** 並不原生支援`默認匯出`，因此在轉換時需要特別處理。此外，正確地新增 **`__esModule`** 屬性，可以讓轉換後的模組更好地相容 **ESM** 和 **CJS** 系統，減少不必要的錯誤和不相容問題。


<br/>


## **ESM 與 CJS 不相容造成的問題**

### **ESM 的 export default 轉譯成 CJS 後會變成什麼？**

當我們將一個 **ESM** 模組轉譯為 **CJS** 模組時，`export default` 匯出的預設值需要特別處理。這是因為 **CJS** 沒有直接對應的`默認匯出`概念。常見的轉譯工具如 **Babel** 會通過建立一個 `default` 屬性來模擬 **ESM** 的默認匯出。此外，**Babel** 會新增 `__esModule` 屬性來指示這是一個從 **ESM** 轉換來的模組。

**原始 ESM 模組**

```jsx
// esmModule.js
export default function foo() {
  console.log('Hello from ESM module');
}
```

**使用 Babel 轉譯後的 CJS 模組**

```jsx
// cjsModule.js
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = function foo() {
  console.log('Hello from ESM module');
};
```

在這個轉譯後的模組中，我們可以看到 `default` 屬性被新增到 `exports` 物件上，而 `__esModule` 屬性則用來標示這個模組是從 **ESM** 轉換而來的。這樣做的目的是讓 **CJS** 環境中的工具和開發者可以識別並正確處理默認匯出。

### **在 ESM 中默認導入轉譯成 CJS 的模組會發生什麼事？**

先來看一個把函式放在 `exports.default` 上的 CJS 模組。以下兩組匯入範例都假設我們用 Babel 的 CommonJS 模組外掛，以預設的 `importInterop: "babel"` 把匯入端轉成 CJS 後再執行。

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

console.log(myModule);        // 輸出: { default: [Function], name: 'Jony', age: 16 }
console.log(myModule.default); // 輸出: [Function]
myModule.default();            // 輸出: 'Hello from default export'
console.log(myModule.name);    // 輸出: 'Jony'
console.log(myModule.age);     // 輸出: 16
```

這個 CJS 模組沒有 `__esModule`，所以 Babel 會把整個 `module.exports` 當成預設匯入值。`myModule.default` 是裡面的函式，`myModule.name` 和 `myModule.age` 則是同一個物件上的其他屬性。


<br/>


## **__esModule 屬性**

### **__esModule 屬性的作用**

`__esModule` 屬性是一個用來標示模組的屬性，表示該模組是從 ESM 轉換而來的。當一個 **ESM** 模組被轉換為 **CJS** 模組時，添加 `__esModule` 屬性可以幫助在 **CJS** 環境中正確地處理默認導出（**export default**）。

延續前面的例子，若我們在 **exports** 添加 **__esModule** 屬性如下：

**CJS 模組定義**

```jsx
// cjsModuleWithEsModule.cjs
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = function() {
  console.log('Hello from default export');
};
exports.name = 'Jony';
exports.age = 16;
```

**以 ESM 語法預設匯入，並交由 Babel 轉譯**

```jsx
// esmUsageWithEsModule.mjs
import myModule from './cjsModuleWithEsModule.cjs';

console.log(typeof myModule); // 輸出: 'function'
myModule();                   // 輸出: 'Hello from default export'
console.log(myModule.age);    // 輸出: undefined
```

有了 `__esModule`，Babel 轉譯後的程式會把 `exports.default` 當成 `myModule`，所以我們可以直接呼叫它。原本的 `name` 和 `age` 是 `module.exports` 上的屬性，在同一套轉譯設定下，可以用具名匯入取得：

```jsx
// esmUsageNamedImport.mjs
import { default as myModule, name, age } from './cjsModuleWithEsModule.cjs';

myModule();                   // 輸出: 'Hello from default export'
console.log(name);            // 輸出: 'Jony'
console.log(age);             // 輸出: 16
```

如果改用 Node.js 原生的 ESM，預設匯入值會是整個 `module.exports`。即使 CJS 模組有 `__esModule`，在這個例子仍要透過 `myModule.default()` 呼叫函式。

### **Webpack 如何根據 __esModule 處理模組引入**

前面看到 Babel 轉譯後的程式如何用 `__esModule` 決定預設匯入值。接下來看看 **Webpack** 如何在打包時處理類似的問題。

以下節錄並簡化了 Webpack 4 在 bundle 中產生的 **`__webpack_require__.r`** 和 **`__webpack_require__.n`**，方便查看它們怎麼處理 `__esModule`：

```jsx
// Webpack 轉譯後的程式碼片段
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

Webpack 用 `__webpack_require__.r` 加上 `__esModule`。`__webpack_require__.n` 會檢查這個標記，有標記時回傳 `getDefault` 來讀取 `.default`，否則回傳 `getModuleExports` 來取得整個匯出值。

### **TypeScript 如何根據 __esModule 處理模組引入**

當 TypeScript 將 ESM 編譯成 CJS 時，會加上 `__esModule` 標記。開啟 `esModuleInterop` 時，下面的預設匯入會使用 `__importDefault` 輔助函式。它會查看匯入模組上的標記，決定要如何取得預設匯入值。

假設我們有一個 **ESM** 模組, **bar.ts**：

```jsx
export const bar = 'bar';
export default 'default bar';
```

TypeScript 會將其編譯為 **CJS** 模組：

```jsx
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bar = 'bar';
exports.default = 'default bar';

```

在另一個 TypeScript 文件中，我們用 **ESM** 語法導入這個模組：

```jsx
import bar from './bar';
import { bar as namedBar } from './bar';
console.log(bar); // 'default bar'
console.log(namedBar); // 'bar'
```

編譯後，會生成以下 **CJS** 程式碼：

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

`__importDefault` 檢查傳入的模組值 `mod`。如果 `mod.__esModule` 是 truthy，就直接回傳 `mod`。否則，把整個匯出值包在 `{ default: mod }` 裡。

在這裡，`__importDefault` 函數確保了即使在 **CJS** 環境中，我們依然能夠使用 `import bar from './bar'` 的 **ESM** 語法來正確地匯入 bar 的**預設匯出**。

在這個例子中，預設匯入會讀取輔助函式回傳值的 `.default`，具名匯入則直接讀取 `require()` 結果的 `.bar`。

:::info
關掉 `esModuleInterop` 後，TypeScript 仍可使用預設匯入語法。這個例子中的 `bar.ts` 本來就有預設匯出，編譯成 CJS 也有 `exports.default`。差別在於匯入端會直接讀取 `require('./bar').default`。若其他 CJS 模組把值直接放在 `module.exports` 上，匯入時就得考慮這項差異。
:::


<br/>


## **Reference**

- [Node.js：CommonJS 與 ESM 互通](https://nodejs.org/api/esm.html#interoperability-with-commonjs)
- [Babel：CommonJS 模組轉譯](https://babeljs.io/docs/babel-plugin-transform-modules-commonjs#importinterop)
- [Webpack 4：MainTemplate](https://github.com/webpack/webpack/blob/v4.46.0/lib/MainTemplate.js)
- [TypeScript：`esModuleInterop`](https://www.typescriptlang.org/tsconfig/esModuleInterop.html)
- **[深入聊一聊__esModule](https://juejin.cn/post/7063002055308214302)**
- **[__esModule 的作用](https://toyobayashi.github.io/2020/06/29/ESModule/)**
- **[What's the purpose of `Object.defineProperty(exports, "__esModule", { value: !0 })`?](https://stackoverflow.com/questions/50943704/whats-the-purpose-of-object-definepropertyexports-esmodule-value-0)**
