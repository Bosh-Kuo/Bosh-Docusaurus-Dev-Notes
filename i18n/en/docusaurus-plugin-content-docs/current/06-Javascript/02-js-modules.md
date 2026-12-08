---
title: Modules - ECMAScript(import, export) & CommonJS(require, module.exports)
sidebar_label: "Modules"
description: An introduction to common JavaScript module syntax, including import, export, and require.
last_update:
  date: 2023-03-09
keywords:
  - Javascript
  - Modules
  - ECMAScript
  - CommonJS
tags:
  - Javascript
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';


## **Modules** {#modules}

JavaScript **modules** package code behind an interface that other code can use. Splitting a project into modules has several benefits:

- Shorter files are easier to read and organize.
- Grouping related code makes it easier to maintain and gives different parts of the project fewer chances to clash.
- Code can be reused across files and different parts of the project.

### **ECMAScript Modules  vs. CommonJS** {#ecmascript-modules--vs-commonjs}

JavaScript has two main module systems: **`CommonJS`** and **`ECMAScript Modules`**.

`ECMAScript Modules` became JavaScript's standard module system with ES6 (2015). It uses `import` to bring modules in and `export` to expose them. For example:

```js
// Import modules
import { add, subtract } from './math.js';

// Export modules
export { add, subtract };
```

`CommonJS` is a module system used in Node.js. It uses `require()` to import modules and `module.exports` to export them:

```js
// Import a module
const math = require('./math.js');

// Export modules
module.exports = { add, subtract };
```

:::tip
Some differences between `ECMAScript Modules` and `CommonJS`:

1. **Loading mechanism.** CommonJS `require()` loads a module synchronously. ES modules support static `import`, and either module system can use asynchronous `import()`.
2. **Loading time.** A `require()` call runs wherever execution reaches it. A static `import` declares a dependency up front, so tools can analyze and optimize the module graph before it runs.
3. **Scope.** Both module systems keep top-level variables and functions local to the module.


<Tabs>
  <TabItem value="ECMAScript Modules" label="ECMAScript Modules" default>

The Node.js filesystem API makes it easy to compare the syntax. We can read, write, or delete files with it. Here, an ES module imports the promise-based `readFile`:

```jsx
import { readFile } from 'fs/promises';

async function readMyFile() {
  const data = await readFile('myFile.txt', 'utf8');
  console.log(data);
}
```
  This version needs `async/await` or a `Promise` to ensure that later operations run after the file has been read.
  </TabItem>
  <TabItem value="CommonJS" label="CommonJS">

Here is a CommonJS example that uses `require()` and reads the file synchronously:

```js
const fs = require('fs');

function readMyFile() {
  const data = fs.readFileSync('myFile.txt', 'utf8');
  console.log(data);
} 
```
This gives us the file contents directly, without `async/await` or a `Promise`. The call to `readFileSync()` blocks execution while the file is being read. Pick the API based on when you can afford to block. Both module systems can use either kind of filesystem API.
  </TabItem>

</Tabs>
:::


<br/>


## **ECMAScript Modules** {#ecmascript-modules}

Introduced in `ES6`, `ECMAScript Modules` is a built-in system for modular development. It uses import and export to load and expose modules, with support for asynchronous loading and static analysis. Static imports declare dependencies before the module body runs, which makes the dependency graph easier to analyze.


### **Running Modules in the Browser** {#在瀏覽器中運行}
Add `type="module"` to a `<script>` tag to tell the browser to treat it as a module. You can then use module features in and around that script:
```html
<!doctype html>
<script type="module">
  import {sayHi} from './say.js';

  document.body.innerHTML = sayHi('John');
</script>
```


### **Named Exports and Imports** {#具名匯出導入-named-exportsimport}
A named export exposes a variable under a specific name. Import it with `{}` and the same name to access that variable.

Place export before a declaration to export it by name:
```js
// 📁 user.js
// export an array
export let months = ['Jan', 'Feb', 'Mar','Apr', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// export a constant
export const MODULES_BECAME_STANDARD_YEAR = 2015;
// export a class
export class User {
  constructor(name) {
    this.name = name;
  }
}


// 📁 main.js
import {months, MODULES_BECAME_STANDARD_YEAR, User} from './user.js'; 
new User('John');
```

Or export all the declared names together at the end:
```js
// 📁 say.js
function sayHi(user) {
  alert(`Hello, ${user}!`);
}
function sayBye(user) {
  alert(`Bye, ${user}!`);
}
export {sayHi, sayBye}; // a list of exported variables


// 📁 main.js
import {sayHi, sayBye} from './say.js';
sayHi('John');
sayBye('John');
```


### **Default Exports and Imports** {#預設匯出導入--default-exportimport}
A `default export` does not need a name in advance. The importing file can choose any name, without `{}`. Each file can have only one default export.

```js
// 📁 user.js
export default class User { // just add "default"
  constructor(name) {
    this.name = name;
  }
}


// 📁 main.js
import User from './user.js'; // not {User}, just User
new User('John');
```

A previously declared name can also be exported with `as default`:
```js
// 📁 say.js
function sayHi(user) {
  alert(`Hello, ${user}!`);
}
// same as if we added "export default" before the function
export {sayHi as default};


// 📁 main.js
import {default as sayHi} from './say.js'; // not {User}, just User
sayHi('John');
```



### **Import** {#import}
We usually list imports inside braces, as in import \{...\}. When there are many exports to import, `import * as <obj>` brings them together in an object:
```js
// 📁 main.js
import * as say from './say.js';

say.sayHi('John');
say.sayBye('John');
```

:::tip Import performance
Modern bundlers such as webpack optimize modules to make loading faster. They can also remove unused code when they can tell it is safe to do so.
A statically analyzable `import *` can still leave unused exports out of the bundle, depending on the library and tooling.
:::


### **“as” for Import and Export** {#as-for-import-and-export}
Use `as` to import a variable under a different name:
```js
// 📁 main.js
import {sayHi as hi, sayBye as bye} from './say.js';

hi('John'); // Hello, John!
bye('John'); // Bye, John!
```

The same applies to exports: `as` exposes a variable under another name.
```js
// 📁 say.js
...
// highlight-next-line
export {sayHi as hi, sayBye as bye};

// 📁 main.js
import * as say from './say.js';

// highlight-start
say.hi('John'); // Hello, John!
say.bye('John'); // Bye, John!
// highlight-end
```


### **Re-exports** {#重新導出-re-export}
Use `export ... from ...` to pass another module’s export through, optionally under a different name:
```js
export {sayHi} from './say.js'; // re-export sayHi
export {default as User} from './user.js'; // re-export default
```

:::tip When would you import and immediately re-export?
Say you’re building a package with quite a few files and folders. Some modules are there for other modules in the package. You only want to expose the public features.
:::

Suppose the package has this structure:
```json
auth/
    index.js
    user.js
    helpers.js
    tests/
        login.js
    providers/
        github.js
        facebook.js
        ...
```
We want users to get everything through the package's `main file`. In this example, `auth/index.js` exports all the public functionality, and users access it through that single entry point:
```js
import {login, logout} from 'auth/index.js'
```

`export ... from ...` makes that entry point shorter:
```js
// 📁 auth/index.js
export {login, logout} from './helpers.js'; // re-export login/logout
export * from './user.js'; // to re-export named exports
export {default} from './user.js'; // to re-export the default export
...
```


<br/>


## **CommonJS modules** {#commonjs-modules}
`CommonJS` was the original way to package JavaScript code for Node.js. Node.js gradually added support for ECMAScript Modules, but CJS is still widely used in backend applications. These modules sometimes use the `.cjs` extension.

### **Exporting with module.exports** {#匯出-moduleexports}
`module.exports` is how `CommonJS` exposes its exports:
```js
const mod1Function = () => console.log('Mod1 is alive!')
const mod1Function2 = () => console.log('Mod1 is rolling, baby!')

module.exports = { mod1Function, mod1Function2 }
```


### **Importing with require** {#導入-require}
Use `require()` to access a CommonJS module's exports:
```js
({ mod1Function, mod1Function2 } = require('./mod1.js'))

const testFunction = () => {
    console.log('Im the main function')
    mod1Function()
    mod1Function2()
}

testFunction()
```


<br/>


## **Reference** {#reference}

- **[JavaScript Roadmap](https://roadmap.sh/javascript)  (@roadmap.sh)**
- **[Modules in JavaScript – CommonJS and ESmodules Explained](https://www.freecodecamp.org/news/modules-in-javascript/#usingmodules)  (@freeCodeCamp)**
- **[Modules, introduction](https://javascript.info/modules-intro)  (@JAVASCRIPT.INFO)**
- **[Export and Import](https://javascript.info/import-export)  (@JAVASCRIPT.INFO)**

