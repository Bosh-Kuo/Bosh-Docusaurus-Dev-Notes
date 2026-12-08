---
title: "Docusaurus Docs Notes: What to Know When Organizing Documentation"
sidebar_label: "Docs"
description: How Docusaurus organizes documentation, how file paths affect the sidebar and URLs, and how redirects can limit the SEO impact of moving content.
last_update:
  date: 2024-10-02
keywords:
  - Docusaurus
  - React
  - Docs
tags:
  - Docusaurus
---

Docusaurus's **Docs** feature organizes Markdown documents into a hierarchy. By default, it displays articles under `/docs` in a sidebar that follows the folder structure. Readers can see both individual topics and how the documentation fits together. That's one of the features that drew me to Docusaurus.

For the site maintainer, this hierarchy makes documents easier to organize and maintain. For readers, it makes navigation easier and shows the relationships between articles at a glance.

## **Configuring Docs** {#docs-功能配置}

Docs is provided by [**@docusaurus/plugin-content-docs**](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-content-docs). Because that plugin is included in [**@docusaurus/preset-classic**](https://docusaurus.io/docs/using-plugins#docusauruspreset-classic), configure it through `presets` in `docusaurus.config.ts` to change its default behavior.

```tsx title='docusaurus.config.ts'
module.exports = {  
  presets: [
    '@docusaurus/preset-classic',
    {
      docs: {
        routeBasePath: '/', // Serve the docs at the site's root
        /* other docs plugin options */
      },
      ...
    },
  ],
};
```

See [**plugin-content-docs - Configuration**](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-content-docs#configuration) for all the options. Most defaults work well as they are. Here are a few settings you're more likely to need:

| **Name** | **Type** | **Default** | **Description** |
| -------- | -------- | ----------- | --------------- |
| path | string | 'docs' | Relative path to the documentation in the local filesystem. With `path: 'documents'`, Docusaurus reads documents from the `documents` directory at the project root. |
| routeBasePath | string | 'docs' | URL path for the documentation section. With `routeBasePath: 'guide'`, it is served at `https://your-site.com/guide/`. |
| sidebarCollapsible | boolean | true | Whether sidebar categories can be collapsed. |
| sidebarCollapsed | boolean | true | Whether sidebar categories start collapsed. |
| remarkPlugins | any[] | [] | Remark plugins passed to MDX. |
| rehypePlugins | any[] | [] | Rehype plugins passed to MDX. |
| showLastUpdateAuthor | boolean | false | Whether to show the author who last updated the document. |
| showLastUpdateTime | boolean | false | Whether to show the document's last update date. |
| breadcrumbs | boolean | true | Whether to show the navigation trail at the top of the document. |

<br/>

## **Markdown Front Matter** {#markdown-front-matter}

**Front matter** is the YAML configuration at the top of a Markdown document. It defines the document's properties and behavior: how it is presented, what it's called in the sidebar, whether update information is displayed, and so on. When wondering whether something on a Docs page can be hidden or customized, front matter is often a good place to look.

Here are some common options. See [**plugin-content-docs - Markdown Front Matter**](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-content-docs#markdown-front-matter) for the full format.

| **Name**                   | **Type**   | **Default**                                          | **Description**                                                                                                                                                                                                                   |
| -------------------------- | ---------- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **id**                     | string     | file path (including folders, without the extension) | A unique document ID.                                                                                                                                                                                                             |
| **title**                  | string     | Markdown title or id                                 | The text title of your document. Used for the page metadata and as a fallback value in multiple places (sidebar, next/previous buttons...). Automatically added at the top of your doc if it does not contain any Markdown title. |
| **sidebar_label**          | string     | title                                                | The text shown in the document sidebar for this document.                                                                                                                                                                         |
| **sidebar_position**       | number     | Default ordering                                     | Controls the position of a doc inside the generated sidebar slice when using autogenerated sidebar items. See also Autogenerated sidebar metadata.                                                                                |
| **hide_table_of_contents** | boolean    | false                                                | Whether to hide the table of contents to the right.                                                                                                                                                                               |
| **keywords**               | string[]   | undefined                                            | Keywords meta tag for the document page, for search engines.                                                                                                                                                                      |
| **description**            | string     | The first line of Markdown content                   | The description of your document, which will become the `<meta name="description" content="..."/>` and `<meta property="og:description" content="..."/>` in `<head>`, used by search engines.                                     |
| **slug**                   | string     | File path                                            | Allows to customize the document URL (/`<routeBasePath>`/`<slug>`). Support multiple patterns: slug: my-doc, slug: /my/path/myDoc, slug: /.                                                                                       |
| **tags**                   | Tag[]      | undefined                                            | A list of strings or objects of two string fields label and permalink to tag to your docs.                                                                                                                                        |
| **draft**                  | boolean    | false                                                | A boolean flag to indicate that a document is a work-in-progress. Draft documents will only be displayed during development.                                                                                                      |
| **unlisted**               | boolean    | false                                                | Unlisted documents will be available in both development and production. They will be "hidden" in production, not indexed, excluded from sitemaps, and can only be accessed by users having a direct link.                        |
| **last_update**            | FileChange | undefined                                            | Allows overriding the last updated author and/or date. Date can be any parsable date string.                                                                                                                                      |

This is the front matter template I usually use:

```yaml
---
title: Document title
sidebar_label: Name shown in the sidebar
description: Document description
last_update:
  date: yyyy-mm-dd
keywords: [keyword1, keyword2, ...] 
tags: [tag1, tag2, ...]
# image: 
# slug: 
# draft: 
# unlisted: 
---
```

:::tip
- **id:** Defaults to the filename and is used in the URL, so I don't set it separately.
- **title:** The title is chosen in this order: `title` → `an H1 at the top of the document` → `filename`. If the H1 isn't at the top, it is rendered at the same size as an H2, which looks a little odd. I find it safer to set `title` explicitly rather than rely on the H1.
- **sidebar_label:** The sidebar name is chosen in this order: `sidebar_label` → `title` → `an H1 at the top of the document` → `filename`.
:::

<br/>

## **File Paths and URL Paths** {#文件路徑與-url-路徑}

Docusaurus generates URLs from the filesystem structure. Nested folders become nested routes. For example:

```
docs/
├── getting-started/
│   ├── basics/
│   │   └── overview.md         # URL: /docs/getting-started/basics/overview
│   └── advanced/
│       └── setup.md            # URL: /docs/getting-started/advanced/setup
└── guides/
    └── troubleshooting.md      # URL: /docs/guides/troubleshooting
```

Because URLs follow the physical directory structure, moving a document changes its URL and makes the old address unavailable. That can hurt SEO: search engines may have already indexed the old URLs, and broken links can affect the site's ranking and traffic.

As the documentation grows and changes, reorganizing folders is sometimes unavoidable. To reduce the impact of changed URLs, I'd recommend Docusaurus's [**📦 plugin-client-redirects**](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-client-redirects). It lets you set up redirects from old URLs to new ones, so readers can still use existing links and reach the right page instead of a 404. That also helps search engines follow the content to its new location.

<br/>

## **Sidebar** {#sidebar}

Docusaurus supports both manually defined and autogenerated sidebars. With a manual sidebar, you specify document order and hierarchy in a JSON file. An autogenerated sidebar follows the filesystem structure. In my experience, unless you need extensive customization, letting Docusaurus generate it is much easier to maintain. The following notes focus on **autogenerated sidebars**.

### **Sidebar Configuration Options** {#sidebar-相關的配置選項}

There are only a few sidebar-related options in `docusaurus.config.ts`:

```tsx title='docusaurus.config.ts'
export default {
  themeConfig: {
    docs: {
      sidebar: {
        hideable: true,  // Whether the sidebar can be hidden
        autoCollapseCategories: true,  // Collapse sibling categories when opening a category
      },
    },
  },
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          breadcrumbs: true,  // Show the current page's sidebar path at the top. 
        },
      },
    ],
  ],
};
```

### **Customizing Collapsible Categories** {#自定義折疊類別}

A `_category_.json` or `_category_.yml` file controls how a folder appears as a category in the sidebar. You can set its label, position, whether it can collapse, and other properties.

```json title='_category_.json'
{
  "position": 2.5, // Category order in the sidebar; lower values appear first
  "label": "Tutorial", // Category name shown in the sidebar
  "collapsible": true, // Whether this category can collapse
  "collapsed": false, // Whether it starts collapsed; false means expanded
  "className": "red", // Custom CSS class for the category
  "link": {
    "type": "generated-index", // Use an autogenerated category index page
    "title": "Tutorial overview" // Title of the linked page
  },
  "customProps": {
    "description": "This description can be used in the swizzled DocCard" // Custom property available to a custom UI
  }
}

```

### **Numeric Prefixes** {#數字前綴命名}

Docusaurus provides a simple way to maintain sidebar order: add numeric prefixes to file and folder names. That keeps their order in the filesystem aligned with the sidebar. For example:

```
docs
├── 01-Intro.md
├── 02-Tutorial-Easy
│   ├── 01-First-Part.md
│   ├── 02-Second-Part.md
│   └── 03-End.md
├── 03-Tutorial-Hard
│   ├── 01-First-Part.md
│   ├── 02-Second-Part.md
│   ├── 03-Third-Part.md
│   └── 04-End.md
└── 04-End.md
```

When generating the documentation, Docusaurus strips these prefixes, so the numbers don't appear in document IDs, titles, labels, or URLs. For example, `02-Tutorial-Easy/01-First-Part.md` becomes `/docs/Tutorial-Easy/First-Part`.

:::caution
One thing to watch out for: changing a numeric prefix to reorder an article also changes its filename. If another article links to that file, the reference will break.

For example, renaming `/docs/Tutorial/02-Blog.mdx` to `/docs/Tutorial/03-Blog.mdx` requires this change:

```
- [Tutorial End](../02-Blog.mdx);
+ [Tutorial End](../03-Blog.mdx);
```

After changing the prefix from `02-Blog.mdx` to `03-Blog.mdx`, update every reference manually.
:::

:::danger
By default, Docusaurus stops the build when it finds broken internal links, preventing the site update from completing. Whenever I rename documents, I build locally before pushing the code to make sure everything still builds successfully.
:::

<br/>

## **Reference** {#reference}

- [**@Docusaurus - Docs**](https://docusaurus.io/docs/create-doc)
- [**@Docusaurus - Routing**](https://docusaurus.io/docs/advanced/routing#docs-routing)
- [**@Docusaurus - Sidebar**](https://docusaurus.io/docs/sidebar)
