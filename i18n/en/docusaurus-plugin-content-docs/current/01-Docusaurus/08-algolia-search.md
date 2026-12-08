---
title: Algolia DocSearch
sidebar_label: "Algolia DocSearch"
description: "Docusaurus project notes: Algolia DocSearch"
last_update:
  date: 2023-03-08
keywords:
  - Docusaurus
  - Algolia DocSearch
tags:
  - Docusaurus
---

## **What Is Algolia DocSearch?** {#what-is-algolia-docsearch}

Here's how `Algolia DocSearch` worked when I wrote these notes in 2023.

- Algolia ran a weekly crawler on its own infrastructure. You could also configure the crawler yourself. It followed links on the site, extracted content from the pages it visited, and pushed that content into an Algolia index.
- A JavaScript snippet connects that index to the site's search input and displays results in the UI.

I'd start with [Who can apply?](https://docsearch.algolia.com/docs/who-can-apply/), then [apply to the DocSearch program](https://docsearch.algolia.com/apply) with your site's details. The checklist at the time called for an open-source site with technical notes or a technical blog.

![Applying to DocSearch](https://res.cloudinary.com/djtoo8orh/image/upload/v1678212127/Docusaurus%20Blog/Docusaurus/DocSearch/apply_pdd08m.png)

<br/>

## **Index Configuration** {#index-configuration}

The application review takes some time. Once approved, you'll receive a confirmation email with the `appId`, `apiKey`, and `indexName` needed in `docusaurus.config.js`. Manage the crawler through [Algolia's web interface](https://crawler.algolia.com/). You usually don't need to add crawler configuration manually.

![Approval email containing the Algolia configuration values](https://res.cloudinary.com/djtoo8orh/image/upload/v1678212127/Docusaurus%20Blog/Docusaurus/DocSearch/email_jwsyfh.png)

![Algolia crawler management interface](https://res.cloudinary.com/djtoo8orh/image/upload/v1678212127/Docusaurus%20Blog/Docusaurus/DocSearch/crawler_azrdt1.png)

<br/>

## **Connecting Algolia** {#連結-algolia}

Docusaurus's `@docusaurus/preset-classic` includes support for Algolia DocSearch. Following the official documentation, add the `themeConfig` settings to `docusaurus.config.js`:

```js title=docusaurus.config.js
module.exports = {
  // ...
  themeConfig: {
    // ...
    algolia: {
      // The application ID provided by Algolia
      appId: 'YOUR_APP_ID',

      // Public API key: it is safe to commit it
      apiKey: 'YOUR_SEARCH_API_KEY',

      indexName: 'YOUR_INDEX_NAME',

      // Optional: see doc section below
      contextualSearch: true,

      // Optional: Specify domains where navigation should use window.location instead of history.push. Useful when our Algolia config crawls multiple documentation sites and we want to navigate to them with window.location.href.
      externalUrlRegex: 'external\\.com|domain\\.com',

      // Optional: Replace parts of the item URLs from Algolia. Useful when using the same search index for multiple deployments using a different baseUrl. You can use regexp or string in the `from` param. For example: localhost:3000 vs myCompany.com/docs
      replaceSearchResultPathname: {
        from: '/docs/', // or as RegExp: /\/docs\//
        to: '/',
      },

      // Optional: Algolia search parameters
      searchParameters: {},

      // Optional: path for the search page, which is enabled by default (`false` to disable it)
      searchPagePath: 'search',

      //... other Algolia params
    },
  },
};
```

## **Reference** {#reference}

- **[@Docusaurus](https://docusaurus.io/)**
  - **[Search](https://docusaurus.io/docs/search#using-algolia-docsearch)**
  - **[Who can apply?](https://docsearch.algolia.com/docs/who-can-apply/)**
  - **[Apply to the DocSearch program](https://docsearch.algolia.com/apply)**
