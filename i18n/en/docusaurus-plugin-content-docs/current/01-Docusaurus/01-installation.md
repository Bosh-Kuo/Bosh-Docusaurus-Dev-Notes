---
title: Getting to Know Docusaurus 3
sidebar_label: "Introduction to Docusaurus"
description: An introduction to Docusaurus, why I moved from Hexo, and the installation steps and project structure I use for my technical notes site.
last_update:
  date: 2024-06-10
keywords:
  - Docusaurus
  - Install
  - nvm
tags:
  - Docusaurus
---

I'm a software engineer who likes taking notes. I write them to learn new technologies and use tools like Notion to keep track of what I'm working on day to day. Organizing those notes into a documentation site and sharing them publicly seemed like a way to reinforce my own learning while making something useful to others. That's what first got me thinking about starting a personal technical blog.

Of the popular tools for building a blog, **Docusaurus** fits my needs and preferences best. It's straightforward and flexible enough to make my notes easy to manage, with room to add features and customize the layout as I like.

## **An Introduction to Docusaurus** {#docusaurus-簡介}

**Docusaurus** is a static site generator (SSG) developed by Meta (Facebook) for building documentation websites. Its main appeal is the combination of an approachable setup and useful features. Built on **React** and **Markdown**, it lets me create a full documentation site with tools I already know.

### **What Can Docusaurus Do?** {#docusaurus-有什麼功能}

Here are some of the features that make **Docusaurus** useful:

- **Easy installation and setup:** Its CLI makes it quick to initialize and configure a project.
- **Markdown and MDX:** Write documentation in Markdown, or embed React components with MDX (Markdown + JSX) for interactive content.
- **Internationalization:** Built-in language support for sites with readers in different languages.
- **Documentation versioning:** Maintain several versions of the docs for a project that needs long-term support.
- **Plugins:** Official and community plugins add features such as search, analytics, and SEO.
- **Theme customization:** Start with an existing theme and customize it, or write React components to create your own pages.
- **SEO support:** Built-in optimization helps make the site discoverable in search engines.

### **Why Did I Move from Hexo to Docusaurus?** {#為什麼我選擇從-hexo-搬移到-docusaurus}

In early 2022, I used **Hexo** to create my first personal blog, [**Bosh's Blog**](https://blog.boshkuo.com/). I spent weeks figuring out how to customize it and documented the whole process in two series:

- [**Building a Personal Technical Notes Site from Scratch with Hexo and GitHub Pages**](https://notes.boshkuo.com/docs/Hexo/Basic/hexo-from-scratch-1)
- [**Advanced Hexo Notes**](https://notes.boshkuo.com/docs/Hexo/Advance/hexo-advanced-supplementary-1)

While looking for blogging tools, I noticed a shift in the Chinese-language technical community. A few years earlier, most programming searches seemed to lead me to blogs built with **Hexo**. Starting in 2022, I saw more and more blogs using **Docusaurus** instead. That change caught my attention and led me to look into it.

After some research, I decided in early 2023 to move my technical blog from **Hexo** to **Docusaurus**. A few advantages stood out:

- **Clear documentation categories in the sidebar:**
  Docusaurus provides a sidebar structure that makes it easy to organize and categorize documents. Readers can see the structure and quickly find what they need.
- **More accessible customization:**
  Hexo's theme system is flexible, but deeper customization takes considerable time and effort. Because Docusaurus uses React, I can use what I already know to change the theme or add features more easily.
- **Learning resources in one place:**
  Docusaurus has detailed, readable official documentation and an active community. Hexo also has plenty of community resources, but they're more scattered. When something goes wrong, finding and comparing solutions can take longer.
- **A React foundation:**
  As someone familiar with the React ecosystem, I find that foundation reassuring. I can use React's features and tools to build and maintain the site, and draw on that knowledge to troubleshoot configuration problems. I couldn't do that in the same way with Hexo.

### **Other Projects Using Docusaurus** {#他們也在用-docusaurus}

Seeing familiar companies and projects use a tool can make you more confident about choosing it. **Docusaurus** is used for documentation by projects ranging from open-source tools to large companies.

Facebook, which develops Docusaurus, is naturally one of its major users. Its open-source projects, including **Create React App** and **React Native**, use Docusaurus for detailed, well-organized documentation that helps developers around the world.

It's also common in the JavaScript ecosystem. **Jest**, Facebook's JavaScript testing framework, is one example. **Redux**, the state management library used in many large applications, also uses it for its documentation site.

Popular developer tools such as **Prettier** and **Babel** use it too.

These examples gave me confidence in Docusaurus. It can support both complex company projects and open-source projects maintained by individuals or small teams. For developers looking to build a good documentation site, I think it's one of the strongest options.

<br/>

## **Installation** {#安裝步驟}

### **Managing the Local Node.js Version with NVM** {#以-nvm-管理本地端-nodejs-版本}

I was using **Docusaurus 3.4.0** when I wrote this guide. For that setup, I needed Node.js **18 or later**. I usually manage the Node.js version for each project with **nvm**.

1. Check which LTS versions are available:

    ```bash
    nvm ls-remote --lts
    ```

2. Install the latest supported LTS version. I used v20.9.0 for this example.

    ```bash
    # Replace 20.9.0 with the latest supported LTS version
    nvm install 20.9.0
    ```

3. Create an **.nvmrc** file:

    ```bash
    # .nvmrc
    v20.9.0
    ```

4. Switch to the Node.js version specified in **.nvmrc**:

    ```bash
    nvm use
    ```

### **Creating a New Docusaurus Project** {#初始化一個新的-docusaurus-專案}

Use the following command to create a project. I chose the TypeScript version for mine:

```bash
npx create-docusaurus@latest my-website classic --typescript
```

This creates a project named **my-website**, using the `classic` template and **TypeScript**. Enter the project directory, then start the local development server through npm, Yarn, or pnpm. For example, with Yarn:

```bash
yarn start
```

Open `http://localhost:3000` in your browser to see the site running.

### **Basic Commands** {#基本指令}

Here are the Docusaurus commands commonly included in `package.json`:

- **docusaurus start**
    - Starts a local development server at **http://localhost:3000** in your default browser. It watches the source files and reloads the page when you make changes, giving you a live preview.
- **docusaurus build**
    - Generates the static files for a production deployment in the **build** directory.
- **docusaurus swizzle**
    - **Swizzling** is Docusaurus's mechanism for customizing or replacing its default components. The command copies a selected internal component, such as the navbar or sidebar, into your project so you can modify it. It's useful when you need deeper control over the site's appearance.
- **docusaurus deploy**
    - Builds the site's static assets and deploys them to GitHub Pages. Set fields such as **organizationName** and **projectName** correctly in `docusaurus.config.ts` first.
    - Handles the Git commit and push to the `gh-pages` branch automatically.
- **docusaurus clear**
    - Clears generated and temporary Docusaurus files. This can help when troubleshooting build problems.
- **docusaurus serve**
    - Previews the generated static site on a local server. Usually, run **yarn build** first, then **yarn serve** to inspect the result.
- **tsc**
    - Part of **TypeScript**, rather than Docusaurus itself. Runs the compiler to check for type errors.

<br/>

## **A Tour of the Project Structure** {#專案結構導覽}

### **Directories and Files** {#目錄與文件結構}

A typical Docusaurus project looks like this:

```
my-website
├── blog
│   ├── 2019-05-28-hola.md
│   ├── 2019-05-29-hello-world.md
│   └── 2020-05-30-welcome.md
├── docs
│   ├── doc1.md
│   ├── doc2.md
│   ├── doc3.md
│   └── mdx.md
├── src
│   ├── css
│   │   └── custom.css
│   └── pages
│       ├── styles.module.css
│       └── index.tsx
├── static
│   └── img
├── docusaurus.config.ts
├── package.json
├── README.md
├── sidebars.ts
└── yarn.lock
```

Here's what each directory or file is for, and where to make changes when adding features or configuring the site:

- **/blog:** Blog posts, each written in Markdown.
- **/docs:** Documentation, usually in Markdown or MDX.
- **/src:** Custom React components and pages.
    - **/css:** Custom CSS styles.
    - **/pages:** Custom page components, with a component for each page.
- **/static:** Static assets such as images, CSS, and JavaScript. These are copied into the final build output.
- **docusaurus.config.ts:** The main configuration file for site information, the navbar, footer, plugins, and more.
- **package.json:** Project dependencies and scripts.
- **sidebars.js:** Defines the documentation sidebar's order and hierarchy. You can also use Docusaurus's **autogenerated** setting.

## **Reference** {#reference}

- [**@Docusaurus**](https://docusaurus.io/)
    - [**Introduction**](https://docusaurus.io/docs)
    - [**Installation**](https://docusaurus.io/docs/installation)
