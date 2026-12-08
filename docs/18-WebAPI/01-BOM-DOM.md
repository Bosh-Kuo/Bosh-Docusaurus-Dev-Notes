---
title: "瀏覽器中的 JavaScript： BOM vs. DOM"
sidebar_label: "BOM & DOM"
description: 本篇文章探討 JavaScript 在瀏覽器中的兩個核心組件：瀏覽器物件模型（BOM）與文件物件模型（DOM）。本文章將解釋 BOM 和 DOM 的基本概念，以及它們在瀏覽器中如何被應用來與使用者界面互動。本文章旨在幫助 JS 初學者釐清，在不同執行環境下 JavaScript 的操作細節，特別是在瀏覽器環境中可使用的語法與操作。
last_update:
  date: 2024-05-04
keywords: [WebAPI, Javascript, browser, BOM, DOM]
tags: [WebAPI]
---

## **前言**

不知道大家剛開始學習 JS 的時候是否會跟我一樣好奇，我在寫前端時常常使用到的 **window.location**, **document.getElementById** 這些方法到了寫後端 NodeJS 時就不能使用了呢？這是因為我們在兩個不同的環境執行 JavaScript：瀏覽器和 Node.js。

**瀏覽器**和 **Node.js** 都實作 ECMAScript 所定義的 JavaScript，並各自提供符合其執行環境需求的 API。

- 在`瀏覽器環境`中，JavaScript 被賦予了操作瀏覽器的能力，比如訪問和修改網頁內容(DOM)、監聽用戶交互事件、控制瀏覽器窗口等。這些功能由瀏覽器提供的一些內置對象實現，比如 **window、document、navigator** 等。
- 而在 `Node.js 環境`中，JavaScript 被用於編寫伺服器端的程式，它沒有瀏覽器視窗或網頁的文件樹，但提供 **fs、http、path** 等模組來處理檔案、啟動伺服器等工作。也有些 API（例如 `fetch()`）在兩個環境都可使用。

![](https://res.cloudinary.com/djtoo8orh/image/upload/v1714833655/Docusaurus%20Blog/JS/BOM%20vs.%20DOM/runtime_in_browser_perwq9.jpg)

> runtime in browser - 圖片來源：**[The JavaScript Engine and Runtime](https://medium.com/@firatatalay/the-javascript-engine-and-runtime-708a3e56736a)**

![](https://res.cloudinary.com/djtoo8orh/image/upload/v1714833654/Docusaurus%20Blog/JS/BOM%20vs.%20DOM/runtime_in_Node_csg3su.jpg)

> runtime in Node.js - 圖片來源：**[The JavaScript Engine and Runtime](https://medium.com/@firatatalay/the-javascript-engine-and-runtime-708a3e56736a)**

回到今天的主題，實際上 **JavaScript** 這個程式語言的核心並沒有提供開發者在網頁的操作方法，這些操作方法都是由`瀏覽器`所提供，這些操作方法基本上會分別由這兩種物件所擁有：

- **BOM (Browser Object Model，瀏覽器物件模型)**
- **DOM (Document Object Model，文件物件模型)**

<br/>

## **BOM**

```mermaid
graph TD;
    window --> document
    window --> navigator
    window --> location
    window --> screen
    window --> history
    document --> DOM["DOM Tree"]

```

BOM 是「**瀏覽器物件模型(Browser Object Model)**」的縮寫，它提供了 JS 與瀏覽器窗口互動的能力，在 BOM 中，最頂層的物件是 `window`，它是一個代表瀏覽器窗口的物件，在網頁上，許多這類 API 可透過 `window` 取得。一些常見的 BOM 屬性與方法包括:

- **[window.navigator](https://developer.mozilla.org/en-US/docs/Web/API/Window/navigator)**: 提供瀏覽器的資訊與功能，例如 `navigator.userAgent` 提供使用者代理資訊，`navigator.geolocation` 可在取得權限後查詢位置。
- **[window.location](https://developer.mozilla.org/en-US/docs/Web/API/Window/location)**: 允許獲取和設置當前窗口的 URL 並與之互動。
- **[window.origin](https://developer.mozilla.org/en-US/docs/Web/API/Window/origin)**: 回傳序列化後的來源。一般 HTTP(S) 來源包含協定、主機名稱和通訊埠。
- **[window.history](https://developer.mozilla.org/en-US/docs/Web/API/Window/history)**: 提供操作瀏覽器會話歷史（頁面訪問記錄）的方法。
- **[window.screen](https://developer.mozilla.org/en-US/docs/Web/API/Window/screen)**: 包含有關用戶螢幕的信息，如寬度和高度。
- **[window.alert](https://developer.mozilla.org/en-US/docs/Web/API/Window/alert)**: 顯示一個警告對話框。
- **[window.open](https://developer.mozilla.org/en-US/docs/Web/API/Window/open)**: 依瀏覽器的彈出視窗規則開啟新視窗或分頁。
- **[window.close](https://developer.mozilla.org/en-US/docs/Web/API/Window/close)**: 關閉允許由程式關閉的視窗，例如透過 `window.open()` 開啟的視窗。
- **[window.scrollTo](https://developer.mozilla.org/en-US/docs/Web/API/Window/scrollTo)**: 將窗口滾動到特定位置。
- **[window.setTimeout](https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/setTimeout)**: 設置一個在指定時間後執行的定時器。
- **[window.setInterval](https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/setInterval)**: 設置一個在指定時間間隔重複執行的定時器。
- **[window.localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)**: 提供對本地存儲功能的訪問，允許你存儲、讀取和刪除在瀏覽器中保存的數據。
- **[window.sessionStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage)**: 與 **`localStorage`** 類似，但存儲的數據在頁面會話結束時被清除。
- **[window.addEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener)**: 用於在視窗上註冊事件處理器。文件和元素也透過 `EventTarget` 提供這個方法。
- **[window.removeEventListener](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/removeEventListener)**: 從事件目標移除事件處理器。
- **[window.fetch](https://developer.mozilla.org/en-US/docs/Web/API/WindowOrWorkerGlobalScope/fetch)**: 提供一個強大的 API 來進行非同步 HTTP 請求，是 XMLHttpRequest 的現代替代品。

**BOM** 對於 Web 開發來說非常重要，因為它使得開發者能夠與瀏覽器進行交互，實現動態的網頁效果和功能。雖然 BOM 的具體實現可能因瀏覽器而異，但大部分現代瀏覽器都提供了一致的 BOM 接口和功能

<br/>

## **DOM**

```mermaid
graph TD;
    document --> html
    html --> head
    html --> body
    head --> title
    head --> meta
    body --> h1
    body --> p
    body --> div

```

DOM 是「**文件物件模型(Document Object Model)**」的縮寫，DOM 將 HTML、XML 或 SVG 文檔表達為節點和對象的樹狀結構，這使得開發者可以通過 JavaScript 操縱這些元素。

### **DOM 的結構**

- **節點（Nodes）：** 文件、元素和文字都是不同類型的節點。屬性也有自己的節點型別，但它隸屬於元素，不是文件樹中的子節點。
- **元素（Elements）：** 文檔的標籤形成元素節點，它們代表文檔的結構。例如，`<div>`、`<p>`、`<a>` 等都是元素節點。
- **屬性（Attributes）：** 元素中的屬性，如 `class`、`id`、`href` 等，它們提供有關元素的額外信息。

### **DOM 的操作**

- **訪問節點**：可以使用各種方法訪問 DOM 樹中的節點，例如 `getElementById()`、`getElementsByTagName()`、`querySelector()` 等。
- **創建和修改節點**：可以使用 `createElement()`、`createTextNode()`、`appendChild()`、`removeChild()` 等方法來動態添加或刪除節點。
- **事件處理**：DOM 允許為元素分配事件處理程序，如點擊、鼠標移動、鍵盤事件等，使用 `addEventListener()` 和 `removeEventListener()` 方法來管理這些事件。

## **BOM 與 DOM 的區別**

**1. 功能範疇**

- **BOM**：關注於瀏覽器窗口及其相關功能，如窗口尺寸控制、URL 管理、歷史記錄、定時器等。
- **DOM**：專注於文檔的結構，允許對 HTML 和 XML 文檔中的元素進行增刪查改操作。

**2. 操作對象**

- **BOM**：操作對象是 `window`、`location`、`history` 等瀏覽器物件。
- **DOM**：操作對象是文件及其中的元素、文字節點與屬性等物件。`window.document` 就是兩者的連接點。

**3. 標準化**

- **BOM**：是非正式的統稱。各 API 分別由 HTML Standard 等規範定義。
- **DOM**：由 WHATWG 的 DOM Standard 定義文件模型及其 API。

## **Reference**

- **[重新認識 JavaScript: Day 11 前端工程師的主戰場：瀏覽器裡的 JavaScript](https://ithelp.ithome.com.tw/articles/10191666)**
- **[Differences between Node.js and the Browser](https://nodejs.org/en/learn/getting-started/differences-between-nodejs-and-the-browser#differences-between-nodejs-and-the-browser)**
- [**@MDN: Document Object Model (DOM)**](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)
- [**@MDN: Window**](https://developer.mozilla.org/en-US/docs/Web/API/Window)
- [**WHATWG DOM Standard**](https://dom.spec.whatwg.org/)
