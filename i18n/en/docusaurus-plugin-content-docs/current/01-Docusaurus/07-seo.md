---
title: SEO
sidebar_label: "SEO"
description: "Docusaurus project notes: SEO"
last_update:
  date: 2023-02-19
keywords:
  - Docusaurus
  - SEO
tags:
  - Docusaurus
---

SEO (Search Engine Optimization) means improving a site's content and structure so it ranks better in search engines and attracts more relevant visitors.

It matters for a few reasons:

1. **More traffic:** Higher-ranking pages are easier to find, bringing more visitors to the site.
2. **More visibility:** Search engines are widely used, so appearing higher in their results helps people discover your site.
3. **More sales opportunities:** Better visibility makes it easier for potential customers to find you.
4. **Lower marketing costs:** Compared with other online marketing approaches, SEO can deliver better results at a lower cost.

## **Google Analytics** {#google-analytics}

[Google Analytics](https://analytics.google.com/analytics/web/provision/#/provision) is Google's free website analytics tool. It tracks visitor behavior and provides reports and statistics to help site owners understand their audience and traffic. You can track traffic, visitor behavior, page visit duration, geographic location, and the time and money visitors spend on the site. This information helps you analyze visitors' preferences, interests, and search keywords, then make improvements based on what you learn.

### **Setting Up GA** {#ga-設定}

When building my Hexo blog, I wrote about setting up the [Google Analytics](https://analytics.google.com/analytics/web/provision/#/provision) dashboard in [**Building a Personal Technical Notes Site with Hexo and GitHub Pages (7): Measuring Blog Traffic with Google Analytics in NexT**](https://blog.boshkuo.com/hexo-from-scratch-7/). That post walks through the GA dashboard setup. For the Docusaurus configuration, see the official [📦 plugin-google-gtag documentation](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-google-gtag).

:::tip
💡 If you've already installed `@docusaurus/preset-classic`, you don't need to install `@docusaurus/plugin-google-gtag` separately.
:::

:::info
At the time of these notes in 2023, the official [**📦 plugin-google-analytics**](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-google-analytics) plugin was due to stop working that year. If you're using it, switch to [📦 plugin-google-gtag](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-google-gtag).
:::

## **Sitemap File** {#sitemap-file}

A sitemap is an XML file that gives search engines a map of the site's structure and content. It lists the pages and information such as their URLs, last modification dates, change frequency, and importance relative to other pages. This helps search engines crawl and index the site more effectively, which can improve search rankings.

Submit the sitemap to [Google Search Console](https://search.google.com/search-console/about) to share the site's content structure. That helps search engines understand and crawl it more efficiently. After submitting, use Search Console to monitor indexing and address potential problems. I covered GSC in more detail in [**Advanced Hexo Notes (5): SEO and Google Search Console Setup**](https://blog.boshkuo.com/hexo-advanced-supplementary-5/).

Docusaurus's `@docusaurus/plugin-sitemap`, included in `preset-classic` by default, generates `sitemap.xml` automatically. After a production build, it is available at [https://example.com/[baseUrl]/sitemap.xml](https://example.com/%5BbaseUrl%5D/sitemap.xml).

## **Reference** {#reference}

- **[@Google Analytics](https://analytics.google.com/analytics/web/provision/#/provision)**
- **[@Google Search Console](https://search.google.com/search-console/about)**
- **[@Docusaurus](https://docusaurus.io/)**
  - **[📦 plugin-google-gtag](https://docusaurus.io/docs/api/plugins/@docusaurus/plugin-google-gtag)**
- **[Building a Personal Technical Notes Site with Hexo and GitHub Pages (7): Measuring Blog Traffic with Google Analytics in NexT](https://blog.boshkuo.com/hexo-from-scratch-7/)**
- **[Advanced Hexo Notes (5): SEO and Google Search Console Setup](https://blog.boshkuo.com/hexo-advanced-supplementary-5/)**
