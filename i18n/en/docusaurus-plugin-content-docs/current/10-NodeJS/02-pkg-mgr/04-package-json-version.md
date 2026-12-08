---
title: Understanding npm Package Version Ranges
sidebar_label: npm Package Version Ranges
description: SemVer basics, caret (^), tilde (~), X-ranges, and other package.json version range syntax, plus what npm upgrade commands change in package.json and lockfiles.
last_update:
  date: 2026-01-04
keywords: [npm, yarn, package.json, semver, version, caret, tilde, dependencies]
tags: [npm]
---

## **Semantic Versioning (SemVer) Basics** {#semantic-versioning-semver-基礎}

Before looking at version range symbols, it helps to understand **Semantic Versioning**, or **SemVer**. This is the version numbering convention used in the npm ecosystem, and nearly all packages follow it.

### **Version Number Structure** {#版本號結構}

SemVer uses `MAJOR.MINOR.PATCH`, such as `2.4.1`:

![The parts of a SemVer version number](@site/docs/10-NodeJS/02-pkg-mgr/assets/semver-structure.svg)

| Position | Name | Meaning | When to increment |
| :----- | :-------- | :--------- | :------------------------------------------------ |
| First | **MAJOR** | Major version | **Breaking changes** that are incompatible with the previous version |
| Second | **MINOR** | Minor version | New features that **preserve existing functionality** |
| Third | **PATCH** | Patch version | Bug fixes that **preserve existing functionality** |

### **What Version Numbers Tell Us** {#版本號的意義}

Once you know what the numbers mean, you can get a feel for how risky an upgrade might be:

- **PATCH upgrade** (`2.4.1` → `2.4.2`): Usually the safest, with only bug fixes.
- **MINOR upgrade** (`2.4.1` → `2.5.0`): May add features, but existing APIs should keep working.
- **MAJOR upgrade** (`2.4.1` → `3.0.0`): **Be careful!** Breaking changes may require code updates.

<br/>

## **Version Range Syntax** {#版本範圍語法}

With SemVer in mind, let's look at what the different symbols in `package.json` mean. These are the common forms:

| Type | Example | Allowed versions | Description |
| :------------- | :--------------- | :-------------------- | :----------------------- |
| Exact version | `1.2.3` | Only `1.2.3` | No prefix symbol |
| X-range | `1.2.x` | `>=1.2.0` and `<1.3.0` | Wildcard |
| Caret | `^1.2.3` | `>=1.2.3` and `<2.0.0` | Allows minor and patch updates |
| Tilde | `~1.2.3` | `>=1.2.3` and `<1.3.0` | Allows only patch updates |
| Combined comparators | `>=1.0.0 <2.0.0` | An explicitly defined range | Advanced usage |

### **Exact Versions (No Prefix)** {#完全鎖定無符號}

The simplest and strictest form is a complete version number without any symbol:

```json title="package.json"
{
  "dependencies": {
    "lodash": "4.17.21"
  }
}
```

This means **accept exactly `4.17.21`, and nothing else**.

:::warning Keep in Mind
Pinning keeps the version from changing unexpectedly. It also means **bug fixes and security updates won't arrive automatically**. Pinning lots of packages can add quite a bit of maintenance work.
:::

### **X-ranges (Wildcards)** {#x-range萬用字元}

This is easy to mix up when you are starting out: **npm treats omitted version components in package.json as `x` wildcards**.

| Written as | Equivalent to | Allowed versions |
| :------------ | :------------------ | :-------------------- |
| `"7"` | `7.x.x` | `>=7.0.0` and `<8.0.0` |
| `"7.1"` | `7.1.x` | `>=7.1.0` and `<7.2.0` |
| `"7.1.0"` | `7.1.0` (exact) | Only `7.1.0` |
| `"*"` or `""` | Any stable version | Excludes prereleases by default |

For example:

```jsonc title="package.json"
{
  "dependencies": {
    // highlight-start
    "foo": "7", // Equivalent to 7.x.x, from >=7.0.0 to <8.0.0
    "bar": "7.1", // Equivalent to 7.1.x, from >=7.1.0 to <7.2.0
    "baz": "7.1.0" // Pinned to exactly 7.1.0
    // highlight-end
  }
}
```

![X-range boundaries](@site/docs/10-NodeJS/02-pkg-mgr/assets/x-range-illustration.svg)

:::danger A Common Misunderstanding
`"7.1"` does not mean exactly `7.1.0`; it means the range `7.1.x`!

To pin a version, **write all three numbers**: `"7.1.0"`.
:::

### **Caret (^)** {#caret-}

**Caret (`^`) is npm's default prefix**. Running `npm install package-name` writes a version with `^` to `package.json` by default.

The rule is: **allow updates that do not change the leftmost nonzero component**. For versions `1.0.0` and above, which cover most cases, that means minor and patch updates are allowed:

```jsonc title="package.json"
{
  "dependencies": {
    // highlight-next-line
    "react": "^18.2.0" // Allows >=18.2.0 and <19.0.0
  }
}
```

So:

- ✅ `18.2.1`, `18.3.0`, and `18.99.99` are allowed.
- ❌ `19.0.0` is not (it crosses a major version boundary).

:::info Special Behavior for 0.x.x
Caret is more conservative when the major version is 0:

| Range | Allowed versions | Description |
| :------- | :-------------------- | :---------------- |
| `^0.2.3` | `>=0.2.3` and `<0.3.0` | Allows only patch updates |
| `^0.0.3` | Only `0.0.3` | Exact version |

Versions in the `0.x.x` series usually mean the package is still in development and its API is unstable, so caret applies stricter limits.
:::

### **Tilde (~)** {#tilde-}

**Tilde (`~`) is more conservative than caret** when you specify the minor version. It allows patch updates in that case. If you only specify a major, it allows minor updates within that major too.

```jsonc title="package.json"
{
  "dependencies": {
    // highlight-next-line
    "express": "~4.18.2" // Allows >=4.18.2 and <4.19.0
  }
}
```

| Range | Allowed versions | Description |
| :------- | :-------------------- | :---------------- |
| `~1.2.3` | `>=1.2.3` and `<1.3.0` | Allows only patch updates |
| `~1.2` | `>=1.2.0` and `<1.3.0` | Same as `1.2.x` |
| `~1` | `>=1.0.0` and `<2.0.0` | Same as `1.x.x` |

### **Caret vs Tilde** {#caret-vs-tilde-比較}

It's easy to mix these two up. Here's what their ranges look like side by side.

![Caret and tilde version ranges](@site/docs/10-NodeJS/02-pkg-mgr/assets/caret-vs-tilde.svg)

**Which should you use?**

| Situation | Suggested form | Reason |
| :------------------- | :----------------- | :----------------------------------- |
| Most packages in a typical project | `^` (caret) | Balances flexibility and stability, allowing features and fixes |
| Core dependencies or packages that have caused problems before | `~` (tilde) | More conservative; accepts only bug fixes |
| Especially critical packages | No symbol (exact version) | Minimizes surprises |

### **Comparators and Combined Ranges** {#比較運算子與範圍組合}

Beyond `^` and `~`, npm supports more flexible range syntax, though it is less common in everyday use:

```jsonc title="package.json"
{
  "dependencies": {
    "foo": ">=1.0.0", // Any version at or above 1.0.0
    "bar": ">1.0.0 <2.0.0", // Greater than 1.0.0 and less than 2.0.0
    "baz": "1.0.0 - 2.0.0", // Equivalent to >=1.0.0 <=2.0.0 (hyphen range)
    "qux": "<1.0.0 || >=2.0.0" // Less than 1.0.0 or at least 2.0.0 (OR condition)
  }
}
```

OR conditions are often used to skip a version range with known problems.

<br/>

## **Lockfiles and Upgrade Commands** {#lock-檔與升級指令}

Version ranges are only part of the picture. We also need to understand lockfiles such as `package-lock.json`, `yarn.lock`, and `pnpm-lock.yaml`, and how upgrade commands affect them.

:::tip What a Lockfile Does
A version range in `package.json` defines **which versions are acceptable**. A **lockfile records the exact version actually installed**.

Suppose `package.json` says `"react": "^18.2.0"`, while the lockfile records `react@18.3.1`. As long as that version satisfies the range, `npm install` uses the lockfile's `18.3.1`. Your teammates and CI then install the same version.

**Commit your lockfile to version control!** It is essential for a consistent team development environment.
:::

### **How Upgrade Commands Behave** {#升級指令行為}

Here's what the two npm commands do with the default settings:

| Command | `package.json` | Lockfile | Behavior |
| :------------------------- | :------------- | :------ | :---------------------------- |
| `npm update` | ❌ Unchanged | ✅ Updated | Upgrades to the latest version within the existing range |
| `npm install <pkg>@latest` | ✅ Updated | ✅ Updated | Installs the latest version and updates package.json |

**For example:**

Suppose `package.json` contains `"react": "^18.2.0"`, the lockfile pins `18.2.0`, and npm's `latest` tag points to React `19.1.0`.

- `npm update react` updates the lockfile to 18.3.1 (the latest version within the range), leaving package.json at `^18.2.0`.
- `npm install react@latest` updates the lockfile to 19.1.0 and package.json to `^19.1.0`.

:::caution Upgrading Across Major Versions
Using `@latest` may cross a major version boundary and introduce breaking changes. Check the package's CHANGELOG or migration guide first.
:::

<br/>

## **Reference** {#reference}

- **[npm Docs - About semantic versioning](https://docs.npmjs.com/about-semantic-versioning)**
- **[npm Docs - package.json dependencies](https://docs.npmjs.com/cli/v10/configuring-npm/package-json#dependencies)**
- **[node-semver (npm's SemVer implementation)](https://github.com/npm/node-semver)**
- **[Semantic Versioning 2.0.0](https://semver.org/)**
