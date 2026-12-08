---
title: "What Is Nginx? A Visual Guide to Common Use Cases"
sidebar_label: "Introduction to Nginx"
description: See where Nginx fits when you deploy a website, from serving static files and proxying requests to TLS termination, caching, load balancing, and canary releases.
last_update:
  date: 2026-05-23
keywords:
  [
    "Nginx",
    "Web Server",
    "VPS",
    "Reverse Proxy",
    "Load Balancing",
    "HTTP Cache",
    "API Gateway",
    "SSL Termination",
    "Rate Limiting",
    "CORS",
    "Web Deployment",
  ]
tags: [Nginx]
---

## **Introduction** {#前言}

I first looked into Nginx because I wanted to deploy my own services on a VPS. I wanted to do it without depending on platforms like Vercel, Netlify, and Cloudflare, and learn about networking and deployment along the way. If you're just getting started and want to get a site running on a VPS, I'd ask one question before opening the config file. **Where does Nginx fit in the website as a whole?** The diagrams in this post walk through the jobs it can take on and when each one comes up.

<br/>

## **What Is Nginx?** {#nginx-是什麼}

**Nginx is a high-performance web server**. It often sits at the front of a site, where it receives incoming HTTP and HTTPS traffic. The other jobs we'll get to, including reverse proxying, load balancing, HTTPS termination, caching, and routing, all follow from that position. So what does a web server actually do?

![Where a web server sits in the request path](@site/docs/22-Nginx/assets/nginx-web-server-role.svg#en)

### **What Is a Web Server?** {#什麼是-web-server}

A **web server** is software that handles HTTP and HTTPS requests. When you open a URL, the browser sends an HTTP request. Something on the server has to receive it, understand it, and decide what to do next. That's the job of the web server.

Picture the website as an office building and the web server as the front desk. If you ask for the home page, the receptionist can hand you a copy. If you ask about an order, the receptionist sends you to the department that can look it up. And if you've come in through the wrong door, they can point you to the right one. Nginx is often the software at that desk.

Take a simple static site. When the browser asks for `/index.html`, `/style.css`, or `/logo.png`, Nginx can read those files from a directory on the VPS and send them back. There's no database query or backend framework involved.

### **What Else Does a Web Server Do?** {#web-server-不只是回傳網頁檔案}

If all a web server did was send back HTML, CSS, and JavaScript, why would Nginx come up so often in discussions about deploying backends on a VPS or putting microservices online?

A web server often sits in front of the entire site. Once requests pass through it, there's a single place to decide where they should go, whether to redirect them to HTTPS, which responses to cache or compress, how much traffic to let through, and where to send people who still have an old URL.

So the web server can go from serving files to acting as the site's public entry point. For a request like `/api/orders`, Nginx looks at where the request should go and hands it off to an **application server**, perhaps written in Node.js, Go, Java, or Python. That's where the business logic lives, from logins and permissions to orders, payments, and database queries.

### **Why Put Nginx in Front of Your Services?** {#為什麼部署網路服務時會需要-nginx}

Back to the VPS. If all I want is to put a site online, why can't I open a port on the backend and be done with it? Node.js can listen on `3000`, Go can listen on `8080`, and Python can run an HTTP server of its own. At first glance, Nginx seems optional.

Once you self-host a few services, you run into a practical constraint. **Independent processes usually can't all listen on the same TCP IP address and port.**

1. **The default ports are already spoken for.** Browsers default to port 80 for HTTP and 443 for HTTPS. If my Node.js process is listening on port 80 on the VPS's public address, a Go service or a separate static web server can't normally listen on that same address and port.
2. **Separate ports make for messy public URLs.** I could have each service listen on a different port, but who wants to remember `example.com:3000` and `example.com:8080`? I'd rather use one domain with paths like `https://example.com/`, `https://example.com/blog`, and `https://example.com/api`.

When I deploy a site, I usually want people to see one address, like `https://example.com`. The port, container, or machine behind it is an implementation detail. Nginx can own that public address and forward requests to the right service. The frontend can live in a directory of static files, the API can run in a Node.js process, and the admin area can be a separate service. From the outside, they still look like one site. Nginx maps the public URL to whatever handles it internally.

There's also the maintenance side. If every service handles HTTPS, compression, CORS, logging, error pages, rate limits, and redirects on its own, those rules end up scattered across the codebase. That might be fine for a small project. It gets painful as you add services. Put the shared rules at the entry point and the application servers can focus on the business logic.

:::tip
A managed platform like Vercel takes care of the public entry point for you. On a self-hosted VPS, you get to decide how to build that layer. That's where knowing Nginx comes in handy.
:::

<br/>

## **Common Nginx Use Cases, Starting with a VPS Deployment** {#nginx-常見用途從部署網站會遇到的問題開始看}

![An overview of common Nginx use cases](@site/docs/22-Nginx/assets/nginx-use-cases-map.svg#en)

With that picture in mind, let's work through the problems in roughly the order you'd hit them on a VPS. We'll get the frontend files online and forward API requests, then look at routing on one domain, HTTPS, caching, and compression. After that we'll get into load balancing, rate limits, and canary releases.

### **Static File Server** {#靜態檔案伺服器-static-file-server}

The first step is getting HTML, CSS, JavaScript, images, and fonts to the browser. A frontend build usually puts these files in a directory such as `dist/` or `build/`. The server just needs to read the files and send them back.

![Nginx serving static files from disk](@site/docs/22-Nginx/assets/nginx-static-file-server.svg#en)

You can point Nginx at a directory on the VPS, say `/var/www/site`, and make it the site's document root. A request for `/index.html` gets the `index.html` file from that directory. A request for `/assets/app.js` gets the corresponding JavaScript file. These requests skip the application server, saving it work and keeping the path to the file short.

:::tip Serving static files matters more than you might think
A lot of how fast a frontend feels comes down to its static files. How quickly does the HTML arrive? Can the browser reuse the CSS and JavaScript? Are the images compressed appropriately? Nginx is a popular choice in part because serving static files is something it does well, and it gives you control over caching and compression.
:::

### **Reverse Proxy** {#反向代理-reverse-proxy}

Once the frontend loads, the next thing it usually needs is an API. Say the Node.js service listens on `localhost:3000` on the VPS. Typing that address into a visitor's browser would point back to the visitor's own computer. I might also want to keep the backend port off the public internet.

A **reverse proxy** solves that problem. Nginx accepts the public request and passes it to the backend. The browser connects to `https://example.com/api`. The backend listens on its internal port and handles the requests Nginx forwards to it.

![Nginx forwarding a browser request to an upstream server](@site/docs/22-Nginx/assets/nginx-reverse-proxy-flow.svg#en)

I found the term “reverse proxy” a bit abstract at first. What helped was asking **which side the proxy works for**.

* **Forward proxy.** Say there's something you want from an overseas store, but you can't buy it directly. You ask a personal shopper to buy it for you. The store deals with the shopper without knowing who asked for the item. A browser using a corporate HTTP proxy works in much the same way. The proxy makes requests on the client's behalf.
* **Reverse proxy.** Think of a company's main phone number. Customers dial one public number, and the operator routes each call to sales, technical support, or customer service. Those departments are the servers behind Nginx, called **upstreams**. Callers don't need to know anyone's extension.

When I put Nginx in front of a website, it's the operator at that main number.

:::tip
The public address stays the same even if you move a service to another port or split it into several services. Clients only have to know the address they already use.
:::

### **Routing Multiple Applications on One Domain** {#路由同一個-domain-掛載多個應用}

Once you can serve files and forward requests, you can put a home page, an API, an admin app, and a documentation site behind one domain. Nginx can route each path to the application that owns it.

![Routing several applications under one domain](@site/docs/22-Nginx/assets/nginx-routing-same-domain.svg#en)

For example, `example.com/` can serve the frontend, `example.com/api/` can go to an API server, `example.com/admin/` can go to an admin service, and `example.com/docs/` can serve documentation. Visitors get one site even though the pieces can be deployed separately.

```nginx
server {
    listen 443 ssl;
    server_name example.com;
    ssl_certificate /etc/nginx/certs/example.com.crt;
    ssl_certificate_key /etc/nginx/certs/example.com.key;

    location / {
        root /var/www/frontend;
    }

    location /api/ {
        proxy_pass http://api:8080;
    }
}
```

We'll get into the syntax in another note. For now, think of `server` as the rules for one site and `location` as the rules for one set of paths. Based on the host and path, Nginx can serve a file or hand off the request. To try the example, point the certificate and private-key directives at your own files and make sure the Nginx host or container can resolve `api`.

### **SSL/TLS Termination** {#ssltls-終結-ssltls-termination}

Once people can open the site by domain name, HTTPS is usually next. Browsers mark plain HTTP connections as insecure, and many browser APIs, cookie settings, and security policies rely on HTTPS.

HTTPS involves certificates, private keys, protocol settings, and the TLS handshake. If each backend handles HTTPS directly, its certificate renewals, security settings, and redirects all need to be managed separately. One common setup has Nginx handle HTTPS at the entry point. That's **SSL/TLS termination**.

![Nginx terminating the browser's TLS connection](@site/docs/22-Nginx/assets/nginx-ssl-tls-termination.svg#en)

With TLS termination, the browser connects over HTTPS and Nginx decrypts the request. Nginx then opens a separate connection to the upstream. That connection can use plain HTTP or its own HTTPS session.

That raised a question for me. **“Isn't it risky to leave that second connection unencrypted?”**

Plain HTTP can make sense when Nginx and the application share a VPS and talk over `127.0.0.1`, or when the traffic stays on a private network whose risks you've accounted for. A private subnet limits exposure, but it doesn't encrypt traffic. If a request crosses machines, networks, or trust boundaries where it could be intercepted, you can use HTTPS on the upstream connection and configure Nginx to verify the upstream certificate. Keeping the second hop in plain HTTP where appropriate saves the backend the work of handling TLS for that hop.

Either way, you get to manage the public certificate, HTTP-to-HTTPS redirects, TLS protocol versions, and cipher suites in one place instead of repeating those settings on every backend.

### **HTTP Cache**

When the site is up and the API is reachable, you'll start looking at performance. If every request for the same resource goes back to the application, the backend does more work and users wait longer. Nginx can cache responses at the entry point.

![What happens on an Nginx cache hit and cache miss](@site/docs/22-Nginx/assets/nginx-http-cache-flow.svg#en)

On a **cache miss**, Nginx doesn't have a usable response, so it fetches one from the backend and can store it according to the cache rules. On a later **cache hit**, Nginx already has a fresh response for that cache key and can send it straight back.

Start with things that are the same for many users, such as images, CSS, JavaScript, public articles, or public product listings. Be much more careful with profiles, carts, orders, and admin data. If you get the rules wrong, one user can get another user's response.

:::danger A bad cache can be worse than a slow site
A slow response makes someone wait. A bad cache can leak their data. If a response varies by identity, authorization, language, device type, or experiment group, check the cache key, `Cache-Control`, and `Vary`.
:::

### **Compression** {#內容壓縮-compression}

Compression is another way to make a site feel faster. The fewer bytes a browser needs to download, the sooner it can get to work. Nginx can compress eligible responses with gzip. Brotli is also an option if you install or build Nginx with a Brotli module.

![Nginx compressing a response before sending it to the browser](@site/docs/22-Nginx/assets/nginx-compression.svg#en)

Text formats like HTML, CSS, JavaScript, and JSON compress well because they contain repeated strings. JPEG, PNG, MP4, and ZIP files are generally already compressed. Trying again can cost CPU for little or no reduction in size.

Compression is about how the response travels, which makes it a good fit for the entry point. The backend produces the response, and Nginx decides whether to compress it based on its configuration and the encodings the browser accepts.

### **Load Balancing** {#負載平衡-load-balancing}

So far we've mostly looked at one VPS or one backend service. When a single instance starts struggling under load, the obvious next step is to run more instances. Something has to choose where each request goes. That's **load balancing**.

![Three load-balancing strategies in Nginx](@site/docs/22-Nginx/assets/nginx-load-balancing-strategies.svg#en)

With equally weighted backends, round-robin takes turns. The first request goes to app1, the second to app2, the third to app3, and then it's app1's turn again. That works well when the servers are similar and requests cost about the same amount of work.

If some requests take much longer than others, least connections can send a new request to a backend with fewer active connections. IP hash can help with **session affinity** by sending requests from the same client IP to the same backend when possible. The downside is that users at an office or in a dorm can share a public IP behind NAT. All their requests can pile up on one backend.

### **API Gateway**

With one API service, a reverse proxy is often enough. Once you split it into a user API, an order API, and a payment API, you start to want some rules that apply to all of them. Nginx can act as a lightweight API gateway.

![Nginx as a single entry point for several APIs](@site/docs/22-Nginx/assets/nginx-api-gateway.svg#en)

“API gateway” can sound like a bigger thing than I mean here. Think of it as one front door for the APIs. Requests under `/api/*` enter through Nginx, which forwards them based on the path. That same layer can enforce request body limits, add headers, handle basic authentication, serve error pages, and apply simple rate limits.

Keep the product rules in the application. Whether a user can cancel an order, whether a payment can be refunded, and whether there are enough items in stock all belong in the application server.

### **CORS**

When a frontend calls an API on a different origin, the browser applies CORS (Cross-Origin Resource Sharing). An origin is the combination of scheme, host, and port. For example, `https://app.example.com` and `https://api.example.com` have different origins even though they share the same parent domain.

![Nginx setting CORS response headers at the entry point](@site/docs/22-Nginx/assets/nginx-cors-headers.svg#en)

CORS is a browser mechanism that controls whether code on one origin can access a response from another. The server uses `Access-Control-Allow-*` response headers to say which origins are allowed and, for preflight requests, which methods and request headers it accepts.

Nginx can set these headers in one place so each API service doesn't have to repeat the policy. Be deliberate about when you use `*`. For a request that includes cookies, the browser requires a specific allowed origin and `Access-Control-Allow-Credentials: true`. If the request uses an `Authorization` header, allow that header explicitly. For private data, limit the policy to trusted origins and enforce access in the application itself.

:::info Further reading on CORS
Here I'm just looking at what Nginx can do. I wrote up the browser side, including when requests are preflighted and why the browser might block access to a response, in [Same-Origin Policy and Cross-Origin Resource Sharing](../13-Software-Engineering/02-Security/01-sop-and-cors.md).
:::

### **Rate Limiting** {#流量限制-rate-limiting}

Once a site goes public, it will get bursts of traffic you didn't plan for. It could be one IP repeatedly retrying a login, hitting search, or running an expensive query. If the backend has to process every request, it can slow down fast.

![Nginx rate limiting in front of an application server](@site/docs/22-Nginx/assets/nginx-rate-limiting.svg#en)

Think of rate limiting as a throttle at the entrance. Requests within the limit go through. Depending on your burst settings, Nginx can delay excess requests or reject them. It rejects them with `503 Service Unavailable` by default. Set `limit_req_status 429;` if you want to return `429 Too Many Requests`.

Rate limiting is a useful first line of defense for expensive or sensitive endpoints like login, SMS verification, email, search, and report generation. You'll still need authorization checks and other protections where they apply.

### **URL Rewrites and Redirects** {#url-重寫與重定向-rewrite--redirect}

After a site has been around for a while, some of its URLs will change. Old posts move, HTTP needs to go to HTTPS, `www.example.com` and `example.com` need a consistent hostname, and you may want consistent trailing slashes.

![An internal rewrite compared with a redirect to a new URL](@site/docs/22-Nginx/assets/nginx-rewrite-redirect.svg#en)

With an internal rewrite, Nginx changes the URI it uses to handle the request, and the browser's address bar stays put. With a redirect, Nginx sends back a status such as `301` or `302` and a new URL for the browser to visit. The `rewrite` directive can do either, depending on how you use it.

These are small rules that matter on a live site. Redirecting HTTP to HTTPS gets people onto a secure connection. Redirecting old URLs preserves existing links, and choosing one canonical hostname helps search engines consolidate signals from duplicate URLs. I find the rules easier to follow when they're in one place at the entry point.

### **A/B Testing and Canary Releases** {#ab-測試與灰度發布-canary-release}

This last one is a little more advanced, but it shows why it's useful to control traffic at the entrance. When a new version is ready, you can start by sending a small share of traffic to it, watch the error rate, latency, and behavior, and then dial up the share.

![A canary release sending most traffic to v1 and a small share to v2](@site/docs/22-Nginx/assets/nginx-canary-release.svg#en)

That's a **canary release**. A/B testing uses a similar traffic split to compare variants. Nginx can split traffic by upstream weight or use inputs such as a cookie, header, or client IP to keep clients in a group. You might send 90% of traffic to stable v1 and 10% to v2. If the rollout looks healthy, you can increase the share going to v2.

What matters after the split is whether you can see what's happening and roll back. Without monitoring, nobody knows whether v2 is slower or throwing errors. Without a rollback plan, you can't quickly send traffic back to v1 when you find a problem. Nginx can direct the traffic. Your deployment and monitoring setup still has to do the rest.

<br/>

## **How Nginx Compares with Apache and a Node.js Server** {#補充nginxapachenodejs-server-的差異}

Apache has been around for a long time, and Node.js is the server runtime I know best. All three can handle HTTP requests. The reason you reach for each one depends on what you want it to do.

### **Nginx and Apache** {#nginx-與-apache}

Apache HTTP Server is a mature, full-featured web server with a large module ecosystem. One of its distinctive features is `.htaccess`. When enabled, it lets individual directories have their own configuration. This was particularly handy on shared hosts, where site owners could change files in their own directory without editing the server-wide configuration.

Nginx keeps rules in its main configuration and in the site files it includes. That can feel less flexible at first. On a VPS or in containers, I find it easier to follow the entry rules when static files, TLS, proxying, caching, and rate limits can all be reviewed together.

Apache is a good fit when you rely on directory-level overrides. Nginx is a common choice for high-concurrency traffic, proxying, TLS termination, and traffic controls. If you're looking at guides for putting a frontend and backend on your own VPS, you'll see Nginx come up often.

### **Nginx and a Node.js Server** {#nginx-與-nodejs-server}

I included Node.js because I use it at work. The same question applies to a backend in Python, Go, or Java. If the application server already knows how to handle an HTTP request, what do I get from putting Nginx in front of it?

Node.js can serve HTTP or HTTPS directly on ports `80` or `443`. As the site grows, though, there's more to manage. Think about certificates and renewals, static asset caching, compression, redirects, routing several services on one domain, and rate limits. If all of that lives in the Node.js app, infrastructure rules start to creep into the application code.

I find the split easier to maintain when Nginx handles the public entry point and shared traffic rules, while Node.js looks after logins, permissions, orders, payments, and database access. That way I can go from one Node.js process to several instances, or replace one service with an implementation in another language, and keep the same public entry point.

<br/>

## **References** {#reference}

- **[What Is Nginx? Reverse Proxying and Load Balancing (Chinese)](https://kucw.io/blog/nginx/)**
- **[Web Server & Nginx, Part 2 (Chinese)](https://medium.com/starbugs/web-server-nginx-2-bc41c6268646)**
- **[Celebrating 20 Years of NGINX](https://blog.nginx.org/blog/celebrating-20-years-of-nginx)**
- **[Inside NGINX: How We Designed for Performance & Scale](https://blog.nginx.org/blog/inside-nginx-how-we-designed-for-performance-scale)**
- **[NGINX Reverse Proxy](https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy)**
- **[Using nginx as HTTP load balancer](https://nginx.org/en/docs/http/load_balancing.html)**
- **[NGINX Content Caching](https://docs.nginx.com/nginx/admin-guide/content-cache/content-caching/)**
- **[Apache HTTP Server Multi-Processing Modules](https://httpd.apache.org/docs/current/en/mpm.html)**
- **[Node.js: Don't Block the Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)**
- **[NGINX HTTPS configuration](https://nginx.org/en/docs/http/configuring_https_servers.html)**
- **[NGINX request rate limiting](https://nginx.org/en/docs/http/ngx_http_limit_req_module.html#limit_req_status)**
- **[Brotli module for NGINX](https://github.com/google/ngx_brotli)**
- **[Fetch Standard: CORS and credentials](https://fetch.spec.whatwg.org/#cors-protocol-and-credentials)**
- **[Google Search Central: Canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)**
