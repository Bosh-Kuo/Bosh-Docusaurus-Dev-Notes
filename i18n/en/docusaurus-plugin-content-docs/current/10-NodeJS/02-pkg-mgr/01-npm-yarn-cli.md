---
title: Common npm and Yarn Commands
sidebar_label: "npm & Yarn Command Reference"
description: A quick comparison of common npm and Yarn commands.
last_update:
  date: 2023-04-30
keywords: [npm, yarn, npm cli, yarn cli]
tags: [npm, yarn]
---

The Yarn commands below are for Yarn Classic (v1).

### **Installation and Initialization** {#安裝與初始化相關}

| **Task** | **npm command** | **Yarn command** |
| --------------------------------------- | ------------------------------------- | -------------------------------- |
| Initialize a project | `npm init` | `yarn init` |
| Install all dependencies | `npm install` or `npm i` | `yarn` |
| Install a package | `npm install <package>` | `yarn add <package>` |
| Install a specific package version | `npm install <package>@<version>` | `yarn add <package>@<version>` |
| Install a package as a dev dependency | `npm install -D <package>` | `yarn add -D <package>` |
| Install a package globally | `npm install -g <package>` | `yarn global add <package>` |
| Install using locked package versions | `npm ci` | `yarn install --frozen-lockfile` |

### **Uninstalling** {#卸載相關}

| **Task** | **npm command** | **Yarn command** |
| ---------------- | ---------------------------- | ------------------------------ |
| Uninstall a package | `npm uninstall <package>` | `yarn remove <package>` |
| Uninstall a global package | `npm uninstall -g <package>` | `yarn global remove <package>` |

### **Updating** {#更新相關}

| **Task** | **npm command** | **Yarn command** |
| ----------------------- | ------------------------------ | --------------------------------- |
| Update all dependencies | `npm update` | `yarn upgrade` |
| Update a package | `npm update <package>` | `yarn upgrade <package>` |
| Update a package to its latest version | `npm install <package>@latest` | `yarn upgrade <package> --latest` |

### **Inspecting Packages** {#查詢與檢查相關}

| **Task** | **npm command** | **Yarn command** |
| ------------------------- | -------------------- | --------------------- |
| List all installed packages | `npm list` | `yarn list` |
| Check for package updates | `npm outdated` | `yarn outdated` |
| Show package details | `npm info <package>` | `yarn info <package>` |

### **Running Scripts** {#執行腳本相關}

| **Task** | **npm command** | **Yarn command** |
| ------------------ | ------------------ | --------------- |
| Run a script | `npm run <script>` | `yarn <script>` |
| List available scripts | `npm run` | `yarn run` |

### **Cleaning and Repairing** {#清除與修復相關}

| **Task** | **npm command** | **Yarn command** |
| ------------ | ------------------------- | ------------------ |
| Clear the local cache | `npm cache clean --force` | `yarn cache clean` |
| Check for known vulnerabilities | `npm audit` | `yarn audit` |
| Apply available fixes | `npm audit fix` | — |

## **Reference** {#reference}

- **[@yarn (v1)](https://classic.yarnpkg.com/en/docs/cli/)**
- **[@npm](https://docs.npmjs.com/cli/v9/commands)**
