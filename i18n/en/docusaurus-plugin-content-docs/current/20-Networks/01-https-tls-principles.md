---
title: "HTTPS and TLS, Illustrated: From Encryption to the Handshake"
sidebar_label: "HTTPS & TLS"
description: See how HTTPS protects HTTP traffic, what symmetric and public-key cryptography each do, and how certificates, CA signatures, and the TLS handshake fit together.
last_update:
  date: 2026-03-10
keywords:
  [
    "Networks",
    "HTTPS",
    "HTTP",
    "SSL",
    "TLS",
    "Cryptography",
    "Symmetric Encryption",
    "Asymmetric Encryption",
    "Certificate",
    "CA",
    "Network Protocols",
    "Handshake",
  ]
tags: [Networks]
---

## **Introduction** {#前言}

Think of the internet as a giant postal service. Before HTTPS, sending data over **HTTP (Hypertext Transfer Protocol)** was like mailing a postcard. Fill out a form with your personal details or the account number for a bank transfer, hit Send, and there it all is on the back of the card. Your ISP, someone with access to a router along the way, or even an attacker on the same café Wi-Fi might be able to read it. Worse, someone could pull out an eraser, replace the account number with their own, and send the card on its way. The recipient would be none the wiser.

**HTTPS (Hypertext Transfer Protocol Secure)** wraps HTTP in a secure connection to protect against eavesdropping and tampering. I'll start with that postcard and put HTTPS's protections together one piece at a time.

<br/>

## **SSL/TLS: Wrapping the Connection in Encryption** {#ssltls為通訊披上加密外衣}

The most visible difference between HTTP and HTTPS is that HTTPS encrypts the connection. **TLS** sits around the HTTP messages like a protective shell. It handles encryption on the way out and decryption on the way in.

![HTTP vs. HTTPS](@site/docs/20-Networks/assets/http-vs-https.svg#en)

### **What's the Difference Between SSL and TLS?** {#ssl-與-tls-的區別}

You hear SSL and TLS used interchangeably all the time. They're different protocols, but there's a reason the names get mixed up. One grew out of the other.

- **SSL (Secure Sockets Layer)** was developed by [Netscape](https://zh.wikipedia.org/zh-tw/%E7%BD%91%E6%99%AF) in the 1990s. SSL 3.0 is obsolete and has serious security flaws.
- **TLS (Transport Layer Security)** grew out of SSL 3.0 when the [IETF (Internet Engineering Task Force)](https://zh.wikipedia.org/zh-tw/%E4%BA%92%E8%81%AF%E7%B6%B2%E5%B7%A5%E7%A8%8B%E4%BB%BB%E5%8B%99%E7%B5%84) standardized and revised the protocol. TLS 1.2 and TLS 1.3 are the versions you'll encounter on the modern web.

:::info Why people still say “SSL certificate”
The SSL name stuck. People still routinely say “SSL certificate” or “SSL/TLS certificate” when they mean the certificate a server presents over TLS.
:::

### **What TLS Does** {#tls-的作用}

![Three security properties provided by TLS](@site/docs/20-Networks/assets/tls-cia-triad.svg#en)

TLS protects traffic over an open network in three ways.

1. **Confidentiality.** Encryption turns readable data into ciphertext. An attacker who intercepts it can't read the contents without the keys.
2. **Authentication.** The client can verify that it's talking to the server for the hostname it requested. When you connect to Google, you want to know that the other end can actually prove it's entitled to serve that name.
3. **Integrity.** Encryption alone doesn't stop someone from modifying the data. TLS authenticates each record, using authenticated encryption in modern cipher suites or a separate message authentication code (MAC) in older ones. If someone changes the account number in transit, the receiving side detects the tampering.

### **Where TLS Fits in the OSI Model** {#tls-在-osi-模型的位置}

So where does that protective shell fit in the OSI model? For HTTP/1.1 or HTTP/2 over TCP, HTTP is at the application layer (layer 7), TCP is at the transport layer (layer 4), and TLS sits between them. If we borrow the OSI model to make sense of it, encryption and decryption look like presentation-layer work (layer 6), while the handshake and connection state overlap with the session layer (layer 5).

A browser hands an HTTP request to TLS, which packages and protects it before handing it down to TCP. The receiving side works through the layers in reverse. I like this design because HTTP itself can leave the encryption to the layer below. HTTP/3 takes a different path. It uses QUIC, which runs over UDP and integrates TLS 1.3.

![TLS between HTTP and TCP in the OSI model](@site/docs/20-Networks/assets/tls-in-osi-model.svg#en)

<br/>

## **Building Up from HTTP to HTTPS** {#從-http-演進到-https-的過程}

Now that we know where TLS sits, let's go back to the postcard. Each time we solve one problem, another comes into view.

### **Symmetric Encryption: One Safe, One Key** {#對稱加密同一個保險箱同一把鑰匙}

The obvious way to keep someone from reading the postcard is to put it in a safe.

- **How it works.** Encryption and decryption use **the same key**. I use it to lock the message (turn plaintext into ciphertext), and you need an identical copy to unlock it. **AES** is a widely used symmetric cipher.
- **Why it's useful.** Symmetric encryption is fast enough for large amounts of data, like high-resolution video or a big file download.
- **Where it falls down.** How do I get the key to you in the first place? If I send it over the same open network and someone intercepts it, they can open every safe we send using that key. That's the **key distribution problem**.

![Symmetric encryption sequence](@site/docs/20-Networks/assets/symmetric-encryption-sequence.svg#en)

### **Asymmetric Encryption: Lock with the Public Key, Unlock with the Private Key** {#非對稱加密公鑰加密私鑰解密}

Public-key cryptography gives us two keys that come as a pair. One is **public** and the other is **private**. RSA is an example that supports public-key encryption. Other public-key techniques, including elliptic-curve schemes, can be used for key agreement or signatures.

- **Public key.** Imagine a piggy bank slot that anyone can drop something into, or an open padlock that anyone can snap shut. In the encryption example, you can hand out the public key as freely as you like. It lets people lock messages for you.
- **Private key.** This is the key that opens the bottom of the piggy bank. The server keeps it to itself.
- **How it works.** The server sends the client its public key (the open padlock). The client puts its secret in a box, snaps the lock shut, and sends the box back. An attacker can intercept the box, but only the server with the matching private key can open it.
- **The trade-off.** Public-key operations cost more than symmetric ones and work with limited amounts of data. You wouldn't use them to encrypt an entire page full of images and text.

![Public-key encryption sequence](@site/docs/20-Networks/assets/asymmetric-encryption-sequence.svg#en)

### **Combining the Two: Establish Keys, Then Encrypt the Data** {#https-的雙劍合璧先用非對稱加密交換鑰匙再用對稱加密加密資料}

Symmetric encryption is fast, but we need a way to establish the keys. Public-key cryptography can help with that first step. Combining the two gives us **hybrid encryption**. Here's how it works in the classic **TLS 1.2 RSA key exchange**.

1. **Use the public key to send secret material.** The server sends the browser its public key. The browser generates a fresh **premaster secret** locally, locks it with that public key, and sends it back.
2. **Recover it with the private key.** The server opens the box using its private key and gets the premaster secret.
3. **Switch to symmetric encryption.** Both sides independently derive the **master secret** and then the **session keys**. Each side can now use its own write key to send HTTP data and the other side's write key to read what comes back.

![Hybrid encryption in the TLS 1.2 RSA example](@site/docs/20-Networks/assets/hybrid-encryption-sequence.svg#en)

:::info Premaster secret, master secret, and session keys
The browser doesn't send a finished encryption key. In this TLS 1.2 example, the key material goes through three stages.

1. **Premaster secret.** This is the raw material the client generates locally and sends encrypted with the server's public key.
2. **Master secret.** Each side feeds the premaster secret and both random values exchanged in the hello messages into the TLS pseudorandom function. The result is a 48-byte master secret.
3. **Session keys.** Both sides use the master secret to derive the client and server write keys. The cipher suite determines what else is derived, such as separate MAC keys or initialization vectors.

The thing sent under RSA encryption in the diagram is the **premaster secret**. The keys that protect traffic are derived independently on both sides.
:::

### **Man-in-the-Middle Attacks (MitM)** {#中間人攻擊man-in-the-middle-mitm}

So far the setup sounds airtight. But go back to step one. **How does the client know that the public key it received really belongs to the server?**

That's the opening for a **man-in-the-middle attack**. The attacker pretends to be the server when talking to the client and the client when talking to the server.

![Man-in-the-middle attack on an unauthenticated key exchange](@site/docs/20-Networks/assets/mitm-attack-sequence.svg#en)

Imagine an attacker in the middle of our RSA example, before we've added any way to authenticate the key.

1. **Intercept the real key.** The attacker takes the server's public key, generates a key pair of their own, and sends their own public key to the browser in its place.
2. **Get premaster secret A.** The browser, none the wiser, encrypts `Premaster Secret A` with the attacker's key. The attacker can decrypt it with their own private key and derive the session keys for the browser-facing connection.
3. **Send a different premaster secret B.** The attacker generates `Premaster Secret B`, encrypts it with the real server's public key, and sends it to the server as if they were the client. The two derive a separate set of session keys for the server-facing connection.

The client and server each think they're talking directly to the other. Meanwhile the attacker can decrypt the client's messages, read or change them, then re-encrypt them for the server. **The missing piece is a way to prove whose public key it is.**

<br/>

## **Certificates: How HTTPS Authenticates the Server** {#ca-憑證打破中間人攻擊的信任機制}

To close that gap, the web relies on trusted third parties called **certificate authorities (CAs)**. That gives HTTPS the missing piece of the puzzle: a way to verify who the public key belongs to.

### **What a Certificate Does** {#憑證的作用解決伺服器公鑰的信任問題}

The browser receives a **digital certificate** issued by a CA. Think of it as a signed ID card that ties the server's public key to a name. The browser checks that the certificate chains to a CA it trusts and covers the requested hostname. During the handshake, the server also has to prove it holds the corresponding private key.

![How a browser verifies a server certificate before the RSA key exchange](@site/docs/20-Networks/assets/certificate-trust-sequence.svg#en)

### **How Do We Know a CA Issued the Certificate?** {#ca-憑證的信任問題如何相信憑證是由-ca-發的}

What if the attacker makes a fake ID card and sends that instead? That's where **digital signatures** come in.

![How a CA signs a certificate](@site/docs/20-Networks/assets/ca-signature-concept.svg#en)

Imagine a messenger closing an envelope with hot wax and stamping it with the king's seal. If someone opens the letter and swaps the public key inside, the original seal no longer checks out. The CA holds the digital equivalent of the stamp: its signing key. A valid signature tells you that the CA signed those exact contents, provided you already have the right public key to check it.

### **What's Inside a Certificate?** {#ca-憑證上有什麼內容}

Certificates on the web follow the **X.509** format. Here are the fields to look for.

- **Version and serial number.** The X.509 format version and the identifier assigned by the issuer.
- **Signature algorithm.** The algorithm the CA used to sign the certificate, such as `sha256WithRSAEncryption`.
- **Issuer.** The name of the CA that issued the certificate, such as one operated by DigiCert or Let's Encrypt.
- **Validity.** The dates the certificate is valid from and until.
- **Subject and Subject Alternative Name (SAN).** The subject identifies the entity to which the certificate was issued. For HTTPS, the DNS names the browser checks, like `www.google.com`, are in the SAN extension.
- **Subject Public Key Info.** This is the part we came for: the subject's public key and its algorithm.
- **Digital signature.** The king's seal at the end of the certificate. It covers the contents of the signed part.

### **How Is a Certificate Signed and Verified?** {#ca-憑證上的數位簽章是怎麼被簽出來的又是如何被驗證的}

**Signing, on the CA side.**

1. With an algorithm such as RSA with SHA-256, the CA takes the part of the certificate to be signed (`TBSCertificate`), including the public key and names, and hashes it. This reduces the contents to a fixed-size fingerprint. Change even one character and the fingerprint will almost certainly look completely different.
2. The CA uses its private key and the signature algorithm to sign the contents. In the RSA example, the algorithm encodes the digest and applies the RSA signing operation. The CA attaches the resulting signature to the certificate.

**Verification, on the browser side.**

1. The browser takes the signed contents and recomputes the fingerprint according to the signature algorithm.
2. It checks the signature using the issuer's public key. In the RSA example, the verification algorithm checks that the signed encoding matches the fingerprint it just computed.
3. If the signature verifies, the signed contents match what the issuer signed. The browser still has to establish that it trusts the issuer and that the certificate is valid for this connection.

:::info Public and private keys, two different jobs
By this point you might be wondering why public and private keys show up in both places. As the instructor from Tech Egg put it, you can drink a Coke or use it to flush a toilet. The same idea can have very different uses. Look at what the keys do in each case.

- **For confidentiality,** the sender encrypts with the recipient's public key, and the recipient decrypts with their private key.
- **For a signature,** the signer signs with their private key, and anyone with the matching public key can verify the signature. Signing and verification use their own algorithms and encodings.
:::

### **Why Can't an Attacker Forge a Certificate?** {#為什麼中間人沒辦法偽造-ca-憑證}

Say someone intercepts a certificate and quietly replaces the server's public key with their own. What happens?

![Certificate signature verification fails after an attacker swaps the public key](@site/docs/20-Networks/assets/mitm-fake-certificate.svg#en)

- The contents have changed, so the browser computes a different fingerprint.
- The original signature still covers the original contents. Verification fails against the modified ones.
- The browser rejects the certificate and may show a warning such as “Your connection is not private.”

What if the attacker replaces the signature, too? Without the CA's private key they can't produce a signature the browser will accept under the issuer's public key. This is what stops the key substitution we walked through earlier.

### **Where Does the Client Get the CA's Public Key?** {#不過-client-是如何拿到-ca-的公鑰的呢}

We're down to one last question. Where does my browser get the CA's public key, and how does it know the attacker didn't hand it that key too?

Operating systems and browsers ship with **root certificate stores**. These are lists of trusted root certificates, each carrying a public key. Which list you use depends on the platform, browser, and local configuration. By trusting the software and its root store, you inherit its choices about which roots to trust.

### **The Chain of Trust** {#信任鏈-trust-chain}

A **root CA** has a lot riding on its private key. Root keys are commonly kept offline. Having every website ask a root CA to sign its certificate directly would mean using that key more often and exposing it to more risk.

Instead, a **certificate chain** lets a root delegate signing authority.

1. The **root CA** signs a certificate for an intermediate CA.
2. The **intermediate CA** can issue server certificates, subject to the constraints in its own certificate. There may be more than one intermediate in a chain.

![A server certificate chains to a trusted root through an intermediate CA](@site/docs/20-Networks/assets/trust-chain.svg#en)

When you connect to a website, the server normally sends its certificate along with the intermediate certificates needed to build a chain. The root is generally already in the browser's or system's trust store.

Your computer peels back the layers like an onion. It uses the intermediate's public key to verify the server certificate, then uses the next issuer's public key to verify the intermediate, and so on. The chain has to reach a root the client already trusts, and the certificates must pass checks such as validity periods and CA constraints.

### **Why Go Through Intermediates?** {#為什麼要有信任鏈為什麼不直接跟根-ca-申請證書}

The chain gives the CA a way to contain damage.

![A certificate chain drawn as a tree, with risk contained by branch](@site/docs/20-Networks/assets/trust-chain-tree.svg#en)

Think of it as a tree. If someone steals an intermediate CA's private key, one branch has broken. That's a serious incident, but the issuer can revoke that intermediate certificate. Certificates under that branch need replacing, while other branches don't automatically lose trust.

If the root key itself is stolen, the problem reaches much farther. Platforms that trust that root need to remove or distrust it, and certificates chaining to it can be affected. That's why you want the root key to stay in the vault while intermediates handle day-to-day signing.

### **Try It: Inspect a Website's Certificate in Your Browser** {#實戰演練從瀏覽器查看網站的-ca-憑證}

Enough theory. Let's look at the certificate of a site you're visiting.

1. Open the site information panel to the left of the address bar and find the website's certificate.
   ![Opening a website's certificate in the browser](https://res.cloudinary.com/djtoo8orh/image/upload/v1773192622/Docusaurus%20Blog/Networks/HTTPS%20and%20TLS/ca-cert_nwgn1w.png)

2. Find **Issuer** in the certificate details to see who issued it.
   ![Finding the issuer in the certificate details](https://res.cloudinary.com/djtoo8orh/image/upload/v1773192621/Docusaurus%20Blog/Networks/HTTPS%20and%20TLS/cert-issuer_d0mdaw.png)

3. On a Mac, use Spotlight to open **Keychain Access** and search for the issuer's common name (CN). In my example, I could find a matching CA certificate. An intermediate may also come from the server as part of the chain.
   ![Finding a CA certificate in macOS Keychain Access](https://res.cloudinary.com/djtoo8orh/image/upload/v1773192622/Docusaurus%20Blog/Networks/HTTPS%20and%20TLS/mac-ca-cert_agfe1u.png)

4. The client uses the issuer certificate's public key to verify the signature on the website's certificate.
   ![Inspecting the certificate's signature](https://res.cloudinary.com/djtoo8orh/image/upload/v1773192622/Docusaurus%20Blog/Networks/HTTPS%20and%20TLS/sign_lveqcb.png)

5. Look for **Subject Alternative Name**. The browser checks that a DNS name in that extension matches the hostname you visited. The subject CN may appear in the certificate viewer too. A domain-validated certificate confirms control of the domain at issuance. It doesn't tell you who runs the site or whether you should trust what it says.
   ![Inspecting the domain name in the browser's certificate viewer](https://res.cloudinary.com/djtoo8orh/image/upload/v1773192621/Docusaurus%20Blog/Networks/HTTPS%20and%20TLS/ca-cert-domain_dvqgb6.png)

<br/>

## **The TLS Handshake** {#tls-交握流程-tls-handshake}

Now we can put all the pieces together. Let's walk through a full **TLS 1.2 handshake with RSA key exchange**. It's a legacy setup, but it makes the ideas easy to follow. Here's what happens between pressing Enter and sending the first HTTP request.

### **1. Open the Connection (TCP Handshake)** {#1-建立連線-tcp-handshake}

First the client and server need a way to talk. That's the **TCP three-way handshake**.

- The client sends `TCP SYN` to open a connection.
- The server replies with `TCP SYN + ACK`.
- The client acknowledges with `TCP ACK`.

Now the connection is open and TLS can start.

### **2. Check the Server's Identity (Certificate Check)** {#2-查驗身分-certificate-check}

Both sides introduce themselves, and the server presents its credentials.

- **`ClientHello`.** The client advertises its TLS version and supported cipher suites and sends a fresh **client random**.
- **`ServerHello`.** The server selects a version and cipher suite both sides support, then sends its own **server random**.
- **`Certificate`.** The server sends its signed certificate containing its public key, plus any intermediate certificates needed for the chain.
- **`ServerHelloDone`.** “That's everything from me. Your turn.”

> Before proceeding, the client validates the certificate chain to a trusted root, including the signatures and dates, and checks that the server certificate covers the requested hostname.

### **3. Establish the Keys (Key Exchange)** {#3-金鑰交換-key-exchange}

Here's where public-key cryptography hands off to symmetric encryption.

- **`ClientKeyExchange`.** The client generates the secret ingredient, the **premaster secret**. It encrypts it with the server's public key from the certificate and sends it over.
- **Behind the scenes.** The server decrypts it with its private key. Both sides now have the client random, server random, and premaster secret. Each derives the same master secret and, from that, the directional session keys.
- **Client `ChangeCipherSpec`.** “My keys are ready. I'm switching to the new cipher state for the records I send.”
- **Client `Finished`.** The first record protected under the new keys contains verification data derived from the master secret and the handshake transcript. It's a little quiz for the server: did you see the same handshake and derive the same secrets?
- **Server `ChangeCipherSpec`.** After checking the client's `Finished`, the server switches its own outgoing cipher state.
- **Server `Finished`.** The server sends its own protected verification data for the client to check.

### **4. Send the Data (Data Transmission)** {#4-資料傳輸-data-transmission}

Once both sides have checked the `Finished` messages, the handshake is complete. The HTTP requests and responses, including all the images, video, and text, can now travel in application data records protected by the symmetric keys for each direction.

Here's the whole sequence in one diagram.

```mermaid
sequenceDiagram
    participant C as Client (browser)
    participant S as Server

    rect rgb(234, 246, 255)
    Note over C, S: 1. TCP Handshake
    C->>S: TCP SYN
    S->>C: TCP SYN + ACK
    C->>S: TCP ACK
    end

    Note over C, S: ── TCP connection established ──

    rect rgb(227, 249, 230)
    Note over C, S: 2. Certificate Check
    C->>S: ClientHello (TLS version, cipher suites, client random)
    S->>C: ServerHello (chosen version and suite, server random)
    S->>C: Certificate (includes the server's public key)
    S->>C: ServerHelloDone
    end

    Note over C: Validate the chain, dates, and hostname<br/>Generate the premaster secret locally

    rect rgb(253, 239, 239)
    Note over C, S: 3. RSA Key Exchange and Cipher Switch
    C->>S: ClientKeyExchange (premaster secret encrypted with server public key)
    Note over S: Decrypt the premaster secret with the private key<br/>Both sides derive directional keys
    C->>S: ChangeCipherSpec (switch the client's outgoing cipher state)
    C->>S: Finished (protected verification data for the handshake)
    S->>C: ChangeCipherSpec (switch the server's outgoing cipher state)
    S->>C: Finished (protected verification data for the handshake)
    end

    Note over C, S: ── TLS handshake complete! 🎉 ──

    rect rgb(255, 248, 225)
    Note over C, S: 4. HTTP Data over TLS
    C->>S: Application Data (protected with client write keys)
    S->>C: Application Data (protected with server write keys)
    end
```

:::note The catch with RSA key exchange, and forward secrecy
What if someone quietly records this handshake and steals the server's long-term private key years later? With RSA key exchange, they can decrypt the recorded premaster secret, derive the old session keys, and read the traffic they captured.

Ephemeral key agreement such as ECDHE provides **forward secrecy**. Stealing the long-term authentication key later doesn't reveal the ephemeral secrets from an earlier connection. TLS 1.3 removed RSA key transport, though it can still use RSA signatures. TLS 1.3 also supports PSK-only key exchange and 0-RTT early data, which don't provide the same forward secrecy guarantees as a handshake using ephemeral key agreement. That's a topic for another post.
:::

<br/>

## **Wrapping Up** {#結語}

Honestly, before I sat down to write this, I only half understood HTTPS. I knew it involved some combination of public-key and symmetric cryptography, and I knew there was something called a certificate. I couldn't have told you where that certificate came from or what it was supposed to protect me from.

Writing this out helped me see how the pieces fit together. Someone can read a plain HTTP message, so we encrypt it. That leaves us with the question of how to establish a key, so we bring in public-key cryptography. We still want to move a lot of data quickly, so we use symmetric encryption for the traffic. And because an attacker can swap in their own public key, we need certificates and a chain of trust.

HTTPS has had decades of people finding gaps and working out how to close them. I hope walking through it this way makes it easier to see what each part is there for.

<br/>

## **References** {#reference}

- **[What Are TLS, Digital Certificates, and Digital Signatures? (Chinese)](https://www.youtube.com/watch?v=qp-p4AaUTBc)**
- **[How Digital Signatures and CA Certificates Work (Chinese)](https://www.youtube.com/watch?v=1EoQmU5N8QE)**
- **[What Is HTTPS? Encryption, Certificates, and the SSL/TLS Handshake (Chinese)](https://www.youtube.com/watch?v=Kw2P1RR-3k8)**
- **[Speaking So Only the Other Side Can Understand: HTTPS, SSL, and TLS (Chinese)](https://ithelp.ithome.com.tw/m/articles/10305691)**
- **[Backend Protocol Basics: The HTTPS Certificate Handshake (Chinese)](https://ithelp.ithome.com.tw/m/articles/10350839)**
- **[HTTPS Basics: Keys, Encryption, Signatures, and Certificates (Chinese)](https://blog.51cto.com/u_15290941/3047577)**
- **[Understanding the TLS 1.2 Key Exchange and Handshake (Chinese)](https://blog.louisif.me/posts/understanding-tls-1-2-key-exchange-and-handshake/)**
- **[RFC 5246: TLS 1.2](https://www.rfc-editor.org/rfc/rfc5246.html)**
- **[RFC 8446: TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446.html)**
- **[RFC 5280: The X.509 Certificate and CRL Profile](https://www.rfc-editor.org/rfc/rfc5280.html)**
- **[RFC 9525: Service Identity in TLS](https://www.rfc-editor.org/rfc/rfc9525.html)**
- **[RFC 9001: Using TLS to Secure QUIC](https://www.rfc-editor.org/rfc/rfc9001.html)**
- **[RFC 7568: Deprecating SSL 3.0](https://www.rfc-editor.org/rfc/rfc7568.html)**
