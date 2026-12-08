---
title: 不可不知的網路基石： 同源政策（SOP）與跨來源資源共享（CORS）
sidebar_label: "SOP & CORS"
description: 介紹瀏覽器的同源政策如何限制跨來源讀取與 DOM 存取、CORS 如何開放跨來源共享，以及為什麼伺服器仍需要獨立的 CSRF 防護。
last_update:
  date: 2024-03-10
keywords:
  - 同源政策
  - Same-Origin Policy
  - SOP
  - Cross-Origin Resource Sharing
  - CORS
  - CSRF
  - Simple Request
  - Preflight Request
tags: [Web]
---

## **同源政策（Same-Origin Policy，SOP）**

**同源政策（Same-Origin Policy，SOP）** 是一種由**瀏覽器**實施的安全措施，在網頁瀏覽器中,同源政策會限制不同源網站之間的資源訪問。所謂`"同源"`是指網址的 **通訊協定（http 或 https）**、**主機名稱（host）** 和**通訊埠（port）** 必須相同。省略通訊埠時，使用該協定的預設值，例如 HTTPS 的 `443`。瀏覽器會限制網頁直接讀取其他來源的資料或操作其 DOM。

以 `https://www.example.com` 這個網址為例，以下幾個例子說明哪些屬於同源或非同源：

```text
// 同源
1. https://www.example.com/index
2. https://www.example.com/about
3. https://www.example.com:443 // 443 是 HTTPS 的預設通訊埠
// 非同源
1. http://www.example.com   // 協議不同（一個是https，另一個是http)
2. https://sub.example.com  // 的域名不同（一個是www.example.com，另一個是sub.example.com）
3. https://www.example.com:8443 // 通訊埠不同
```

### **為什麼要有同源政策？它保護了什麼？**

同源政策的核心目的是限制網站讀取其他來源的資料或操作其 DOM，這項政策對於網路用戶的安全至關重要，主要保護範圍包括用戶隱私、敏感資訊、以及網絡應用的整體安全性。接下來讓我們來討論幾個一般用戶可能會遇到的攻擊情境，以及在這些攻擊情境下，同源政策是如何保護用戶的隱私與資訊的。

**範例1: 禁止跨域讀取 Cookies 中的敏感訊息**

- **攻擊情境：**

假設一個用戶登入了銀行網站 `MyBank (https://mybank.com)`，這個網站為用戶設置了一個含有認證信息的 Cookie。如果用戶同時瀏覽另一個惡意網站 `EvilSite (https://evil-site.com)`，這個惡意網站可能會試圖透過用戶的瀏覽器讀取 `MyBank` 設置的 Cookie 來獲取用戶的敏感信息。

- **Cookie 的存取範圍：**

瀏覽器會按 Cookie 的網域與路徑限制存取，`EvilSite` 的程式碼讀不到 `MyBank` 的 Cookie。如果 Cookie 設為 `HttpOnly`，連銀行頁面自己的 JavaScript 也不能直接讀取。

```mermaid
sequenceDiagram
    participant User as 使用者
    participant MyBank as MyBank (https://mybank.com)
    participant EvilSite as EvilSite (https://evil-site.com)

    User->>MyBank: 登入
    MyBank-->>User: 設置Cookie(含認證資訊)
    Note over User,MyBank: Cookie 的網域屬於 MyBank

    User->>EvilSite: 瀏覽惡意網站
    EvilSite->>User: 嘗試讀取MyBank的Cookie
    Note over EvilSite,User: Cookie 的網域範圍限制了讀取

    User-->>EvilSite: 不允許讀取MyBank的Cookie
    Note over User,EvilSite: 惡意網站無法獲取Cookie中的敏感資訊

```

**範例 2：跨站請求偽造（CSRF）**

假設惡意網站 `EvilSite (https://evil-site.com)` 有一個自動提交的表單，目標是 `https://mybank.com/transfer`。如果訪客還登入著銀行網站，且 Cookie 的 `SameSite` 等條件允許這次跨站請求攜帶 Cookie，銀行可能會收到一個帶有有效登入憑證的轉帳請求。

同源政策通常允許跨來源表單提交。即使攻擊者讀不到回應，伺服器也可能已經處理轉帳。銀行可驗證 CSRF token，並檢查 `Origin`，必要時以 `Referer` 作為備援。適當的 `SameSite` 設定可提供額外防護。

```mermaid
sequenceDiagram
    participant User as 使用者
    participant MyBank as 轉帳 API
    participant EvilSite as 惡意網站

    User->>EvilSite: 瀏覽惡意網站
    EvilSite-->>User: 回傳會自動提交的表單
    User->>MyBank: 跨站提交表單
    Note over User,MyBank: 若 Cookie 設定允許，瀏覽器會附帶銀行的 Cookie
    Note over MyBank: 驗證 CSRF token，拒絕缺少有效 token 的請求
    MyBank-->>User: 拒絕轉帳
```

**範例3: DOM無權訪問限制**

- **攻擊情境：**

假設一名用戶正在瀏覽銀行網站 `MyBank (https://mybank.com)`，同時，用戶打開了一個含有惡意腳本的網頁 `EvilSite (https://evil-site.com)`。該惡意腳本試圖透過 JavaScript 來讀取或修改 `MyBank` 上開啟的頁面的 **DOM** 內容，例如試圖讀取用戶的銀行賬戶信息或自動填充轉賬表單。

- **同源政策的保護：**

由於同源政策的限制，`EvilSite` 的腳本無法直接訪問或修改 `MyBank` 頁面的 **DOM**。這個政策確保了即使用戶的瀏覽器中同時開啟了惡意網站，這些網站也無法直接操作或竊取來自其他來源（如銀行網站）的敏感信息。

```mermaid
sequenceDiagram
    participant User as 使用者
    participant MyBank as MyBank (https://mybank.com)
    participant EvilSite as EvilSite (https://evil-site.com)

    User->>MyBank: 瀏覽銀行網站
    User->>EvilSite: 同時瀏覽惡意網站
    Note over EvilSite,User: 惡意腳本嘗試讀取或修改MyBank的DOM

    EvilSite->>MyBank: 嘗試訪問DOM
    Note over MyBank: 同源政策阻止訪問

    MyBank-->>User: 保持DOM不被讀取或修改
    Note over User,MyBank: 保護用戶的銀行賬戶信息

```

**範例4: 保護簡單請求免受資源竊取**

- **攻擊情境：**

假設一個用戶已登錄 `MyBank (https://mybank.com)` 的情況下，若該用戶同時訪問了惡意網站`EvilSite (https://evil-site.com)`，後者用 `fetch()` 對 `https://mybank.com/api/userinfo` 發出 GET，嘗試竊取個人資訊。假設它使用 `credentials: "include"`，且銀行的 Cookie 設定和瀏覽器政策允許攜帶憑證。這個 GET 沒有加入會觸發預檢的標頭，因此瀏覽器可以直接送出請求。伺服器仍應照常驗證登入狀態與存取權限。

- **同源政策的保護：**

根據同源政策，即便回應能從`MyBank`返回，`EvilSite` 也無法讀取這個回應的內容，因此，用戶的資料保持安全。

```mermaid
sequenceDiagram
    participant User as 使用者
    participant MyBank as MyBank (https://mybank.com)
    participant EvilSite as EvilSite (https://evil-site.com)

    User->>MyBank: 登入並瀏覽
    Note over User,MyBank: 使用者已登錄MyBank

    User->>EvilSite: 訪問惡意網站
    EvilSite->>MyBank: 發起對userinfo API的GET請求
    Note over EvilSite,MyBank: 企圖竊取個人資訊

    MyBank-->>EvilSite: 回應GET請求
    Note over EvilSite,MyBank: 回應資料

    EvilSite->>EvilSite: 嘗試讀取回應內容
    Note over EvilSite: 由於同源政策，無法讀取

    User-->>EvilSite: 資料保持安全
    Note over User,EvilSite: EvilSite無法獲取用戶資料

```

**範例 5：需要預檢的跨來源請求**

這次假設 `EvilSite` 使用 `fetch()` 對銀行的轉帳 API 發出 POST，並設定 `Content-Type: application/json`。這個媒體類型不在 CORS 安全清單內，因此瀏覽器會先送出 `OPTIONS` 預檢。若銀行不允許該來源，瀏覽器就不會送出這個 POST。一般的跨站表單仍可能不經預檢就送出，所以銀行還是需要伺服器端的 CSRF 防護。

```mermaid
sequenceDiagram
    participant User as 瀏覽器
    participant MyBank as 轉帳 API
    participant EvilSite as 惡意網站

    EvilSite->>User: 嘗試發出跨來源 JSON POST
    User->>MyBank: 先送出 OPTIONS 預檢
    MyBank-->>User: 未回傳允許 EvilSite 的 CORS 標頭
    Note over User,MyBank: 預檢未通過，不會送出 POST
```

<br/>

### **同源政策下允許的跨域存取行為**

看到這邊可能會感到有點困惑，*網站還是會讀取非同源的圖片吧？會載入公開字體吧？甚至有時候會嵌上 Youtube, codesandbox 等其他站外資源*，難道這些都不會被瀏覽器擋下來嗎？

1. **跨來源寫入通常被允許**

跨來源寫入操作指的是從一個來源向另一個來源發送資訊，但不包括從那個來源獲取回應的能力。這類操作通常被允許，因為它們不會直接洩露用戶數據或其他敏感資訊。例如：

- 提交表單到另一個來源（如支付閘道）
- 發送GET或POST請求到API服務，但不讀取回應內容

1. **跨來源嵌入通常被允許**

嵌入操作涉及將來自其他來源的資源加載到一個頁面上。這些資源雖然在當前文檔的上下文中呈現，但它們遵循嚴格的隔離原則。這類操作通常被允許，因為它們不直接提供跨域腳本之間的互動機會。例如：

- 通過`<img>`標籤加載圖片
- 通過`<iframe>`嵌入其他網站的頁面
- 通過`<link>`加載CSS樣式表
- 通過`<script>`加載JavaScript文件

1. **跨來源讀取通常不被允許**
- 通過腳本從其他來源讀取資料（未經CORS策略明確允許）
- 透過腳本訪問嵌入`<iframe>`中的來自不同來源的DOM元素


<br/>


## **跨來源資源共享（Cross-Origin Resource Sharing，CORS）**

同源政策限制了程式碼讀取其他來源的回應，但串接第三方 API 時，我們往往需要這個能力。**CORS** 讓伺服器透過 HTTP 標頭告訴瀏覽器，哪些來源可以讀取它的回應。

瀏覽器會根據 CORS 標頭決定是否將回應交給頁面的 JavaScript。若請求需要預檢，瀏覽器也會先確認是否能送出實際請求。伺服器仍須自行驗證身分與權限。

### **CORS 的運作機制**

**CORS** 的實際運作流程如下：

1. **預檢請求**

如果跨來源請求使用不在安全清單內的方法或標頭，例如 JSON POST 或帶有自訂標頭的請求，瀏覽器會先送出一個 `OPTIONS` 預檢請求，詢問伺服器是否接受該來源、方法與標頭。

1. **服務器評估與回應**

對方的伺服器會回應說：*“嘿，我看到你想要做一些交互，但我需要先檢查一下。嗯，你這是從哪個域名來的？用的什麼方法？帶了哪些 Header？”* 根據這些信息，伺服器決定是否允許這次跨域請求。

1. 實際請求

如果預檢請求得到肯定的回答（伺服器說*“可以，我允許這次請求”*），瀏覽器就會發送實際的請求。這時候，真正的資料交換才會發生。

```mermaid
sequenceDiagram
    participant Browser as 瀏覽器
    participant Client as 客戶端應用
    participant Server as 伺服器 (目標源)

    Client->>Browser: 發起跨來源請求
    Browser->>Server: 發送預檢請求（僅對非簡單請求）
    Server->>Browser: 返回預檢回應（允許的來源、方法、Header）
    Note over Browser,Server: 如果允許，繼續實際請求

    Browser->>Server: 發送實際請求
    Server->>Browser: 返回請求的回應
    Browser->>Client: 處理獲得的回應數據

```

### **簡單請求（Simple Request）與預檢請求（Preflight Request）**

**`簡單請求（simple request）`** 在CORS（跨來源資源共享）機制中指的是符合某些特定條件的HTTP請求，這些請求不會觸發CORS **`預檢（preflight）機制`**。

> 雖然對於**簡單請求**，瀏覽器會直接發出跨源請求，但是同源政策的限制依然存在，瀏覽器會攔截跨源的請求回應，除非 Header 中正確設定了 CORS 相關的 **Access-Control-Allow-Origin** 等欄位。
> 

一般的 `fetch()` 請求若要符合簡單請求的條件，方法必須是 `GET`、`HEAD` 或 `POST`，程式碼設定的標頭也必須符合 CORS 安全清單。常見標頭包括 `Accept`、`Accept-Language`、`Content-Language` 和符合條件的 `Range`（單一位元組範圍）。若有設定 `Content-Type`，其媒體類型須為 `text/plain`、`multipart/form-data` 或 `application/x-www-form-urlencoded`。標頭的值及部分 API 用法另有限制，詳見 [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS#simple_requests)。

### **伺服器設置 HTTP Header**

為了支持 **CORS**，伺服器必須在 HTTP 回應中設置相應的 HTTP Header。下是一個示例：

```
Access-Control-Allow-Origin: https://example.com
Access-Control-Allow-Methods: GET, POST, HEAD
Access-Control-Allow-Headers: X-Custom-Header
Access-Control-Allow-Credentials: true
```

- `Access-Control-Allow-Origin`: 指定哪個來源可以讀取跨來源回應。這裡只允許 `https://example.com`。
- `Access-Control-Allow-Methods`: 在預檢回應中列出允許的方法。此例列出 `GET`、`POST` 和 `HEAD`。
- `Access-Control-Allow-Headers`: 在預檢回應中列出允許的請求標頭。此例明確允許 `X-Custom-Header`。
- `Access-Control-Allow-Credentials`: 當請求使用憑證模式 `include` 時，設為 `true` 才能讓 JavaScript 在通過其他 CORS 檢查後讀取回應。此時 `Access-Control-Allow-Origin` 必須是明確來源，不能使用 `*`。

透過這些 HTTP Header 的設置，伺服器可以精確地控制哪些跨域請求是被允許的，從而在開放必要的資源共享的同時，保護網站的安全。所以當前端開發串接API 時遇到遇到 CORS 問題時，最直接的解方就是後端工程師在伺服器端做 CORS 標頭的設定。


<br/>


## **Reference**

- [**OWASP：CSRF 防護**](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)
- [**Cross-Origin Resource Sharing (CORS)**](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)
- [**CORS 是什麼? 為什麼要有 CORS?**](https://www.explainthis.io/zh-hant/swe/what-is-cors)
- **[【Web】徹底理解同源政策（Same Origin Policy）](https://medium.someone.tw/web-%E5%BE%B9%E5%BA%95%E7%90%86%E8%A7%A3%E5%90%8C%E6%BA%90%E6%94%BF%E7%AD%96-same-origin-policy-3e884e4e8919)**
- **[網站安全🔒 Same Origin Policy 同源政策 ! 一切安全的基礎](https://medium.com/%E7%A8%8B%E5%BC%8F%E7%8C%BF%E5%90%83%E9%A6%99%E8%95%89/same-origin-policy-%E5%90%8C%E6%BA%90%E6%94%BF%E7%AD%96-%E4%B8%80%E5%88%87%E5%AE%89%E5%85%A8%E7%9A%84%E5%9F%BA%E7%A4%8E-36432565a226)**
- **[簡單弄懂同源政策 (Same Origin Policy) 與跨網域 (CORS)](https://medium.com/starbugs/%E5%BC%84%E6%87%82%E5%90%8C%E6%BA%90%E6%94%BF%E7%AD%96-same-origin-policy-%E8%88%87%E8%B7%A8%E7%B6%B2%E5%9F%9F-cors-e2e5c1a53a19)**
- **[[Web] 同源政策與跨來源資源共用（CORS）](https://pjchender.dev/webdev/web-cors/#%E7%B0%A1%E5%96%AE%E8%AB%8B%E6%B1%82%E8%88%87%E9%A0%90%E6%AA%A2%E8%AB%8B%E6%B1%82)**