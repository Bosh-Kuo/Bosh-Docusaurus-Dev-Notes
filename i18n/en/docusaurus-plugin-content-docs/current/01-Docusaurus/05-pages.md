---
title: Pages
sidebar_label: "Pages"
description: "Docusaurus project notes: creating standalone pages"
last_update:
  date: 2023-02-22
keywords:
  - Docusaurus
  - React
  - Pages
tags:
  - Docusaurus
---

`@docusaurus/plugin-content-pages` lets you create standalone pages. Projects created with the official `classic` template already include `@docusaurus/preset-classic`, so there's no need to install the pages plugin separately. If your project doesn't have either package, install it with:

```bash
# npm
npm install --save @docusaurus/plugin-content-pages

# yarn
yarn add @docusaurus/plugin-content-pages
```

:::tip
💡 See [📦 plugin-content-pages](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-content-pages) for detailed configuration options.
:::

## **Creating a Page** {#建立-page}

Standalone page files go in `src/pages` and can use `.js`, `.mdx`, or `.md`. If you put a page in a subfolder, the folder name becomes part of the page's URL.

- `src/pages/index.js` → `localhost:3000/`
- `src/pages/foo.md` → `localhost:3000/foo`
- `src/pages/foo/bar.js` → `localhost:3000/foo/bar`

## **React Pages** {#react-page}

A React page must export a React component. Without an outer **`Layout`** component, the page won't include the theme's navbar, footer, or CSS.

```jsx
import React from 'react';
import Layout from '@theme/Layout';

export default function Hello() {
  return (
    <Layout title="Hello" description="Hello React Page">
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '50vh',
          fontSize: '20px',
        }}>
        <p>
          Edit <code>pages/helloReact.js</code> and save to reload.
        </p>
      </div>
    </Layout>
  );
}
```

- `title`: The text shown in the browser tab.
- `description` goes in a `<meta>` tag in the page's `<head>`.

## **Markdown Pages** {#markdown-page}

```jsx
---
title: my hello page title
description: my hello page description
hide_table_of_contents: true
---

# Hello

How are you?
```

- `title`: The text shown in the browser tab.
- `description` goes in a `<meta>` tag in the page's `<head>`.
- `hide_table_of_contents`: Whether to hide the table of contents.

## **Routing** {#routing}

JavaScript files under `/src/pages/` become site pages following the directory hierarchy:

- `/src/pages/index.js` → `[baseUrl]`
- `/src/pages/foo.js` → `[baseUrl]/foo`
- `/src/pages/foo/test.js` → `[baseUrl]/foo/test`
- `/src/pages/foo/index.js` → `[baseUrl]/foo/`

Docusaurus recommends keeping a page component's styles alongside it. For example:

```jsx
my-website
├── src
│   └── pages
│       ├── styles.module.css
│       ├── index.js
│       ├── _ignored.js
│       ├── _ignored-folder
│       │   ├── Component1.js
│       │   └── Component2.js
│       └── support
│           ├── index.js
│           └── styles.module.css
.
```

:::tip
JavaScript and TypeScript files in `src/pages/` generate routes unless they match an **exclusion rule**. If you keep reusable components here, use those rules to keep them out of the route list. Docusaurus excludes **files prefixed with `_`, test files (`.test.js`), and files in `tests` directories** by default.
:::

## **Reference** {#reference}

- **[@Docusaurus](https://docusaurus.io/)**
  - **[Creating Pages](https://docusaurus.io/docs/creating-pages)**
  - **[📦 plugin-content-pages](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-content-pages)**
