---
title: "An Introduction to Cross-Site Scripting (XSS)"
sidebar_label: "Cross-Site Scripting (XSS)"
description: How XSS attacks work, what damage they can do, and how to defend against them, with code examples for each layer of defense.
last_update:
  date: 2024-09-30
keywords:
  - XSS
  - Cross-Site Scripting
  - Reflected XSS
  - Stored XSS
  - DOM-based XSS
tags: [Web]
---

## **What is cross-site scripting (XSS)?** {#何謂-xss-cross-site-scripting-攻擊}

**Cross-site scripting**, or **XSS**, is an attack where someone gets a page to run a malicious script in a user's browser. The attacker finds a way to inject the script into the page. When a victim visits, the browser executes it.

Because the malicious code runs in the victim's browser, XSS is a form of **client-side code injection**.

XSS takes advantage of a site's trust in user input. When a site treats attacker-controlled input as code, the browser runs it under the page's own origin.

- **Abusing trust.** The script may come from outside the site, but it arrives through a channel the site trusts, such as input submitted by a user.
- **Inheriting the page’s access.** The browser treats the injected script as part of the page, so it can use the data and APIs that page can access.

## **What can an XSS attack do?** {#xss攻擊可能造成的損害}

JavaScript can do a lot in a browser, so XSS can take many forms. Here are a few examples:

- **Steal user data.** An attacker can capture cookies or session tokens and use them to take over an account.
- **Act as the user.** A malicious script can submit forms, post comments, or like something from the victim's browser.
- **Inject more malicious code.** An attacker can add more code to the site and spread the impact.
- **Trick users into revealing information.** A compromised page can show a fake sign-in form or other deceptive content to get users to hand over sensitive data.

## **Types of XSS** {#xss-的類性}

The three main types are **reflected XSS**, **stored XSS**, and **DOM-based XSS**. The difference is in how the malicious script gets into the page and how it runs.

### **Reflected XSS** {#反射型-xssreflected-xss}

Reflected XSS is the most common form. It often shows up where a server uses input from a form or a query parameter to generate a response, as it might with a search box. The attacker puts a script in the request URL. When a victim follows the link, the server reflects the input directly into the response and the browser executes the script.

**How the script gets in and runs**

With the server below running locally, this URL puts a script in a query parameter:

```
http://localhost:8080/search?query=%3Cscript%3Ealert%28%27You%20have%20been%20hacked%21%27%29%3C%2Fscript%3E
```

Here the malicious JavaScript is the value of `query`. The attacker wants the server to put it into the response HTML so it runs in the victim's browser. Since the victim has to open a specific URL, attackers often use phishing or other social engineering to get them to click it.

**Example**

Here's what can happen when the server uses input without handling it safely:

```jsx
const http = require('http');
const url = require('url');

http.createServer((req, res) => {
  const queryObject = url.parse(req.url, true).query;
  res.writeHead(200, { 'Content-Type': 'text/html' });
  // Write the user input straight into the response
  res.end(`<html><body>Search result: ${queryObject.query}</body></html>`);
}).listen(8080);
```

The server inserts the input directly into the HTML. If the victim visits the attacker's URL, the browser runs the injected script and displays an alert that says “You have been hacked!”

### **Stored XSS** {#儲存型-xssstored-xss}

In stored XSS, the attacker gets a script stored on the server. Other users then run it when they view the affected content. This often happens on sites with message boards, comments, or other features that persist user input.

**How the script gets in and runs**

The attacker can submit malicious content to the server, for example by entering this in a comment field:

```html
<script>alert('Your account is compromised!')</script>
```

If the server doesn't handle the input safely, the script can be stored in the database and executed when other users view the comment.

**Example**

This server stores user input and inserts it directly into the HTML when it displays the comments:

```jsx
const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));

let comments = []; // Use an array as a simple store for this example

app.post('/comment', (req, res) => {
  comments.push(req.body.comment); // Store the user’s comment
  res.send('Comment added successfully!');
});

app.get('/comments', (req, res) => {
  let commentsHtml = comments.map(comment => `<div>${comment}</div>`).join('');
  res.send(`<html><body>${commentsHtml}</body></html>`);
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

An attacker can submit a comment containing JavaScript to `/comment`, such as `<script>alert('Your account is compromised!')</script>`. The script then runs in the browser of anyone who visits `/comments`.

### **DOM-based XSS** {#dom-型-xssdom-based-xss}

DOM-based XSS happens when client-side JavaScript updates the DOM in an unsafe way. In this case, the malicious content can reach the page and run entirely in the victim's browser, without the server having to process it.

**How the script gets in and runs**

The attacker exploits vulnerable JavaScript in the page. The code might read input from the URL, a cookie, or local storage, then use that data to update the DOM without handling it safely.

To reproduce the example, save the HTML below as `demo.html`, serve it locally on port `8000`, and open this URL:

```
http://localhost:8000/demo.html#%3Cimg%20src%3Dx%20onerror%3D%22alert%28%27Hacked%20via%20DOM%21%27%29%22%3E
```

The URL carries a malicious HTML fragment intended to reach the page through unsafe JavaScript.

**Example**

Suppose the page contains this HTML and JavaScript:

```html
<!DOCTYPE html>
<html>
<head>
  <title>DOM XSS Example</title>
</head>
<body>
  <h1>Welcome to our site!</h1>
  <p id="output"></p>
  <script>
    // Read the URL fragment and decode its percent escapes
    const hashContent = decodeURIComponent(location.hash.slice(1));
    // Insert the raw input into the DOM without filtering or escaping it
    document.getElementById('output').innerHTML = hashContent;
  </script>
</body>
</html>
```

Reading `location.hash` doesn't undo percent encoding. This deliberately vulnerable example uses `decodeURIComponent()` to recover the HTML, then hands it straight to `innerHTML`. The browser creates an `<img>` element, and when the image fails to load, its `onerror` handler shows the “Hacked via DOM!” alert.

## **How do you defend against XSS?** {#如何防範-xss-攻擊}

[**Huli's post on XSS attacks and defenses**](https://blog.huli.tw/2021/06/19/xss-attack-and-defense/) breaks the problem into three layers:

1. How do we keep an attacker from getting code into the site?
2. If some code does get in, how do we keep it from running?
3. If an attacker can already run arbitrary code on the site, how do we limit the damage?

Let's look at what you can do at each layer.

### **Layer 1: Prevent malicious code from getting in** {#第一關阻止惡意程式碼的植入}

- **Input validation**

    Validate everything that comes from the user so you accept only the formats you expect. For text, you might limit the length or the kinds of characters allowed. This cuts down on invalid input. You still need to escape output for the context where you use it, because a value that passes validation can be unsafe in a different context.

    **Example**

    For a comment feature, you could use a regular expression to check for disallowed characters:

    ```jsx
    function validateInput(input) {
      // Allow letters, numbers, and spaces
      const regex = /^[a-zA-Z0-9 ]*$/;
      if (!regex.test(input)) {
        throw new Error('Invalid input, only letters and numbers are allowed.');
      }
    }
    
    try {
      validateInput('<script>alert("XSS")</script>'); // Throws an error
    } catch (e) {
      console.error(e.message);
    }
    ```

    In this example, any input containing `<` or `>` is rejected, so an attacker can't submit HTML or JavaScript markup through this field.

- **Output escaping**

    When you put user input into an HTML page, escape it appropriately so the browser displays it as text instead of interpreting it as HTML or JavaScript.

    **Example**

    Here's a small JavaScript example of escaping text for HTML output:

    ```jsx
    function escapeHTML(unsafeString) {
      return unsafeString
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }
    
    const userInput = '<script>alert("XSS")</script>';
    document.getElementById('output').innerHTML = escapeHTML(userInput); // Render safely as text
    ```

    `escapeHTML` replaces the special characters with HTML entities so the browser renders them as text.

### **Layer 2: Keep injected code from running** {#第二關限制惡意程式碼的執行}

Even if an attacker gets a script into the page, there are still ways to keep it from running. A common one is a **Content Security Policy (CSP)**.

A CSP tells the browser which sources it can load content from and which scripts it's allowed to run. You can set it in an HTTP header or a `<meta>` tag. Here are a couple of examples.

> In Node.js, the `helmet` package makes it easier to set a CSP.

- **Block inline JavaScript**

    An XSS attack might put JavaScript directly in the HTML, such as `<script>alert('XSS')</script>`, or in an inline event handler such as `<img src="x" onerror="alert('Hacked!')">`. That code would run in the context of your own site. You can configure the CSP to block inline scripts so the browser refuses to run them even if an attacker gets them into the page.

    ```jsx
    const express = require('express');
    const helmet = require('helmet');
    
    const app = express();
    
    // Configure the CSP with Helmet
    app.use(
      helmet.contentSecurityPolicy({
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"], // Allow same-origin scripts and block inline scripts
          scriptSrcAttr: ["'none'"], // Block inline handlers such as onerror
        },
      })
    );
    
    app.get('/', (req, res) => {
      res.send('<h1>Hello World! This site is protected by CSP.</h1>');
    });
    
    app.listen(3000, () => {
      console.log('Server running on port 3000');
    });
    ```

- **Block untrusted external JavaScript**

    An attacker might try to load a JavaScript file from another site using something like `<script src="http://malicious-site.com/malicious.js"></script>`. Without a CSP, the browser could load and run it. A CSP can restrict script sources to origins you trust, blocking code from other sites.

    ```jsx
    const express = require('express');
    const helmet = require('helmet');
    
    const app = express();
    
    // Configure the CSP with Helmet
    app.use(
      helmet.contentSecurityPolicy({
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"], // Allow scripts from this origin only
        },
      })
    );
    
    app.get('/', (req, res) => {
      res.send('<h1>Hello World! This site is protected by CSP.</h1>');
    });
    
    app.listen(3000, () => {
      console.log('Server running on port 3000');
    });
    ```

### **Layer 3: Limit the damage** {#第三關降低攻擊的影響}

Assume the attacker can already run arbitrary code on the site. At that point, the goal is to limit what the attack can do.

- **Limit what users can do**

    Check permissions on the server for every sensitive action. That limits an attacker to the victim’s existing permissions. For especially sensitive actions, you can require additional verification. An XSS payload running on your origin can usually read any CSRF token the page can access and send requests as the user. Keep CSRF tokens for cross-site request forgery protection and use the other layers here to address XSS.

- **Keep sensitive data out of reach of frontend JavaScript**

    If your app uses cookies for sessions, set `HttpOnly` on the server after a successful sign-in. Here, `sessionId` is a session ID the server has already issued and will validate on subsequent requests.

    ```js
    res.cookie('session', sessionId, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
    });
    ```

    `HttpOnly` keeps JavaScript from reading the cookie directly, and `Secure` restricts it to HTTPS. The browser still attaches the cookie to eligible requests, so a script running on the page may still be able to act as the signed-in user. Check the session and permissions on each request.

## **Reference** {#reference}

- [**OWASP: Cross-Site Scripting Prevention**](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [**ExplainThis: What is XSS and how do you defend against it?**](https://www.explainthis.io/zh-hant/swe/what-is-xss)
- [**A closer look at XSS attacks and defenses**](https://blog.huli.tw/2021/06/19/xss-attack-and-defense/)
