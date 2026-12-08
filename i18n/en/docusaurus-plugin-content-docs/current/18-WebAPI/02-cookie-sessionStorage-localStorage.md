---
title: "Cookies, sessionStorage, and localStorage"
sidebar_label: "Cookies vs. sessionStorage vs. localStorage"
description: How cookies, sessionStorage, and localStorage keep browser state, what each mechanism stores, and when to use it.
last_update:
  date: 2024-10-01
keywords: [WebAPI, Cookie, SessionStorage, LocalStorage]
tags: [WebAPI]
---

> HTTP is **stateless**. Each request can be understood on its own, although an application can still keep state on the server and use a cookie to identify the session. On the frontend, reloading a page resets its in-memory JavaScript state unless the app saves it somewhere and loads it again.
>
> The browser gives us several ways to keep data as we move between pages, and some can keep it even after we close the browser. Let's look at three common options and when each is useful.

## **Cookies** {#cookie}

### **What is a cookie?** {#什麼是-cookie}

A **cookie** is a small piece of data the browser stores as a name and value with associated attributes. A server often sets it in a `Set-Cookie` response header. The browser can then send it back on matching requests, which lets the server identify a returning user or look up their session.

### **Cookie characteristics** {#cookie-的特性}

- **Size limits.** Budget roughly 4 KB per cookie. How size is counted and how many cookies a site can store depend on the browser.
- **Security.** A cookie sent over an unencrypted connection can be intercepted. `Secure` restricts transmission to secure connections, and `HttpOnly` separately prevents JavaScript from reading the cookie.
- **Privacy.** Sites often use cookies for tracking, which can affect user privacy.

### **What's in a cookie?** {#cookie-的結構}

Here's what you'll commonly see in the browser's cookie inspector. It shows a mix of cookie attributes and fields calculated by the browser.

- **Name.** Identifies the cookie.
- **Value.** The data it carries, such as a user or session identifier.
- **Domain.** With no `Domain` attribute, the cookie is scoped to the host that set it. Setting `Domain` can include that domain and its subdomains.
- **Path.** Limits the URL paths on which the browser sends the cookie.
- **Size.** The browser's display of the cookie's size in bytes.
- **Expiration.** `Expires` or `Max-Age` controls when the cookie expires. Without either, it's a session cookie. Browsers usually clear session cookies at the end of the session, but session restore may bring them back.
- **HttpOnly.** Keeps JavaScript from reading the cookie through `document.cookie`. This helps prevent token theft through XSS, although injected code can still make requests that carry the cookie.
- **Secure.** Normally limits transmission to HTTPS.
- **SameSite.** Controls when the browser sends a cookie on cross-site requests, helping reduce CSRF risk.
  - **Strict** sends it on same-site requests only.
  - **Lax** also allows certain top-level cross-site navigations, such as following a link with a GET request.
  - **None** allows cross-site use where browser policy permits it and requires `Secure`.
- **Partition Key.** For a partitioned cookie, the browser uses the top-level site to help determine which partition it belongs to. DevTools displays the key.
- **Cross Site.** A browser-specific DevTools field for cross-site context. Check the cookie's attributes and the request context to tell whether the browser will send it.
- **Priority.** Some browsers use this as an eviction hint when they have to clear cookies.
  - **Low** is easier to evict.
  - **Medium** is in the middle.
  - **High** is harder to evict.

For example, open a site's cookies in the **Application** tab of DevTools and you might see something like this:

| **Name** | **Value** | **Domain** | **Path** | **Size** | **Expires** | **HttpOnly** | **Secure** | **SameSite** | **Partition Key** | **Cross Site** | **Priority** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| session_id | abc123xyz | example.com | / | 19 | 2030-12-31 23:59:59 UTC | Yes | Yes | Lax | — | — | Medium |
| lang | en-US | example.com | / | 9 | Session | No | No | Strict | — | — | Low |

### **When cookies are useful** {#cookie-的用途}

- **Sessions.** Keep a user signed in as they move between pages.
- **Preferences.** Remember choices such as a language or display mode.
- **Tracking and analytics.** Record activity for uses such as content personalization or targeted advertising.

### **Working with cookies in JavaScript** {#如何使用-javascript-操作-cookie}

Use `document.cookie` to set and read cookies available to JavaScript. To delete one, expire a cookie with the same name and scope.

```jsx
// Create or update a cookie for one hour
document.cookie = "username=JohnDoe; max-age=3600; path=/";

// Read cookies available to JavaScript
console.log(document.cookie);

// Delete the cookie at the same path
document.cookie = "username=; max-age=0; path=/";
```

## **sessionStorage**

### **What is sessionStorage?** {#什麼是-sessionstorage}

`sessionStorage` keeps key-value pairs for a page session. It works much like `localStorage`, but it's scoped to the origin and the current tab or window. Reloading the page preserves its data. Closing the tab ends that page session.

### **sessionStorage characteristics** {#sessionstorage-的特性}

- **Scope.** Other tabs have separate storage. A tab opened with an opener can start with a copy, but later writes aren't shared.
- **Lifetime.** Data survives reloads and can survive restoring a page session. It lasts for the lifetime of that session.
- **Capacity.** A common Web Storage budget is around 5 MiB for `sessionStorage` per origin. The browser can impose limits or deny access.

### **When sessionStorage is useful** {#sessionstorage-的用途}

- **Multi-step forms.** Save what the user has entered so a reload doesn't erase their progress.
- **Temporary UI state.** Restore a filter or sort order after refreshing.
- **Short-lived state.** Keep temporary, non-sensitive data for one tab. Scripts on the same origin can read it, so keeping authentication tokens here exposes them to XSS.
- **Navigation.** Retain search criteria while the user moves between routes.
- **Drafts.** Recover an edit if the user leaves the page and returns in the same tab.
- **Duplicate submissions.** Store a submission ID to avoid accidentally sending the same form twice from the tab. Enforce deduplication on the server when it matters.

### **Working with sessionStorage in JavaScript** {#如何使用-javascript-操作-sessionstorage}

The Web Storage API lets you write, read, and remove entries:

```jsx
// Store a value
sessionStorage.setItem("username", "JohnDoe");

// Read the value
console.log(sessionStorage.getItem("username"));

// Remove the value
sessionStorage.removeItem("username");

// Clear this page session's storage for the origin
sessionStorage.clear();
```

## **localStorage**

### **What is localStorage?** {#什麼是-localstorage}

`localStorage` also stores key-value pairs. It's useful when you want client-side data to survive closing the tab or browser. How long it stays available depends on browser policy and whether the user clears it.

### **localStorage characteristics** {#localstorage-的特性}

- **Scope.** Tabs can share data when they use the same origin and storage partition.
- **Lifetime.** Entries have no built-in expiration date. Users or browser policies can still clear them.
- **Capacity.** A common Web Storage budget is around 5 MiB for `localStorage` per origin.

### **When localStorage is useful** {#localstorage-的用途}

- **Preferences that stick.** Remember the site's language or theme for the user's next visit.
- **Non-sensitive user data.** Remember a display name so the user doesn't have to type it again.
- **App settings.** Preserve UI choices such as whether a sidebar is open.
- **Small amounts of offline data.** Save data to sync when the connection comes back. The app itself still needs to be available offline.
- **Caching.** Keep a local copy of data that rarely changes, such as static configuration, so the app can respond faster without going back to the server every time.

### **Working with localStorage in JavaScript** {#如何使用-javascript-操作-localstorage}

Use the same Web Storage methods here:

```jsx
// Store a value
localStorage.setItem("username", "JohnDoe");

// Read the value
console.log(localStorage.getItem("username"));

// Remove the value
localStorage.removeItem("username");

// Clear local storage for the origin
localStorage.clear();
```

## **How the three compare** {#三者異同總整理}

| **Property** | **Cookies** | **sessionStorage** | **localStorage** |
| --- | --- | --- | --- |
| **Lifetime** | Can expire at a set time or last for a browser session | Survives reloads within a page session | Persists across visits, subject to browser policy and user deletion |
| **Capacity** | Roughly 4 KB per cookie | Commonly around 5 MiB per origin | Commonly around 5 MiB per origin |
| **Scope** | Host or domain, path, and applicable site and partition rules | Origin and tab or window | Origin and storage partition |
| **Security** | Can use `Secure` and `HttpOnly` | Readable by same-origin JavaScript, including injected code | Readable by same-origin JavaScript, including injected code |
| **Sent to the server** | The browser can attach matching cookies to HTTP requests | No automatic transmission | No automatic transmission |
| **Common uses** | Sessions, preferences, tracking, and analytics | Temporary state that survives a reload | Preferences, caching, and small amounts of offline data |

## **Reference**

- [**ExplainThis: How do cookies, sessionStorage, and localStorage differ?**](https://www.explainthis.io/zh-hant/swe/cookie-sessionstorage-localstorage-difference)
- [**Cookies, localStorage, and sessionStorage in JavaScript**](https://molu.in/blog/JavaScript-cookie-localStorage-sessionStorage/)
- [**HTML Standard: Web storage**](https://html.spec.whatwg.org/multipage/webstorage.html)
- [**MDN: Set-Cookie**](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)
