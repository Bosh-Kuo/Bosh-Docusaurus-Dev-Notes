---
title: "一次學會瀏覽器常見的三種資料儲存方式 Cookie vs. SessionStorage vs. LocalStorage"
sidebar_label: "Cookie vs. SessionStorage vs. LocalStorage"
description: 本文章介紹了 HTTP 協議的無狀態特性以及在瀏覽器端常見的三種資料儲存方式：Cookie、SessionStorage 和 LocalStorage，並深入探討它們的特性、用途及差異。透過這些機制，我們可以在前端有效地保存狀態，改善使用者體驗並實現持久性的資料儲存。
last_update:
  date: 2024-10-01
keywords: [WebAPI, Cookie, SessionStorage, LocalStorage]
tags: [WebAPI]
---

> HTTP 本身是**無狀態**的，每個請求都能獨立理解。應用程式仍可在伺服器保存狀態，並用 Cookie 識別工作階段。前端重新整理網頁時，JavaScript 的記憶體狀態會重設，除非應用程式有另外保存並讀回。
> 為了解決這個問題，瀏覽器端提供了多種方式來保存資料，讓我們可以在不同的頁面之間保持狀態，甚至在關閉瀏覽器後也能保留資料。其中，**Cookie**、**SessionStorage** 和 **LocalStorage** 是三種常見的資料儲存方式，它們各自具有不同的特性和應用場景。接下來，我們將深入介紹這三者的用途與區別。

## **Cookie**

### **什麼是 Cookie？**

**Cookie** 是瀏覽器儲存的一小段資料，包含名稱、值與相關屬性。伺服器通常透過回應中的 `Set-Cookie` 標頭設定它。瀏覽器可在符合條件的請求中把 Cookie 送回，讓伺服器辨識使用者或查詢其工作階段。

### **Cookie 的特性**

- **大小限制**：可先以每個 Cookie 約 4 KB 估算，大小計算方式與網站可用的 Cookie 數量依瀏覽器而異。
- **安全性**：Cookie 經未加密連線傳送時可能被攔截。`Secure` 限制傳輸使用安全連線，`HttpOnly` 則另外限制 JavaScript 讀取 Cookie。
- **隱私性問題**：Cookie 被廣泛用於追踪使用者行為，因此可能對隱私造成影響。

### **Cookie 的結構**

下列項目常見於開發者工具的 Cookie 檢視介面，其中有些是 Cookie 屬性，有些是瀏覽器計算的欄位。

- **名稱 (Name)**：標識這個 Cookie 的名稱。
- **值 (Value)**：儲存的實際資料，例如使用者的識別碼。
- **域 (Domain)**：未設定 `Domain` 時，Cookie 限於設定它的主機。指定 `Domain` 後，可以涵蓋該網域及其子網域。
- **路徑 (Path)**：設定 Cookie 可以作用的 URL 路徑。
- **大小 (Size)**：表示這個 Cookie 的大小，以字節 (bytes) 為單位，通常由瀏覽器自動計算並顯示。
- **到期時間 (Expiration)**：`Expires` 或 `Max-Age` 可設定有效期。兩者皆省略時就是工作階段 Cookie，通常在工作階段結束時清除，但瀏覽器恢復工作階段時也可能還原它。
- **HttpOnly 標誌 (HttpOnly)**：讓 JavaScript 無法透過 `document.cookie` 讀取 Cookie，降低被 XSS 直接竊取的風險。惡意程式仍可能發出會攜帶 Cookie 的請求。
- **安全標誌 (Secure)**：一般會限制 Cookie 只經 HTTPS 傳送。
- **SameSite**：這個屬性控制 Cookie 何時可隨跨站請求送出，有助於降低 CSRF（跨站請求偽造）的風險。可能的值包括：
  - **Strict**：Cookie 只會在同一站點的請求中發送。
  - **Lax**：也允許部分跨站的頂層導覽，例如使用 GET 開啟一個連結。
  - **None**：允許瀏覽器政策所准許的跨站使用，且必須設定 `Secure`。
- **Partition Key**：針對分區 Cookie，瀏覽器會根據頂層網站等資訊分區，開發者工具會顯示分區鍵。
- **Cross Site**：瀏覽器開發者工具用來顯示跨站情境的欄位。判斷瀏覽器是否會送出 Cookie 時，仍須看 Cookie 屬性及請求情境。
- **優先級 (Priority)**：部分瀏覽器將此屬性當作清除 Cookie 時的優先順序提示。可能的值包括：
  - **Low**：低優先級。
  - **Medium**：中等優先級。
  - **High**：高優先級，這些 Cookie 更不容易被瀏覽器清除。

如果我們訪問一個網站，並且從開發者工具的「應用程式 (Application)」中打開它的 Cookie，我們可能會看到類似這樣的 Cookie 結構：

| **Name**   | **Value** | **Domain**  | **Path** | **Size** | **Expires**                   | **HttpOnly** | **Secure** | **SameSite** | **Partition Key** | **Cross Site** | **Priority** |
| ---------- | --------- | ----------- | -------- | -------- | ----------------------------- | ------------ | ---------- | ------------ | ----------------- | -------------- | ------------ |
| session_id | abc123xyz | example.com | /        | 19       | 2030-12-31 23:59:59 UTC | Yes          | Yes        | Lax          | —                 | —              | Medium       |
| lang       | en-US     | example.com | /        | 9        | Session                       | No           | No         | Strict       | —                 | —              | Low          |

### **Cookie 的用途**

- **會話管理**：保存使用者的登錄狀態，例如保持登入而不必在每次訪問新頁面時重新登入。
- **個人化設定**：記錄使用者的偏好，例如網站的語言選擇或顯示模式。
- **追踪和分析**：一些網站使用 Cookie 來記錄使用者的行為，進而提供更好的內容或目標廣告。

### **如何使用 JavaScript 操作 Cookie**

可用 `document.cookie` 設定及讀取 JavaScript 能存取的 Cookie。要刪除時，設定相同名稱與作用範圍的 Cookie 並讓它過期。

```jsx
// 建立或更新有效期為一小時的 Cookie
document.cookie = "username=JohnDoe; max-age=3600; path=/";

// 讀取 Cookie
console.log(document.cookie);

// 刪除 Cookie
document.cookie = "username=; max-age=0; path=/";
```

## **SessionStorage**

### **什麼是 SessionStorage？**

**SessionStorage** 是一種在單個瀏覽器會話（Session）中儲存 key/value 結構資料的機制。它與 LocalStorage 類似，但它依來源與目前分頁或視窗區隔，重新整理仍可保留資料，關閉分頁時該頁面工作階段結束。

### **SessionStorage 的**特性

- **範圍限制**：其他分頁有各自的儲存區。由 opener 開啟的新分頁一開始可能取得一份副本，但後續寫入互不相通。
- **持久性**：資料在頁面工作階段中保留，包含重新整理，也可能隨工作階段還原。
- **容量限制**：常見上限約為每個來源 5 MiB，實際存取仍受瀏覽器政策影響。

### **SessionStorage 的用途**

- **多頁表單流程**：在多步驟的表單中，SessionStorage 可以用來保存每個步驟的資料，避免使用者因頁面刷新而丟失已填寫的部分資料。
- **單次使用者操作的狀態儲存**：例如篩選或排序操作，可以使用 SessionStorage 保存這些狀態資訊，以便在頁面刷新時恢復先前的狀態，提升使用體驗的一致性。
- **臨時的會話狀態儲存**：在單一分頁保存暫時且非敏感的資料。同源 JavaScript 可讀取內容，因此把登入 token 存在這裡仍可能被 XSS 竊取。
- **路由跳轉過程中保存資料**：在多個路由之間跳轉時，SessionStorage 可以用來保存臨時狀態（如搜尋條件），避免因跳轉導致資料丟失。
- **單標籤頁的暫存資料**：在編輯過程中，將暫存資料保存到 SessionStorage，以便使用者離開後再次返回時能恢復編輯狀態。
- **防止重複提交**：可保存提交識別碼以減少同一分頁內的誤送。若必須確保請求不重複處理，應在伺服器端實作。

### **如何使用 JavaScript 操作 SessionStorage**

JavaScript 提供了簡單的 API 來創建、讀取、修改和刪除 SessionStorage 中的數據。

```jsx
// 儲存資料
sessionStorage.setItem("username", "JohnDoe");

// 讀取資料
console.log(sessionStorage.getItem("username"));

// 刪除資料
sessionStorage.removeItem("username");

// 清空所有資料
sessionStorage.clear();
```

## **LocalStorage**

### **什麼是 LocalStorage？**

**LocalStorage** 是一種在瀏覽器中存儲 key/value 結構資料的機制，適合儲存較長期的客戶端數據。與 SessionStorage 相似，但其數據在瀏覽器或標籤頁關閉後仍然保留，但可能受瀏覽器政策影響或被使用者清除。

### **LocalStorage 的特性**

- **範圍限制**：同來源且位於同一儲存分區的分頁可以共享資料。
- **持久性**：資料沒有內建有效期，但可能被使用者或瀏覽器清除。
- **容量限制**：常見上限約為每個來源 5 MiB。

### **LocalStorage 的用途**

- **長期儲存使用者偏好**：LocalStorage 可用來保存使用者的偏好設定，例如網站的語言、主題顏色等，即使使用者下次打開網站也能保持相同的個性化設定。
- **儲存使用者資料**：可以用來保存非敏感的使用者資料，例如使用者名稱，讓使用者不必在每次訪問時重新輸入。
- **儲存應用設定**：例如某個單頁應用的 UI 設定、側邊欄是否展開等設定，可以保存到 LocalStorage，方便使用者刷新頁面或再次訪問時保留相同的應用狀態。
- **離線應用支援**：LocalStorage 可用於儲存一些臨時資料，允許使用者在沒有網路連線的情況下繼續使用應用。例如，儲存需要在網路恢復時同步的資料。應用程式本身仍須能離線載入。
- **資料快取**：在一些不頻繁更新的資料（如靜態配置）情況下，LocalStorage 可以用來快取這些資料，避免每次請求都訪問伺服器，從而提升應用的響應速度。

### **如何使用 JavaScript 操作 LocalStorage**

JavaScript 提供了簡單的 API 來建立、讀取、修改和刪除 LocalStorage 中的資料。

```jsx
// 儲存資料
localStorage.setItem("username", "JohnDoe");

// 讀取資料
console.log(localStorage.getItem("username"));

// 刪除資料
localStorage.removeItem("username");

// 清空所有資料
localStorage.clear();
```

## **三者異同總整理**

| **特性**       | **Cookie**                                   | **SessionStorage**                         | **LocalStorage**                        |
| -------------- | -------------------------------------------- | ------------------------------------------ | --------------------------------------- |
| **持久性**     | 可設定有效期，或隨瀏覽器工作階段保存 | 在頁面工作階段內保留，包含重新整理 | 可跨次造訪保留，受瀏覽器政策及使用者清除影響                |
| **容量**       | 單筆約 4 KB                                 | 常見每來源約 5 MiB                         | 常見每來源約 5 MiB                           |
| **作用範圍**   | 主機或網域、路徑，另受站點及分區規則影響 | 來源及目前分頁或視窗 | 來源及儲存分區                |
| **安全性**     | 可設定 `Secure` 和 `HttpOnly` 標誌           | 只能被 JavaScript 存取，受 XSS 攻擊風險    | 只能被 JavaScript 存取，受 XSS 攻擊風險 |
| **伺服器通信** | 可隨 HTTP 請求自動傳送至伺服器               | 不會隨 HTTP 請求自動傳送                   | 不會隨 HTTP 請求自動傳送                |
| **用途**       | 會話管理、個人化設定、追踪與分析             | 單次會話中的暫存數據，防止頁面刷新資料丟失 | 長期儲存使用者設定、資料快取及離線支援  |

## **Reference**

- [**ExplainThis - 請描述 cookie, sessionStorage 和 localStorage 的差異**](https://www.explainthis.io/zh-hant/swe/cookie-sessionstorage-localstorage-difference)
- [**【JavaScript】Cookie、LocalStorage、SessionStorage**](https://molu.in/blog/JavaScript-cookie-localStorage-sessionStorage/)
- [**HTML Standard: Web storage**](https://html.spec.whatwg.org/multipage/webstorage.html)
- [**MDN: Set-Cookie**](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)
