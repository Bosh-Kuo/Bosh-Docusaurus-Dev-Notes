---
title: "Nginx Configuration Basics: From nginx.conf to Request Routing"
sidebar_label: "Nginx Configuration Structure"
description: Start with a minimal nginx.conf, see what belongs in main, events, http, server, and location, and follow how Nginx routes an HTTP request through listen, server_name, and location matching.
last_update:
  date: 2026-05-26
keywords:
  [
    "Nginx",
    "nginx.conf",
    "server block",
    "location block",
    "server_name",
    "listen",
    "default_server",
    "Nginx Configuration",
    "Nginx Request Processing",
    "Nginx Docker",
    "reverse proxy",
    "website deployment",
    "configuration file",
  ]
tags: [Nginx]
---

## **Introduction** {#前言}

In the previous note, we looked at what Nginx is and what it can do. This time I want to focus on the shape of the configuration file and what happens when an HTTP request comes in. Before getting buried in individual settings, it helps to see what `main`, `events`, `http`, `server`, and `location` are responsible for and how Nginx picks a server and a location. That makes it easier to know where things belong when we get to reverse proxies, static files, HTTPS, redirects, and caching.

<br/>

## **The Shape of a Minimal nginx.conf** {#從最小-nginxconf-看懂設定檔的骨架}

Think of an Nginx config as a set of rules arranged in layers. Each directive belongs at a particular level. Nginx reads those rules when it starts or reloads, then matches incoming requests against them to decide what to do.

![The hierarchy of Nginx configuration contexts](@site/docs/22-Nginx/assets/nginx-config-context-hierarchy.svg#en)

### **Directives, Blocks, and Contexts** {#directiveblock-與-context-是什麼}

The basic unit of an Nginx configuration file is a **directive**. A simple directive consists of a name and any arguments, followed by a semicolon. Here are two examples.

```nginx
worker_processes auto;
error_log /var/log/nginx/error.log warn;
```

You can think of these one-line directives as setting individual values.
- `worker_processes auto;` lets Nginx choose the number of worker processes automatically.
- `error_log /var/log/nginx/error.log warn;` sets the error log path and log level.

A **block directive** encloses other directives in braces. When a block defines a scope for the directives inside it, we call that scope a **context**. You'll see `events`, `http`, `server`, and `location` contexts throughout an Nginx config.

```nginx
http {
    server {
        location / {
            return 200 "hello nginx\n";
        }
    }
}
```

:::tip[Reading the example]
The `http` context holds the HTTP settings, the `server` context defines a virtual server, and the `location` context specifies how to handle a path.
:::

:::info[Why split the config into layers?]
Each layer sets the scope of its rules.
- The outermost settings apply to Nginx as a whole. That's where you'd configure things like the number of workers, the global error log, and the PID file.
- `events` controls how Nginx handles connections.
- `http` holds the HTTP configuration and can contain several `server` blocks.
- Each `server` can have several `location` blocks.

Put shared settings in the outer layers and settings for a particular site or path further inside. That comes in handy in a few ways.
- When you want to change how a site proxies requests, you can go straight to its `server` or `location` block.
- Keeping site-specific changes in their own blocks makes it easier to avoid affecting another site.
- You can keep the main file short by using `include` in the `http` context to load separate virtual server files, as in the common `sites-available` and `sites-enabled` setup.
:::

### **What a Minimal nginx.conf Needs** {#一份最小-nginxconf-需要包含什麼}

To get Nginx running as an HTTP server, you can start with something like this.

```nginx
events {}

http {
    server {
        listen 80;
        server_name localhost;

        location / {
            root /usr/share/nginx/html;
            index index.html;
        }
    }
}
```

It's a short file, but it has the pieces we'll be working with.

| Block      | Role |
| ---------- | -------------------------------------------------- |
| `events`   | Holds settings for connection handling |
| `http`     | Holds the HTTP and HTTPS configuration |
| `server`   | Defines a virtual server, typically for a particular listener, hostname, or fallback site |
| `location` | Decides what to do with a request based on its path within a virtual server |

In production, you might add `user`, `worker_processes`, `error_log`, `access_log`, `include mime.types`, `sendfile`, or `gzip`. They fill in the details of this same structure. For now, the important thing is knowing which context a directive belongs in.

:::warning[Putting a directive in the wrong context]
Nginx is strict about where directives can go. An HTTP `server` block belongs in `http`, and a `location` belongs inside a `server` or, where nesting is allowed, another `location`. Put `server { ... }` at the top level or include `location { ... }` directly in `http`, and Nginx will report an error like `directive is not allowed here` at startup or when you run `nginx -t`.
:::


<br/>

## **Main, Events, and HTTP** {#maineventshttp進入網站規則之前的外層設定}

### **Main Context and Process-Wide Settings** {#main-context影響整個-nginx-process-的設定}

The **main context** is the outermost level of `nginx.conf`, outside any braces. It consists of the top-level directives, with no enclosing `main { }` block.

Here are some common directives at that level.

```nginx
user nginx;
worker_processes auto;
error_log /var/log/nginx/error.log warn;
pid /var/run/nginx.pid;
```

These settings describe how Nginx itself runs. They control which user the workers run as, how many workers to start, where to write errors, and where to store the master process's PID.

:::note 
You can leave these alone while you're getting started. The important part is where they sit. `worker_processes` applies to the entire Nginx instance, outside the individual sites.
:::

### **The Events Block and Connection Handling** {#events-blocknginx-如何處理連線}

The `events` block controls how Nginx handles connections. Here's a common setting.

```nginx
events {
    worker_connections 1024;
}
```

`worker_connections` caps how many connections a worker can have open at once. That includes connections to upstream servers as well as clients. Nginx gets much of its performance from its event-driven model. For this note, we only need to know that `events` deals with connections, while website routing happens inside `http`.

For a static site or a reverse proxy, you rarely need to touch `events` to get started. Leaving the defaults in place or setting just `worker_connections` is usually enough.

### **The HTTP Block and Shared Web Settings** {#http-blockhttp-世界的總入口}

The `http` block is where we start configuring HTTP and HTTPS requests. Here's a typical excerpt from `nginx.conf`.

```nginx
http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    access_log /var/log/nginx/access.log;

    include /etc/nginx/conf.d/*.conf;
}
```

The `http` block can hold shared settings for MIME types, access logs, gzip compression, request body limits, and proxying. It can also contain one or more `server` blocks.

The easy part to miss is `include`. A lot of Nginx installs keep most of their `server { ... }` blocks in separate files and put a line like this inside `http`.

```nginx
include /etc/nginx/conf.d/*.conf;
```

Nginx reads the matching `.conf` files under `/etc/nginx/conf.d/` in the current `http` context. If `default.conf` contains a top-level `server { ... }`, it's effectively inside `http { ... }` when Nginx parses it. We'll come back to this, since it's an easy detail to trip over when mounting `default.conf` in Docker.

<br/>

## **How Nginx Chooses a Server Block** {#server-block一組入口規則如何被選中}

The `http` block can hold several virtual servers. So when a request comes in, how does Nginx pick one?

![How Nginx selects a server block for an HTTP request](@site/docs/22-Nginx/assets/nginx-server-selection-flow.svg#en)

### **What a Server Block Represents** {#server-block-代表什麼}

I think of a **server block** as a set of rules for requests that come in through the same virtual server. Here's what that looks like.

```nginx
server {
    listen 80;
    server_name example.com www.example.com;

    location / {
        root /var/www/example;
        index index.html;
    }
}
```

This defines a virtual server inside the same Nginx instance, without starting a separate process. A request that arrives on port 80 with `example.com` or `www.example.com` in its `Host` header uses these rules.

A server block can handle one or more hostnames, listen on one or more ports, or serve as the default for a particular address and port. If you're running several sites on the same VPS, you'll typically define several `server` blocks under the same `http` block and let Nginx route requests among them.

### **listen Matches the Destination IP and Port** {#listen先看請求進到哪個-ip-與-port}

Nginx starts with the local IP address and port that received the connection. That's the part you configure with `listen`.

```nginx
server {
    listen 80;
    server_name example.com;
}

server {
    listen 443 ssl;
    server_name example.com;
    ssl_certificate /etc/nginx/certs/example.com.crt;
    ssl_certificate_key /etc/nginx/certs/example.com.key;
}
```

`listen 80` lets the first block handle HTTP traffic on port 80. `listen 443 ssl` enables TLS on port 443 for the second block. To run the HTTPS example, point the certificate and key directives at files that exist on your server.

The order matters. A connection arrives at an IP address and port first. Nginx starts with the virtual servers that match that listener and then looks at their `server_name` values.

### **server_name Matches the Host Header** {#server_name再看-host-header-對應哪個-domain}

For a regular HTTP request, Nginx looks for a `server_name` that matches the `Host` header among the virtual servers on the selected address and port.

Say a browser sends this request.

```http
GET / HTTP/1.1
Host: blog.example.com
```

Here's the configuration it reaches.

```nginx
server {
    listen 80;
    server_name example.com;
}

server {
    listen 80;
    server_name blog.example.com;
}
```

Nginx picks the block with `server_name blog.example.com;`.

:::warning[DNS and server_name have different jobs]
DNS resolves a hostname to an IP address. Once the request reaches Nginx, `server_name` helps determine which virtual server handles it. Changing `server_name` leaves DNS records as they were.
:::

### **What Happens When No server_name Matches?** {#沒有匹配到-server_name-時會怎樣}

For a plain HTTP request, when no `server_name` matches on the selected address and port, Nginx uses the **default server** for that listener.

You can set the default explicitly.

```nginx
server {
    listen 80 default_server;
    server_name _;
    return 404;
}
```

Without an explicit `default_server`, Nginx uses the first server block for that listen address and port. That's why it's common to set a default explicitly and keep requests with unexpected `Host` headers from reaching a production site.

:::warning[Each listen address and port has its own default]
`default_server` is tied to a particular `listen` address and port. `listen 80 default_server;` sets the default for that port 80 listener. A port 443 listener has its own default.
:::

### **What Does server_name _ Mean?** {#server_name-_-代表什麼意思}

You'll see this in a lot of examples.

```nginx
server {
    listen 80 default_server;
    server_name _;
    return 444;
}
```

At first I thought `_` was an Nginx wildcard. It turns out it's just a placeholder name that real sites aren't likely to use. The block catches unmatched requests because of `listen 80 default_server;`. In this example, `return 444` closes the connection without sending an HTTP response.


### **Serving Several Domains from One Nginx Instance** {#多-domain-範例同一台-nginx-管多個網站}

Putting `listen` and `server_name` together makes a multi-domain config much easier to read.

```nginx
server {
    listen 80 default_server;
    server_name _;
    return 404;
}

server {
    listen 80;
    server_name example.com www.example.com;

    location / {
        root /var/www/site;
        index index.html;
    }
}

server {
    listen 80;
    server_name api.example.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
    }
}
```

All three blocks handle port 80. If the host is `example.com` or `www.example.com`, Nginx serves the static site. If it's `api.example.com`, Nginx forwards the request to the backend on the same machine. An unknown hostname or a direct request to the IP address falls through to the default server and gets a 404.

> That's one of the things that makes Nginx useful as a front door. From the outside everything reaches port 80 on the same machine, and Nginx can send those requests to different sites and services based on the host.

<br/>

## **How Nginx Chooses a Location Block** {#location-block同一個網站裡如何選擇處理規則}

Once Nginx has chosen a server block, it knows which set of site rules to use. The site still has different paths for its home page, images, API, admin area, or downloads. Within that server block, **location blocks** tell Nginx how to handle those paths.

![Match order for non-nested Nginx locations](@site/docs/22-Nginx/assets/nginx-location-priority.svg#en)

### **What a Location Block Represents** {#location-block-代表什麼}

A `location` defines a path rule inside a virtual server.

Here's a simple example.

```nginx
server {
    listen 80;
    server_name example.com;

    location / {
        root /var/www/frontend;
    }

    location /api/ {
        proxy_pass http://127.0.0.1:3000;
    }
}
```

A request for `/assets/app.js` reaches `location /`, which can serve the static file. A request for `/api/users` matches `/api/` and goes to the backend.

:::note
Nginx matches the normalized URI path. For `/api/users?page=1`, location matching uses `/api/users` and ignores the query string.
:::

### **Prefix Locations Match the Start of a Path** {#prefix-location最常見的路徑前綴匹配}

The most common kind of location matches a path prefix.

```nginx
location / {
    root /var/www/site;
}

location /api/ {
    proxy_pass http://127.0.0.1:3000;
}

location /assets/ {
    root /var/www/site;
}
```

The longest matching prefix wins the prefix search. For `/api/users`, both `/` and `/api/` match. Nginx remembers `/api/` because it's the more specific prefix.

`location /` makes a good fallback because it matches any URI starting with `/`. That's why you often see it as the main rule for a site.

### **Exact Matches with =** {#exact-match用--鎖定完全相同的-uri}

Add `=` when you need an exact match on the URI path.

```nginx
location = / {
    return 200 "home\n";
}
```

This matches `/` only. `/about` and `/index.html` won't match it. An exact match stops the search as soon as it's found.

:::note
`location = /` is handy when you want the home page to behave differently or want a frequently requested path to match without checking the remaining prefixes and regexes.
:::

### **Regex Locations Match a Pattern** {#regex-location用正規表示式匹配一類路徑}

Use `~` or `~*` to define a regex location. The PHP example assumes a FastCGI backend on port 9000, a document root configured on the server, and the standard `fastcgi_params` file.

```nginx
location ~ \.php$ {
    fastcgi_pass 127.0.0.1:9000;
    include fastcgi_params;
    fastcgi_param SCRIPT_FILENAME $document_root$fastcgi_script_name;
}

location ~* \.(jpg|jpeg|png|gif|webp)$ {
    expires 30d;
}
```

`~` makes the regex case-sensitive and `~*` makes it case-insensitive. Regex locations work well when you want to match a group of paths, such as image file extensions, `.php` files, or API paths that follow a pattern.

The detail to remember is that **Nginx checks regex locations at the same level in configuration order and stops at the first match**. Prefixes are ranked by length, so order matters more as you add regex rules.

### **^~ Keeps the Prefix Match and Skips Regexes** {#保留-prefix-結果並跳過-regex}

`^~` is another modifier that's easy to misread. Here it goes on the `/images/` prefix.

```nginx
location ^~ /images/ {
    root /data;
}

location ~* \.(jpg|jpeg|png|gif)$ {
    expires 30d;
}
```

In these non-nested examples, if the **longest** matching prefix carries `^~`, Nginx uses that location and skips the regex checks.

With a plain prefix match, Nginx remembers the best prefix and keeps looking. A matching regex can take precedence over the prefix it just found.

Say the config looks like this.

```nginx
location /images/ {
    return 200 "prefix images\n";
}

location ~* \.png$ {
    return 200 "regex png\n";
}
```

For `/images/logo.png`, Nginx finds `/images/` as the longest prefix and keeps it in reserve. Then it checks the regex locations. `location ~* \.png$` also matches, so that block handles the request and the response is `regex png`.

If I want everything under `/images/` to stay there, even when the file extension matches a regex, I can write it this way.

```nginx
location ^~ /images/ {
    return 200 "prefix images\n";
}

location ~* \.png$ {
    return 200 "regex png\n";
}
```

Request `/images/logo.png` again and `/images/` is still the longest prefix. With `^~` on it, Nginx stops there and skips the `.png` regex. `location ^~ /images/` handles the request and returns `prefix images`.

### **Location Matching Order at a Glance** {#location-優先順序整理}

Here's how the matching rules fit together for the non-nested exact, prefix, and regex locations we've been using.

| Step | Check              | Example | What happens |
| ---- | ------------------ | ----------------------------------------- | ------------------------------------------------------------- |
| 1    | Exact match        | `location = /` | Use it immediately if the path matches exactly |
| 2    | Prefix scan        | `/`, `/api/`, `/api/admin/` | Remember the longest matching prefix |
| 3    | `^~` prefix check  | The remembered match is `location ^~ /images/` | Use it and skip the regex checks if it has `^~` |
| 4    | Regex scan         | `location ~* \.png$` | If `^~` didn't stop the search, use the first regex that matches in config order |
| 5    | Stored prefix used | `/api/admin/` or `/images/` from step 2 | If no regex matches, use the remembered prefix |

**Stored prefix** is just the result of step 2. Nginx can remember `location /api/` at that stage and still end up using a different block after checking for `^~` and matching regexes.


:::tip[File order matters for regexes]
Nginx ranks prefix locations by prefix length and checks regex locations in file order. Keep those two rules in mind when you mix prefixes, regexes, and `^~`. It's easy to look at the file from top to bottom and guess the wrong result.
:::

<br/>

## **Following a Request Through Server and Location Matching** {#把-server-與-location-串起來一個-request-進來時發生什麼事}

We've looked at server blocks and location blocks separately. Now let's follow one request all the way from a browser URL, through DNS and the connection to Nginx, to the rule that handles it.

![The path from a browser request to its handler in Nginx](@site/docs/22-Nginx/assets/nginx-request-processing-flow.svg#en)

### **From the Browser to Nginx** {#browser-到-nginxdnsip-與-port-先決定連線入口}

Say you open this URL in a browser.

```text
https://example.com/api/users
```

The browser first uses DNS to look up the IP address for `example.com`. Since the URL uses `https://` and has no explicit port, the browser connects to port 443. For `http://`, the default is port 80.

When the connection reaches Nginx, it arrives at a particular address and port. Once Nginx can read the HTTP request, it can use the hostname and path to route it.

For HTTPS, there's a TLS handshake before the HTTP request. The client can send SNI (Server Name Indication) in that handshake so Nginx can select a certificate for the requested hostname. Once TLS is established, Nginx can still use the hostname in the HTTP request to select the server block that handles it. I'd like to cover Nginx's HTTPS configuration in a separate note when I have time. For now, see my earlier [notes on HTTPS and TLS](../20-Networks/01-https-tls-principles.md).

### **Nginx Chooses a Server Before a Location** {#nginx-先選-server-block再選-location-block}

Here's the flow for the plain HTTP example below.

```text
Accept a connection on a local IP address and port
    ↓
Find the matching listen address and port and start in its default server
    ↓
Match the Host header against server_name
    ↓
If no name matches, keep the default server for that listener
    ↓
If processing continues to location matching, use the URI path in the selected server
```

Take this configuration.

```nginx
server {
    listen 80 default_server;
    server_name _;
    return 404;
}

server {
    listen 80;
    server_name example.com;

    location / {
        root /var/www/frontend;
        index index.html;
    }

    location /api/ {
        proxy_pass http://127.0.0.1:3000;
    }
}
```

For `http://example.com/api/users`, the port 80 listener gives Nginx the candidate blocks, and the host `example.com` selects the second one. In that block, `/api/` is a longer matching prefix than `/`, so `location /api/` forwards the request to `127.0.0.1:3000`.

If `http://unknown.example/api/users` still reaches this Nginx instance because of DNS or some other network setup, its `Host` header doesn't match `example.com`. The default server for port 80 handles it and returns 404. That's why the default server is a useful place to handle unexpected hostnames.

### **What Happens After Location Matching?** {#選到-location-之後會發生什麼}

Server-level rules can run first. For example, `return 404` in the default server ends the request before location matching. When Nginx does choose a location, common outcomes include the following.

| Outcome       | Common directives | What they do |
| -------- | ------------------------------------- | ------------------------ |
| Static files  | `root`, `index`, `try_files` | Look up files on disk and serve them |
| Reverse proxy | `proxy_pass` | Forward the request to a backend service |
| Redirect      | `return 301`, `return 302`, `rewrite` with a redirect | Tell the browser to go to a different URL |
| Error handling | `return 404`, `error_page` | Send an error status or a custom error page |

The focus here is how Nginx picks the rules. There's plenty more to get into later, from how `root` differs from `alias` and how `try_files` supports SPA routing to how `proxy_pass` builds the upstream URI and how rewrites differ from redirects.

<br/>

## **How nginx.conf, conf.d, and default.conf Fit Together** {#nginx-設定檔載入機制為什麼有-nginxconfconfd-與-defaultconf}

So far we've assumed the configuration lives directly in `nginx.conf`. On a real deployment it's often split across several files. Docker tutorials might mount only `default.conf`, while a VPS might have `sites-available`, `sites-enabled`, and `conf.d`. With that many names, it's easy to assume there's some special override or inheritance going on. The mechanism is simpler. Nginx starts with the main config and reads other files wherever it encounters an `include`.

![How nginx.conf includes virtual server configuration files](@site/docs/22-Nginx/assets/nginx-config-loading-layout.svg#en)

### **Where to Find the Configuration** {#常見設定檔位置}

The main file is usually called `nginx.conf`. The official documentation lists locations like these.

```text
/etc/nginx/nginx.conf
/usr/local/nginx/conf/nginx.conf
/usr/local/etc/nginx/nginx.conf
```

Linux distributions, package managers, Docker images, OpenResty, and Nginx Plus can each have their own conventions. Ubuntu and Debian commonly use `/etc/nginx/sites-available/` and `/etc/nginx/sites-enabled/`. In the official Nginx Docker image, you'll typically find `/etc/nginx/conf.d/default.conf`.

When I'm debugging a config, I look for the main file that this Nginx instance actually reads and follow the `include` directives from there. That's more reliable than memorizing one path.

### **How include Assembles the Configuration** {#include把多個設定檔組成一份最終設定}

Think of `include` as inserting the contents of another file at the current spot.

```nginx
http {
    include /etc/nginx/conf.d/*.conf;
}
```

Suppose `/etc/nginx/conf.d/default.conf` contains this block.

```nginx
server {
    listen 80;
    server_name example.com;

    location / {
        root /usr/share/nginx/html;
    }
}
```

Nginx treats that `server { ... }` as if it were written inside `http { ... }`. That makes the placement of the `include` important.

When `include /etc/nginx/conf.d/*.conf;` appears inside `http`, the included files can define `server` blocks. If you include a file from inside a `server`, that file can contain `location` blocks or other directives allowed at the server level. Include a file containing a top-level `location` directly in `http` and Nginx will reject it.

### **Replacing nginx.conf or Mounting default.conf** {#覆蓋-nginxconf-與掛載-defaultconf-的差異}

There are two common ways to supply a config to Nginx in Docker.

The first is to replace the entire main file.

```text
/host/nginx.conf -> /etc/nginx/nginx.conf
```

This gives you full control over `main`, `events`, and `http`. It also means you're responsible for the whole file. Without `events {}`, Nginx won't start. If you leave out `http {}` or `include /etc/nginx/conf.d/*.conf;`, the HTTP settings or virtual server files you expected to load may be missing.

The second is to mount only the virtual server config.

```text
/host/default.conf -> /etc/nginx/conf.d/default.conf
```

This usually works well for one site or a static frontend. The image keeps its `/etc/nginx/nginx.conf`, and the `http` block includes your project's `default.conf`.

If I only need to set where one site listens, how it handles `/`, or where it proxies `/api/`, I start with `conf.d/default.conf`. I replace `nginx.conf` when I need to change the main context, the `events` block, or shared settings for the entire `http` context.

### **How I Read an Nginx Config** {#讀設定檔時最可靠的檢查順序}

Here's the order I use when working through an unfamiliar config.

1. Find the main `nginx.conf` and locate the main, events, and HTTP settings.
2. Follow the `include` directives inside `http` to see which `server` blocks are loaded.
3. Check `listen` and `server_name` to figure out which server block handles the request.
4. Read the `location` blocks inside that server and use the matching rules to find the one that applies.
5. Read the directives that do the work, such as `root`, `proxy_pass`, `return`, or `try_files`.

```mermaid
flowchart LR
    A["Main config<br/>nginx.conf"] --> B["Check the outer contexts<br/>main / events / http"]
    B --> C["Follow includes<br/>conf.d / sites-enabled"]
    C --> D["Find the server blocks<br/>listen + server_name"]
    D --> E["Identify the matching server<br/>IP address + port + Host"]
    E --> F["Choose a location block<br/>URI path + matching order"]
    F --> G["Read the handling directives<br/>root / proxy_pass / return / try_files"]

    classDef main fill:#f1f5f9,stroke:#64748b,stroke-width:2px,color:#1e293b;
    classDef http fill:#dbeafe,stroke:#3b82f6,stroke-width:2px,color:#1e293b;
    classDef server fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#1e293b;
    classDef location fill:#fef3c7,stroke:#d97706,stroke-width:2px,color:#1e293b;
    classDef action fill:#ede9fe,stroke:#7c3aed,stroke-width:2px,color:#1e293b;

    class A,B main;
    class C http;
    class D,E server;
    class F location;
    class G action;
```

This follows the way Nginx gets from a listener to the rules that handle a request. I find it easier to follow than searching the config for one directive in isolation. Once you can trace the path from process settings through HTTP, the virtual server, the location, and the final action, a config split across several files starts to make sense.

<br/>

## **References** {#reference}

- **[NGINX Beginner's Guide](https://nginx.org/en/docs/beginners_guide.html?library=true)**
- **[How nginx processes a request](https://nginx.org/en/docs/http/request_processing.html)**
- **[NGINX Server names](https://nginx.org/en/docs/http/server_names.html)**
- **[NGINX ngx_http_core_module: location](https://nginx.org/en/docs/http/ngx_http_core_module.html#location)**
- **[Create NGINX and NGINX Plus Configuration Files](https://docs.nginx.com/nginx/admin-guide/basic-functionality/managing-configuration-files/)**
- **[Deploying NGINX and NGINX Plus with Docker](https://docs.nginx.com/nginx/admin-guide/installing-nginx/installing-nginx-docker/)**
