---
title: "How the Same-Origin Policy and CORS Work"
sidebar_label: "SOP & CORS"
description: How the same-origin policy restricts cross-origin reads and DOM access, how CORS permits sharing, and why servers still need separate CSRF protection.
last_update:
  date: 2024-03-10
keywords:
  - Same-Origin Policy
  - SOP
  - Cross-Origin Resource Sharing
  - CORS
  - CSRF
  - Simple Request
  - Preflight Request
tags: [Web]
---

## **Same-origin policy (SOP)** {#同源政策same-origin-policysop}

The **same-origin policy**, or **SOP**, is a security measure that **browsers** enforce to limit how websites can access resources from other origins. Two URLs have the same origin when their **scheme** (`http` or `https`), **host**, and **port** match. If the port is omitted, the scheme’s default applies. For HTTPS that’s `443`. Browsers restrict direct access to data and DOM elements from other origins.

Take `https://www.example.com` as a starting point. Which of these URLs share its origin?

```text
// Same origin
1. https://www.example.com/index
2. https://www.example.com/about
3. https://www.example.com:443 // 443 is the default HTTPS port
// Different origin
1. http://www.example.com   // Different schemes (HTTPS and HTTP)
2. https://sub.example.com  // Different hosts (www.example.com and sub.example.com)
3. https://www.example.com:8443 // Different port numbers
```

### **Why do we need the same-origin policy? What does it protect?** {#為什麼要有同源政策它保護了什麼}

The same-origin policy limits what a site can access and manipulate outside its own origin. It helps protect users' privacy and sensitive information, as well as the web apps that handle that data. Let's walk through a few attacks a user might run into and see what the policy does in each case.

**Example 1: Keeping other sites from reading sensitive cookies**

- **The attack**

Say a user signs in to `MyBank (https://mybank.com)`. The bank sets a cookie containing authentication information. If the user also visits `EvilSite (https://evil-site.com)`, the malicious site might try to use their browser to read the cookie the bank set and steal the information it contains.

- **How browsers scope cookies**

Browsers scope cookies by domain and path, so scripts on `EvilSite` can't read `MyBank`'s cookie. With `HttpOnly` set, even JavaScript on the bank's own page can't read it directly.

```mermaid
sequenceDiagram
    participant User as User
    participant MyBank as MyBank (https://mybank.com)
    participant EvilSite as EvilSite (https://evil-site.com)

    User->>MyBank: Sign in
    MyBank-->>User: Set cookie with authentication data
    Note over User,MyBank: The cookie is scoped to MyBank’s domain

    User->>EvilSite: Visit malicious site
    EvilSite->>User: Try to read MyBank's cookie
    Note over EvilSite,User: The cookie’s domain blocks the read

    User-->>EvilSite: Deny access to MyBank's cookie
    Note over User,EvilSite: The malicious site can't read the sensitive data in the cookie
```

**Example 2: Cross-site request forgery (CSRF)**

Say `EvilSite (https://evil-site.com)` has a form that automatically submits to `https://mybank.com/transfer`. If the visitor is still signed in and the cookie’s `SameSite` setting and other browser rules allow the cookie on that cross-site request, the bank can receive a transfer request with valid credentials.

The same-origin policy generally allows cross-origin form submissions. Even if the attacker can't read the response, the server may already have processed the transfer. The bank can verify a CSRF token and check the request's `Origin`, falling back to `Referer` when appropriate. A suitable `SameSite` setting adds another layer of protection.

```mermaid
sequenceDiagram
    participant User as Browser
    participant MyBank as Transfer API
    participant EvilSite as Malicious site

    User->>EvilSite: Visit malicious site
    EvilSite-->>User: Return a form that submits automatically
    User->>MyBank: Submit the cross-site form
    Note over User,MyBank: The browser includes the bank's cookie if its settings allow it
    Note over MyBank: Validate the CSRF token and reject requests without a valid token
    MyBank-->>User: Reject the transfer
```

**Example 3: Restricting access to another page's DOM**

- **The attack**

A user is browsing `MyBank (https://mybank.com)` and opens `EvilSite (https://evil-site.com)` in the same browser. A malicious script tries to read or change the bank page's **DOM**. It might try to find the user's account information or fill in a transfer form automatically.

- **What the same-origin policy protects**

The policy keeps the script on `EvilSite` from directly reading or changing the `MyBank` page's DOM. Even with both sites open in the same browser, the malicious site can't directly manipulate or steal sensitive information from the bank's origin.

```mermaid
sequenceDiagram
    participant User as User
    participant MyBank as MyBank (https://mybank.com)
    participant EvilSite as EvilSite (https://evil-site.com)

    User->>MyBank: Browse the bank's site
    User->>EvilSite: Visit the malicious site at the same time
    Note over EvilSite,User: A script tries to read or change MyBank's DOM

    EvilSite->>MyBank: Try to access the DOM
    Note over MyBank: The same-origin policy blocks access

    MyBank-->>User: The DOM remains unread and unchanged
    Note over User,MyBank: The user's bank account details are protected
```

**Example 4: Keeping simple requests from exposing data**

- **The attack**

A user is signed in to `MyBank (https://mybank.com)` and also visits `EvilSite (https://evil-site.com)`. The malicious site uses `fetch()` to send a GET to `https://mybank.com/api/userinfo` and tries to steal the user's personal information. Assume it uses `credentials: "include"` and that the bank's cookie settings and browser policy allow the credentials. This GET has no headers that would trigger preflight, so the browser can send it immediately. The server still needs to authenticate the user and check access as usual.

- **What the same-origin policy protects**

Even if `MyBank` sends back a response, the same-origin policy prevents `EvilSite` from reading the body, so the user's data stays private.

```mermaid
sequenceDiagram
    participant User as User
    participant MyBank as MyBank (https://mybank.com)
    participant EvilSite as EvilSite (https://evil-site.com)

    User->>MyBank: Sign in and browse
    Note over User,MyBank: The user is signed in to MyBank

    User->>EvilSite: Visit malicious site
    EvilSite->>MyBank: Send GET request to the userinfo API
    Note over EvilSite,MyBank: Try to steal personal information

    MyBank-->>EvilSite: Respond to the GET request
    Note over EvilSite,MyBank: The response contains data

    EvilSite->>EvilSite: Try to read the response
    Note over EvilSite: The same-origin policy blocks the read

    User-->>EvilSite: The data stays private
    Note over User,EvilSite: EvilSite can't access the user's data
```

**Example 5: A cross-origin request that needs preflight**

This time, suppose `EvilSite` uses `fetch()` to POST to the bank’s transfer API with `Content-Type: application/json`. That media type isn't CORS-safelisted, so the browser sends an `OPTIONS` preflight first. If the bank doesn't allow the origin, the browser won't send this POST. An ordinary cross-site form can still submit without a preflight, so the bank still needs server-side CSRF protection.

```mermaid
sequenceDiagram
    participant User as Browser
    participant MyBank as Transfer API
    participant EvilSite as Malicious site

    EvilSite->>User: Attempt a cross-origin JSON POST
    User->>MyBank: Send an OPTIONS preflight
    MyBank-->>User: No CORS headers allowing EvilSite
    Note over User,MyBank: Preflight fails and the POST is never sent
```

<br/>

### **What cross-origin access does the same-origin policy allow?** {#同源政策下允許的跨域存取行為}

You might be wondering: *Don't websites load images and public fonts from other origins all the time? What about YouTube videos or CodeSandbox embeds?* Why doesn't the browser block those?

1. **Cross-origin writes are usually allowed**

    A cross-origin write sends information to another origin without giving you access to the response. These operations are typically allowed because they don't directly expose user data or other sensitive information. For example:

    - Submit a form to another origin, such as a payment gateway.
    - Send a GET or POST request to an API without reading the response.

2. **Cross-origin embeds are usually allowed**

    Embedding loads a resource from another origin into a page. The resource appears in the document, but isolation rules still apply. Embeds are generally allowed because they don't directly give scripts on different origins access to one another. For example:

    - Load an image with `<img>`.
    - Embed a page from another site with `<iframe>`.
    - Load a CSS stylesheet with `<link>`.
    - Load a JavaScript file with `<script>`.

3. **Cross-origin reads are usually blocked**

    - A script can't read data from another origin without explicit permission through CORS.
    - A script can't access the DOM of a page from another origin embedded in an `<iframe>`.

<br/>

## **Cross-origin resource sharing (CORS)** {#跨來源資源共享cross-origin-resource-sharingcors}

The same-origin policy limits what scripts can read across origins. Sometimes we need that access, such as when a frontend calls a third-party API. That's where **CORS** comes in.

**CORS** lets a server use HTTP headers to tell the browser which origins can read its responses. For requests that need preflight, the browser also checks whether it can send the actual request. The server still has to authenticate and authorize requests.

### **How CORS works** {#cors-的運作機制}

Here's what the process looks like when a cross-origin request needs preflight:

1. **Preflight request**

    If a request falls outside the rules for a simple request, such as a POST that uses a non-safelisted content type or a request with a custom header, the browser sends an `OPTIONS` **preflight request** first. It's the browser's way of asking the other server whether it will accept the actual request.

2. **The server checks and responds**

    Think of the server as saying, *“Okay, let me check. Where are you coming from? What method are you using? Which headers are you sending?”* The server uses that information to decide whether to allow the cross-origin request.

3. **Actual request**

    If the preflight comes back with permission, the browser sends the actual request. That's when the data exchange takes place.

```mermaid
sequenceDiagram
    participant Browser as Browser
    participant Client as Client app
    participant Server as Server (target origin)

    Client->>Browser: Initiate a cross-origin request
    Browser->>Server: Send preflight (only for non-simple requests)
    Server->>Browser: Return allowed origins, methods, and headers
    Note over Browser,Server: If allowed, proceed with the actual request

    Browser->>Server: Send the actual request
    Server->>Browser: Return the response
    Browser->>Client: Handle the response data
```

### **Simple requests and preflight requests** {#簡單請求simple-request與預檢請求preflight-request}

In CORS, a **simple request** is an HTTP request that meets certain conditions and doesn't trigger a **preflight**.

> For a **simple request**, the browser sends the cross-origin request directly. The same-origin policy still applies to the response. Browser code can't read it unless the server sets the appropriate CORS headers, such as **`Access-Control-Allow-Origin`**.

For an ordinary `fetch()` request to qualify, its method must be `GET`, `HEAD`, or `POST`, and any headers set by the script must be CORS-safelisted. Examples include `Accept`, `Accept-Language`, `Content-Language`, and `Range` with a single byte range. If `Content-Type` is set, its media type must be `text/plain`, `multipart/form-data`, or `application/x-www-form-urlencoded`. There are additional restrictions on header values and some API features. See [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#simple_requests).

### **Setting HTTP headers on the server** {#伺服器設置-http-header}

To support CORS, the server sets the appropriate headers on its HTTP response. For example:

```
Access-Control-Allow-Origin: https://example.com
Access-Control-Allow-Methods: GET, POST, HEAD
Access-Control-Allow-Headers: X-Custom-Header
Access-Control-Allow-Credentials: true
```

- `Access-Control-Allow-Origin` specifies the origin whose scripts can read the cross-origin response. In this example, that's `https://example.com`.
- `Access-Control-Allow-Methods` lists the permitted HTTP methods in a preflight response. This example allows `GET`, `POST`, and `HEAD`.
- `Access-Control-Allow-Headers` lists the allowed request headers in a preflight response. Here the server explicitly allows `X-Custom-Header`.
- `Access-Control-Allow-Credentials` tells the browser whether to let frontend JavaScript access the response to a request that includes credentials. Set it to `true` to let JavaScript read a response in credentials mode `include` once the other CORS checks pass. In that case, `Access-Control-Allow-Origin` must specify an origin instead of `*`.

These headers let the server control what it shares across origins while keeping other resources protected. If you run into a CORS error while integrating an API on the frontend, the most direct fix is usually for the backend to set the appropriate CORS headers.

<br/>

## **Reference** {#reference}

- [**OWASP: CSRF Prevention**](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)
- [**Cross-Origin Resource Sharing (CORS)**](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- [**What is CORS? Why do we need it?**](https://www.explainthis.io/zh-hant/swe/what-is-cors)
- **[Understanding the same-origin policy](https://medium.someone.tw/web-%E5%BE%B9%E5%BA%95%E7%90%86%E8%A7%A3%E5%90%8C%E6%BA%90%E6%94%BF%E7%AD%96-same-origin-policy-3e884e4e8919)**
- **[Web security: The same-origin policy as a foundation for security](https://medium.com/%E7%A8%8B%E5%BC%8F%E7%8C%BF%E5%90%83%E9%A6%99%E8%95%89/same-origin-policy-%E5%90%8C%E6%BA%90%E6%94%BF%E7%AD%96-%E4%B8%80%E5%88%87%E5%AE%89%E5%85%A8%E7%9A%84%E5%9F%BA%E7%A4%8E-36432565a226)**
- **[An introduction to the same-origin policy and CORS](https://medium.com/starbugs/%E5%BC%84%E6%87%82%E5%90%8C%E6%BA%90%E6%94%BF%E7%AD%96-same-origin-policy-%E8%88%87%E8%B7%A8%E7%B6%B2%E5%9F%9F-cors-e2e5c1a53a19)**
- **[Same-origin policy and cross-origin resource sharing (CORS)](https://pjchender.dev/webdev/web-cors/#%E7%B0%A1%E5%96%AE%E8%AB%8B%E6%B1%82%E8%88%87%E9%A0%90%E6%AA%A2%E8%AB%8B%E6%B1%82)**
