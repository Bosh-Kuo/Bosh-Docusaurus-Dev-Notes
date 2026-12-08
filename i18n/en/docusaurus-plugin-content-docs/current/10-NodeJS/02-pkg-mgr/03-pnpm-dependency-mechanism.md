---
title: Understanding pnpm Dependency Management
sidebar_label: "How pnpm Manages Dependencies"
description: How pnpm uses three layers of dependency storage, symbolic links, hard links, and a global store to avoid phantom dependencies, save disk space, and manage packages efficiently.
last_update:
  date: 2024-07-29
keywords: [pnpm, npm, yarn]
tags: [pnpm]
---

npm and Yarn manage the packages our Node.js apps need to build and run. As a project grows, that can mean installing the same dependency more than once, waiting longer for installs, or dealing with conflicting versions. `pnpm` takes a different approach. Let's look at how it lays out dependencies and what that buys us.

## **Why Use pnpm?** {#pnpm-的優勢}

- **Efficient disk usage**:
  pnpm uses **hard links** and **symbolic links (symlinks)** so that the same dependency is stored only once on disk, saving substantial space.
- **Fast installation**:
  Hard links and symlinks make package installation faster. pnpm also has an efficient package cache, reducing repeated downloads and extraction.
- **Strict dependency isolation**:
  pnpm isolates dependencies more strictly than npm and Yarn. Each package has an independent dependency environment, avoiding conflicts and making development more closely resemble production.
- **Consistency**:
  pnpm's design keeps dependency trees consistent across development environments, reducing "it works on my machine" problems.
- **Efficient monorepo support**:
  pnpm handles dependencies across multiple packages effectively and supports sharing them within a monorepo.

## **How Node.js Resolves Dependencies** {#nodejs-在處理依賴引用時的邏輯}

### **1. Module Resolution** {#1-模組解析}

**a. Absolute and relative paths**

- **Absolute paths**: When require or import uses an absolute path, Node.js loads the module at that path directly.
  ```jsx
  const myModule = require("/path/to/myModule");
  ```
- **Relative paths**: Node.js resolves a relative path from the directory containing the current file.
  ```jsx
  const myModule = require("./myModule");
  ```

**b. Bare module names (packages)**

- For a package name, Node.js searches for `node_modules` starting in the current file's directory and moving up through parent directories until it finds the package.

### **2. Resolving File Types** {#2-文件類型解析}

Here's how CommonJS `require` resolves files and directories. With ES module `import`, relative and absolute paths must include the extension and spell out any directory index, as in `./myDirectory/index.js`.

**a. File resolution**

- If `require` points to a specific file, such as `myModule.js`, Node.js loads that file directly.

**b. Extension resolution**

- Without an extension, Node.js tries `.js`, `.json`, and `.node` in that order.
  ```jsx
  const myModule = require("./myModule"); // Try ./myModule.js, ./myModule.json, then ./myModule.node
  ```

**c. Directory resolution**

- If `require` points to a directory, Node.js tries its `package.json` and the entry file specified in `main`. If package.json is missing or main does not specify a file, it tries `index.js`, `index.json`, then `index.node` in that directory.
  ```jsx
  const myModule = require("./myDirectory"); // Look for main in ./myDirectory/package.json or ./myDirectory/index.js
  ```

### **3. Caching** {#3-快取機制}

Node.js caches loaded modules for performance. Each require or import first checks whether the module is cached and, if so, returns that cached instance.

### **4. Resolving Symlinks** {#4-軟連結解析}

Node.js resolves **symlinks**, correctly loading files or directories even when the link points elsewhere. This is particularly important for dependency managers such as pnpm.

### **5. Execution Environment and Scope** {#5-執行環境和範疇}

Each module has its own execution environment and scope. Its variables and functions do not pollute the global scope. In CommonJS, the `module` object contains information about that module.

```jsx
// myModule.js
const myVar = "Hello World";
module.exports = myVar;

// main.js
const myModule = require("./myModule");
console.log(myModule); // 'Hello World'
```

## **How npm and Yarn Flatten Dependencies** {#npm-和-yarn-的扁平化依賴管理方式}

### **How a Flat Dependency Tree Works** {#扁平化依賴管理的原理}

1. **Hoisting:**

   npm installs modules in the top-level `node_modules` wherever possible. If several modules use the same dependency version, npm hoists it to that level to avoid duplicate installations.

   ```bash
   project-root/
   ├── node_modules/
   │   ├── lodash/       # Hoisted to the top level
   │   ├── moduleA/
   │   └── moduleB/
   ```

2. **Version conflicts:**

   When modules need different versions of the same dependency, npm installs those versions in the respective modules' `node_modules` directories to avoid conflicts.

   ```bash
   project-root/
   ├── node_modules/
   │   ├── lodash/       # lodash@4 hoisted to the top level
   │   ├── moduleA/
   │   │   └── node_modules/
   │   │       └── lodash/ # lodash@3
   │   └── moduleB/
   ```

3. **Virtual dependency tree (lockfiles):**

   During installation, npm and Yarn build a virtual dependency tree to determine hoisting and conflict resolution, then produce an optimized tree. A lockfile records the exact dependency tree and versions, keeping installations consistent across team members and environments.

### **Advantages** {#優點}

- **Less disk space**:
  Installing a shared dependency version in the root `node_modules` avoids duplicate installations and saves space.
- **Faster installation**:
  A flatter tree reduces filesystem depth, making installation more efficient. Caches, such as Yarn's, also avoid repeated downloads and extraction.
- **Fewer dependency conflicts**:
  Placing dependencies at the root wherever possible allows flat dependency management to resolve version conflicts more effectively and keep modules running with suitable versions.
- **Consistency**:
  Lockfiles such as `package-lock.json` and `yarn.lock` keep installed versions consistent across environments, reducing "it works on my machine" problems.
- **Monorepo support**:
  Flat dependency management handles relationships between multiple packages and allows dependencies to be shared in a monorepo.

### **Disadvantages** {#缺點}

- **Complex resolution**:
   Flat dependency management requires more involved resolution and conflict handling, which can slow installation in some cases.
- **Phantom dependencies**:
   A **phantom dependency** is one you can import without declaring it. Say package B depends on C and the package manager hoists C. Package A might be able to use C even though A never listed it in `package.json`. Everything can seem fine until you update or reinstall and C changes version or disappears.
  **Example**:
   Suppose we have these dependencies:

  - `packageA` depends on `packageB`.
  - `packageB` depends on `packageC`.
    With a flat dependency tree, `packageC` may be installed in the root `node_modules` rather than nested inside packageB's `node_modules`.

  ```bash
  project-root/
  ├── node_modules/
  │   ├── packageA/       # Hoisted to the top level
  │   ├── packageB/
  │   └── packageC/

  ```

  That lets packageA access packageC even though it has not declared packageC in package.json.

  ```jsx
  // Inside a packageA file
  const functionC = require("packageC"); // packageC is not declared in packageA's package.json
  ```

  :::danger
  This is risky: if packageB later removes or updates its dependency on packageC, packageA can fail because it can no longer find packageC.
  :::

## **pnpm's Dependency Management Strategy** {#pnpm-的依賴管理策略}

### **Hard Links and Symbolic Links** {#硬連接與軟連結}

pnpm manages dependencies with `hard links` and `symbolic links`. This can save substantial disk space and speed up installation.

**Hard links:**
A hard link is a filesystem mechanism that lets multiple filenames refer to the same physical file. pnpm stores downloaded dependencies in a global store and hard-links them into the project's `.pnpm` directory. A package only needs to be downloaded and stored once, but multiple projects can use it.

**Symbolic links:**
A symlink is a special file containing a path to another file or directory. pnpm creates symlinks in the project's `node_modules` that point to dependency packages inside `.pnpm`.

**Example directory structure:**

```bash
project-root/
├── node_modules/
│   ├── .pnpm/
│   │   ├── lodash@4.17.21/
│   │   ├── packageA@1.0.0/
│   │   └── packageB@1.0.0/
│   ├── lodash -> .pnpm/lodash@4.17.21/node_modules/lodash
│   ├── packageA -> .pnpm/packageA@1.0.0/node_modules/packageA
│   └── packageB -> .pnpm/packageB@1.0.0/node_modules/packageB
```

Here, `lodash` is stored only once inside `.pnpm`, and all packages that need it point to this shared version.

**Advantages:**

- **Less disk space**: The same dependency is stored only once, avoiding duplicate package storage.
- **Faster installation**: Links replace repeated extraction and file writes.
- **Dependency isolation**: The project's `node_modules` exposes its direct dependencies, so your application code is less likely to pick up phantom dependencies. For compatibility with third-party packages, pnpm still hoists dependencies into the hidden `node_modules/.pnpm/node_modules` by default. Set `hoist: false` to disable that behavior.

### **Three Layers of Dependency Storage** {#三層定址策略}

pnpm uses a particular dependency structure that can be understood as three layers:

- **Application layer (Project Node Modules):**
  - **Purpose**:
     Provides a conventional `node_modules` structure so applications can find dependencies using Node.js module resolution. This resembles npm2's structure, but without further nested dependencies beneath these packages.
  - **How it works**:
     Based on the project's dependency tree, pnpm creates **symlinks** in `node_modules` pointing to the virtual store (the shared layer). These links point to the relevant packages, making them appear to be installed directly in the project.
- **Shared layer (Shared Store):**

  - **Purpose**:
     Provides a shared dependency area within the project, preventing the same dependency from being installed more than once and wasting disk space.

  - **How it works**:
     Each project has a virtual store at `node_modules/.pnpm`, containing **hard links** to the global store. A project uses a package through the virtual store, which refers to the actual files in the global store.

- **Global layer (Global Store)**:
  - **Purpose**:
     Centralizes dependencies so the same version needs to be downloaded and stored only once. It provides a consistent source for packages, reduces network requests, and speeds up installation.
  - **How it works**:
     The global store holds downloaded package files. Its location depends on your platform and configuration. Run `pnpm store path` to see where yours is. Before installing a package version, pnpm checks this store. If the version is already present, pnpm reuses it; otherwise, it downloads and stores it.

**Example:**

Suppose we install `foo@1.0.0`, which depends on `bar@1.0.0` and `qar@2.0.0`. bar@1.0.0 also depends on qar@2.0.0:

```bash
node_modules
├── foo -> ./.pnpm/foo@1.0.0/node_modules/foo
└── .pnpm
    ├── bar@1.0.0
    │   └── node_modules
    │       ├── bar/  (files from <store>)
    │       └── qar -> ../../qar@2.0.0/node_modules/qar
    ├── foo@1.0.0
    │   └── node_modules
    │       ├── foo/  (files from <store>)
    │       ├── bar -> ../../bar@1.0.0/node_modules/bar
    │       └── qar -> ../../qar@2.0.0/node_modules/qar
    └── qar@2.0.0
        └── node_modules
            └── qar/  (files from <store>)
```

When installing **foo@1.0.0**, pnpm installs its dependencies inside `.pnpm` and uses symlinks to link packages from there into `node_modules`.

First, look at `node_modules`:

- `node_modules/foo` is a symlink to `.pnpm/foo@1.0.0/node_modules/foo`.

Next, the `.pnpm` structure shows how **foo** and its dependencies are stored:

- `.pnpm/foo@1.0.0` contains **foo** and its dependencies, **bar@1.0.0** and **qar@2.0.0**.
- The individual files in the **foo** directory are linked from the global store.
- The same goes for the files in **bar** and **qar**.

Since **foo** and **bar** both depend on **qar**:

- `.pnpm/foo@1.0.0/node_modules` has a symlink to `.pnpm/qar@2.0.0/node_modules/qar`.
- `.pnpm/bar@1.0.0/node_modules` also has a symlink to `.pnpm/qar@2.0.0/node_modules/qar`.

:::tip
💡 This ensures **qar** is installed only once, while **foo** and **bar** can both resolve it correctly. The three-layer structure saves disk space because `foo` and `bar` can share the same version.
:::

### **How pnpm Avoids Phantom Dependencies** {#pnpm-如何有效避免幽靈依賴}

Suppose `my-app` is a monorepo with two workspaces, `pkgA` and `pkgB`, each declaring a different dependency.

**Directory structure**

```bash
my-app
│
├── node_modules
│   └── .pnpm
│       ├── dependency-of-pkgA@1.0.0/node_modules/dependency-of-pkgA/
│       └── dependency-of-pkgB@1.0.0/node_modules/dependency-of-pkgB/
│
├── packages
│   ├── pkgA
│   │   ├── node_modules
│   │   │   └── dependency-of-pkgA -> ../../../node_modules/.pnpm/dependency-of-pkgA@1.0.0/node_modules/dependency-of-pkgA
│   │   └── package.json (declares dependency-of-pkgA)
│   ├── pkgB
│   │   ├── node_modules
│   │   │   └── dependency-of-pkgB -> ../../../node_modules/.pnpm/dependency-of-pkgB@1.0.0/node_modules/dependency-of-pkgB
│   │   └── package.json (declares dependency-of-pkgB)
│   └── ...
└── ...

```

Each workspace's `node_modules` links its declared dependency from the **shared layer**. Here, if `pkgA` tries to import `dependency-of-pkgB`, Node can't resolve it because neither `pkgA` nor any of its parent directories exposes it in `node_modules`.

### **How the Global pnpm-store Is Organized** {#全域-pnpm-store-的組織方式}

- **Content-addressable storage**
  pnpm's global cache, pnpm-store, holds downloaded dependencies and is shared across projects. The store is **content-addressable**, so files with identical contents share one stored copy. When you update a package, pnpm reuses unchanged files and stores the new contents of any files that changed.
- **Example**
  - Suppose we install `express` version `4.17.1`. This simplified tree shows how the store can group hashes:
    ```bash
    <store>/
    ├── 2a/
    │   ├── 7f/
    │   │   ├── 2a7f0c8d5b8e1f5b2b4c1a8a0f9b4c3a5d1c2e
    │   │   └── ...
    ├── a3/
    │   ├── c4/
    │   │   ├── a3c4e8f5d9b2a1c7d4e0b8f9a1c2b3d5e8
    │   │   └── ...
    └── ...
    ```
  - Each file is named and stored by its content hash. Packages or package versions with identical file contents share those stored files.

## **Reference** {#reference}

- [**pnpm**](https://pnpm.io/zh-TW/)
- [**Beyond npm: Exploring pnpm's Efficient Storage**](https://juejin.cn/post/7288963210954555448)
- [**What Are Phantom Dependencies in Frontend Development?**](https://www.51cto.com/article/786691.html)
