---
title: "Common Encoding and Decoding Methods in JavaScript"
sidebar_label: "Encoding and Decoding"
description: An introduction to ASCII, Unicode, UTF-8, and Base64, with JavaScript examples using atob, btoa, URL encoding, and practical encoding and decoding workflows.
last_update:
  date: 2024-09-08
keywords:
  - Javascript
  - Encode
  - Decode
  - ASCII
  - UniCode
  - UTF-8
  - Base64
  - atob
  - btoa
tags:
  - Javascript
---

> **A bit of background:**
> I originally wanted to collect common JavaScript encoding and decoding use cases. While reading up on them, though, I kept running into terms such as ASCII, Unicode, UTF-8, and Base64. I decided to start with those fundamentals so the JavaScript examples would be easier to follow and the terminology would make more sense.


## **ASCII** {#ascii}

`ASCII (American Standard Code for Information Interchange)` is an early character encoding designed for exchanging text between computers and communication equipment. First developed in 1963, it became an international standard. It represents characters with **7 bits**, covering **128** characters: **33 control characters**, such as newline and backspace, and **95 printable characters**, including letters, digits, and punctuation. Each character has a numeric code from 0 to 127.

For example:
- The ASCII code for A is 65.
- The ASCII code for a is 97.

For characters in the ASCII range, `charCodeAt()` gives the same numeric code and `String.fromCharCode()` takes us back to the character:

```jsx
// Get a character's ASCII code
console.log('A'.charCodeAt(0));  // Output: 65

// Convert an ASCII code back to a character
console.log(String.fromCharCode(65));  // Output: A
```

ASCII was widely used in early systems, but its 128 characters cannot cover the world's other languages. It has gradually given way to the more general **Unicode** encoding.


<br/>


## **Unicode** {#unicode}

### **What Is Unicode?** {#unicode-是什麼}

`Unicode` is a character set designed to give every character a unique number, called a **code point**. Code points use hexadecimal notation such as **U+xxxx**; U+0041, for example, represents the Latin letter A.

Unicode ranges from **U+0000** to **U+10FFFF**, covering many languages and symbols.

### **The Challenge of Encoding Unicode** {#unicode-編碼的挑戰}

Unicode assigns the numbers. The encoding decides how those numbers fit into bytes. In a variable-length encoding, some code points can take a single byte and others take several. That raises a question:

> How does a computer distinguish characters of different lengths in a continuous sequence of bytes?

For example, the Chinese character 心 ("heart") has code point U+5FC3, or 101111110000011 in binary. That number uses 15 bits, so writing its bits directly would take at least two bytes. If the next code point needed three bytes, how would the computer know where to split them?


The simplest approach might be to use the largest character's storage requirement for every character. If that maximum is 4 bytes, using 4 bytes for everything gives us a uniform format. But it wastes a lot of space. English characters can each fit in a single byte; using 4 bytes for each would quadruple their storage cost.

Character encodings such as **UTF-8** and **UTF-16** address this with rules for variable-length representations, allowing the computer to identify each character's boundaries.

## **UTF-8 Encoding** {#utf-8-編碼}

### **What Is UTF-8?** {#utf-8-是什麼}

`UTF-8` is the most common variable-length character encoding, using 1 to 4 bytes per character. Its main advantage is ASCII compatibility: ASCII characters keep the same representation, so English text and some control characters can use UTF-8 without extra conversion.

### **UTF-8 Encoding Rules** {#utf-8-的編碼規則}

- Single-byte characters start with 0, followed by the 7-bit ASCII code. This preserves ASCII compatibility.
- For multibyte characters, the leading 1 bits in the first byte indicate the number of bytes. Each continuation byte starts with `10`, and the remaining bits hold the Unicode code point.

| Unicode range | UTF-8 representation |
| ---------------------- | ----------------------------------- |
| `U+0000` - `U+007F`    | 0xxxxxxx                            |
| `U+0080` - `U+07FF`    | 110xxxxx 10xxxxxx                   |
| `U+0800` - `U+FFFF`    | 1110xxxx 10xxxxxx 10xxxxxx          |
| `U+10000` - `U+10FFFF` | 11110xxx 10xxxxxx 10xxxxxx 10xxxxxx |

### **UTF-8 Decoding Rules** {#utf-8-的解碼規則}

- If the first bit is 0, that byte represents one character: an ASCII character.
- Leading 1 bits indicate a multibyte character. The byte structure tells the computer how to decode it.


<br/>


## **URL Encoding and Decoding in JavaScript** {#javascript-中的-url-編碼與解碼}

Working with network resources often involves encoding and decoding URLs. URL encoding converts characters with special meaning, such as **&**, **?**, and **=**, and **non-ASCII characters** into a format that can be transmitted safely without disrupting the URL's structure.

### **The Structure of a URI** {#uri-的標準結構}

A complete URI (Uniform Resource Identifier) usually has several parts:

```
http://example.com:8080/path/to/resource?query=value#fragment
```

- http://: **protocol**
- example.com: **domain name**
- :8080: **port**
- /path/to/resource: **path**
- ?query=value: **query string**
- #fragment: **fragment**

Certain characters separate the parts of a URI. Encoding them incorrectly can prevent a browser or server from parsing that structure.

Some common structural characters and their roles:

**/**: Separates path levels. Each / in /path/to/resource marks another level.
**?**: Starts a query string, as in ?name=小明 (Xiaoming, a sample name).
**=**: Connects a query parameter's key and value. In name=小明, it connects name to 小明.
**&**: Separates query parameters. In name=小明&age=20, it separates name and age.
**#**: Introduces a fragment, usually a location within a page, such as #section1.


These characters should not be encoded when they define the URI's structure. Encoding them hides their special roles from the browser or server and breaks that structure.


### **encodeURI and decodeURI** {#encodeuri-與-decodeuri}

- `encodeURI` encodes a whole URL. It encodes non-ASCII characters, such as Chinese text, and characters that cannot appear directly in a URL. Reserved characters such as `:`, `;`, `/`, `?`, `&`, `=`, `@`, `#`, and `$` remain intact to preserve the structure. In the example, 測試 means "test" and 網站 means "website".
    
    **Example**:
    
    ```jsx
    const url = "http://example.com/測試 page.html?query=測試&name=網站";
    const encodedUrl = encodeURI(url);
    console.log(encodedUrl);
    // Output: "http://example.com/%E6%B8%AC%E8%A9%A6%20page.html?query=%E6%B8%AC%E8%A9%A6&name=%E7%B6%B2%E7%AB%99"
    ```
    
- `decodeURI` reverses a URL encoded by `encodeURI`, restoring its original form. It does not decode reserved characters that have a valid structural role in the URL.
    
    **Example**:
    
    ```jsx
    const decodedUrl = decodeURI(encodedUrl);
    console.log(decodedUrl);
    // Output: "http://example.com/測試 page.html?query=測試&name=網站"
    ```
:::note
When handling a form submission URL, the frontend sometimes sees something that looks like gibberish:
https://example.com/submit?text=%E4%BD%A0%E5%A5%BD%E4%B8%96%E7%95%8C

Those sequences are the text’s **UTF-8** bytes written as percent escapes. `"%E4%BD%A0%E5%A5%BD%E4%B8%96%E7%95%8C"` represents `"你好世界"` ("Hello, world") after UTF-8 and URL encoding.
:::


### **encodeURIComponent and decodeURIComponent** {#encodeuricomponent-與-decodeuricomponent}

- `encodeURIComponent` encodes a specific part of a URI, such as a query parameter value, especially when it contains structural characters such as `&` or `=`. Those characters are encoded so they cannot be mistaken for URI separators.
    
    **Example: the usual query parameter structure**

    ```
    http://example.com/users?name=小明&min_age=20
    ```

    Here, `name=小明` and `min_age=20` are separate query parameters. The `&` and `=` characters serve as delimiters, exactly as intended, so they need no special treatment.

    **Example: a value that contains `&` or `=`**

    Suppose we want to pass `name=小明&age=20` as **one value**, rather than two parameters. We need to encode the entire value to prevent its contents from being interpreted as URL structure.

    ```jsx
    // Pass the entire string as one query parameter value
    const queryValue = "name=小明&age=20";
    const encodedQueryValue = encodeURIComponent(queryValue);

    // Build the URL
    const url = `http://example.com/search?query=${encodedQueryValue}`;
    console.log(url);
    // Output: "http://example.com/search?query=name%3D%E5%B0%8F%E6%98%8E%26age%3D20"
    ```

    `encodeURIComponent` encodes `&` as `%26` and `=` as `%3D`, so the browser does not interpret them as query separators.
    
- `decodeURIComponent` reverses that encoding, restoring all encoded characters, including special characters.
    
    **Example**:
    
    Use decodeURIComponent to decode those parameters from a URL:
    
    ```jsx
    const decodedQueryParam = decodeURIComponent(encodedQueryParam);
    console.log(decodedQueryParam);
    // Output: "name=小明&age=20"
    ```
    

### **When to Use encodeURI or encodeURIComponent** {#何時使用-encodeuri-與-encodeuricomponent}

- **Use `encodeURI`** for a **complete URI**. It encodes spaces and non-ASCII characters while preserving structural symbols such as `:`, `/`, `?`, `&`, and `=`.
- **Use `encodeURIComponent`** for **one part** of a URI, such as a query value. It encodes separators such as `&` and `=` so the URI parser treats them as part of the value.

> **What they share:**
Both encode non-ASCII characters and some ASCII characters, such as spaces, as UTF-8 in a URL-safe representation: % followed by two hexadecimal digits.
>


<br/>


## **Base64 Encoding and Decoding in JavaScript** {#javascript-中的-base64-編碼與解碼}

**`Base64`** converts binary data, such as image or video files, to plain text. It is commonly used to transfer data through systems that do not support binary data directly, such as email.

**Base64** uses 64 printable characters: **`A-Z`**, **`a-z`**, **`0-9`**, **`+`**, and **`/`**. Every three bytes are combined into 24 bits, then split into four 6-bit groups. Each group selects one Base64 character: **3 bytes become 4 ASCII characters**.

JavaScript provides `btoa()` and `atob()` for **Base64** encoding and decoding.

### **Encoding: btoa** {#編碼-btoa}

`btoa` stands for **Binary to ASCII**. It takes a binary string, with one byte represented by each character, and returns an ASCII Base64 string. Convert a `Uint8Array` or `Blob` to the expected representation before passing it to `btoa()`.

```jsx
// Encode an ordinary text string as Base64
var text = "Hello, World!";
var encodedText = btoa(text);
console.log("Base64-encoded string:", encodedText);
// Output: "SGVsbG8sIFdvcmxkIQ=="
```

:::tip
`btoa()` accepts character codes from 0 through 255. Passing Unicode text containing anything outside that range, such as the Chinese example below, throws an error.
:::

### **Decoding: atob** {#解碼-atob}

`atob()` reverses `btoa()`. It decodes the Base64 string to a binary string, with one character per byte.

```jsx
// Decode a Base64 string
var decodedText = atob(encodedText);
console.log("Base64-decoded string:", decodedText);
// Output: "Hello, World!"
```

### **Points to Keep in Mind** {#注意事項}

To pass text like this to `btoa()`, first use `encodeURIComponent()` to represent the UTF-8 bytes in an ASCII-only string. Then Base64-encode that intermediate string. Decode in reverse order:

```jsx
// Encode a non-ASCII string as Base64; the sample text means "Hello, world!"
var text = "你好，世界！";
var encodedText = btoa(encodeURIComponent(text));
console.log("Base64-encoded string:", encodedText);

// Decode the Base64 string back to the original text
var decodedText = decodeURIComponent(atob(encodedText));
console.log("Base64-decoded string:", decodedText);
```


<br/>


## **Encoding and Decoding Use Cases** {#js-中編碼解碼的應用場景}

Encoding and decoding matter whenever JavaScript handles different data formats, especially for network transfers and storage. Here are some practical examples.

### **Passing Encoded Data in a URL** {#加密-url-中的-api-payload-資訊}

Say we want to open a new window and pass it a little non-sensitive data, such as a display setting. We can serialize the data to JSON, Base64-encode it as above, and pass it in a query parameter. URLs can end up in browser history and server logs, so keep passwords and tokens out of them. **Base64 only changes the representation. Anyone can decode it.**

```jsx
function openNewWindow() {
  const payload = { view: 'summary', page: 1 };
  const encodedPayload = btoa(encodeURIComponent(JSON.stringify(payload)));
  const url = new URL('https://example.com/');
  url.searchParams.set('payload', encodedPayload);
  window.open(url.href, '_blank');
}

// Read and decode the query parameter in the new window
function parseUrl() {
  const encodedPayload = new URL(window.location.href).searchParams.get('payload');
  if (encodedPayload === null) return;

  const payload = JSON.parse(decodeURIComponent(atob(encodedPayload)));
  // Send the decoded data to the API
  return axios.post('https://example.com/api', { data: payload });
}
```

### **Transferring or Storing Binary Data Safely** {#安全地傳輸或儲存二進制資料}

Images, documents, and other binary data often need a format suitable for transfer or storage. **Base64** converts binary data to an **ASCII** string that can pass through text-based mechanisms such as HTTP or email.

This example handles a file selection, converts the image to Base64, and displays it on the page:

```jsx
import React, { useState } from 'react';

function ImageUploader() {
  const [imageSrc, setImageSrc] = useState('');  // Store the image's Base64 representation

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.readAsDataURL(file);  // Convert to Base64
      reader.onload = () => {
        setImageSrc(reader.result);
      };
      reader.onerror = (error) => {
        console.error('Error reading file:', error);
      };
    }
  };

  return (
    <div>
      <input type="file" onChange={handleFileChange} />
      {imageSrc && <img src={imageSrc} alt="Uploaded" style={{ maxWidth: '300px' }} />}
    </div>
  );
}

export default ImageUploader;

```


<br/>


## **Reference** {#reference}

- **[Common JavaScript Encoding and Decoding Methods](https://www.cythilya.tw/2020/07/24/encode-decode/)**
- **[Understanding Unicode Encoding](https://liyucang-git.github.io/2019/06/17/%E5%BD%BB%E5%BA%95%E5%BC%84%E6%87%82Unicode%E7%BC%96%E7%A0%81/)**
- [**mdn - Standard built-in objects**](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects)
- [**mdn - atob() global function**](https://developer.mozilla.org/en-US/docs/Web/API/atob)
- [**mdn - btoa() global function**](https://developer.mozilla.org/en-US/docs/Web/API/btoa)
- **[Handling Chinese Text with JavaScript atob and Base64](https://malagege.github.io/blog/posts/JavaScript-atob-%E8%BD%89-base64%E6%99%82%E5%80%99%E8%99%95%E7%90%86%E4%B8%AD%E6%96%87%E6%96%B9%E6%B3%95/)**
- [**encodeURI, encodeURIComponent, btoa, and Their Use Cases**](https://www.cnblogs.com/shytong/p/5102256.html)
- **[Common Web API Encoding and Decoding Techniques: encodeURI, encodeURIComponent, new URL, btoa(), and atob()](https://juejin.cn/post/7228967511407673404)**
- [**HTML Standard: Base64 utility methods**](https://html.spec.whatwg.org/multipage/webappapis.html#base64-utility-methods)
- [**RFC 9110, Section 17.9: Disclosure of Sensitive Information in URIs**](https://www.rfc-editor.org/rfc/rfc9110.html#section-17.9)
