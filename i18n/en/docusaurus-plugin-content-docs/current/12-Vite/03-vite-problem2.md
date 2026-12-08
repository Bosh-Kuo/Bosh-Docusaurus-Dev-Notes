---
title: Setting Up Path Aliases in a Vite and TypeScript Project
sidebar_label: "[Troubleshooting] Path Aliases in Vite and TypeScript"
description: How I set up path aliases in a project that uses both Vite and TypeScript.
last_update:
  date: 2023-05-30
keywords:
  - Vite
  - TypeScript
tags:
  - Vite
---

## **The problem** {#問題}

Path aliases are handy in projects with deeply nested folders. They make imports shorter and easier to scan. When I started a new project with Vite and TypeScript, I tried setting up an alias in `vite.config.ts`:

```jsx
export default defineConfig({
	...
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
});
```

But when I used `@` to import the `Layout` module from the `components` folder, VS Code gave me this error: `Cannot find module '@/components/Layout' or its corresponding type declarations.`

<br/>

## **The cause** {#原因}

There are a few reasons TypeScript might fail to find a module or its type declarations:

1. The TypeScript compiler can't resolve the alias.
2. Type declarations are missing. When you use a custom alias or a third-party library without the corresponding declarations, the compiler may be unable to determine the module's types.
3. The alias is configured incorrectly.

In my case, I'd told Vite what `@` meant, but the TypeScript compiler still had to resolve the import on its own. With no mapping for `@`, it couldn't interpret that path and reported an error.

<br/>

## **The fix** {#解決方法}

In `tsconfig.json`, `paths` lets you map import aliases to their corresponding paths. When TypeScript encounters an import that uses an alias, it can resolve the path using that mapping.

I added the alias from `vite.config.ts` to `tsconfig.json` as well:

```json
"compilerOptions": {
    // ... your other compiler options
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"],
    },
  },
```

Also make sure the project has **`@types/node`** installed. Without it, TypeScript won't have the types it needs for the Node.js modules used in this setup, and you'll miss out on the corresponding editor hints and autocomplete.

<br/>

## **Reference** {#reference}

- **[Day 11: Getting Started with Vue in Vite, Common Config Options (the last Vite installment XD)](https://ithelp.ithome.com.tw/m/articles/10270465)**
- **[Shared Options](https://vitejs.dev/config/shared-options.html) (Vite)[](https://vitejs.dev/config/shared-options.html#shared-options)**
- **[Aliasing paths in Vite projects w/ TypeScript](https://dev.to/tilly/aliasing-in-vite-w-typescript-1lfo)**
