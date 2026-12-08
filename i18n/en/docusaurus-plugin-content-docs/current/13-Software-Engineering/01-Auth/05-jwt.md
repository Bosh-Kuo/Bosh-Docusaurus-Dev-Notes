---
title: "A Guide to JWTs: Structure, Workflow, and Trade-offs"
sidebar_label: "JWT"
description: How JSON Web Tokens are structured, how they fit into authentication and authorization, and what to consider before using them.
last_update:
  date: 2024-10-14
keywords: [JSON Web Token, JWT, Authentication, Authorization, Stateless, Self-contained, Session, HMAC SHA256, RSA]
tags: [Web]
---

## **Authentication vs. authorization** {#身份驗證-authentication-vs-授權-authorization}

### **What is authentication?** {#什麼是身份驗證authentication}

**Authentication** means verifying that a user is who they claim to be. It's the first step in securing a system because users need to prove their identity before they can get in and carry out the actions available to them.

Common authentication methods include:

- **Username and password**. Users enter their credentials to prove their identity.
- **Multifactor authentication (MFA)**. In addition to a username and password, the user completes another verification step, such as entering a one-time password (OTP) or scanning a fingerprint.

### **What is authorization?** {#什麼是授權authorization}

**Authorization** determines what an authenticated user can do and which resources they can access. It's how a system checks whether a user has permission to use a particular feature or read a particular piece of data.

Here are a few examples:

- **API access**. Can this user call a particular API endpoint?
- **Admin actions**. Can they change system settings?
- **File access**. Can they open certain files or view specific data?

### **How authentication and authorization fit together** {#身份驗證與授權的差異與關聯}

Authentication and authorization serve different purposes, but they usually happen in sequence. First the system verifies the user's identity, then it decides what that user is allowed to access.

Imagine you're a student going into your school library. You show your student ID to prove that you attend the school. That's **authentication**. The librarian then checks which books you're allowed to borrow based on your status. That's **authorization**.

> Authentication tells the system who you are. Authorization tells it what you can do.

In a web app, you might sign in with a username and password, and the system would then use your role to determine which features or data you can access. That way, sensitive resources like personal information or system settings are available only to people whose identity and permissions have been verified.

<br/>

## **What is a JWT?** {#什麼是-jwt}

### **JWT defined** {#jwt-的定義}

**JWT** stands for **JSON Web Token**. It’s a standard for passing claims between systems ([RFC 7519](https://datatracker.ietf.org/doc/html/rfc7519)), often used in authentication and authorization. A JWT can use JWS for integrity, JWE for encryption, or both. This article focuses on the common JWS form. JWS can use HMAC to produce a message authentication code (MAC), or an algorithm such as RSA or ECDSA to produce a digital signature.

:::tip
Two advantages of JWTs are that they can be **stateless** and **self-contained**.

- **Stateless** means the server doesn't keep session information about the user or client.
- **Self-contained** means the JWT carries all the information it needs.

The client sends the authentication information in the JWT with each request. The server can read and verify the token to establish the user's identity without looking it up in a database or another external system.
:::

### **Where JWTs are useful** {#jwt-的應用場景}

JWTs come up in all sorts of authentication and authorization flows. Here are a few common uses:

1. **Authorization**. After signing in, the user sends a JWT with each request. The server checks the JWT to verify who the user is and decide whether to grant access to the requested resource. JWTs are compact and can be used across domains, which makes them a good fit for **single sign-on (SSO)**. Users sign in once and can access the other applications that participate in the same sign-in flow.
2. **Information exchange**. Two parties can also use JWTs to exchange information securely. The signature lets the recipient check that the message came from a legitimate sender and that the contents haven't changed. This is useful when you need to verify both the source and the integrity of the data.
3. **API authentication**. In a microservice architecture, services often need to talk to one another and verify that requests come from an authorized source. A JWT can serve as the credential for each request. That gives each service a common way to verify the user's identity and simplifies the overall authentication flow.

<br/>

## **The structure of a JWT** {#jwt-的結構解析}

The compact JWS form covered here has three parts: the **header**, **payload**, and **signature**. Dots (`.`) separate them, giving you a string that looks like `xxxx.yyyy.zzzz`. Let’s look at each part.

### **Header** {#header}

The header is the first part of the JWT. It carries basic information about the token, usually in two fields:

- **Type (`typ`)** identifies the type of token, typically `"JWT"`. A system can use this field to recognize a JWT and decode and handle it appropriately.
- **Algorithm (`alg`)** identifies how the token's integrity is protected, for example with `HS256` (HMAC with SHA-256) or `RS256` (RSA signatures with SHA-256). Configure the verifier to accept only the algorithms your application expects, then check the token header against that configuration.

    :::tip

    With HMAC and SHA-256, the same secret creates and verifies the MAC. Anyone who can verify a token with that secret can also issue one. RSA uses a private key to sign and a public key to verify, which lets other services check tokens without giving them the power to issue them.

    :::

The header is usually a small JSON object:

```json
{
  "typ": "JWT",
  "alg": "HS256"
}
```

The header is Base64URL encoded to form the first part of the JWT.

### **Payload** {#payload}

The payload is the second part of the JWT. The information it carries is known as **claims**. Claims are the core of the token and can include a user ID, role, permissions, or other data an application needs to make authorization decisions.

There are three kinds of claims:

- **Registered claims** are standard fields for describing the token. Examples include:
    - `iss` (issuer) identifies who issued the token.
    - `sub` (subject) identifies the subject of the token, often a user ID.
    - `aud` (audience) identifies the intended recipients.
    - `exp` (expiration time) gives the time after which the token is no longer valid.
    - `nbf` (not before) gives the earliest time the token is valid.
    - `iat` (issued at) gives the time the token was issued.
    - `jti` (JWT ID) uniquely identifies a token. A server can use it to detect replays if it tracks which IDs have already been used.
- **Public claims** can be defined as needed, but their names should avoid collisions with registered claims in the [IANA JSON Web Token registry](https://www.iana.org/assignments/jwt/jwt.xhtml). You can apply to register a public claim and have it reviewed, though this isn't something you tend to do in day-to-day development.
- **Private claims** are custom fields that applications agree to share. They're often used for internal data, such as a user's account or role. Keep sensitive data out of these fields because anyone who can decode the payload can read them.

Here's a typical payload:

```json
{
  "sub": "1234567890",
  "name": "John Doe",
  "admin": true
}
```

The payload is also Base64URL encoded and forms the second part of the JWT. Encoding doesn't hide the data. Anyone who gets a copy of the token can decode the payload, so don't put sensitive information directly into it. If you need to send sensitive data, use encryption to protect it.

### **Signature** {#signature}

The signature is the third part of the JWT. It lets the recipient check the token's integrity and detect changes made in transit.

With HMAC and SHA-256, join the encoded header and payload with a dot, then use the shared secret to produce a MAC:

```jsx
HMACSHA256(
  base64UrlEncode(header) + "." +
  base64UrlEncode(payload),
  secret
)
```

The verifier can recompute the MAC with the same secret to check for changes. With RSA or ECDSA, the issuer signs with its private key and the verifier uses the matching public key.

The MAC or digital signature is Base64URL encoded as the third part of the JWT. The verifier checks it using a key from a trusted issuer. That lets different services verify tokens without asking the issuer on every request.

<br/>

## **How JWTs work** {#jwt-的工作原理}

### **The authentication and authorization flow** {#jwt-的驗證授權工作流程}

A JWT flow involves three parties with different jobs: the client, the authentication server (identity provider), and the application server. Here's what the basic flow looks like:

```mermaid
stateDiagram-v2
    state "Client" as Client {
        state "Not authenticated" as Unauthenticated
        state "Send sign-in request" as SendLogin
        state "Receive JWT" as ReceiveJWT
        state "Authenticated" as Authenticated
        state "Send API request" as SendAPI
        state "Send refresh request" as SendRefresh
        [*] --> Unauthenticated
        Unauthenticated --> SendLogin : Enter username and password
        SendLogin --> ReceiveJWT
        ReceiveJWT --> Authenticated : Store JWT
        Authenticated --> SendAPI : Include JWT
        Authenticated --> SendRefresh : JWT is about to expire
        SendRefresh --> ReceiveJWT
        Authenticated --> Unauthenticated : JWT expired and cannot be refreshed
        Authenticated --> [*] : Sign out
    }

    state "Application server" as AppServer {
        state "Receive API request" as ReceiveAPI
        state "Verify JWT" as VerifyJWT
        state "Handle request" as HandleRequest
        state "Return resource" as ReturnResource
        state "Return 401" as Return401
        ReceiveAPI --> VerifyJWT
        VerifyJWT --> HandleRequest : JWT is valid
        HandleRequest --> ReturnResource
        VerifyJWT --> Return401 : JWT is invalid or expired
    }

    state "Authentication server" as AuthServer {
        state "Handle sign-in request" as Login {
            state "Receive sign-in request" as ReceiveLogin
            state "Verify credentials" as VerifyCredentials
            state "Generate JWT" as GenerateJWT
            state "Return new JWT" as ReturnJWT
            state "Return error" as ReturnError
            ReceiveLogin --> VerifyCredentials
            VerifyCredentials --> GenerateJWT : Credentials are valid
            GenerateJWT --> ReturnJWT
            VerifyCredentials --> ReturnError : Credential check failed
        }

        state "Handle refresh request" as Refresh {
            state "Receive refresh request" as ReceiveRefresh
            state "Verify refresh token" as VerifyRefresh
            state "Generate new JWT" as GenerateNewJWT
            ReceiveRefresh --> VerifyRefresh
            VerifyRefresh --> GenerateNewJWT : Refresh token is valid
            VerifyRefresh --> ReturnError : Refresh token is invalid
        }
    }

    Client --> AuthServer : Send sign-in request
    Client --> AuthServer : Send refresh request
    AuthServer --> Client : Return JWT or error
    Client --> AppServer : Send API request
    AppServer --> Client : Return resource or 401
```

### **Generating and issuing a JWT** {#jwt-的生成與簽發}

This flow uses an asymmetric signature. Once the user signs in, the authentication server puts the identity and permission claims into a JWT, signs it with its **private key**, and returns it to the client. The client can include the token in later requests without signing in again each time.

### **How the client uses a JWT** {#用戶如何使用-jwt}

The client includes the JWT with each subsequent request so the application server can verify the user's identity. A common way to send it is in the HTTP `Authorization` header:

```
Authorization: Bearer <token>
```

If browser JavaScript sets the `Authorization` header, consider where it can read the token from. A token in `localStorage`, for example, is exposed to same-origin XSS. Another option is an `HttpOnly` cookie. The browser attaches the cookie to eligible requests, and the server reads the token from it. With cookie-based authentication, account for CSRF as well.

### **How the server verifies a JWT** {#伺服器如何驗證-jwt}

When the application server receives a request, it extracts the JWT and checks it:

1. **Verify the algorithm and signature.** Accept only algorithms the server is configured to use, and verify the signature with a trusted issuer’s public key. With HMAC, verify the MAC with the shared secret.
2. **Validate the claims.** Check the expected issuer (`iss`), audience (`aud`), expiration (`exp`), and not-before time (`nbf`) as required by your application. For example, reject a token issued for another API even if its signature is valid. Once the token passes validation, check whether the user is allowed to perform the requested action.

In this flow, the JWT carries the identity and authorization information the application server needs, so the server can check the request without looking up a session in Redis. That simplifies state management and reduces the work the backend has to do for each request.

### **Handling JWT expiration** {#jwt-過期處理}

JWTs typically include an `exp` claim that tells you when the token expires. Limiting how long a token stays valid improves security.

- **Refreshing on the client.** The client should get a new JWT before the old one expires, usually by using a **refresh token**. A refresh token lives longer and can be exchanged for a new, short-lived JWT.
- **Checking expiration on the server.** The server checks the `exp` claim when it validates a JWT. If the token has expired, it rejects the request and the user needs to sign in again or use a refresh token to obtain a new JWT.

<br/>

## **The pros and cons of JWTs** {#jwt-的優缺點分析}

### **Advantages** {#jwt-的優點}

1. **Statelessness and scalability**

    The server doesn't need to store session data. Each request can be verified independently of any server-side session record. That makes it easier to scale out, especially in distributed and microservice architectures. As the number of users grows, you can add more server nodes without having to synchronize sessions across them.

2. **Support across domains and services**

    JWTs can travel between services or domains, which is useful for authentication in a microservice architecture. Since a token carries its own claims, services can share authentication information without querying the authentication server each time. This cuts down on repeated authentication work when a request spans multiple systems or domains.

3. **Performance**

    The application can decode the token and verify it without a database lookup for every request. That's less I/O for the backend, especially when many requests arrive at once. Taking that lookup out of the authentication path can shorten the wait for users.

4. **Works well on mobile**

    JWTs don't depend on cookies. A client can send them in an HTTP header, which suits environments where cookies aren't available, such as native mobile apps or certain API clients.

5. **A standard with broad tooling support**

    JWT is standardized in RFC 7519 and has off-the-shelf tools and libraries in almost every mainstream programming language. You can integrate it into an existing system without implementing it from scratch. Having a common standard also makes it easier for teams to communicate and maintain their systems.

### **Drawbacks** {#jwt-的缺點}

1. **Hard to revoke**

    Statelessness makes revocation difficult. Once issued, a JWT can remain valid until it expires, even if the user signs out or their permissions change. If you need to revoke an issued token, you'll need another mechanism, such as a denylist of invalid tokens. That adds implementation and operational work.

2. **Security risks**

    JWT security depends on how well you protect the signing keys. If a key leaks, tokens signed with it can no longer be trusted. Token exposure is another concern. An attacker who exploits an XSS vulnerability may be able to inject a script and capture a token. Protect the keys and limit where tokens are exposed.

3. **Larger tokens**

    JWTs are generally larger than traditional session IDs because they carry extra data. Every request has to send that larger token, adding overhead that can be noticeable on slow networks or mobile devices.

4. **Key management**

    Managing and rotating signing keys in a distributed system can be tricky. The services that rely on those keys need to pick up the update, which adds operational work in larger deployments. Sharing keys across servers can also introduce security risks, so a reliable way to manage them matters.

5. **Limited flexibility**

    A JWT's contents are fixed once it's issued. If a user's permissions change, the issued token won't reflect the change. The user needs a new token. That's a limitation to account for when designing an application where permissions change frequently.

<br/>

## **Reference** {#reference}

- [**RFC 8725: JSON Web Token Best Current Practices**](https://www.rfc-editor.org/rfc/rfc8725.html)
- [**Introduction to JSON Web Tokens**](https://jwt.io/introduction)
- [**How does JWT work?**](https://www.explainthis.io/zh-hant/swe/jwt)
- [**JWT (JSON Web Token): How it works**](https://medium.com/%E4%BC%81%E9%B5%9D%E4%B9%9F%E6%87%82%E7%A8%8B%E5%BC%8F%E8%A8%AD%E8%A8%88/jwt-json-web-token-%E5%8E%9F%E7%90%86%E4%BB%8B%E7%B4%B9-74abfafad7ba)
- [**Understanding JWT sign-in**](https://jinewen.medium.com/%E7%90%86%E8%A7%A3jwt%E7%99%BB%E5%85%A5%E6%A9%9F%E5%88%B6-a5f0dcc6ad97)
- [**Who's knocking at my window? What is a JWT?**](https://5xcampus.com/posts/what-is-jwt.html?srsltid=AfmBOop3V0cyKV8h4bvvZ3RO3vqzNiGwLTwfVeiaATxDxD7S0-CdcuT7)
