---
title: Understanding docusaurus.config.ts
sidebar_label: "Configuration"
description: A guide to configuring docusaurus.config.js, from site metadata and deployment settings to themes, plugins, presets, and custom fields.
last_update:
  date: 2024-09-24
keywords:
  - Docusaurus
  - Configuration
tags:
  - Docusaurus
---

`docusaurus.config.js` is the configuration file for a Docusaurus project's settings, plugins, and behavior. Projects created with the `npx create-docusaurus` CLI already include a **docusaurus.config.js** file with defaults, or **docusaurus.config.ts** for TypeScript projects. Most of the time, you only need to replace those defaults with your site's settings. If they don't cover a particular requirement, the detailed [**Docusaurus configuration API reference**](https://docusaurus.io/docs/api/docusaurus-config) explains the more advanced options.

The options fall into a few main groups:

- **Site metadata**
- **Deployment configurations**
- **Theme, plugin, and preset configurations**
- **Custom configurations**

:::info
**Docusaurus 3** supports **ES Modules** and **TypeScript** for configuration files. When using ESM, export the config object as the **default export**:

```tsx
const config: Config = {
	...
}
export default config
```
:::

## **Site Metadata** {#網站基本資訊site-metadata}

- **title:** The site title, shown in the browser tab.
- **tagline:** The site's tagline, usually displayed on the homepage.
- **favicon:** The path to the site icon. For `static/img/favicon.ico`, use `img/favicon.ico`.
- **url:** The site's public URL.
- **baseUrl:** The site's base path, used to specify the path at which it is served.

```tsx
const config: Config = {
  title: "Bosh's Tech Notes",
  tagline: "Sharing my learning journey.",
  favicon: "img/favicon.ico",
  url: "https://notes.boshkuo.com", // Set the production url of your site here
  baseUrl: "/", // The path after the host, ex: https://facebook.github.io/<baseURL>/.
  ...
 }
```

### [](https://docusaurus.io/docs/configuration#site-metadata)

## **Deployment Configuration** {#部署配置deployment-configurations}

These settings primarily affect deployment through `docusaurus deploy` or the output of `docusaurus build`.

The first two apply only to GitHub Pages. You can ignore them if you're deploying elsewhere.

- **organizationName:** The GitHub organization name.
- **projectName:** The GitHub project name.
- **onBrokenLinks** controls what happens when a link is broken. **throw** fails the build and **warn** logs a warning.
- **onBrokenMarkdownLinks:** What to do about broken Markdown links, with the same options.

```tsx
const config: Config = {
  ...
  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "bosh-kuo", // Usually your GitHub org/user name.
  projectName: "docusaurus-dev-notes", // Usually your repo name.
  onBrokenLinks: "throw",
  onBrokenMarkdownLinks: "warn",
  ...
 }
```

## **Themes, Plugins, and Presets** {#主題插件預設配置theme-plugin-and-preset-configurations}

Before looking at individual settings, it helps to understand how **themes**, **plugins**, and **presets** relate to each other.

- **Plugins** collect content from different sources and turn it into JSON data during the build. Think of them as the site's data collectors.
- **Themes** define the appearance and layout. Think of them as the presenters. They take the JSON data collected by plugins and display it on the page.
- **Presets** bundle several plugins and themes into a ready-made combination. They load that combination for you, so you don't need to configure every piece separately when starting a site.

In that analogy, `docusaurus.config.ts` tells the collectors and presenters how to work together and sets the site's overall behavior.

### **Theme Configuration (themes)** {#主題配置themes}

Docusaurus provides **`@docusaurus/theme-classic`** as its main theme. In `docusaurus.config.ts`, most theme settings are under [**themeConfig**](https://docusaurus.io/docs/api/themes/configuration).

<details>
  <summary>Common settings in themeConfig</summary>

- [**Common**](https://docusaurus.io/docs/api/themes/configuration#common)
    - [**Color mode**](https://docusaurus.io/docs/api/themes/configuration#color-mode---dark-mode)
    - [**Meta image**](https://docusaurus.io/docs/api/themes/configuration#meta-image)
    - [**Metadata**](https://docusaurus.io/docs/api/themes/configuration#metadata)
    - [**Announcement bar**](https://docusaurus.io/docs/api/themes/configuration#announcement-bar)
- [**Navbar**](https://docusaurus.io/docs/api/themes/configuration#navbar)
    - [**Navbar logo**](https://docusaurus.io/docs/api/themes/configuration#navbar-logo)
    - [**Navbar items**](https://docusaurus.io/docs/api/themes/configuration#navbar-items)
    - [**Auto-hide sticky navbar**](https://docusaurus.io/docs/api/themes/configuration#auto-hide-sticky-navbar)
    - [**Navbar style**](https://docusaurus.io/docs/api/themes/configuration#navbar-style)
- [**CodeBlock**](https://docusaurus.io/docs/api/themes/configuration#codeblock)
    - [**Theme**](https://docusaurus.io/docs/api/themes/configuration#theme)
    - [**Default language**](https://docusaurus.io/docs/api/themes/configuration#default-language)
- [**Footer**](https://docusaurus.io/docs/api/themes/configuration#footer-1)
    - [**Footer Links**](https://docusaurus.io/docs/api/themes/configuration#footer-links)
- [**Table of Contents**](https://docusaurus.io/docs/api/themes/configuration#table-of-contents)
- [**Hooks**](https://docusaurus.io/docs/api/themes/configuration#hooks)
    - [**useColorMode**](https://docusaurus.io/docs/api/themes/configuration#use-color-mode)
- [**i18n**](https://docusaurus.io/docs/api/themes/configuration#i18n)
  
</details>

There are also themes and related interfaces that provide additional features:

- **Sidebar:** [**@Docusaurus - Sidebar**](https://docusaurus.io/docs/sidebar#theme-configuration)
- **Algolia DocSearch:** [**@Docusaurus - 🥇 Using Algolia DocSearch**](https://docusaurus.io/docs/search#using-algolia-docsearch)
- **Mermaid:** [**@Docusaurus - 📦 theme-mermaid**](https://docusaurus.io/docs/api/themes/@docusaurus/theme-mermaid)
- **Live code blocks:** [**@Docusaurus - 📦 theme-live-codeblock**](https://docusaurus.io/docs/api/themes/@docusaurus/theme-live-codeblock)

### **Plugin Configuration (plugins)** {#插件配置plugins}

Plugins add or extend site features, with a different plugin responsible for each feature. For example:

- [**plugin-content-docs**](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-content-docs) provides documentation.
- [**plugin-content-blog**](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-content-blog) provides the blog.
- [**plugin-content-pages**](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-content-pages) provides standalone pages.

These common plugins are already included in `@docusaurus/preset-classic`, so we usually configure them inside **presets**, rather than **plugins**. To add functionality that isn't included by default, look through the official [**Docusaurus plugins**](https://docusaurus.io/docs/api/plugins) or the unofficial [**community plugins**](https://docusaurus.io/community/resources#community-plugins).

### **Preset Configuration (presets)** {#預設配置presets}

Projects created with `npx create-docusaurus` install **`@docusaurus/preset-classic`** by default. It includes these themes and plugins:

- [`@docusaurus/theme-classic`](https://docusaurus.io/docs/api/themes/@docusaurus/theme-classic)
- [`@docusaurus/theme-search-algolia`](https://docusaurus.io/docs/api/themes/@docusaurus/theme-search-algolia)
- [`@docusaurus/plugin-content-docs`](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-content-docs)
- [`@docusaurus/plugin-content-blog`](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-content-blog)
- [`@docusaurus/plugin-content-pages`](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-content-pages)
- [`@docusaurus/plugin-debug`](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-debug)
- [`@docusaurus/plugin-google-gtag`](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-google-gtag)
- [`@docusaurus/plugin-google-tag-manager`](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-google-tag-manager)
- [`@docusaurus/plugin-google-analytics`](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-google-analytics) (**deprecated**)
- [`@docusaurus/plugin-sitemap`](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-sitemap)

To change a bundled theme or plugin's options, pass a configuration object in the `presets` array. Each key names a theme or plugin included by `@docusaurus/preset-classic` and maps to that theme or plugin's options.

```tsx
export default {
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        // Debug defaults to true in dev, false in prod
        debug: undefined,
        // Will be passed to @docusaurus/theme-classic.
        theme: {
          customCss: ['./src/css/custom.css'],
        },
        // Will be passed to @docusaurus/plugin-content-docs (false to disable)
        docs: {},
        // Will be passed to @docusaurus/plugin-content-blog (false to disable)
        blog: {},
        // Will be passed to @docusaurus/plugin-content-pages (false to disable)
        pages: {},
        // Will be passed to @docusaurus/plugin-sitemap (false to disable)
        sitemap: {},
        // Will be passed to @docusaurus/plugin-google-gtag (only enabled when explicitly specified)
        gtag: {},
        // Will be passed to @docusaurus/plugin-google-tag-manager (only enabled when explicitly specified)
        googleTagManager: {},
        // DEPRECATED: Will be passed to @docusaurus/plugin-google-analytics (only enabled when explicitly specified)
        googleAnalytics: {},
      },
    ],
  ],
};
```

## **Custom Configuration** {#客製化配置custom-configurations}

Along with the standard settings, Docusaurus lets you define custom values for components to use when controlling the site's appearance or behavior. It rejects unknown top-level fields in `docusaurus.config.js`, though, so put custom settings inside **`customFields`**.

For example:

```jsx
const config: Config = {
  ...
  customFields: {
    myCustomField: 'This is a custom field',
    enableFeatureX: true,
  },
  ...
}
```

## **Reading the Configuration in Components** {#如何在-components-中取得配置文件內容}

Sometimes a React component needs access to the settings in `docusaurus.config.js`. The `useDocusaurusContext` hook provided by `@docusaurus/core` makes them available.

Here's an example reading site settings, including custom fields:

```jsx
import React from 'react';
import { useDocusaurusContext } from '@docusaurus/core';

const SiteInfo = () => {
  const { siteConfig } = useDocusaurusContext();
  const { title, tagline, url, baseUrl, customFields } = siteConfig;
  const { myCustomField, enableFeatureX } = customFields;

  return (
    <div>
      <h1>{title}</h1>
      <p>{tagline}</p>
      <p>Website URL: {url}</p>
      <p>Base URL: {baseUrl}</p>
      <p>Custom Field: {myCustomField}</p>
      {enableFeatureX && <p>Feature X is enabled!</p>}
    </div>
  );
};

export default SiteInfo;
```

## **Reference** {#reference}

- [**@Docusaurus**](https://docusaurus.io/)
    - [**Configuration**](https://docusaurus.io/docs/configuration)
    - [**docusaurus.config.js**](https://docusaurus.io/docs/api/docusaurus-config)
    - [**Using Plugins**](https://docusaurus.io/docs/using-plugins)
