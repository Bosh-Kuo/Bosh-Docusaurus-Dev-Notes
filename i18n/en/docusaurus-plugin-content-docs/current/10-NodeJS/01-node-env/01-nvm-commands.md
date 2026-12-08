---
title: "Common NVM Commands"
sidebar_label: "NVM Commands"
description: Common NVM commands, .nvmrc configuration, installing and switching Node.js versions, and keeping development environments consistent.
last_update:
  date: 2026-03-09
keywords: [nvm, nodejs]
tags: [node-env]
---

NVM (Node Version Manager) is a handy tool for managing multiple Node.js versions. These notes collect the NVM commands I use most often in development, along with how to use `.nvmrc` to specify a project's Node.js version.

## **Common NVM Commands** {#nvm-常用指令}

| Task | NVM command |
| ------------------------ | ------------------------------------------------------------------ |
| **List installed versions** | `nvm ls` or `nvm list` |
| **List versions available to install** | `nvm ls-remote` |
| **Install a specific version** | `nvm install <version>` (e.g. `nvm install 18.17.0`) |
| **Install the latest LTS version** | `nvm install --lts` |
| **Switch to a specific version** | `nvm use <version>` |
| **Set the default version** | `nvm alias default <version>` |
| **Show the current version** | `nvm current` |
| **Run a program with a specific version** | `nvm run <version> <app.js>` or `nvm exec <version> node <app.js>` |
| **Uninstall a specific version** | `nvm uninstall <version>` |

### **Run a Script with a Specific Version** {#使用特定版本執行腳本}

Sometimes we just want to run a script once with a particular Node version, without switching the environment's active version. Use:

```bash
nvm run <version> app.js
# Or
nvm exec <version> node app.js
```

:::warning
Both commands require that version of Node.js to be installed. Run `nvm install <version>` first if you're missing it.
:::

---

## **Upgrade Node.js and Migrate Global Packages** {#升級-nodejs-並轉移全域套件}

When I move to a new Node.js version, I usually want to bring along my global packages and make the new version the default. Here's how I do that.

1. **Install the new version and migrate packages from the old version**
   With `--reinstall-packages-from`, NVM installs the new Node.js version and then reinstalls global packages from the old one. This flag leaves the new version's npm untouched.
   ```bash
   nvm install <new_version> --reinstall-packages-from=<old_version>
   ```
   *For example: `nvm install 20 --reinstall-packages-from=18`*

2. **Make the new version the default**
   ```bash
   nvm alias default <new_version>
   ```

3. **Remove the old version when it is no longer needed**
   Once you have confirmed that the new version works and all global packages have migrated successfully, remove the old version to free up space:
   ```bash
   nvm uninstall <old_version>
   ```

---

## **The `.nvmrc` File** {#nvmrc-檔案}

Adding `.nvmrc` to a project makes it easier to collaborate and switch between projects. Everyone can quickly switch to the project's specified Node.js version, avoiding build failures and syntax compatibility issues caused by version differences.

### **Setup and Usage** {#設定與使用流程}

1. When you enter the project directory, run:
   ```bash
   nvm use
   ```
   NVM reads the version in `.nvmrc` and switches to it!
2. To create `.nvmrc` with your current Node.js version while in that directory, run:
   ```bash
   node -v > .nvmrc
   ```

### **Supported Version Formats** {#支援的版本格式}

`.nvmrc` is simply a plain-text file containing a Node version specification. Along with an exact version such as `18.17.0`, you can use:

- `18`: The latest version in the 18 series installed locally.
- `lts/*`: The latest LTS (long-term support) version installed locally.
- `node`: The latest Node version.

:::note[Matching a Major Version]
If `.nvmrc` contains only `18`, each team member's `nvm use` selects the highest version in the 18 series installed on their own machine.

For example, if I have `18.16.0` and `18.17.0` installed, `nvm use` selects `18.17.0`.
:::

### **What If the Version Is Not Installed Locally?** {#如果本地尚未安裝該版本}

If `nvm use` cannot find the version specified in `.nvmrc` on your machine, it prints a message like this:

```bash
N/A: version "18.17.0 -> N/A" is not yet installed.
You need to run "nvm install 18.17.0" to install it before using it.
```

Just run `nvm install` without a version number. NVM reads `.nvmrc`, then downloads and installs the specified version for you!

<br/>

## **Reference** {#reference}

- [**nvm-sh/nvm**](https://github.com/nvm-sh/nvm)
