---
title: "Understanding Yarn Workspaces: Managing Dependencies in a Monorepo"
sidebar_label: "yarn workspaces"
description: How Yarn Classic workspaces share dependencies and a lockfile, how to keep packages out of the root with nohoist, and the commands I use to work across a monorepo.
last_update:
  date: 2024-10-10
keywords: [yarn, yarn workspaces]
tags: [yarn]
---

> This article applies to `Yarn 1.x`.

## **About Yarn Workspaces** {#關於-yarn-workspaces}

With **Yarn Workspaces**, you can manage several projects in one monorepo. Each project is a **workspace**. Workspaces can depend on each other and share dependencies, so you can avoid installing the same packages over and over.

### **What Is an Individual Workspace?** {#單一-workspace-的定義與特性}

Each **workspace** is essentially an independent npm project with its own package.json. Workspaces can depend on one another and can also be published individually to npm or another package registry.

- **Independent packages**: Each workspace has its own package.json, dependencies, and configuration. It can be published on its own like any other npm package.
- **Dependencies between workspaces**: Projects can depend on one another without downloading those dependencies again.

### **What Does Yarn Workspaces Provide?** {#yarn-workspaces-的定義與特性}

Managing several projects together in a monorepo offers these benefits:

- **Shared dependencies**: Projects can share the same `node_modules` directory, avoiding duplicate installations and saving disk space and time.
- **Centralized management**: A single root `yarn.lock` manages dependencies across all projects, instead of leaving each project to manage them separately.
- **Dependencies between projects**: Yarn resolves dependencies between workspaces automatically. A workspace can use another workspace without first publishing it to the npm registry.
- **Faster installation**: Yarn Workspaces can **hoist** common dependencies to the monorepo root, avoiding repeated installations in individual workspaces. This is especially useful in large projects.

### **Things to Watch For** {#注意事項}

Pay particular attention to dependency declarations when working with Yarn Workspaces:

1. **Undeclared dependencies**: Suppose _packageA_ uses _dependencyB_, a dependency of another workspace, _packageB_, but does not declare it in its own package.json. Development and tests may still work because the workspaces share the root node_modules and can find _dependencyB_ there. Once _packageA_ is published, however, consumers cannot run it correctly: its incomplete dependency declarations mean _dependencyB_ will not be installed automatically.
2. **No automatic check**: Yarn Classic doesn't automatically catch this. Check that each workspace declares what it actually uses in its own `package.json`.

## **Configuring Yarn Workspaces** {#配置-yarn-workspaces}

Let's set up the monorepo and look at a couple of snags you can run into along the way.

### **Root Configuration** {#根目錄配置}

First, define the workspace locations and settings at the monorepo root. Its package.json needs two important properties:

1. **private**: Set `private` to `true` in the root `package.json`. The root usually just manages workspaces and shared dependencies. Yarn Classic rejects the workspace configuration if the root isn't private.
2. **workspaces**: An array of strings defining the workspace directories. Yarn supports glob patterns: for example, `"packages/*"` treats all subdirectories of packages/ as workspaces.

   ```json title='package.json'
   {
     "private": true,
     "workspaces": ["packages/*"]
   }
   ```

### **Individual Workspace Configuration** {#個別-workspace-配置}

Each workspace needs its own package.json. A few points to keep in mind:

1. **private**: In most cases, individual workspaces do not need `private: true`, since they may be published as separate npm packages.
2. **package name**: For `yarn workspace <workspace_name> <command>`, use the `name` from the workspace's `package.json`. The directory can have a different name.
3. **Dependency declarations**: As discussed earlier, every workspace's package.json must declare all its dependencies to avoid problems when publishing.

### **Watch Out for Relative Paths** {#特別注意相對路徑的問題}

Using relative paths such as `./package/*` in workspaces can cause dependency resolution problems. Yarn expects glob patterns for matching paths and may fail to resolve dependencies correctly, causing installation errors. See [**Dots**](https://github.com/isaacs/node-glob#dots).
I've run into two versions of this problem.

**Example 1: Resolution fails with internal dependencies**

If a workspace such as web depends on another internal package, running `yarn workspace web install` may fail during dependency resolution because Yarn cannot handle that relative path correctly.

**Example 2: An isolated installation without internal dependencies**

If web has no internal package dependencies, installation may succeed, but only its own dependencies are installed. It also creates a new yarn.lock inside that workspace instead of using the root yarn.lock, defeating the centralized management that Workspaces is meant to provide.

## **Yarn Workspace Commands** {#yarn-workspace-相關指令}

### **`yarn workspaces info [--json]`** {#yarn-workspaces-info---json}

Lists all workspaces in the current project and shows information about each one.

```bash
yarn workspaces info
```

### **`yarn workspaces run <command>`** {#yarn-workspaces-run-command}

Runs a command in every workspace. For example, you can run `build` or `test` across all projects at once.

```bash
yarn workspaces run build
```

### **`yarn workspace <workspace_name> <command>`** {#yarn-workspace-workspace_name-command}

Runs a Yarn command in a specific workspace, equivalent to entering its directory and running the command there.

e.g.

```bash
yarn workspace web build
```

### **`yarn add/remove <package...> [--ignore-workspace-root-check/-W]`** {#yarn-addremove-package---ignore-workspace-root-check-w}

By default, Yarn prevents you from installing dependencies at the root because it normally serves only as the workspace management layer. If you need root-level tools or shared dependencies, use `-W` to bypass that check.

e.g.

```bash
yarn add typescript -W
```

## **How Yarn Workspaces Resolves Dependencies: A Jest Example** {#以-jest-為例解釋-yarn-workspaces-的依賴解析方法}

[**Jest**](https://github.com/jestjs/jest) is an example of a project that uses Yarn Workspaces to manage its packages. Its structure is typical of a JavaScript monorepo: a root package.json and several projects inside packages/, each with its own package.json.

The root package.json manages overall dependencies and configuration, while jest-matcher-utils and jest-diff live under packages/. These packages are intended to be published individually to npm. The root is normally not published, so it is marked private.

Example root package.json:

```json title='package.json'
{
  "private": true,
  "name": "jest",
  "devDependencies": {
    "chalk": "^2.0.1"
  },
  "workspaces": ["packages/*"]
}
```

Two example packages:

1. `jest-matcher-utils`:

   ```json title='package.json'
   {
     "name": "jest-matcher-utils",
     "version": "20.0.3",
     "dependencies": {
       "chalk": "^1.1.3",
       "pretty-format": "^20.0.3"
     }
   }
   ```

2. `jest-diff` (depends on `jest-matcher-utils`):

   ```json title='package.json'
   {
     "name": "jest-diff",
     "version": "20.0.3",
     "dependencies": {
       "chalk": "^1.1.3",
       "diff": "^3.2.0",
       "jest-matcher-utils": "^20.0.3",
       "pretty-format": "^20.0.3"
     }
   }
   ```

### **The Traditional Lerna Approach** {#lerna-的傳統方式}

With a tool such as Lerna, the traditional approach is to run `yarn install` separately in each project, giving every project its own `node_modules`. For example, jest-diff has its own jest-matcher-utils symlink, and many dependencies end up installed more than once.

The directory structure looks like this:

```lua
jest/
| ---- node_modules/
| -------- chalk/
| ---- packages/
| -------- jest-matcher-utils/
| ------------ node_modules/
| ---------------- chalk/
| ---------------- pretty-format/
| -------- jest-diff/
| ------------ node_modules/
| ---------------- chalk/
| ---------------- diff/
| ---------------- jest-matcher-utils/  (symlink)
| ---------------- pretty-format/

```

### **How Yarn Workspaces Improves This** {#yarn-workspaces-的優化}

Yarn Workspaces hoists common dependencies such as `chalk`, `diff`, and `pretty-format` to the root `node_modules` and creates symlinks for dependencies between workspaces automatically. This avoids repeated installations, saving time and space.

The resulting structure is:

```lua
jest/
| ---- node_modules/
| -------- chalk/
| -------- diff/
| -------- pretty-format/
| -------- jest-matcher-utils/  (symlink)
| ---- packages/
| -------- jest-matcher-utils/
| ------------ node_modules/
| ---------------- chalk/
| -------- jest-diff/
| ------------ node_modules/
| ---------------- chalk/

```

**The benefit**: Dependencies are managed more efficiently without the duplication caused by installing each project separately. Even when a dependency cannot be hoisted, such as a different version of `chalk`, Yarn keeps resolution working correctly.

This is much like Lerna's `--hoist` option. From inside `jest-diff`, `require` can still find the right versions:

- `require('chalk')` resolves to that project's `node_modules/chalk`.
- `require('diff')` and other dependencies resolve from the hoisted `node_modules`.

## **Special Case: Use nohoist to Keep Dependencies Out of the Root** {#特殊情境使用-nohoist-避免依賴被安裝到根目錄}

Yarn Workspaces automatically **hoists** repeated workspace dependencies to the root `node_modules`, reducing third-party package duplication and making installation more efficient. Sometimes, though, a dependency needs to stay within its own workspace. **nohoist** handles that case.

### **Configuration** {#設定方式}

There are two ways to configure **nohoist**:

1. **Configure an individual workspace**:
   Use glob patterns in a workspace's `package.json` to specify dependencies that should stay local to that project.
        ```json title='package.json'
        {
          "name": "my-package",
          "version": "1.0.0",
          "private": true,
          "dependencies": {
            "example-package": "^1.0.0"
          },
          "workspaces": {
            "nohoist": [
              "**/example-package",
              "**/example-package/**"
            ]
          }
        }
        ```

        Here, `example-package` and all its dependencies stay in my-package's `node_modules` rather than being hoisted.
2. **Configure all workspaces from the root package.json**:
   If several workspaces have the same requirement, configure it centrally in the root package.json.
        ```json title='package.json'
        {
          "private": true,
          "workspaces": {
            "packages": ["packages/*"],
            "nohoist": [
              "**/example-package",
              "**/example-package/**"
            ]
          }
        }
        ```

        The rule applies across the workspaces under `packages/`. The patterns match virtual paths in the dependency tree, so you don't include the physical `packages/` directory in them.

### **Things to Watch For** {#注意事項-1}

- **nohoist applies only to private packages**: The root must set `private: true` to use Workspaces. An individual workspace needs `private: true` if it defines its own `nohoist` rules. Rules defined at the root can still apply to publishable workspaces.
- **Performance**: `nohoist` can increase installation time and disk usage because each workspace keeps its own copy instead of sharing dependencies.

## **Reference** {#reference}

- [**Workspaces in Yarn**](https://classic.yarnpkg.com/blog/2017/08/02/introducing-workspaces/)
- [**Workspaces | Yarn Management**](https://hondrytravis.com/docs/ci_with_cd/workspace/#%E5%90%8C%E4%B8%80%E4%B8%AA-workspace-%E7%9B%B8%E4%BA%92%E5%BC%95%E7%94%A8%E5%AE%89%E8%A3%85)
- [**yarn workspaces**](https://classic.yarnpkg.com/en/docs/workspaces/)
- [**nohoist in Workspaces**](https://classic.yarnpkg.com/blog/2018/02/15/nohoist/)
