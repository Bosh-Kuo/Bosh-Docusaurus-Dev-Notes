---
title: "TypeScript Compiler Configuration: A Guide to tsconfig.json compilerOptions"
sidebar_label: "Compiler Options"
description: A reference to compilerOptions in tsconfig.json, with a short explanation of what each option does for quick lookup.
last_update:
  date: 2024-07-18
keywords:
  - TypeScript
  - tsconfig.json
  - compilerOptions
tags:
  - TypeScript
---

:::note
There are so many `compilerOptions` in `tsconfig.json` that I keep forgetting what some of them do. In the TypeScript docs, I find some entries too long for a quick lookup and others too short to give me what I need. So I used ChatGPT to put the options together in one big cheat sheet I can come back to.
:::

import TOCInline from '@theme/TOCInline';

<TOCInline toc={toc}/>

## **Type Checking** {#type-checking}

### **allowUnreachableCode** {#allowunreachablecode}

Controls whether unreachable code is allowed.

**Example:**

```tsx
function example1() {
  return;
  console.log("This code will never run"); // No error if allowUnreachableCode is true
}
```

### **allowUnusedLabels** {#allowunusedlabels}

Controls whether unused labels are allowed.

**Example:**

```tsx
// No error if allowUnusedLabels is true
unusedLabel: for (let i = 0; i < 10; i++) {
  if (i === 5) {
    break;
  }
}
```

### **alwaysStrict** {#alwaysstrict}

Controls whether code is parsed in ECMAScript strict mode and whether strict mode is enforced in the emitted JavaScript by inserting "use strict".

**Example:**

```tsx
function example2() {
  // "use strict"; is inserted here automatically
  let x = 1;
  delete x; // This throws an error in strict mode
}
```

### **exactOptionalPropertyTypes** {#exactoptionalpropertytypes}

Controls how precisely optional property types are checked, including whether an optional property can be assigned `undefined`.

**Example:**

```tsx
interface User {
  name: string;
  age?: number;
}

const user1: User = { name: "Alice" };
const user2: User = { name: "Bob", age: undefined }; // Error if exactOptionalPropertyTypes is true
```

### **noFallthroughCasesInSwitch** {#nofallthroughcasesinswitch}

Controls whether case fallthrough is prohibited in switch statements.

**Example:**

```tsx
function example3(x: number) {
  switch (x) {
    case 1:
      console.log("1");
    // Without break, this falls through; an error if noFallthroughCasesInSwitch is true
    case 2:
      console.log("2");
      break;
    default:
      console.log("default");
  }
}
```

### **noImplicitAny** {#noimplicitany}

Controls whether an error is reported when a variable or parameter has no explicitly specified type.

**Example:**

```tsx
function example1(x) {
  // Error if noImplicitAny is true, because x has no specified type
  console.log(x);
}
```

### **noImplicitOverride** {#noimplicitoverride}

Controls whether overriding a base class method requires the explicit `override` keyword.

**Example:**

```tsx
class Base {
  greet() {
    console.log("Hello from Base");
  }
}

class Derived extends Base {
  override greet() {
    // With noImplicitOverride, omitting override here is an error
    console.log("Hello from Derived");
  }
}
```

### **noImplicitReturns** {#noimplicitreturns}

Controls whether an error is reported when not all code paths in a function explicitly return a value.

**Example:**

```tsx
function example2(condition: boolean): number {
  if (condition) {
    return 1;
  }
  // Error if noImplicitReturns is true, because not all paths return a value
}
```

### **noImplicitThis** {#noimplicitthis}

Controls whether an error is reported when a `this` expression has type `any`.

**Example:**

```tsx
class Example {
  value: number = 0;

  logValue() {
    console.log(this.value);
  }

  method() {
    [1, 2, 3].forEach(function () {
      console.log(this.value); // Error if noImplicitThis is true, because the type of this is not explicitly specified
    });
  }
}
```

### **noPropertyAccessFromIndexSignature** {#nopropertyaccessfromindexsignature}

Use dot syntax (`obj.key`) for known properties. This option requires bracket syntax (`obj["key"]`) when a property comes from an index signature.

**Example:**

```tsx
interface GameSettings {
  // Explicitly defined properties
  speed: "fast" | "medium" | "slow";
  quality: "high" | "low";

  // Index signature: other, unspecified properties are strings
  [key: string]: string;
}

const settings: GameSettings = {
  speed: "fast",
  quality: "high",
  username: "player1",
};

console.log(settings.speed); // Valid access
console.log(settings.quality); // Valid access

// The following is an error if noPropertyAccessFromIndexSignature is true
console.log(settings.username);
// Property 'username' comes from an index signature, so it must be accessed with ['username'].

// Use index syntax instead
console.log(settings["username"]); // Valid access
```

### **noUncheckedIndexedAccess** {#nouncheckedindexedaccess}

Controls stricter checks on property access through index signatures. When enabled, an access that relies on the index signature has a type that includes `undefined`.

**Example:**

```tsx
interface MyObject {
  [key: string]: string;
}

const obj: MyObject = {
  knownProperty: "value",
};

const value = obj["unknownProperty"]; // With noUncheckedIndexedAccess, value has type string | undefined
if (value !== undefined) {
  console.log(value.toUpperCase()); // Avoid calling a method on undefined
}
```

### **noUnusedLocals** {#nounusedlocals}

Controls whether unused local variables are reported as errors.

**Example:**

```tsx
function example1() {
  const unusedVariable = 42; // Error if noUnusedLocals is true, because this variable is unused
  const usedVariable = 24;
  console.log(usedVariable); // This variable is used, so there is no issue
}
```

### **noUnusedParameters** {#nounusedparameters}

Controls whether unused function parameters are reported as errors.

**Example:**

```tsx
function example2(unusedParam: number, usedParam: number) {
  // Error on unusedParam if noUnusedParameters is true, because it is unused
  console.log(usedParam); // This parameter is used, so there is no issue
}
```

### **strict** {#strict}

Enables all strict type-checking options. This is the main switch for the various strict-mode checks.

**Related Rules:**

- [`alwaysStrict`](https://www.typescriptlang.org/tsconfig/#alwaysStrict)
- [`strictNullChecks`](https://www.typescriptlang.org/tsconfig/#strictNullChecks)
- [`strictBindCallApply`](https://www.typescriptlang.org/tsconfig/#strictBindCallApply)
- [`strictFunctionTypes`](https://www.typescriptlang.org/tsconfig/#strictFunctionTypes)
- [`strictPropertyInitialization`](https://www.typescriptlang.org/tsconfig/#strictPropertyInitialization)
- [`noImplicitAny`](https://www.typescriptlang.org/tsconfig/#noImplicitAny)
- [`noImplicitThis`](https://www.typescriptlang.org/tsconfig/#noImplicitThis)
- [`useUnknownInCatchVariables`](https://www.typescriptlang.org/tsconfig/#useUnknownInCatchVariables)

### **strictBindCallApply** {#strictbindcallapply}

Controls strict checking of `Function.prototype.bind`, `call`, and `apply`.

**Example:**

```tsx
function example4(a: number, b: string) {
  console.log(a, b);
}

const boundFunction = example4.bind(null, 42); // With strictBindCallApply, bind arguments must match the original function
boundFunction("hello"); // Works

// Errors are reported if the argument types for bind, call, or apply do not match
example4.call(null, 42, "hello"); // Works
example4.apply(null, [42, "hello"]); // Works
```

### **strictFunctionTypes** {#strictfunctiontypes}

Enables strict function type checking, with stricter compatibility checks on parameter and return types.

**Example:**

```tsx
type Handler = (a: number) => void;

function example1(handler: Handler) {
  handler(42);
}

const validHandler: Handler = (a) => console.log(a);
example1(validHandler); // Works

const invalidHandler = (a: string) => console.log(a);
// Error if strictFunctionTypes is true, because the parameter types do not match
// example1(invalidHandler);
```

### **strictNullChecks** {#strictnullchecks}

Enables strict null checking. When enabled, null and undefined cannot be assigned to other types unless explicitly allowed.

**Example:**

```tsx
function example2(value: string | null) {
  if (value !== null) {
    console.log(value.toUpperCase()); // With strictNullChecks, check for null first
  }
}

let nullableString: string | null = "Hello";
// nullableString = null; // Works

let nonNullableString: string = "Hello";
// nonNullableString = null; // Error if strictNullChecks is true
```

### **strictPropertyInitialization** {#strictpropertyinitialization}

Enables strict property initialization checks. Every class property must be initialized in the constructor or at its declaration.

**Example:**

```tsx
class Example3 {
  initializedProperty: string = "Hello";
  uninitializedProperty: string; // Error if strictPropertyInitialization is true

  constructor() {
    this.uninitializedProperty = "World"; // Initialized correctly
  }
}
```

### **useUnknownInCatchVariables** {#useunknownincatchvariables}

Uses `unknown` instead of `any` for catch variables. This improves type safety by requiring developers to handle an unknown type explicitly.

**Example:**

```tsx
try {
  throw new Error("Something went wrong");
} catch (error: unknown) {
  if (error instanceof Error) {
    console.log(error.message); // With useUnknownInCatchVariables, check the type of error first
  }
}
```

<br/>

## **Modules** {#modules}

### **allowArbitraryExtensions** {#allowarbitraryextensions}

Allows imports of files with nonstandard extensions. When an import path ends with an extension other than JavaScript or TypeScript, the compiler looks for a declaration file named `{file basename}.d.{extension}.ts`.

**Example:**

Suppose you have a CSS file and its TypeScript declaration file:

```css
/* app.css */
.cookie-banner {
  display: none;
}
```

The corresponding declaration file:

```tsx
// app.d.css.ts
declare const css: {
  cookieBanner: string;
};
export default css;
```

Import the CSS file in TypeScript:

```tsx
// App.tsx
import styles from "./app.css"; // Allowed if allowArbitraryExtensions is true
console.log(styles.cookieBanner); // "string"
```

### **allowImportingTsExtensions** {#allowimportingtsextensions}

Allows TypeScript files to import each other using TypeScript-specific extensions such as `.ts`, `.mts`, or `.tsx`.

This option is allowed only with `--noEmit` or `--emitDeclarationOnly`, because those paths cannot be resolved in the emitted JavaScript. Your resolver—such as a bundler, runtime, or another tool—is expected to make these imports between `.ts` files work.

**Example:**

Suppose you have two TypeScript files:

```tsx
// utils.ts
export const foo = () => "Hello, World!";
```

In the other file, include the extension explicitly in the import:

```tsx
// index.ts
import { foo } from "./utils.ts"; // Allowed if allowImportingTsExtensions is true
console.log(foo());
```

### **allowUmdGlobalAccess** {#allowumdglobalaccess}

When `true`, allows access to UMD globals inside module files: files that contain imports and/or exports. Without this option, using a UMD module's exports requires an import declaration.

**Example:**

Suppose you use a UMD module:

```jsx
// utils.js (UMD module)
(function (root, factory) {
  if (typeof define === "function" && define.amd) {
    // AMD
    define([], factory);
  } else if (typeof module === "object" && module.exports) {
    // Node
    module.exports = factory();
  } else {
    // Global variable
    root.myLibrary = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  return {
    foo: function () {
      return "Hello, World!";
    },
  };
});
```

Access the global directly from TypeScript:

```tsx
// index.ts
declare var myLibrary: any;

console.log(myLibrary.foo()); // Allowed if allowUmdGlobalAccess is true
```

### **baseUrl** {#baseurl}

Sets the base path for relative module imports. It is primarily used to resolve non-absolute module paths, allowing shorter imports within a project.

**Example:**

Suppose your project has this structure:

```
src/
  components/
    Header.ts
  utils/
    helpers.ts
tsconfig.json

```

Set `baseUrl` to `src` in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "baseUrl": "src"
  }
}
```

You can then import modules from `Header.ts` using paths relative to `src`:

```tsx
// src/components/Header.ts
import { helperFunction } from "utils/helpers"; // Allowed if baseUrl is src
```

This keeps imports shorter and avoids cumbersome relative paths such as `../../utils/helpers`.

### **customConditions** {#customconditions}

`customConditions` specifies additional conditions to consider when resolving the `exports` or `imports` fields in `package.json`. These are added to the resolver's default list of conditions.

**Example:**

Suppose you configure `customConditions` in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "es2022",
    "moduleResolution": "bundler",
    "customConditions": ["my-condition"]
  }
}
```

TypeScript will then consider `my-condition` when reading the `exports` or `imports` fields in `package.json`.

For example, suppose `package.json` contains:

```json
{
  "name": "my-package",
  "version": "1.0.0",
  "exports": {
    ".": {
      "my-condition": "./foo.mjs",
      "node": "./bar.mjs",
      "import": "./baz.mjs",
      "require": "./biz.mjs"
    }
  }
}
```

When importing from TypeScript:

```tsx
// main.ts
import myPackage from "my-package";
// TypeScript resolves to `./foo.mjs` using `my-condition`
```

With `customConditions` configured, TypeScript gives priority to files matching `my-condition` when resolving `exports` or `imports`. In this example, it resolves `my-package` to `./foo.mjs` instead of a file matching another condition.

Custom conditions let module resolution adapt to different runtimes and configuration needs. This is useful when an application needs different export files in different environments: conditions can select different versions of a module for greater flexibility.

<aside>
⚠️ This option works only when `--moduleResolution` is `node16`, `nodenext`, or `bundler`.

</aside>

### **module** {#module}

`module` selects the JavaScript module format TypeScript emits for different environments and requirements. The main options and their uses are:

1. **CommonJS**
   - For Node.js environments.
   - Emits CommonJS modules.
   - Example:
     ```jsx
     "use strict";
     Object.defineProperty(exports, "__esModule", { value: true });
     exports.twoPi = void 0;
     const constants_1 = require("./constants");
     exports.twoPi = constants_1.valueOfPi * 2;
     ```
2. **UMD**
   - For code that runs in multiple environments, such as Node.js, AMD module systems, and globals.
   - Example:
     ```jsx
     (function (factory) {
       if (typeof module === "object" && typeof module.exports === "object") {
         var v = factory(require, exports);
         if (v !== undefined) module.exports = v;
       } else if (typeof define === "function" && define.amd) {
         define(["require", "exports", "./constants"], factory);
       }
     })(function (require, exports) {
       "use strict";
       Object.defineProperty(exports, "__esModule", { value: true });
       exports.twoPi = void 0;
       const constants_1 = require("./constants");
       exports.twoPi = constants_1.valueOfPi * 2;
     });
     ```
3. **AMD**
   - For asynchronous module definitions in browsers.
   - Example:
     ```jsx
     define(["require", "exports", "./constants"], function (
       require,
       exports,
       constants_1
     ) {
       "use strict";
       Object.defineProperty(exports, "__esModule", { value: true });
       exports.twoPi = void 0;
       exports.twoPi = constants_1.valueOfPi * 2;
     });
     ```
4. **System**
   - Loads modules with SystemJS.
   - Example:
     ```jsx
     System.register(["./constants"], function (exports_1, context_1) {
       "use strict";
       var constants_1, twoPi;
       var __moduleName = context_1 && context_1.id;
       return {
         setters: [
           function (constants_1_1) {
             constants_1 = constants_1_1;
           },
         ],
         execute: function () {
           exports_1("twoPi", (twoPi = constants_1.valueOfPi * 2));
         },
       };
     });
     ```
5. **ESNext, ES2022**
   - For modern JavaScript environments; emits ES modules.
   - Supports newer JavaScript features such as dynamic imports (`import()`) and top-level await.
   - Example:
     ```jsx
     import { valueOfPi } from "./constants";
     export const twoPi = valueOfPi * 2;
     ```
6. **node16, nodenext**
   - Supported since TypeScript 4.7. Integrates with Node.js's native ECMAScript module support, choosing CommonJS or ES2020 output based on the file extension and the `type` field in the nearest `package.json`.
   - Example:
     ```jsx
     import { valueOfPi } from "./constants";
     export const twoPi = valueOfPi * 2;
     ```
7. **preserve**
   - In `--module preserve` mode, preserves the original ECMAScript imports and exports while allowing CommonJS and ECMAScript module statements to be mixed.
   - Example:
     ```tsx
     import { valueOfPi } from "./constants";
     const constants = require("./constants");
     export const piSquared = valueOfPi * constants.valueOfPi;
     ```

### **moduleResolution** {#moduleresolution}

`moduleResolution` selects the strategy TypeScript uses to resolve module import paths during compilation. Different strategies suit different environments and requirements:

1. **node16 or nodenext**
   - For modern versions of Node.js.
   - Node.js 12 and later support separate resolution algorithms for **ECMAScript imports** and **CommonJS require**.
   - Combined with the corresponding `module` value, selects the appropriate resolution algorithm based on the import or require Node.js will see in the emitted JavaScript.
2. **node10**
   - For versions before Node.js 10, supporting only CommonJS require.
   - Usually unnecessary in modern code.
3. **bundler**
   - For bundlers.
   - Like `node16` and `nodenext`, supports the `imports` and `exports` fields in `package.json`.
   - Unlike Node.js resolution modes, does not require file extensions on relative imports.
4. **classic**
   - The resolution mode used before TypeScript 1.6.
   - Using `classic` is not recommended.

### **moduleSuffixes** {#modulesuffixes}

`moduleSuffixes` specifies a list of suffixes to try when importing modules. TypeScript tries them in order until it finds a match.

**Example:**

Suppose you have this file structure:

```css
src/
  utils.ts
  utils.test.ts
  tsconfig.json
```

Configure `moduleSuffixes` in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "moduleSuffixes": [".test", ""]
  }
}
```

Importing `./utils` will try `./utils.test.ts` first, then `./utils.ts` if it cannot find the first file:

```tsx
// main.ts
import { foo } from "./utils"; // Matches utils.test.ts first, then utils.ts
```

### **noResolve** {#noresolve}

By default, TypeScript follows imports and `<reference>` directives in the initial file set and adds the resolved files to the program. `noResolve` stops those imports and references from expanding the file set. TypeScript still checks that each import resolves to a valid module.

**Example:**

Suppose you have this file structure:

```css
src/
  main.ts
  utils.ts
  tsconfig.json
```

Configure `noResolve` in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "noResolve": true
  }
}
```

**TypeScript file:**

```tsx
// main.ts
import { foo } from "./utils"; // TypeScript does not resolve and compile utils.ts
```

### **paths** {#paths}

`paths` defines custom mappings for module imports. This is useful when restructuring a project or simplifying imports.

**Example:**

Suppose you have this file structure:

```
src/
  components/
    Header.ts
  utils/
    helpers.ts
  tsconfig.json
```

Configure `paths` in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "baseUrl": "./src",
    "paths": {
      "@components/*": ["components/*"],
      "@utils/*": ["utils/*"]
    }
  }
}
```

You can then import modules using aliases:

```tsx
// main.ts
import { Header } from "@components/Header";
import { helperFunction } from "@utils/helpers";
```

### **resolveJsonModule** {#resolvejsonmodule}

`resolveJsonModule` allows `.json` imports, making their contents available as modules. This is useful for projects that use JSON configuration or data files.

**Example:**

Suppose you have this file structure:

```
src/
  config.json
  tsconfig.json
```

Configure `resolveJsonModule` in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "resolveJsonModule": true
  }
}
```

**JSON file:**

```json
// config.json
{
  "apiEndpoint": "https://api.example.com",
  "timeout": 5000
}
```

**TypeScript file:**

```tsx
// main.ts
import config from "./config.json";

console.log(config.apiEndpoint); // "https://api.example.com"
console.log(config.timeout); // 5000
```

### **resolvePackageJsonExports** {#resolvepackagejsonexports}

`resolvePackageJsonExports` makes module resolution consider the `exports` field in `package.json`. This supports modern JavaScript package structures and different import formats.

**Default:**

- `true` when `moduleResolution` is `node16`, `nodenext`, or `bundler`.
- `false` otherwise.

**Example:**

Suppose `package.json` has this `exports` field:

```json
{
  "name": "my-package",
  "exports": {
    ".": {
      "import": "./esm/index.js",
      "require": "./cjs/index.js"
    }
  }
}
```

When you import the package, TypeScript uses `exports` to choose the appropriate module file.

### **resolvePackageJsonImports** {#resolvepackagejsonimports}

`resolvePackageJsonImports` makes resolution of imports beginning with `#` consider the `imports` field in `package.json`. This is useful for custom path mappings.

**Default:**

- `true` when `moduleResolution` is `node16`, `nodenext`, or `bundler`.
- `false` otherwise.

**Example:**

Suppose `package.json` has this `imports` field:

```json
{
  "name": "my-project",
  "imports": {
    "#utils/*": "./src/utils/*"
  }
}
```

An import such as `#utils/helpers` then resolves to the appropriate file through `imports`.

### **rootDir** {#rootdir}

`rootDir` specifies the root directory for compilation inputs. TypeScript preserves their directory structure in the output directory.

**Default:**

- The longest common path of all non-declaration files. With `composite`, it defaults to the directory containing `tsconfig.json`.

**Example:**

Suppose the project has this structure:

```css
MyProj
├── tsconfig.json
├── core
│   ├── a.ts
│   ├── b.ts
│   ├── sub
│   │   ├── c.ts

```

Here, `rootDir` defaults to `core/`. To preserve the `core` directory in the output, set `rootDir` to `.` in `tsconfig.json`:

The emitted file structure will then include `core`:

```css
MyProj
├── dist
│   ├── core
│   │   ├── a.js
│   │   ├── b.js
│   │   ├── sub
│   │   │   ├── c.js

```

### **rootDirs** {#rootdirs}

`rootDirs` treats several directories as parts of one virtual directory structure. This is useful in projects with multiple source directories.

**Example:**

Suppose the project has this structure:

```css
src
└── views
    └── view1.ts
    └── view2.ts
generated
└── templates
    └── views
        └── template1.ts
```

Configure `rootDirs` in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "rootDirs": ["src/views", "generated/templates/views"]
  }
}
```

TypeScript treats `src/views` and `generated/templates/views` as one virtual directory structure, allowing modules in either directory to import one another.

**TypeScript file:**

```tsx
// src/views/view1.ts
import { template1 } from "./template1"; // Can import generated/templates/views/template1.ts
```

### **typeRoots** {#typeroots}

`typeRoots` specifies where TypeScript looks for type declarations. It lets you customize the search locations instead of using the default `node_modules/@types` directory.

**Example:**

Suppose your project has this structure:

```vbnet
MyProj
├── tsconfig.json
├── custom_typings
│   ├── lib
│   │   ├── index.d.ts

```

Configure `typeRoots` in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "typeRoots": ["./custom_typings"]
  }
}
```

TypeScript then looks for declarations in `custom_typings` instead of the default `node_modules/@types`.

### **types** {#types}

`types` specifies the type declaration packages included in compilation. It gives precise control over which declarations are included, rather than automatically including everything under `node_modules/@types`.

**Example:**

Suppose a project uses `lodash` and `jquery`, but you only want to include the declarations for `lodash`.

Configure `types` in `tsconfig.json`:

```json
{
  "compilerOptions": {
    "types": ["lodash"]
  }
}
```

Only the `lodash` declarations are then included, leaving out `jquery` and other packages.

<br/>

## **Emit** {#emit}

### **declaration** {#declaration}

`declaration` enables generation of `.d.ts` type declaration files.

**Example:**

Suppose your directory structure is:

```css
src/
  index.ts
  utils.ts
tsconfig.json
```

Compilation then produces the corresponding `.d.ts` files:

```
dist/
  index.js
  index.d.ts
  utils.js
  utils.d.ts
```

### **declarationDir** {#declarationdir}

`declarationDir` specifies the destination for generated type declaration files. This is useful for keeping output separate from source files.

**Example:**

Suppose your project has this structure:

```css
src/
  index.ts
  utils.ts
tsconfig.json
```

The generated declarations go in `types`:

```
types/
  index.d.ts
  utils.d.ts
dist/
  index.js
  utils.js
```

### **declarationMap** {#declarationmap}

`declarationMap` enables `.d.ts.map` files, which map `.d.ts` declarations back to their sources. They are useful for debugging declarations and tracing type information to the original TypeScript files.

**Example:**

Compilation then produces the corresponding `.d.ts.map` files:

```arduino
dist/
  index.js
  index.d.ts
  index.d.ts.map
  utils.js
  utils.d.ts
  utils.d.ts.map
```

### **downlevelIteration** {#downleveliteration}

`downlevelIteration` enables correct compilation of iterators for older JavaScript targets such as ES5. This is useful when supporting older runtimes.

**Example:**

Suppose you have this code:

```tsx
const array = [1, 2, 3];
for (const value of array) {
  console.log(value);
}
```

The emitted JavaScript then handles iteration correctly, even when targeting ES5:

```jsx
var array = [1, 2, 3];
for (var _i = 0, array_1 = array; _i < array_1.length; _i++) {
  var value = array_1[_i];
  console.log(value);
}
```

### **emitBOM** {#emitbom}

`emitBOM` controls whether emitted files include a BOM (Byte Order Mark). Some runtimes require a BOM to interpret JavaScript correctly; others do not support it.

### **emitDeclarationOnly** {#emitdeclarationonly}

`emitDeclarationOnly` emits only declarations, without corresponding JavaScript files. This is useful when you only need to provide types rather than runnable code.

**Example:**

Suppose your project has this structure:

```css
src/
  index.ts
  utils.ts
```

With `emitDeclarationOnly` set to `true`, compilation produces only `.d.ts` files, without corresponding `.js` files:

```
dist/
  index.d.ts
  utils.d.ts
```

### **importHelpers** {#importhelpers}

`importHelpers` reduces the size of the emitted code by importing helpers such as `__extends` and `__assign` from `tslib`. In a project with several files, they can share the library implementation instead of each emitting a copy of the same function.

**Example:**

Suppose you have this TypeScript file:

```tsx
// index.ts
class Base {
  constructor(public name: string) {}
}

class Derived extends Base {
  constructor(name: string, public age: number) {
    super(name);
  }
}
```

With `importHelpers` set to `true`, the emitted `index.js` uses helpers from `tslib`:

```jsx
import { __extends } from "tslib";

var Base = /** @class */ (function () {
  function Base(name) {
    this.name = name;
  }
  return Base;
})();

var Derived = /** @class */ (function (_super) {
  __extends(Derived, _super);
  function Derived(name, age) {
    var _this = _super.call(this, name) || this;
    _this.age = age;
    return _this;
  }
  return Derived;
})(Base);
```

### **inlineSourceMap** {#inlinesourcemap}

`inlineSourceMap` embeds the source map in the generated JavaScript instead of creating a separate `.map` file.

**Example:**

Suppose you have this TypeScript file:

```tsx
// index.ts
const message = "Hello, World!";
console.log(message);
```

With `inlineSourceMap` set to `true`, the emitted `index.js` includes an inline source map:

```jsx
var message = "Hello, World!";
console.log(message);
//# sourceMappingURL=data:application/json;base64,...
```

### **inlineSources** {#inlinesources}

`inlineSources` embeds the TypeScript source contents in the source map. This is useful for debugging: the debugger can show the original TypeScript without needing separate source files.

**Example:**

Suppose you have this TypeScript file:

```tsx
// index.ts
const message = "Hello, World!";
console.log(message);
```

With `inlineSources` set to `true`, the source map in the emitted `index.js` includes the TypeScript source contents:

```jsx
var message = "Hello, World!";
console.log(message);
//# sourceMappingURL=data:application/json;base64,...
/* sourceMapping comment includes the inlined source */
```

### **mapRoot** {#maproot}

`mapRoot` tells the debugger where to load source maps. TypeScript writes that location into the JavaScript file's `sourceMappingURL` comment. The compiler still emits the map next to the JavaScript file.

**Example:**

Suppose your project has this structure:

```css
src/
  index.ts
dist/
  js/
tsconfig.json
```

Say you're going to serve the maps from `https://example.com/maps/`. Set that URL in `tsconfig.json`.

```json
{
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist/js",
    "sourceMap": true,
    "mapRoot": "https://example.com/maps/"
  }
}
```

The resulting file structure is:

```arduino
dist/
  js/
    index.js
    index.js.map
```

The last line of `index.js` is `//# sourceMappingURL=https://example.com/maps/index.js.map`. Publish the map separately at that URL when you deploy.

### **newLine** {#newline}

`newLine` specifies the line endings used in emitted files, allowing them to match different operating systems or code style requirements.

Available values:

- `crlf`: carriage return and line feed, for Windows.
- `lf`: line feed, for Unix/Linux and macOS.

**Example:**

Suppose you have this TypeScript file:

```tsx
// index.ts
const message = "Hello, World!";
console.log(message);
```

The examples below use `␍` and `␊` to make CR and LF visible. The string itself stays the same. Here's an excerpt from the output with `newLine: "lf"`.

```text
const message = "Hello, World!";␊
console.log(message);␊
```

Here's the same excerpt with `newLine: "crlf"`.

```text
const message = "Hello, World!";␍␊
console.log(message);␍␊
```

### **noEmit** {#noemit}

`noEmit` prevents the compiler from generating any output files. Use it when you want type checking without emitted files.

### **noEmitHelpers** {#noemithelpers}

`noEmitHelpers` prevents TypeScript from generating helpers such as `__extends`, `__awaiter`, and `__generator`, expecting custom global implementations instead. This reduces emitted code, particularly when several files need the same helpers.

**Example:**

Suppose you have this TypeScript code using an `async` function:

```tsx
const getAPI = async (url: string) => {
  // Get API
  return {};
};
```

Without `noEmitHelpers`, the emitted JavaScript includes helper functions:

```jsx
"use strict";
var __awaiter =
  (this && this.__awaiter) ||
  function (thisArg, _arguments, P, generator) {
    function adopt(value) {
      return value instanceof P
        ? value
        : new P(function (resolve) {
            resolve(value);
          });
    }
    return new (P || (P = Promise))(function (resolve, reject) {
      function fulfilled(value) {
        try {
          step(generator.next(value));
        } catch (e) {
          reject(e);
        }
      }
      function rejected(value) {
        try {
          step(generator["throw"](value));
        } catch (e) {
          reject(e);
        }
      }
      function step(result) {
        result.done
          ? resolve(result.value)
          : adopt(result.value).then(fulfilled, rejected);
      }
      step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
  };
var __generator =
  (this && this.__generator) ||
  function (thisArg, body) {
    var _ = {
        label: 0,
        sent: function () {
          if (t[0] & 1) throw t[1];
          return t[1];
        },
        trys: [],
        ops: [],
      },
      f,
      y,
      t,
      g;
    return (
      (g = { next: verb(0), throw: verb(1), return: verb(2) }),
      typeof Symbol === "function" &&
        (g[Symbol.iterator] = function () {
          return this;
        }),
      g
    );
    function verb(n) {
      return function (v) {
        return step([n, v]);
      };
    }
    function step(op) {
      if (f) throw new TypeError("Generator is already executing.");
      while ((g && ((g = 0), op[0] && (_ = 0)), _))
        try {
          if (
            ((f = 1),
            y &&
              (t =
                op[0] & 2
                  ? y["return"]
                  : op[0]
                  ? y["throw"] || ((t = y["return"]) && t.call(y), 0)
                  : y.next) &&
              !(t = t.call(y, op[1])).done)
          )
            return t;
          if (((y = 0), t)) op = [op[0] & 2, t.value];
          switch (op[0]) {
            case 0:
            case 1:
              t = op;
              break;
            case 4:
              _.label++;
              return { value: op[1], done: false };
            case 5:
              _.label++;
              y = op[1];
              op = [0];
              continue;
            case 7:
              op = _.ops.pop();
              _.trys.pop();
              continue;
            default:
              if (
                !((t = _.trys), (t = t.length > 0 && t[t.length - 1])) &&
                (op[0] === 6 || op[0] === 2)
              ) {
                _ = 0;
                continue;
              }
              if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) {
                _.label = op[1];
                break;
              }
              if (op[0] === 6 && _.label < t[1]) {
                _.label = t[1];
                t = op;
                break;
              }
              if (t && _.label < t[2]) {
                _.label = t[2];
                _.ops.push(op);
                break;
              }
              if (t[2]) _.ops.pop();
              _.trys.pop();
              continue;
          }
          op = body.call(thisArg, _);
        } catch (e) {
          op = [6, e];
          y = 0;
        } finally {
          f = t = 0;
        }
      if (op[0] & 5) throw op[1];
      return { value: op[0] ? op[1] : void 0, done: true };
    }
  };
var getAPI = function (url) {
  return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
      // Get API
      return [2 /*return*/, {}];
    });
  });
};
```

With `noEmitHelpers` set to `true`, TypeScript no longer inlines these helpers and expects you to provide them globally:

```tsx
// Provide __awaiter and __generator globally
global.__awaiter = function (thisArg, _arguments, P, generator) {
  // Helper implementation...
};

global.__generator = function (thisArg, body) {
  // Helper implementation...
};
```

The emitted JavaScript then uses your global helpers:

```jsx
"use strict";
var getAPI = function (url) {
  return __awaiter(void 0, void 0, void 0, function () {
    return __generator(this, function (_a) {
      // Get API
      return [2 /*return*/, {}];
    });
  });
};
```

This gives you full control over helper implementations while reducing the size of the generated JavaScript files.

### **noEmitOnError** {#noemitonerror}

`noEmitOnError` prevents any output when type-checking errors occur during compilation. Files are emitted only when the code has no errors.

**Example:**

Suppose you have this TypeScript file:

```tsx
// index.ts
const message: number = "Hello, World!"; // Type error
console.log(message);
```

With `noEmitOnError` set to `true`, the type error prevents `index.js` from being generated, helping keep erroneous code out of production:

### **outDir** {#outdir}

`outDir` specifies the compilation output directory. It keeps the source tree tidy by placing generated JavaScript, source maps, and declarations in the chosen directory.

**Example:**

Suppose your project has this structure:

```css
src/
  index.ts
  utils.ts
tsconfig.json
```

The resulting file structure is:

```css
dist/
  index.js
  utils.js
src/
  index.ts
  utils.ts
```

### **outFile** {#outfile}

`outFile` combines all input files into one output file. This is typically used for applications that need a single file, such as single-page applications or combined scripts.

**Example:**

Suppose your project has this structure:

```css
src/
  a.ts
  b.ts
tsconfig.json
```

Set `outFile` to `"dist/output.js"` in `tsconfig.json` to combine all inputs into `output.js`:

The resulting file structure is:

```css
dist/
  output.js
src/
  a.ts
  b.ts
```

### **preserveConstEnums** {#preserveconstenums}

`preserveConstEnums` controls whether `const enum` declarations are retained. By default, TypeScript inlines their values and removes the declarations. Enabling this option keeps the declarations in the output.

**Example:**

Suppose you have this TypeScript file:

```tsx
// enums.ts
export const enum Colors {
  Red,
  Green,
  Blue,
}

// index.ts
import { Colors } from "./enums";

console.log(Colors.Red);
```

With `preserveConstEnums` set to `true`, the emitted JavaScript retains the `const enum` declaration:

```jsx
// enums.js
export const enum Colors {
  Red,
  Green,
  Blue
}

// index.js
import { Colors } from "./enums";

console.log(Colors.Red);
```

With `preserveConstEnums` set to `false`, the emitted JavaScript inlines the values and removes the declaration:

```jsx
// index.js
console.log(0 /* Colors.Red */);
```

### **removeComments** {#removecomments}

`removeComments` controls whether comments are removed from the output. This can reduce file size and remove unnecessary comments.

**Example:**

Suppose you have this TypeScript file:

```tsx
// index.ts
// This is a comment
const message = "Hello, World!";
console.log(message); // Log the message
```

With `removeComments` set to `true`, the emitted JavaScript contains no comments:

```jsx
const message = "Hello, World!";
console.log(message);
```

### **sourceMap** {#sourcemap}

`sourceMap` controls whether TypeScript emits corresponding `.map` files, which map generated JavaScript back to the original TypeScript for debugging.

### **sourceRoot** {#sourceroot}

`sourceRoot` specifies the root path to TypeScript source files in source maps. This is useful when output files follow a different directory structure from the sources.

### **stripInternal** {#stripinternal}

`stripInternal` omits declarations marked with `/** @internal */` from the generated `.d.ts` files. Use it to keep internal APIs out of the types you expose to end users.

**Example:**

Suppose you have this TypeScript file:

```tsx
// api.ts
/** @internal */
export function internalFunction() {
  console.log("This is an internal function");
}

export function publicFunction() {
  console.log("This is a public function");
}
```

Set `stripInternal` to `true` in `tsconfig.json`. The generated `api.d.ts` then omits the internal `internalFunction` declaration:

```tsx
// api.d.ts
export declare function publicFunction(): void;
```

<br/>

## **JavaScript Support** {#javascript-support}

### **allowJs** {#allowjs}

`allowJs` lets the TypeScript compiler compile JavaScript files. This supports gradual migration from JavaScript to TypeScript: convert files one at a time instead of all at once.

### **checkJs** {#checkjs}

`checkJs` enables syntax and type checking in JavaScript files. This introduces static checking into JavaScript projects and helps catch more potential errors.

### **maxNodeModuleJsDepth** {#maxnodemodulejsdepth}

`maxNodeModuleJsDepth` sets the maximum depth for recursively finding and loading JavaScript files in `node_modules`. It works only with `allowJs` and is used to infer types from JavaScript files in `node_modules`.

The default is `0`. Keeping that default and using `.d.ts` files to describe module shapes explicitly is recommended.

<br/>

## **Editor Support** {#editor-support}

### **disableSizeLimit** {#disablesizelimit}

`disableSizeLimit` removes the compiler's file size limit. The default limit prevents performance problems from processing very large files; enabling this option removes that restriction.

**Example:**

Suppose you have a very large TypeScript file:

```tsx
// largeFile.ts
const largeArray = new Array(1000000).fill(0);
console.log(largeArray);
```

With `disableSizeLimit` set to `true`, TypeScript allows this large file to compile without an error:

### **plugins** {#plugins}

`plugins` configures language service plugins that run in the editor. They can provide additional information based on TypeScript files, enhance communication between TypeScript and the editor, or supply custom error messages.

**Example:**

Suppose you want language service plugins to improve the TypeScript editing experience:

```json
{
  "compilerOptions": {
    "plugins": [
      {
        "name": "ts-sql-plugin"
      },
      {
        "name": "typescript-styled-plugin"
      },
      {
        "name": "typescript-eslint-language-service"
      },
      {
        "name": "ts-graphql-plugin"
      }
    ]
  }
}
```

**Common plugins:**

- `ts-sql-plugin`: SQL syntax checking in template strings.
- `typescript-styled-plugin`: CSS syntax checking in template strings.
- `typescript-eslint-language-service`: ESLint errors and suggested fixes in compiler output.
- `ts-graphql-plugin`: Validation and autocomplete for GraphQL query template strings.

<br/>

## **Interop Constraints** {#interop-constraints}

### **allowSyntheticDefaultImports** {#allowsyntheticdefaultimports}

`allowSyntheticDefaultImports` allows default import syntax even when a module has no explicit default export. This is useful with tools such as Babel that create default exports automatically, allowing simpler code.

**Example:**

Suppose you have this JavaScript file:

```jsx
// utilFunctions.js
const getStringLength = (str) => str.length;

module.exports = {
  getStringLength,
};
```

With `allowSyntheticDefaultImports` set to `true`, you can import it in TypeScript using default import syntax:

```json
{
  "compilerOptions": {
    "allowSyntheticDefaultImports": true
  }
}
```

```tsx
// index.ts
import utils from "./utilFunctions";

const count = utils.getStringLength("Check JS");
console.log(count); // Works because allowSyntheticDefaultImports is enabled
```

With `allowSyntheticDefaultImports` set to `false`, this example uses a namespace import:

```tsx
// index.ts
import * as utils from "./utilFunctions";

const count = utils.getStringLength("Check JS");
console.log(count); // Also works, but the syntax is more verbose
```

With `allowSyntheticDefaultImports` enabled, you can import a module as though it had a default export even when it does not explicitly provide one. This option changes how TypeScript checks the import to match tools such as Babel. The emitted JavaScript stays the same.

### **esModuleInterop** {#esmoduleinterop}

`esModuleInterop` enables interoperability between ECMAScript and CommonJS modules. It corrects inconsistencies in how TypeScript handles these modules so the output follows the ECMAScript standard.

**Background**

By default, when `esModuleInterop` is `false` or unset, TypeScript handles CommonJS/AMD/UMD modules much like ES6 modules. This creates two main problems:

1. **Namespace imports:** `import * as x from "x"`

   By default, TypeScript treats `import * as x from "x"` as `const x = require("x")`. That means `x` can be any type, including a function. However, ES6 requires a namespace import to be an object, not a callable function.

   **Problem example**

   Suppose a CommonJS module exports a function:

   ```jsx
   // utilFunctions.js
   module.exports = function () {
     console.log("I am a function");
   };
   ```

   Using a namespace import in TypeScript:

   ```tsx
   import * as utils from "./utilFunctions";

   utils(); // Works, but violates the ES6 specification
   ```

   Under the ES6 specification, `import * as utils` should be an object and must not be callable as a function.

2. **Default imports: `import x from "x"`**

   In ES6 modules, a default import (`import x from "x"`) requires an explicit default export (`export default`). Most CommonJS/AMD/UMD modules do not follow this pattern.

   By default, TypeScript treats `import x from "x"` as `const x = require("x").default`. This works for modules that follow ES6 conventions, but most CommonJS/AMD/UMD libraries do not, leading to runtime errors.

   **Problem example**

   Suppose a CommonJS module has no default export:

   ```jsx
   // utilFunctions.js
   module.exports = {
     getStringLength: (str) => str.length,
   };
   ```

   Using a default import in TypeScript:

   ```tsx
   import utils from "./utilFunctions";

   console.log(utils.getStringLength("Check JS")); // Runtime error: the source has no explicit default export
   ```

   TypeScript treats the code as:

   ```tsx
   const utils = require("./utilFunctions").default;
   ```

   But `utilFunctions.js` has no `.default` property, causing a runtime error.

**What esModuleInterop Changes**

Enabling `esModuleInterop` addresses these problems:

1. **Compiler behavior:** Namespace imports follow the ES6 specification, preventing imported namespace objects from being called as functions.
2. **Additional helpers:** TypeScript emits helpers to handle default and namespace imports correctly in the generated JavaScript.

**Example**

Suppose you have this TypeScript code:

```tsx
import * as fs from "fs";
import _ from "lodash";

fs.readFileSync("file.txt", "utf8");
_.chunk(["a", "b", "c", "d"], 2);
```

**Output without esModuleInterop:**

```jsx
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fs = require("fs");
const lodash_1 = require("lodash");

fs.readFileSync("file.txt", "utf8");
lodash_1.default.chunk(["a", "b", "c", "d"], 2);
```

Here, `lodash_1.default` may cause a runtime error because most CommonJS modules do not set a `.default` property.

**Output with esModuleInterop:**

```jsx
"use strict";
var __createBinding =
  (this && this.__createBinding) ||
  (Object.create
    ? function (o, m, k, k2) {
        if (k2 === undefined) k2 = k;
        var desc = Object.getOwnPropertyDescriptor(m, k);
        if (
          !desc ||
          ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)
        ) {
          desc = {
            enumerable: true,
            get: function () {
              return m[k];
            },
          };
        }
        Object.defineProperty(o, k2, desc);
      }
    : function (o, m, k, k2) {
        if (k2 === undefined) k2 = k;
        o[k2] = m[k];
      });
var __setModuleDefault =
  (this && this.__setModuleDefault) ||
  (Object.create
    ? function (o, v) {
        Object.defineProperty(o, "default", { enumerable: true, value: v });
      }
    : function (o, v) {
        o["default"] = v;
      });
var __importStar =
  (this && this.__importStar) ||
  function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null)
      for (var k in mod)
        if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k))
          __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
  };
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, "__esModule", { value: true });
const fs = __importStar(require("fs"));
const lodash_1 = __importDefault(require("lodash"));

fs.readFileSync("file.txt", "utf8");
lodash_1.default.chunk(["a", "b", "c", "d"], 2);
```

Here, the `__importStar` and `__importDefault` helpers bind namespace and default imports to modules correctly, following the ECMAScript standard and preventing runtime errors.

### **forceConsistentCasingInFileNames** {#forceconsistentcasinginfilenames}

`forceConsistentCasingInFileNames` enforces consistent filename casing. This avoids cross-platform issues, particularly when moving between case-insensitive filesystems such as Windows and case-sensitive filesystems such as Linux.

**Example:**

Suppose your project has this structure:

```css
src/
  MyComponent.ts
  index.ts
```

You might write this in `index.ts`:

```tsx
import { MyComponent } from "./myComponent"; // Notice the inconsistent casing
```

With `forceConsistentCasingInFileNames` set to `true`, TypeScript reports an error: the actual filename is `MyComponent.ts`, not `myComponent.ts`.

### **isolatedDeclarations** {#isolateddeclarations}

`isolatedDeclarations` requires sufficient annotations on exports for other tools to generate declarations easily. This helps ensure `.d.ts` files can be generated correctly.

### **isolatedModules** {#isolatedmodules}

`isolatedModules` tells TypeScript that each file should be compiled as an independent module. This is useful with Babel and other single-file transpilers, which cannot analyze the type system across files.

**Background**

Single-file transpilers such as Babel process one file at a time, so they cannot perform transformations that require understanding the complete type system. The same limitation applies to TypeScript's `ts.transpileModule` API, which some build tools use.

These limitations can cause runtime problems with features such as `const enum` and `namespace`. The `isolatedModules` flag asks TypeScript to warn about code that cannot be interpreted correctly during single-file transpilation.

It does not change your code's behavior or TypeScript's checking and output process.

**Example:**

**Unsupported Code Examples**

1. **Exporting Non-Value Identifiers**

In TypeScript, you can import a type and then export it:

```tsx
import { someType, someFunction } from "someModule";

someFunction();

export { someType, someFunction };
```

Because `someType` is not a value, the emitted JavaScript does not attempt to export it:

```jsx
export { someFunction };
```

A single-file transpiler cannot tell whether `someType` produces a value, so exporting a name that refers only to a type is an error.

1. **Non-Module Files**

With `isolatedModules`, namespaces are allowed only in modules, meaning files with some form of import or export. A namespace in a non-module file produces an error:

```tsx
namespace Instantiated {
  export const x = 1;
}
// Error: Namespaces are not allowed in global script files when 'isolatedModules' is enabled.
```

This restriction does not apply to `.d.ts` files.

1. **Referencing const enum Members**

When TypeScript references a `const enum` member, it replaces the reference with the actual value:

```tsx
declare const enum Numbers {
  Zero = 0,
  One = 1,
}

console.log(Numbers.Zero + Numbers.One);
```

Converted to JavaScript:

```jsx
console.log(0 + 1);
```

Other transpilers cannot replace references to `Numbers` without knowing the member values, causing runtime errors. Referencing external `const enum` members is therefore an error when `isolatedModules` is enabled.

### **preserveSymlinks** {#preservesymlinks}

`preserveSymlinks` retains symbolic links during module resolution rather than resolving them to real paths. It matches Node.js's flag of the same name, but is the inverse of Webpack's `resolve.symlinks`: TypeScript's `preserveSymlinks: true` corresponds to Webpack's `resolve.symlinks: false`, and vice versa.

When enabled, module and package references—such as `import` statements and `/// <reference type="..." />` directives—are resolved relative to the symlink's location rather than its target path.

### **verbatimModuleSyntax** {#verbatimmodulesyntax}

`verbatimModuleSyntax` preserves the original module syntax without transforming or interpreting import and export statements. It simplifies the rules for module syntax: what you see is what gets emitted.

By default, TypeScript performs import elision. If an import is used only for type checking, it removes it from the generated JavaScript. This is usually helpful: importing a value that the module does not export would cause a runtime error.

However, elision complicates some edge cases, including modules with side effects. `verbatimModuleSyntax` simplifies this by retaining any import or export without a `type` modifier.

**Example:**

Suppose you have this TypeScript code:

```tsx
import { Car } from "./car";
export function drive(car: Car) {
  // ...
}
```

By default, an import used only as a type is omitted, so the emitted JavaScript might look like this:

```jsx
export function drive(car) {
  // ...
}
```

But with `verbatimModuleSyntax` configured:

```json
{
  "compilerOptions": {
    "verbatimModuleSyntax": true
  }
}
```

TypeScript retains the imports:

```jsx
import { Car } from "./car";
export function drive(car) {
  // ...
}
```

This keeps the TypeScript module syntax consistent with the generated JavaScript and avoids problems caused by import elision.

<br/>

## **Backwards Compatibility** {#backwards-compatibility}

### **charset** {#charset}

`charset` specifies the character encoding for emitted files. By default, TypeScript uses the system's default encoding; this option selects a specific one.

### **importsNotUsedAsValues** {#importsnotusedasvalues}

`importsNotUsedAsValues` controls imports used only as types. This is useful for managing imports that have meaning only at compile time.

**Example:**

- `"remove"`: Remove imports used only as types.
- `"preserve"`: Preserve all imports.
- `"error"`: Report errors for imports used only as types.

```json
{
  "compilerOptions": {
    "importsNotUsedAsValues": "preserve"
  }
}
```

### **keyofStringsOnly** {#keyofstringsonly}

`keyofStringsOnly` restricts `keyof` to returning string keys, for compatibility with older TypeScript versions.

### **noImplicitUseStrict** {#noimplicitusestrict}

`noImplicitUseStrict` prevents automatic insertion of `"use strict";` at the start of files. This supports older code that does not use strict mode.

### **noStrictGenericChecks** {#nostrictgenericchecks}

`noStrictGenericChecks` disables strict generic checks, supporting older code with looser generic constraints.

### **out** {#out}

`out` combines all output into one file. Some older build systems may need it, but it is not recommended for modern projects.

### **preserveValueImports** {#preservevalueimports}

`preserveValueImports` retains unused imported values that would otherwise be removed during compilation, keeping them available afterward.

### **suppressExcessPropertyErrors** {#suppressexcesspropertyerrors}

`suppressExcessPropertyErrors` disables excess property checking on object literals. This supports older code that uses object literals for flexible configuration.

### **suppressImplicitAnyIndexErrors** {#suppressimplicitanyindexerrors}

`suppressImplicitAnyIndexErrors` disables error checking for index signatures using `any`, supporting particular indexing patterns in older code.

<br/>

## **Language and Environment** {#language-and-environment}

### **emitDecoratorMetadata** {#emitdecoratormetadata}

Decorator metadata describes classes, methods, properties, or parameters at runtime. It can provide information about the decorated element's type, parameter types, and return type.

`emitDecoratorMetadata` emits decorator metadata in the generated JavaScript for use at runtime with the [`reflect-metadata`](https://www.npmjs.com/package/reflect-metadata) module. Frameworks such as Angular rely on this metadata.

**Example:**

Suppose this TypeScript code uses a decorator:

```tsx
function LogMethod(
  target: any,
  propertyKey: string | symbol,
  descriptor: PropertyDescriptor
) {
  console.log(target);
  console.log(propertyKey);
  console.log(descriptor);
}

class Demo {
  @LogMethod
  public foo(bar: number) {
    // do nothing
  }
}

const demo = new Demo();
```

This example defines a method decorator, `LogMethod`, that runs when the method is defined. Its arguments are:

- `target`: The prototype of the class containing the decorated method.
- `propertyKey`: The name of the decorated method.
- `descriptor`: The method's property descriptor.

**JavaScript output without emitDecoratorMetadata:**

```jsx
"use strict";
var __decorate =
  (this && this.__decorate) ||
  function (decorators, target, key, desc) {
    var c = arguments.length,
      r =
        c < 3
          ? target
          : desc === null
          ? (desc = Object.getOwnPropertyDescriptor(target, key))
          : desc,
      d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function")
      r = Reflect.decorate(decorators, target, key, desc);
    else
      for (var i = decorators.length - 1; i >= 0; i--)
        if ((d = decorators[i]))
          r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
  };
function LogMethod(target, propertyKey, descriptor) {
  console.log(target);
  console.log(propertyKey);
  console.log(descriptor);
}
class Demo {
  foo(bar) {
    // do nothing
  }
}
__decorate([LogMethod], Demo.prototype, "foo", null);
const demo = new Demo();
```

The decorator is applied to `Demo`'s `foo` method, but no metadata is generated.

**Output with emitDecoratorMetadata**

```jsx
"use strict";
var __decorate =
  (this && this.__decorate) ||
  function (decorators, target, key, desc) {
    var c = arguments.length,
      r =
        c < 3
          ? target
          : desc === null
          ? (desc = Object.getOwnPropertyDescriptor(target, key))
          : desc,
      d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function")
      r = Reflect.decorate(decorators, target, key, desc);
    else
      for (var i = decorators.length - 1; i >= 0; i--)
        if ((d = decorators[i]))
          r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
  };
var __metadata =
  (this && this.__metadata) ||
  function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function")
      return Reflect.metadata(k, v);
  };
function LogMethod(target, propertyKey, descriptor) {
  console.log(target);
  console.log(propertyKey);
  console.log(descriptor);
}
class Demo {
  foo(bar) {
    // do nothing
  }
}
__decorate(
  [
    LogMethod,
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0),
  ],
  Demo.prototype,
  "foo",
  null
);
const demo = new Demo();
```

With `emitDecoratorMetadata`, the generated JavaScript contains three `__metadata` calls:

- `__metadata("design:type", Function)`: Describes `foo` as a `Function`.
- `__metadata("design:paramtypes", [Number])`: Describes `foo`'s parameter type as `Number`.
- `__metadata("design:returntype", void 0)`: Describes `foo`'s return type as `void`.

This metadata forms the basis of runtime reflection with `reflect-metadata`.

### **experimentalDecorators** {#experimentaldecorators}

`experimentalDecorators` enables TypeScript's legacy decorator mode, which can decorate classes, methods, properties, or parameters. TypeScript 5.0 and later also support newer decorator syntax without this option. The newer mode supports neither parameter decorators nor `emitDecoratorMetadata`.

**Explanation**

### **JSX** {#jsx}

`jsx` controls how JSX syntax is handled. JSX extends JavaScript syntax and is commonly used in frameworks such as React to define component structure. TypeScript supports several ways to process it.

**Options in Detail**

1. **preserve**

   - **Behavior:** Preserves JSX without converting it to another form.
   - **Use case:** Further processing, such as transpilation with Babel.
   - **Output:** The generated files still contain JSX.

   ```jsx
   export const HelloWorld = () => <h1>Hello world</h1>;
   ```

2. **react**

   - **Behavior:** Converts JSX to `React.createElement` calls.
   - **Use case:** Traditional React projects using the classic JSX transform.
   - **Output:** JSX is converted to `React.createElement` calls.

   ```jsx
   import React from "react";
   export const HelloWorld = () =>
     React.createElement("h1", null, "Hello world");
   ```

**3. react-jsx** and **react-jsxdev**

- **Behavior:** Uses the newer JSX transform, removing the need to import `React`.
- **Use case:** React 17 and later, with a simpler JSX transform.
- **Output:** Uses JSX transform functions rather than importing `React`.

```jsx
import { jsx as _jsx } from "react/jsx-runtime";
export const HelloWorld = () => _jsx("h1", { children: "Hello world" });
```

- **react-jsxdev:** Similar to `react-jsx`, with additional development-time checks and error information.

1. **react-native**
   - **Behavior:** Preserves JSX and assumes a React Native target.
   - **Use case:** React Native projects.
   - **Output:** Preserves JSX, like `preserve`, but is optimized for React Native.
     ```jsx
     import React from "react";
     export const HelloWorld = () => <h1>Hello world</h1>;
     ```

### **jsxFactory** {#jsxfactory}

`jsxFactory` specifies the function called when compiling JSX elements. The default is `React.createElement`; set a custom factory if another framework or library handles JSX.

**Example:**

For Preact instead of React, set `jsxFactory` to `h`. This JSX:

```tsx
import { h } from "preact";

const HelloWorld = () => <div>Hello</div>;
```

is converted to:

```jsx
const preact_1 = require("preact");
const HelloWorld = () => preact_1.h("div", null, "Hello");
```

You can also select the factory per file with a Babel directive:

```tsx
/** @jsx h */
import { h } from "preact";

const HelloWorld = () => <div>Hello</div>;
```

With the default factory, `React.createElement`, the compiler checks `React.JSX` before global JSX. With `h`, it checks `h.JSX` before global JSX.

### **jsxFragmentFactory** {#jsxfragmentfactory}

`jsxFragmentFactory` specifies the function called when compiling JSX fragments. The default is `React.Fragment`; use a custom fragment factory when another framework or library handles fragments.

**Example:**

For Preact instead of React, set `jsxFragmentFactory` to `Fragment`:

```json
{
  "compilerOptions": {
    "jsx": "react",
    "jsxFactory": "h",
    "jsxFragmentFactory": "Fragment"
  }
}
```

This JSX fragment:

```tsx
import { h, Fragment } from "preact";

const HelloWorld = () => (
  <>
    <div>Hello</div>
  </>
);
```

is converted to:

```jsx
const preact_1 = require("preact");
const HelloWorld = () =>
  preact_1.h(preact_1.Fragment, null, preact_1.h("div", null, "Hello"));
```

You can also specify the fragment factory with a per-file directive:

```tsx
/** @jsx h */
/** @jsxFrag Fragment */
import { h, Fragment } from "preact";

const HelloWorld = () => (
  <>
    <div>Hello</div>
  </>
);
```

### **jsxImportSource** {#jsximportsource}

`jsxImportSource` specifies the module supplying JSX factory functions with `jsx: react-jsx` or `jsx: react-jsxdev`. This lets you use a different JSX runtime without explicitly importing React.

**Example:**

If Preact handles your JSX, set `jsxImportSource` to `preact`:

This JSX:

```tsx
const App = () => <h1>Hello World</h1>;
```

is converted to:

```jsx
import { jsx as _jsx } from "preact/jsx-runtime";

const App = () => _jsx("h1", { children: "Hello World" });
```

You can also select the import source with a per-file directive:

```tsx
/** @jsxImportSource preact */
const App = () => <h1>Hello World</h1>;
```

This adds an import from `preact/jsx-runtime` for the `_jsx` factory.

### **lib** {#lib}

`lib` selects type declarations for built-in JavaScript APIs and ECMAScript versions. By default, TypeScript includes common APIs such as `Math` and `document`, together with APIs matching the target ECMAScript version.

**Why Use lib?**

- Your program does not run in a browser, so it does not need `dom` declarations.
- Your runtime provides some JavaScript APIs but does not yet support certain ECMAScript syntax.
- Polyfills or native implementations provide some features from newer ECMAScript versions.

**Usage Example:**

If you only need ES6 features and `dom` declarations, configure:

```json
{
  "compilerOptions": {
    "lib": ["ES6", "dom"]
  }
}
```

TypeScript then includes only the ES6 and `dom` declarations.

**Common Library Definitions:**

- **ES5:** All core definitions from ES3 and ES5.
- **ES2015** (also ES6): Additional ES2015 APIs, including array.find, Promise, Proxy, Symbol, Map, Set, and Reflect.
- **ES2016** (also ES7): Additional ES2016 APIs, such as array.includes.
- **ES2017:** Additional ES2017 APIs, including Object.entries, Object.values, Atomics, and SharedArrayBuffer.
- **ES2018:** Additional ES2018 APIs, including async iterables, promise.finally, and Intl.PluralRules.
- **ES2019:** Additional ES2019 APIs, including array.flat, Object.fromEntries, and string.trimStart.
- **ES2020:** Additional ES2020 APIs, such as string.matchAll.
- **ES2021:** Additional ES2021 APIs, including promise.any and string.replaceAll.
- **ES2022:** Additional ES2022 APIs, including array.at and RegExp.hasIndices.
- **ESNext:** Additional APIs from the latest JavaScript standard; changes as the standard evolves.
- **DOM:** Browser DOM definitions, including window and document.
- **WebWorker:** APIs for the WebWorker environment.
- **ScriptHost:** APIs for Windows Script Hosting.

### **moduleDetection** {#moduledetection}

`moduleDetection` controls how TypeScript decides whether a file is a script or a module.

**Options:**

- `auto` (default): Checks for `import` and `export` statements. With `module: nodenext` or `node16`, also checks `package.json`'s `type` field; with `jsx: react-jsx`, checks whether the current file is a JSX file.
- `legacy`: Matches TypeScript 4.6 and earlier, checking only for `import` and `export` statements to identify modules.
- `force`: Treats all non-declaration files as modules.

### **noLib** {#nolib}

`noLib` disables all library files included by default. When enabled, it overrides `lib`.

**Note:** With `noLib`, TypeScript cannot compile anything unless you supply basic definitions such as `Array`, `Boolean`, and `Function` yourself.

### **reactNamespace** {#reactnamespace}

`reactNamespace` specifies the React namespace used for JSX compilation. It defaults to `React`; set this option if you use a custom namespace.

### **target** {#target}

`target` specifies the target ECMAScript version. It affects emitted JavaScript syntax and the available built-in APIs.

**Common Options:**

- `ES3`
- `ES5`
- `ES6`/`ES2015`
- `ES2016` through `ES2022`
- `ESNext`

### **useDefineForClassFields** {#usedefineforclassfields}

`useDefineForClassFields` controls whether TypeScript compiles class fields with `Object.defineProperty`. It implements an ECMAScript proposal and can affect field initialization behavior.

**Example:**

Suppose you have this TypeScript code:

```tsx
class Person {
  name = "Alice";
}
```

With `useDefineForClassFields` set to `true`, the output defines fields using `Object.defineProperty`:

```jsx
class Person {
  constructor() {
    Object.defineProperty(this, "name", {
      enumerable: true,
      configurable: true,
      writable: true,
      value: "Alice",
    });
  }
}
```

With `useDefineForClassFields` set to `false`, the output assigns fields directly:

```jsx
class Person {
  constructor() {
    this.name = "Alice";
  }
}
```

<br/>

## **Compiler Diagnostics** {#compiler-diagnostics}

### **diagnostics** {#diagnostics}

`diagnostics` enables detailed compiler diagnostics. When `true`, the compiler reports internal compilation details and performance statistics, useful for debugging and optimizing large projects.

**Example:**

The compiler outputs additional diagnostics, such as file compilation times and memory use:

```yaml
Files: 10
Lines: 30000
Nodes: 100000
Identifiers: 50000
Symbols: 20000
Types: 10000
Memory used: 200000K
I/O read: 0.01s
I/O write: 0.01s
Parse time: 0.20s
Bind time: 0.10s
Check time: 0.30s
Emit time: 0.20s
Total time: 0.80s
```

### **explainFiles** {#explainfiles}

`explainFiles` details how TypeScript decides which files to include. This helps explain and debug complex project structures, especially when several `include`, `exclude`, or `files` settings are involved.

**Example:**

The compiler explains why each file was included. For example:

```bash
src/index.ts: Matched by 'include' pattern 'src'
src/util.ts: Matched by 'include' pattern 'src'
test/test.ts: Matched by 'include' pattern 'test'
node_modules/some-package/index.d.ts: Matched by 'types' reference
```

### **extendedDiagnostics** {#extendeddiagnostics}

`extendedDiagnostics` provides more detail than `diagnostics`, helping investigate compiler performance and behavior more deeply.

### **generateCpuProfile** {#generatecpuprofile}

`generateCpuProfile` creates a CPU profile to investigate compilation performance. The compiler collects CPU data during compilation and writes a profile file.

**Example:**

To generate a CPU profile, configure:

```json
{
  "compilerOptions": {
    "generateCpuProfile": "profile.cpuprofile"
  }
}
```

Running the compiler produces `profile.cpuprofile`, which you can open and analyze in Chrome DevTools or another profiling tool.

### **listEmittedFiles** {#listemittedfiles}

`listEmittedFiles` lists all emitted files during compilation. This helps verify which files were generated and whether the output is correct.

### **listFiles** {#listfiles}

`listFiles` lists all files included in compilation. This helps verify which files the compiler includes and whether the inputs are correct.

### **noCheck** {#nocheck}

`noCheck` disables all type checking during compilation. It is useful for compiling quickly without focusing on type errors, particularly early in development or while prototyping.

The compiler ignores type errors and emits only the corresponding JavaScript. This helps with quick iteration, but once the project stabilizes, re-enable type checking to maintain code quality.

**Note:** With `noCheck`, the compiler reports no type errors, so use it carefully.

### **traceResolution** {#traceresolution}

`traceResolution` logs detailed module resolution information. When `true`, the compiler prints resolution logs that help debug module resolution problems.

<br/>

## **Projects** {#projects}

### **composite** {#composite}

`composite` enables incremental compilation, allowing a TypeScript project to be referenced by another project and to share build state across compilations. This is useful for large projects and monorepos.

**Example:**

Suppose you split a large project into subprojects for compilation and management:

The main project can reference them:

```json
{
  "references": [{ "path": "../projectA" }, { "path": "../projectB" }]
}
```

TypeScript can then handle and compile the interdependent projects correctly.

### **disableReferencedProjectLoad** {#disablereferencedprojectload}

`disableReferencedProjectLoad` disables automatic loading of referenced projects. When `true`, the compiler does not automatically load the projects in `references`, allowing manual control over project loading.

### **disableSolutionSearching** {#disablesolutionsearching}

`disableSolutionSearching` disables searching parent directories for `tsconfig.json` or `jsconfig.json`. When `true`, the compiler does not search above the current project for these files, helping avoid unintended configuration references.

### **disableSourceOfProjectReferenceRedirect** {#disablesourceofprojectreferenceredirect}

`disableSourceOfProjectReferenceRedirect` disables source redirects for project references. Normally, when one TypeScript project references another, the compiler tries to redirect to the referenced project's source rather than its compiled output. This option forces it to use the compiled output instead.

### **incremental** {#incremental}

`incremental` enables incremental compilation. The compiler writes a build-state file so subsequent builds compile only files changed since the previous build, greatly speeding up large projects.

### **tsBuildInfoFile** {#tsbuildinfofile}

`tsBuildInfoFile` specifies where incremental build state is written. By default, TypeScript creates a `.tsbuildinfo` file in the same directory as `outDir`; use this option to choose another path.

<br/>

## **Output Formatting** {#output-formatting}

### **noErrorTruncation** {#noerrortruncation}

`noErrorTruncation` disables truncation of compiler error messages. When `true`, full messages are shown instead of shortened to fit the terminal, making the full context of complex errors visible.

### **preserveWatchOutput** {#preservewatchoutput}

`preserveWatchOutput` retains output in watch mode. When `true`, the compiler does not clear previous output on each rebuild, keeping earlier errors and warnings available for investigation.

### **pretty** {#pretty}

`pretty` enables colored output to make errors and warnings easier to read. In a terminal, colors help distinguish different kinds of messages.

<br/>

## **Completeness** {#completeness}

### **skipDefaultLibCheck** {#skipdefaultlibcheck}

`skipDefaultLibCheck` skips type checking of default library files such as `lib.d.ts`. This can speed up compilation, especially when you are confident those files will not cause problems.

### **skipLibCheck** {#skiplibcheck}

`skipLibCheck` skips type checking of all declaration files (`*.d.ts`). This reduces compilation time and prevents third-party declaration problems from affecting the build.

<br/>

## **Watch Options** {#watch-options}

### **assumeChangesOnlyAffectDirectDependencies** {#assumechangesonlyaffectdirectdependencies}

`assumeChangesOnlyAffectDirectDependencies` assumes a file change affects only direct dependencies, leaving indirect dependencies unaffected. This speeds up incremental compilation, particularly in large projects.

<br/>

## **Reference** {#reference}

- [**@TypeScript - tsconfig**](https://www.typescriptlang.org/tsconfig/)
