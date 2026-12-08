---
title: "Understanding URLs: Structure, Resolution, and Deployment"
sidebar_label: "URL"
description: "A practical guide to URL structure, absolute and relative references, and the asset paths that can break when you deploy a site."
last_update:
  date: 2024-12-22
keywords: [URL, URI, Absolute URL, Relative URL, Vite, vite.config]
tags: [Web]
---

> **Introduction**
> A few days ago I ran into several URL problems at work, mostly because our development and production environments were set up differently. While debugging, I realized I'd always treated URLs as something I didn't need to study. I knew how to use them, but I didn't know enough to spot what might break after deployment.
> I wanted to use this post to review the pieces I wish I'd understood better and leave myself a record of them.
>

## **What is a URL?** {#什麼是-url}

### **What a URL identifies** {#url-的定義與重要性}

**URL** stands for **Uniform Resource Locator**. Think of it as an address for a resource, whether that's a page, an image, a video, or an audio file.

If the Internet were a city, a URL would be the street address that gets you where you want to go. Try typing this into your browser.

```
https://example.com/blog/javascript-basics
```

You're telling the browser to look for the resource at `/blog/javascript-basics` on `example.com`.

### **How a browser uses a URL** {#url-是如何運作的}

After you enter a URL and press Enter, the browser does quite a bit behind the scenes. Let's set DNS and the rest of the networking stack aside for a moment and look at the exchange between the browser and server for a web URL.

1. **Navigation.** The URL tells the browser where to look for the resource, much like an address tells the postal service where to deliver a letter.
2. **Request.** The browser sends a request to the server for the page or other resource at that address.
3. **Response.** The server handles the request and sends back a response, which may contain the resource.
4. **Display.** The browser interprets the response and renders the content on screen.

The sequence looks like this.

```mermaid
sequenceDiagram
    participant User as User
    participant Browser as Browser
    participant Server as Server

    User->>Browser: Enter a URL
    Browser->>Server: Request the resource
    Server-->>Browser: Return a response
    Browser->>User: Display the content

```

### **The role of URLs in a website** {#url-在網站架構中的角色}

For visitors, a URL is a way to reach a page. For developers, it's also part of how the site is organized.

1. **Linking pages**
    URLs connect pages. A blog post can use an `<a>` element to point readers to related material.

    ```html
    <a href="/blog/javascript-basics">Learn JavaScript basics</a>
    ```

2. **Loading static assets**
    Pages also use URLs to load CSS, JavaScript, images, and other assets.

    ```html
    <link rel="stylesheet" href="/styles/main.css">
    <script src="/scripts/app.js"></script>
    <img src="/images/logo.png" alt="Site logo">
    ```

3. **Structure and SEO**
    Descriptive URLs give readers and search engines a clue about what a page contains.

    - `https://example.com/blog/javascript-basics` tells you it's a blog post about JavaScript basics.
    - `https://example.com/page?id=123` tells you little about the page before you open it.


<br/>


## **The parts of a URL** {#url-的基本結構}

A typical web URL has the five parts shown below. The scheme, authority, and path identify where to look. A query or fragment can add more detail.

![Diagram labeling the scheme, authority, path, query parameters, and fragment of a URL](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL/mdn-url-all.png)
> Image from [MDN's “What is a URL?”](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL/mdn-url-all.png)
>
Let's take them one at a time.

### **Scheme** {#協議-scheme}

The scheme is the part before the first colon. It tells the browser how to interpret the rest of the URL. In the following example, the scheme is `https`. The `//` begins the authority section.

```
https://
```


:::tip[**Common schemes**]

1. **HTTP (Hypertext Transfer Protocol)**
    - A standard protocol browsers and servers use to exchange data.
    - Plain HTTP does not encrypt the traffic, so someone in the path can read or modify it.
2. **HTTPS (HTTP Secure)**
    - Uses TLS to encrypt and authenticate the HTTP connection.
    - Use it for public websites to protect the connection between the visitor and the server.
3. **FTP (File Transfer Protocol)**
    - Identifies a resource accessed using the File Transfer Protocol.
    - For example, `ftp://ftp.example.com/`.
4. **Mailto**
    - Asks a configured mail client to open a new message with the recipient filled in.
    - For example, `mailto:support@example.com`.
:::

### **Authority** {#授權-authority}

In a web URL, the authority follows `//`. It identifies the host and can include a port. The generic syntax also allows user information in some schemes. This example has a host and port.

```makefile
www.example.com:443
```

- **Host**
    - A host can be a domain name such as `www.example.com` or an IP address.
    - A name gives people an easier address to remember than a numeric IP address.
- **Port**
    - A port identifies the service endpoint on the host.
    - The default ports are 80 for HTTP and 443 for HTTPS.
    - You can omit the default port. `https://www.example.com` and `https://www.example.com:443` refer to the same HTTPS endpoint.

### **Path** {#路徑-path}

The path identifies a resource within the site. It might correspond to a file on disk, or the application might use it to select a route.

```
/blog/javascript-basics
```

- **Reading the example**
    - `blog` is the first path segment and groups the site's blog routes.
    - `javascript-basics` identifies a particular post.
- **Designing a path**
    - A hierarchy such as `/products/clothing/shirts` helps organize related content.
    - A short, descriptive path is easier to remember and gives search engines a clue about the content.

### **Query parameters** {#參數-parameters}

A query starts after `?` and can carry extra information, such as search terms or product filters. Key–value pairs are a common convention for web applications.

```
?category=programming&sort=newest
```

**Reading the query**

1. **A key–value pair**
    - `category` is the key.
    - `programming` is its value.
2. **Multiple parameters** are commonly separated with `&`. This example selects the programming category and sorts by newest first.

    ```bash
    ?category=programming&sort=newest
    ```


### **Fragment** {#片段-fragment}

The fragment starts after `#` and can identify a section of a page or a position within media. Browsers interpret it on the client and leave it out of the HTTP request.

```arduino
#intro
```

**What a fragment can point to**

1. **An element on a page**

    This link can scroll to the element whose `id` is `intro`.

    ```bash
    https://example.com/blog/javascript-basics#intro
    ```

2. **A position in a media file**

    With a player that supports media fragments, this example starts playback at 150 seconds, or 2 minutes and 30 seconds.

    ```bash
    https://example.com/video#t=150
    ```


<br/>


## **How URLs and URIs are related** {#url-與-uri-的關係與區別}

You'll sometimes see **URI** used alongside **URL**. The two terms overlap. The distinction is useful when you need to say whether an identifier also tells you how to reach a resource.

### **URL and URI terminology** {#url-與-uri-的關係}

A **URI**, or **Uniform Resource Identifier**, identifies a resource. In RFC 3986's terminology, a URI is a **URL** if it also gives a way to locate the resource. A name such as a **URN** can identify a resource independently of where it's hosted.

Think of a library.

- A **URI** can be like a catalog number. It tells you which book you want, but you may still need to look up where it's shelved.
- A **URL** is like a shelf label that gives you both the book and its location, down to the shelf it sits on.

Compare the following identifiers.

- **A URN.** `urn:isbn:0451450523` identifies a book by its ISBN.
- **A URL.** `https://example.com/book/12345` identifies a book resource and gives you an address you can visit.

*In this terminology, URLs are one kind of URI.*

### **Where each term is useful** {#使用場景的差異}

1. **Identifiers**

    URIs often serve as names in systems that need stable identifiers.

    - **ISBN.** `urn:isbn:0451450523`
    - **Namespaces.** XML and RDF use URI identifiers for names.
2. **Addresses**

    URLs are the addresses we work with every day on the Web.

    - Open a page at `https://example.com/blog`.
    - Load a stylesheet from `https://example.com/styles/main.css`.
    - Pass a value in a query, as in `https://example.com/login?username=john`.


<br/>


## **Designing URLs** {#url-的最佳實踐與注意事項}

URL design affects how easy a site is to use, link to, and search. Here are a few details I now pay attention to when I'm choosing a path.

### **Case sensitivity** {#url-的大小寫規範}

Different parts of a URL handle letter case differently.

1. **Host.** Host names are case insensitive. `www.example.com` and `WWW.EXAMPLE.COM` name the same host.
2. **Path.** Treat path segments as case sensitive. `/Blog/Post-1` and `/blog/post-1` can identify different resources, even if a particular server treats them alike.
3. **Query string.** Your application decides whether its keys and values are case sensitive. Keep the expected capitalization when constructing a request.

:::tip[**Use lowercase for the paths you design**]

If you control the site's paths, lowercase slugs make them easier to type consistently.

```
https://example.com/blog/javascript-basics
```
:::

### **What common punctuation means** {#使用特殊符號的規範}

Punctuation separates different parts of a URL.

1. **Hyphen (`-`) and underscore (`_`)**
    - Hyphens make word boundaries easy to read in a slug.
        - Prefer `/javascript-basics`.
        - An underscore also works, as in `/javascript_basics`.
2. **Slash (`/`)**
    - A slash separates path segments, as in `/blog/javascript/`.
    - Pick a consistent trailing slash convention. It affects how browsers resolve relative paths.
3. **Question mark (`?`) and equals sign (`=`)**
    - The question mark starts the query. In the common key–value format, an equals sign separates a key from its value.

        ```
        ?category=programming
        ```

4. **Hash (`#`)**
    - The hash starts the fragment, which can point to a section of a page.

        ```
        https://example.com/blog#section-2
        ```


### **URLs people can read** {#人性化的-url-設計}

A good URL needs to work, but it should also be something people can read and remember. Here are three things to aim for.

**1. Keep it short**

- A short address such as `https://example.com/blog/javascript-basics` is easier to remember than an opaque one such as `https://example.com/blog?id=1234567890`.

**2. Describe the resource**

- A few words about the resource make a path easier to recognize.
    - Descriptive: `/products/laptop`
    - Opaque: `/folder1/page123`

**3. Use relevant words**

- Include words that describe the page's subject, as in `https://example.com/learn-javascript`.


<br/>


## **Choosing between absolute and relative URLs** {#絕對與相對-url-的選擇}

You can link to a resource with an absolute URL or a relative one. Which one will keep working depends on where the link is used, especially when it moves to a different page or environment.

### **What is an absolute URL?** {#什麼是絕對-url}

An **absolute URL** can be interpreted without a base URL. An absolute web URL typically includes the scheme, host, and path.

Here's an example.

```arduino
https://www.example.com/blog/javascript-basics
```

It has three visible parts.

- The **scheme** is `https`.
- The **host** is `www.example.com`.
- The **path** is `/blog/javascript-basics`.


:::note[**When an absolute URL makes sense**]

1. **Links to another site**

    Use the full address when pointing to a resource on a different site.

    ```
    https://partner-site.com/about
    ```

2. **RSS feeds and email templates**

    An absolute address lets readers retrieve the resource when the message or feed is read outside your site.

    ```
    https://example.com/logo.png
    ```

3. **SEO**

    Use full URLs in a sitemap so search engines can identify exactly which pages you're listing.

:::

### **What is a relative URL?** {#什麼是相對-url}

A **relative URL reference** borrows missing information from a base URL, normally the page's address unless the page sets a different base. It can be relative to the origin root, the base path, or the current document.

Suppose the base URL is

```
https://www.example.com/blog/
```

Here are a few ways to write a relative reference.

1. **Root-relative**

    A single leading `/` starts the path at the **root of the origin**, regardless of the current page's path.

    ```
    /images/logo.png
    ```

    It resolves to

    ```
    https://www.example.com/images/logo.png
    ```

2. **Directory-relative**

    Without a leading `/`, the path is resolved relative to the base URL's directory.

    ```
    post-1.html
    ```

    It resolves to

    ```
    https://www.example.com/blog/post-1.html
    ```

3. **Relative to the parent**

    Use `../` to move up one path segment.

    ```
    ../about.html
    ```

    It resolves to

    ```
    https://www.example.com/about.html
    ```

4. **Fragment-only**

    A reference beginning with `#` can point to a section of the current document.

    ```arduino
    #section-2
    ```

    It resolves to

    ```
    https://www.example.com/blog/#section-2
    ```


## **Path issues in development and deployment** {#開發與部署中常見的路徑問題}

### **Static asset paths** {#靜態資源的載入路徑解析問題}

Now that we have absolute and relative references, let's see what can go wrong when the same asset reference is used on different pages or in different environments.

**Case 1. The page is one directory deeper**

Suppose the site has this structure.

```
/index.html
/blog/post-1.html
/images/logo.png
```

In `/index.html`, you write

```html
<img src="images/logo.png" alt="Logo">
```

The browser resolves it to

```ruby
https://www.example.com/images/logo.png
```

Copy the same markup into `/blog/post-1.html`, and the browser requests a different path.

```ruby
https://www.example.com/blog/images/logo.png
```

The image actually lives at `/images/logo.png`, so the second request fails.


:::tip[**Use a root-relative URL**]

```html
<img src="/images/logo.png" alt="Logo">
```

Starting the path with `/` gives the same result from either page.

```
https://www.example.com/images/logo.png
```

:::

**Case 2. The host changes between environments**

In development, the base URL is

```
http://localhost:3000/
```

In production, it's

```
https://www.example.com/
```

**The problem**

An absolute URL in the markup keeps its original address.

```html
<img src="http://localhost:3000/logo.png" alt="Logo">
```

Once deployed, that image request still goes to the visitor's own machine.

:::tip[**Use a relative or root-relative reference**]

```html
<img src="/logo.png" alt="Logo">
```

:::

### **URL paths on GitHub Pages** {#github-pages-部署中的-url-問題}

If you've built a React project with **Vite** and deployed it to GitHub Pages, you've probably seen the advice to set `base` in `vite.config.ts`.

```tsx
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/my-react-app/', // Match the repository path on GitHub Pages
});
```

**Why does the deployment need that setting?**

By default, a GitHub Pages project site lives under its repository name, as in `https://username.github.io/<repository-name>/`. A user or organization site served at the domain root can keep `base: '/'`.

Vite's default `base` is `/`, so built asset paths can look like this.

```
<script src="/assets/index.js"></script>
```

The leading `/` points to `https://username.github.io/`.

The script lives under the project path, at `https://username.github.io/<repository-name>/assets/index.js`. That mismatch makes it fail to load.

Set `base` to the repository path, including both slashes. For `my-react-app`, the value in `vite.config.ts` is `'/my-react-app/'`.

During the build, Vite adjusts the asset references it processes. The script above would resolve to `https://username.github.io/my-react-app/assets/index.js`. If your code builds an asset URL at runtime, you can use `import.meta.env.BASE_URL`.

### **What a trailing slash changes** {#url-尾端--的影響}

One last detail caught me out recently. Leaving the final `/` off a URL can send relative asset requests to the wrong place.

> Here's what happened.
>

I asked a colleague on the DevOps team to deploy a React project to one of our internal development machines. Vite built the app, and the Dockerfile handled both the build and starting the web server. On my machine I built the image, started the container, and opened the site on the published port. It looked fine.

My colleague deployed it at `http://192.168.x.yyy:zzzzz/<service_name>`. I entered that address in my browser and got a blank page.

The Network panel in DevTools showed that almost all the assets were requested directly under `http://192.168.x.yyy:zzzzz`, without the `/<service_name>` prefix. For example, I expected the React bundle `react_dll.js` to load from this URL.

```
http://192.168.x.yyy:zzzzz/<service_name>/react_dll.js
```

The browser requested this one instead.

```
http://192.168.x.yyy:zzzzz/react_dll.js
```

Adding a slash to the address, as in `http://192.168.x.yyy:zzzzz/<service_name>/`, made the site load correctly.

**Why did the slash matter?**

The browser uses the base URL's trailing slash when it resolves a relative path. This is URL parsing, independent of how the server stores its files.

- **Without a trailing `/`**, the browser replaces the base path's last segment with the relative path.

    ```
    http://example.com/blog
    ```

    A relative asset path replaces `blog` here.

- **With a trailing `/`**, the browser appends the relative path under that directory.

    ```
    http://example.com/blog/
    ```

    A relative asset path stays under `/blog/` here.


In my example, I entered `http://192.168.x.yyy:zzzzz/<service_name>` and the HTML referenced the script like this.

```html
<script src="react_dll.js"></script>
```

That resolved to `http://192.168.x.yyy:zzzzz/react_dll.js`.

The script was actually at `http://192.168.x.yyy:zzzzz/<service_name>/react_dll.js`.

:::tip[**How to fix it**]

- Use the URL with its final `/` in the deployment docs. A server redirect from the slashless form can enforce it for all visitors.
- Alternatively, use a root-relative asset path that includes the deployment prefix.

    ```html
    <script src="/<service_name>/react_dll.js"></script>
    ```

:::
