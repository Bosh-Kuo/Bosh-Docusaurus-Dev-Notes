---
title: Vite Environment Variables and Modes
sidebar_label: Environment Variables and Modes
description: Learn how Vite exposes environment variables through import.meta.env, how to configure them with .env files, and how switching modes from the command line differs from setting NODE_ENV.
last_update:
  date: 2024-09-22
keywords:
  - Vite
  - import.meta.env.MODE
  - NODE_ENV
  - Modes
tags:
  - Vite
---

> Alongside **environment variables**, Vite has its own concept of a **mode**. Modes look enough like **NODE_ENV** that I still mix them up from time to time. Here's how I use environment variables and modes in Vite, and how I keep the two straight.

## **How do you use environment variables in Vite?** {#在-vite-中如何使用環境變數}

Vite gives you access to environment variables through `import.meta.env`. It also provides a few useful built-in values:

- `import.meta.env.MODE` gives you the current mode, which defaults to `"development"` or `"production"`.
- `import.meta.env.BASE_URL` is the app's base path, set by the `base` option in `vite.config.js`.
- `import.meta.env.PROD` is a boolean that tells you whether the app is running in production.
- `import.meta.env.DEV` is the opposite of `PROD` and indicates development.
- `import.meta.env.SSR` is a boolean that tells you whether the code is running on the server.

:::tip[Common question]
**Why can't I use `process.env` directly in a Vite app?**  
`process.env` is a Node.js API and isn't available in the browser. During development, Vite serves your app's JavaScript files directly to the browser without bundling them, so you use `import.meta.env` to access environment variables. The Vite config itself runs in Node.js, so you can still use `process.env` in `vite.config.js`.
:::

## **Setting your own environment variables with .env files** {#如何用-env-文件自定環境變數}

Vite supports several kinds of `.env` files:

- `.env` is loaded in every mode.
- `.env.local` is loaded in every mode. Projects created with Vite tell Git to ignore it.
- `.env.[mode]` is loaded only in the matching mode. An example is `.env.production`.
- `.env.[mode].local` is loaded only in the matching mode. Projects created with Vite tell Git to ignore it.

:::tip
Variables set on the command line take precedence over variables in the mode-specific `.env.[mode]` file, which in turn take precedence over the shared `.env` file.
:::

:::caution
To keep secrets from accidentally making it into client code, Vite only exposes custom variables prefixed with `VITE_`. For example, the browser can read `VITE_SOME_KEY` from `VITE_SOME_KEY=123`, but it can't read `DB_PASSWORD`.
:::

## **Vite modes** {#vite-的模式-modes}

You can think of modes as the environments your app runs in, such as development and production. Vite uses two modes by default:

- **development** when starting the dev server.
- **production** when building the app.

You can also specify your own mode on the command line:

```tsx
vite build --mode staging
```

## **How NODE_ENV and modes relate** {#node_env-和-modes-的關係}

If you're coming from Webpack, it's easy to wonder how Vite's mode differs from `NODE_ENV`. `NODE_ENV` is a global environment variable that typically describes the runtime environment. Vite uses the mode to decide which set of environment variables to load. Here's how different commands affect the two values:

| **Command**                                          | **NODE_ENV**  | **Mode**      |
| ---------------------------------------------------- | ------------- | ------------- |
| `vite build`                                         | "production"  | "production"  |
| `vite build --mode development`                      | "production"  | "development" |
| `NODE_ENV=development vite build`                    | "development" | "production"  |
| `NODE_ENV=development vite build --mode development` | "development" | "development" |

The value of `NODE_ENV` also shows up in `import.meta.env` through these booleans:

| Command                  | **import.meta.env.PROD** | **import.meta.env.DEV** |
| ------------------------ | ------------------------ | ----------------------- |
| **NODE_ENV=production**  | true                     | false                   |
| **NODE_ENV=development** | false                    | true                    |
| **NODE_ENV=other**       | false                    | true                    |

Meanwhile, `import.meta.env.MODE` follows the mode you select:

| **Command**            | **import.meta.env.MODE** |
| ---------------------- | ------------------------ |
| **--mode production**  | "production"             |
| **--mode development** | "development"            |
| **--mode staging**     | "staging"                |

## **Reference** {#reference}

- [**Vite: Env Variables and Modes**](https://vitejs.dev/guide/env-and-mode.html)
