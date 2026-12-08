---
title: "深入理解 URL：結構、功能與開發注意事項"
sidebar_label: "URL"
description: 這篇文章將帶你深入探索 URL 的結構與實務應用，從絕對與相對路徑的選擇，到靜態網站部署中的資源路徑配置，並通過實際案例解析常見問題與解決方案，幫助你避免資源載入錯誤，提升網站的穩定性與用戶體驗。
last_update:
  date: 2024-12-22
keywords: [URL, URI, Absolute URL, Relative URL, Vite, vite.config]
tags: [Web]
---

> **前言：**  
前幾天我在公司碰到了幾個跟 URL 相關的問題，這些問題主要是因為開發環境與正式環境不同而產生的。在想辦法解決這些問題的當下我才重新省思，一直以來我都覺得 URL 不是什麼需要特別學習的東西，但我好像也沒有真的很懂 URL，才會導致我在開發時沒有注意到那些上正式環境有可能會冒出來的問題。
透過這篇文章，我想要一次複習並紀錄下一些我認為 URL 重要的知識點。
>

## **什麼是 URL？**

### **URL 的定義與重要性**

**URL**，全名 **Uniform Resource Locator**，中文翻譯為「統一資源定位符」。簡單來說，它就是資源的「地址」，可以用來指向網頁、圖片、影片或音訊。

如果把網際網路想像成一座城市，URL 就像是每個建築物的門牌號碼，讓我們能快速找到目的地。例如，當你在瀏覽器輸入：

```
https://example.com/blog/javascript-basics
```

你實際上是在告訴瀏覽器：*「請幫我找到 example.com 網站上，位於 `/blog/javascript-basics` 這個資源。」*

### **URL 是如何運作的？**

當你輸入一個 URL 並按下 Enter，瀏覽器背後進行了一系列動作。（在這邊我們先略過 DNS 等網路層面，單純介紹 URL 在客戶端與伺服器端之間的關係。）以下是它的簡易運作過程：

1. **導覽的開始：** URL 是瀏覽器的導航指令，告訴它該去哪裡找資料。就像是你要寄信時，地址決定了信要送到哪裡。
2. **發送請求：** 瀏覽器根據 URL 中的「門牌號碼」，向對應的伺服器發送請求，告訴它：「我需要這個網頁（或其他資源）。」
3. **伺服器回應：** 伺服器處理請求並送出回應，回應裡可能包含所請求的資源。
4. **內容呈現：** 瀏覽器將資源解讀並渲染出來，最終你會在螢幕上看到熟悉的網頁畫面。

讓我們透過一個簡單的流程圖來直觀了解這個過程：

```mermaid
sequenceDiagram
    participant User as 使用者
    participant Browser as 瀏覽器
    participant Server as 伺服器

    User->>Browser: 輸入 URL
    Browser->>Server: 發送請求
    Server-->>Browser: 傳回回應
    Browser->>User: 顯示內容

```

### **URL 在網站架構中的角色**

對於使用者來說，URL 是到達網頁的入口。但對於網站開發者而言，它更是網站設計與架構中至關重要的一部分。

1. **連結網頁**  
    URL 讓不同頁面可以彼此連結。例如，一個部落格文章頁面可以透過 `<a>` 標籤將讀者引導到相關內容：
    
    ```html
    <a href="/blog/javascript-basics">了解 JavaScript 基礎</a>
    ```
    
2. **管理靜態資源**  
    除了網頁，CSS、JavaScript、圖片等資源也依賴 URL 來載入。例如：
    
    ```html
    <link rel="stylesheet" href="/styles/main.css">
    <script src="/scripts/app.js"></script>
    <img src="/images/logo.png" alt="網站 Logo">
    ```
    
3. **清晰的結構與 SEO**  
    具描述性的 URL 能讓讀者和搜尋引擎大致知道頁面包含什麼。
    
    - `https://example.com/blog/javascript-basics` 可以清楚表達這是關於 JavaScript 基礎的部落格文章。
    - 而 `https://example.com/page?id=123` 在打開之前，幾乎看不出頁面是什麼內容。
  

<br/>


## **URL 的基本結構**

如下圖所示，典型的網頁 URL 有五個部分。Scheme、Authority 和路徑告訴我們去哪裡找，查詢字串或片段則可以提供更細的資訊。

![](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL/mdn-url-all.png)
> 圖片來源：[@MDN - What is a URL?](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_URL/mdn-url-all.png)
> 
接下來，讓我們逐一拆解這些部分。

### **協議 (Scheme)**

Scheme 是第一個冒號前的部分，告訴瀏覽器要如何解讀其餘的 URL。以下例子裡，Scheme 是 `https`，`//` 則標示 Authority 區段的開頭。

```
https://
```


:::tip[**常見的協議類型**]

1. **HTTP（Hypertext Transfer Protocol）**
    - 是一種標準的通訊協定，用於在瀏覽器與伺服器之間傳遞資料。
    - 缺點：HTTP 的資料傳輸不加密，容易被攔截，存在安全風險。
2. **HTTPS（HTTP Secure）**
    - 使用 TLS 加密 HTTP 連線，並驗證連線對象的身分。
    - 公開網站可以用 HTTPS 保護訪客與伺服器之間的連線。
3. **FTP（File Transfer Protocol）**
    - 用於在伺服器與用戶端之間傳輸檔案。
    - 例如：`ftp://ftp.example.com/`。
4. **Mailto**
    - 用於啟動電子郵件客戶端並預設收件人地址。
    - 例如：`mailto:support@example.com`。
:::

### **主機資訊 (Authority)** {#授權-authority}

在網頁 URL 裡，Authority 位於 `//` 之後，用來指定主機，也可以包含埠號。通用 URL 語法允許部分 Scheme 在這裡包含使用者資訊。以下例子包含主機和埠號。

```makefile
www.example.com:443
```

- **主機（Host）**
    - 主機可以用網域名稱（如 `www.example.com`）或 IP 位址來指定。
    - 網域名稱通常比數字形式的 IP 位址容易記憶。
- **埠號（Port）**
    - 埠號用來指定主機上提供服務的端點。
    - 常見埠號：
        - HTTP：80
        - HTTPS：443
        - 預設埠號可以省略。`https://www.example.com` 和 `https://www.example.com:443` 指向同一個 HTTPS 端點。

### **路徑 (Path)**

路徑用來識別網站內的資源。它可以對應實際檔案，也可能由應用程式解讀為一條路由。

```
/blog/javascript-basics
```

- 如何組成路徑？
    - **第一個路徑區段** `blog` 把網站的部落格路由放在一起。
    - **資源** `javascript-basics` 指向某一篇文章。
- 路徑的實際應用
    - 分類與組織：例如 `/products/clothing/shirts` 讓網站內容層級清晰。
    - 可讀性與 SEO：簡潔、描述性強的路徑可以幫助搜尋引擎理解內容，也方便使用者記憶。

### **參數 (Parameters)**

查詢字串位於 `?` 後，用於傳遞額外的資訊，例如搜尋詞或商品篩選條件。網頁應用程式常用鍵值對來表示這些資料。

```
?category=programming&sort=newest
```

**如何解讀參數？**

1. **鍵值對結構**
    - `category` 是參數的名稱（鍵）。
    - `programming` 是參數的值。
2. **多個參數**通常以 `&` 分隔。這個例子選擇「程式設計」分類，並從最新項目開始排序。
    
    ```bash
    ?category=programming&sort=newest
    ```
    

### **片段 (Fragment)**

片段位於 `#` 後，可以指向頁面中的區塊或媒體的時間點。瀏覽器在客戶端處理片段，HTTP 請求不會帶上它。

```arduino
#intro
```

**片段的作用**

1. **網頁內的定位**
    
    例如：會直接將使用者帶到頁面中 `id="intro"` 的區塊。
    
    ```bash
    https://example.com/blog/javascript-basics#intro
    ```
    
2. **多媒體的時間定位**
    
    如果播放器支援媒體片段，這個例子會從第 150 秒，也就是 2 分 30 秒開始播放。
    
    ```bash
    https://example.com/video#t=150
    ```


<br/>


## **URL 與 URI 的關係與區別**

在談 URL 的過程中，你可能會聽到另一個相關的詞彙: **URI**。乍看之下，它們似乎是可以互換使用的。但實際上，URL 和 URI 各有明確的定義與用途。接下來，我們一起來釐清它們的關係，並了解不同的使用場景。

### **URL 與 URI 的關係**

**URI（Uniform Resource Identifier）** 用於識別資源。依 RFC 3986 的用法，如果 URI 也提供定位資源的方法，就可以稱作 **URL**。像 **URN** 這樣的名稱，則可以獨立於資源目前的位置來識別它。

用更直觀的比喻來說：

- **URI**：像是圖書館系統中的書籍編號，它幫助你標識出某本書，但不一定告訴你書的具體位置。
- **URL**：像是完整的書架標籤，它不僅標識這本書，還告訴你在哪個書架的哪一層可以找到。

以下是一些具體範例來幫助理解：

- **URI（URN）**：`urn:isbn:0451450523`（標識了一本書的 ISBN 編號，但沒有提供位置資訊）。
- **URI（URL）**：`https://example.com/book/12345`（標識了某本書，並提供了具體訪問路徑）。

*依這個用法，URL 是 URI 的其中一種。*

### **使用場景的差異**

1. **URI 的使用場景**
    
    需要穩定識別符的系統，經常用 URI 為資源命名。例如：
    
    - **ISBN 編號**：`urn:isbn:0451450523`
    - **命名空間**：在 XML 或 RDF 文件中，用 URI 作為名稱的標識。
2. **URL 的使用場景**
    
    URL 則是我們日常上網最常接觸到的工具，因為它不僅標識資源，還提供了具體的訪問路徑。例如：
    
    - 瀏覽網頁：`https://example.com/blog`
    - 加載靜態資源：`https://example.com/styles/main.css`
    - 在查詢字串傳值：`https://example.com/login?username=john`
  

<br/>


## **URL 的最佳實踐與注意事項**

在日常開發和部署網站的過程中，URL 的設計不僅影響網站的可用性，還會對 SEO（搜尋引擎優化）和使用者體驗產生深遠的影響。那麼，如何設計出簡潔、有效且符合標準的 URL 呢？以下我們將從多個角度探討 URL 的最佳實踐與注意事項。

### **URL 的大小寫規範**

URL 中，大小寫的處理方式視不同部分而異：

1. **主機名稱（Host）:** 主機名稱不區分大小寫，`www.example.com` 和 `WWW.EXAMPLE.COM` 會被視為同一個位置。
2. **路徑（Path）:** 把路徑區段當成有大小寫區別。`/Blog/Post-1` 和 `/blog/post-1` 可以指向不同資源，即使某些伺服器會把兩者視為同一路徑。
3. **查詢字串（Query String）:** 鍵和值要不要區分大小寫，由應用程式決定。組合請求時，請使用它所預期的大小寫。

:::tip[**建議：全小寫設計**]

如果你能決定網站的路徑，可以用全小寫讓讀者比較容易輸入一致的網址。例如：

```
https://example.com/blog/javascript-basics
```
:::

### **使用特殊符號的規範**

URL 中常見的特殊符號有不同的用途：

1. **連字符（Hyphen, `-`）與底線（Underscore, `_`）**
    - 用連字號分隔路徑裡的單字，讀起來比較清楚。例如：
        - 建議用 `/javascript-basics`。
        - 使用底線的 `/javascript_basics` 也是有效的寫法。
2. **斜線（Slash, `/`）**
    - 斜線會分隔路徑區段，例如 `/blog/javascript/`。
    - 統一尾端 `/` 的用法，因為它會影響相對路徑的解析結果。
3. **問號（Question Mark, `?`）與等號（Equal Sign, `=`）**
    - 問號用於引入查詢字串，等號用於分隔參數名稱和值，例如：
        
        ```
        ?category=programming
        ```
        
4. **井號（Hash, `#`）**
    - 用於定位頁面中的特定區域，例如：
        
        ```
        https://example.com/blog#section-2
        ```
        

### **人性化的 URL 設計**

一個好的 URL 不僅需要技術上的正確性，還要考慮使用者的理解與記憶。以下是設計人性化 URL 的幾個原則：

**1. 簡潔明瞭**

- 簡短的 URL 更容易被使用者記住，例如：`https://example.com/blog/javascript-basics` ，而非 `https://example.com/blog?id=1234567890`

**2. 描述性強**

- URL 應該傳遞資源的核心資訊。例如：
    - 好的：`/products/laptop`
    - 不佳的：`/folder1/page123`

**3. 使用關鍵字**

- 用能描述頁面主題的字詞，例如 `https://example.com/learn-javascript`。


<br/>


## **絕對與相對 URL 的選擇**

在設計網站的過程中，**絕對 URL** 和 **相對 URL** 是連結資源的兩種主要方式。它們在結構和用途上各有優劣，那麼，如何選擇適合的方式，才能讓網站的連結更穩定且符合需求？我們接下來一步步拆解說明。

### **什麼是絕對 URL？**

**絕對 URL** 不依賴基底 URL 就能解讀。網頁的絕對 URL 通常會指定 Scheme、主機和路徑。

以下是一個典型的絕對 URL：

```arduino
https://www.example.com/blog/javascript-basics
```

包含以下部分：

- **Scheme**：`https`。
- **主機名稱**：`www.example.com`，指定伺服器的位置。
- **路徑**：`/blog/javascript-basics`，定位到伺服器上的具體資源。


:::note[**何時應使用絕對 URL？**]

1. **跨域名的連結**
    
    當需要跳轉到其他網站的資源時，例如：
    
    ```
    https://partner-site.com/about
    ```
    
2. **RSS Feed 或 Email 模板**
    
    RSS 和 Email 需要能在不同環境中正確載入資源，例如：
    
    ```
    https://example.com/logo.png
    ```
    
3. **SEO**
    
    在 Sitemap 中使用完整 URL，明確列出要讓搜尋引擎辨識的頁面。
    
:::

### **什麼是相對 URL？**

**相對 URL 參照**從基底 URL 補足缺少的資訊。基底通常是目前頁面的網址，除非頁面另有指定。相對參照可以從來源站的根路徑、基底路徑或目前文件解析。

假設當前頁面的基礎 URL 為：

```
https://www.example.com/blog/
```

以下是幾種相對 URL 的形式：

1. **根目錄相對 URL**
    
    以單一 `/` 開頭，會從**來源站的根路徑**解析，與目前頁面的路徑無關。
    
    ```
    /images/logo.png
    ```
    
    完整解析後：
    
    ```
    https://www.example.com/images/logo.png
    ```
    
2. **目錄相對 URL**
    
    不以 `/` 開頭的路徑，會以基底 URL 的目錄位置來解析。
    
    ```
    post-1.html
    ```
    
    完整解析後：
    
    ```
    https://www.example.com/blog/post-1.html
    ```
    
3. **父層相對 URL**
    
    使用 `../` 往上一個路徑區段，例如：
    
    ```
    ../about.html
    ```
    
    完整解析後：
    
    ```
    https://www.example.com/about.html
    ```
    
4. **片段相對 URL**
    
    只有 `#` 開頭的片段，用於定位當前頁面內的特定區塊：
    
    ```arduino
    #section-2
    ```
    
    完整解析後：
    
    ```
    https://www.example.com/blog/#section-2
    ```


## **開發與部署中常見的路徑問題**

### **靜態資源的載入路徑解析問題**

承接上一節的絕對與相對參照，接下來看看同一個資源路徑搬到不同頁面或環境時，容易出現哪些問題。

**情境 1：目錄層級錯誤**

假設你有以下目錄結構：

```
/index.html
/blog/post-1.html
/images/logo.png
```

當你在 `/index.html` 中使用：

```html
<img src="images/logo.png" alt="Logo">
```

會被解析為：

```ruby
https://www.example.com/images/logo.png
```

**問題：** 但是，當你將同樣的程式碼複製到 `/blog/post-1.html`，解析結果會變成：

```ruby
https://www.example.com/blog/images/logo.png
```

但實際的資源位置是 `/images/logo.png`，這會導致圖片無法載入。


:::tip[**解決方案：改用根目錄相對 URL**]

```html
<img src="/images/logo.png" alt="Logo">
```

這樣可以確保無論當前頁面位於哪個目錄，路徑都會正確解析為：

```
https://www.example.com/images/logo.png
```

:::

**情境2：跨環境的路徑解析**

在開發環境中，你的基礎 URL 為：

```
http://localhost:3000/
```

在生產環境中，基礎 URL 為：

```
https://www.example.com/
```

**問題：**

如果在程式碼中使用絕對 URL：

```html
<img src="http://localhost:3000/logo.png" alt="Logo">
```

當程式碼部署到生產環境後，瀏覽器仍會向訪客自己的電腦請求這張圖。

:::tip[**解決方案：使用相對 URL 或基於根目錄的相對路徑**]

```html
<img src="/logo.png" alt="Logo">
```

:::

### **GitHub Pages 部署中的 URL 問題**

如果你曾使用 **Vite** 建立 React 專案並部署到 GitHub Pages，你應該見過教學文章提到要修改 `vite.config.ts` 中的 `base`，例如：

```tsx
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/my-react-app/', // 對應 GitHub Pages 上的儲存庫路徑
});
```

**這是為什麼呢？讓我們一起來部署上 Github Page 的環境跟開發時的本地環境有什麼不同**

預設情況下，GitHub Pages 的專案網站會部署在以儲存庫命名的子路徑，例如 `https://username.github.io/<repository-name>/`。如果是部署在網域根路徑的使用者或組織網站，則可以保留 `base: '/'`。

Vite 的預設 `base` 是 `/`，因此打包後的資源路徑可能會像這樣：

```
<script src="/assets/index.js"></script>
```

`/` 實際上會指向： `https://username.github.io/` 。

這導致資源載入失敗，因為實際的資源位置應該是：`https://username.github.io/<repository-name>/assets/index.js`。

要解決這個問題，請把 `base` 設為儲存庫路徑，前後都要加斜線。例如儲存庫名稱為 `my-react-app`，在 `vite.config.ts` 裡就設成 `'/my-react-app/'`。

Vite 建置時會調整由它處理的資源參照。以上的指令碼會解析成 `https://username.github.io/my-react-app/assets/index.js`。如果程式需要在執行時組合資源網址，可以使用 `import.meta.env.BASE_URL`。

### **URL 尾端 `/` 的影響**

最後，想補充一個我前幾天才不小心撞到的問題，這個問題主要跟 **URL 中是否包含尾端 `/`** 這個議題有關。

> 先來説説我遇到的問題情境：
> 

前幾天，我請 DevOps 部門的同事幫我把一個以 React 撰寫的前端專案部署到公司內部的開發機上。這個專案我使用 Vite 打包，並且將打包腳本以及啟動 Web Server 的腳本都寫好在 Dockerfile 裡。我在本地測試過 build docker image，啟動 docker container，以及在指定對外開放的 port 上開啟網頁看起來一切都正常。

過了不久，同事說他部署好了，他幫我把我的服務部署在 `http://192.168.x.yyy:zzzzz/<service_name>` 上。然而，我在瀏覽器上輸入這串網址卻什麼也沒有跑出來。

我打開 DevTools 檢查一下 Networks 後發現，幾乎所有靜態資源的 Request URL 前綴都指向了 `http://192.168.x.yyy:zzzzz`，而不是我想像中的 `http://192.168.x.yyy:zzzzz/<service_name>`。舉例來說，我本來預期 React 的 bundle file: `react_dll.js` 的 Request URL 應該要是：

```
http://192.168.x.yyy:zzzzz/<service_name>/react_dll.js
```

但實際上 Request URL 卻是：

```
http://192.168.x.yyy:zzzzz/react_dll.js
```

後來，我將網址改為 `http://192.168.x.yyy:zzzzz/<service_name>/` 以後，上述問題就沒有發生了，網站也能正常的顯示。

**為什麼會這樣呢？讓我們來解析上述這個情境的問題：**

瀏覽器解析相對路徑時，會看基底 URL 有沒有尾端 `/`。這是 URL 的解析規則，與伺服器如何儲存檔案無關：

- **沒有尾端 `/` 的 URL**：瀏覽器會用相對路徑取代基底路徑的最後一段。例如：
    
    ```
    http://example.com/blog
    ```
    
    在這裡，相對資源路徑會取代 `blog`。
    
- **有尾端 `/` 的 URL**：瀏覽器會把相對路徑接在該目錄下。例如：
    
    ```
    http://example.com/blog/
    ```
    
    在這裡，相對資源路徑會留在 `/blog/` 底下。
    

在上面的情境中，當我輸入的網址為 `http://192.168.x.yyy:zzzzz/<service_name>` ，且頁面中的靜態資源引用為：

```html
<script src="react_dll.js"></script>
```

瀏覽器會將資源路徑解析為：`http://192.168.x.yyy:zzzzz/react_dll.js`

但實際的資源路徑應該是：`http://192.168.x.yyy:zzzzz/<service_name>/react_dll.js`

:::tip[**解決方法：**]

- 在部署文件中使用含尾端 `/` 的網址。伺服器也可以把沒有尾端斜線的網址重新導向到有斜線的版本。
- 或者，使用包含部署前綴的根路徑相對參照：
    
    ```html
    <script src="/<service_name>/react_dll.js"></script>
    ```

:::
