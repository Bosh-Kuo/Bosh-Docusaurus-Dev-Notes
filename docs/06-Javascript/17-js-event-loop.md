---
title: "理解 JavaScript 的 Event Loop 機制: 並行處理(Concurrency)的秘密"
sidebar_label: "Event Loop"
description: 本篇介紹 JS 的 Event Loop 機制，解釋單線程的 JS 語言如何並行處理
last_update:
  date: 2023-03-23
keywords:
  - Javascript
  - Event Loop
  - Concurrency
  - Promise
  - Macro Task
  - Micro Task
tags:
  - Javascript
---

## **JavaScript 的運作方式**
瀏覽器中，網頁主執行緒（main thread）上的 JavaScript 一次只執行一件事。遇到複雜或耗時的操作時，這個執行緒可能會被**阻塞（blocked）**，讓程式無法繼續，甚至使整個網頁失去反應。執行環境提供非阻塞 I/O，並透過**事件循環（Event Loop）**安排後續的工作。


### **單線程(single threaded)**

同一個執行緒上的程式碼逐一執行，當前的工作必須先完成，下一個工作才能開始。少了同一執行緒上的程式碼同時執行的情況，比較容易掌握執行順序。非同步操作完成的順序仍可能造成**競爭條件（race condition）**。

然而，當程式碼需要進行一些複雜且耗時的操作時，這種設計就會顯得有些不足。例如，若程式向後端發送**同步請求**，主執行緒就會在等待回應時被阻塞，影響整個應用程式的效能和反應速度。

### **阻塞(Blocking)**
`阻塞（Blocking）`是指一個進程或線程因等待某個操作完成而停止執行的狀態，直到該操作完成後才會繼續執行下去。在阻塞狀態下，進程或線程無法進行其他任何操作，直到阻塞操作完成為止。舉例來說，大家一定都有經歷過按下某個按鈕後網頁當掉，任何按鈕網或選項都沒有反應的情況，這其實就是`阻塞(Blocking)`。當我們使用 JavaScript 進行網路請求時，如果使用了**同步請求**，則當瀏覽器發送請求給伺服器並等待回應時，JavaScript 的執行緒會進入阻塞狀態，無法進行其他任何操作，直到收到回應為止。在這個過程中，使用者無法與網頁進行互動，也無法執行其他任何 JavaScript 程式碼。

另一個常見的例子是使用**阻塞I/O操作**的文件讀取操作。當我們使用阻塞 I/O 操作從硬碟中讀取一個大型文件時，執行緒會等待所有數據從硬碟讀取到內存中後才繼續執行。在這個過程中，該執行緒是阻塞的，無法執行其他任何操作，因此會導致整個程式的執行速度變慢。


 <br/>


## **JavaScript 單執行緒卻可以並行處理(Concurrency)的祕密**
> 關於**Event Loop** 這個單元，我強力推薦讀者看這部介紹影片 [所以說event loop到底是什麼玩意兒？| Philip Roberts | JSConf EU](https://www.youtube.com/watch?v=8aGhZQkoFbQ&ab_channel=JSConf)

頁面的主執行緒一次只能執行一段 JavaScript，但頁面中的工作仍然可以並行處理。以瀏覽器為例，程式可以呼叫 `setTimeout` 或發送非同步網路請求，然後繼續執行其他程式碼。瀏覽器的 **Web APIs** 負責計時、網路等工作，執行環境的**事件循環**則安排對應的 JavaScript 回呼何時執行。

`事件循環(Event Loop)`是與 JS 的運行（runtime）環境相關的機制，它與 JS（引擎）本身無關。常見的運行環境有**瀏覽器**、**Node.js**，每種運行環境可能都有自己實現`事件循環(Event Loop)`的方式，那些我們在 JS 中寫的非同步事件其實都是運行環境提供的功能。

> 以下這張圖呈現了 JavaScript 執行環境(瀏覽器 or Node.js)的`事件循環(Event Loop)`組成

![event loop](https://res.cloudinary.com/djtoo8orh/image/upload/v1679560181/Docusaurus%20Blog/JS/Event%20Loop/event-loop-in-browser_nil5ob.png)


### **Event Loop 的運作方式**

事件循環運作方式非常簡單，它由四個主要的部分組成：Call Stack（呼叫堆疊）、執行環境 API、 Callback Queue（回呼佇列）和 Event Loop（事件循環）。

- `Call Stack（呼叫堆疊）` 是一個 **LIFO（後進先出）**的資料結構，用來存儲 JavaScript 函數的調用信息。當函數被調用時，它的調用信息就會被壓入 Call Stack 中，當函數執行完畢時，它的調用信息就會從 Call Stack 中彈出。
  
- `執行環境 API`：`document.querySelector`、`setTimeout` 和用於 AJAX 請求的 `XMLHttpRequest` 都是瀏覽器提供的 **Web APIs**。`document.querySelector` 會同步傳回結果。計時器和非同步的網路請求則由瀏覽器追蹤，在回呼可以執行時再安排工作。
  
- `Callback Queue`：在這個簡化的模型裡，可以把等待執行的回呼想成在一個 **FIFO（先進先出）**佇列裡排隊。瀏覽器實際上可以有多個工作佇列，另有一個微任務佇列。

- `Event Loop` 把上面的環節串起來。當目前的工作完成後，事件循環會處理待執行的微任務，接著挑選下一個可以執行的工作。沒有工作時，就等新的工作排入佇列。

:::info Loupe
[所以說event loop到底是什麼玩意兒？| Philip Roberts | JSConf EU](https://www.youtube.com/watch?v=8aGhZQkoFbQ&ab_channel=JSConf) 這部影片的講者開發了
[Loupe](http://latentflip.com/loupe/?code=JC5vbignYnV0dG9uJywgJ2NsaWNrJywgZnVuY3Rpb24gb25DbGljaygpIHsKICAgIHNldFRpbWVvdXQoZnVuY3Rpb24gdGltZXIoKSB7CiAgICAgICAgY29uc29sZS5sb2coJ1lvdSBjbGlja2VkIHRoZSBidXR0b24hJyk7ICAgIAogICAgfSwgMjAwMCk7Cn0pOwoKY29uc29sZS5sb2coIkhpISIpOwoKc2V0VGltZW91dChmdW5jdGlvbiB0aW1lb3V0KCkgewogICAgY29uc29sZS5sb2coIkNsaWNrIHRoZSBidXR0b24hIik7Cn0sIDUwMDApOwoKY29uc29sZS5sb2coIldlbGNvbWUgdG8gbG91cGUuIik7!!!PGJ1dHRvbj5DbGljayBtZSE8L2J1dHRvbj4%3D) 這個介紹 Event Loop 的互動式介面，可以讓讀者更清楚事件在 Event Loop 的哪個階段，強力推薦去玩玩看！
:::


### **非同步處理範例**

**Example: setTimeout**
```js
console.log('hi');

setTimeout(function () {
  console.log('there');
}, 1000);

console.log('JSConfEU');
// hi
// JSConfEU
// there
```

1. `console.log('hi')` 函數被加入到 Call Stack 中，被呼叫執行後被移出 Call Stack。
2. `setTimeout` 被呼叫，在瀏覽器註冊計時器後就回傳，從 Call Stack 移除。
3. `console.log('JSConfEU') `函數被加入到 Call Stack 中，被呼叫執行後被移出 Call Stack。
4. 指定的一秒延遲過後，瀏覽器會把執行計時器回呼的**工作（task，也常稱 macrotask）**排入佇列。
5. 當目前的 JavaScript 工作完成、待執行的微任務也處理完後，事件循環就可以選到這個工作，執行計時器的回呼。
6. `console.log('there')` 函數被加入到 Call Stack 中，被呼叫執行後被移出 Call Stack。



```mermaid
sequenceDiagram
    participant Call Stack
    participant Web APIs
    participant Callback Queue

    Call Stack-->>+Call Stack: console.log('hi');
    Call Stack->>+Web APIs: setTimeout
    Call Stack->>+Call Stack: console.log('JSConfEU');
    Web APIs->>-Callback Queue: console.log('there');
    loop Event Loop
        Callback Queue->>+Call Stack: console.log('there');
    end
    Call Stack-->>+Call Stack: console.log('there');

```


<br/>


## **工作佇列（task queue）:宏任務 (Macro Task) 與微任務 (Micro Task)**
像計時器、瀏覽器事件和非同步 XMLHttpRequest 這類 **Web API**，常透過回呼來通知我們發生了什麼事。不過，回呼何時執行，要看它由哪一種佇列處理。

### **什麼是宏任務(Macro Task)？** 
HTML 規格所稱的**工作（task）**，也常叫做**宏任務（macrotask）**，以便和微任務區分。舉例來說，瀏覽器可以排入工作來執行計時器的回呼、派送使用者輸入事件，或通知程式非同步 AJAX 請求已完成。瀏覽器的事件循環會挑選可執行的工作，這些工作中的 JavaScript 仍在對應的 JavaScript 執行緒上執行。


### **什麼是微任務(Micro Task)？**
Promise 的 `.then()` 回呼、`MutationObserver` 的通知和 `queueMicrotask()` 排入的回呼，都透過**微任務佇列（microtask queue）**執行。瀏覽器會在繼續下一個工作之前，把這個佇列清空。Node.js 的 `process.nextTick()` 則使用獨立的 next-tick 佇列。


### **宏任務 (Macro Task) 與微任務 (Micro Task)的順序**
瀏覽器的事件循環會從工作佇列中取出一個可執行的工作。這個工作可能又排入微任務，例如執行 Promise 的 `.then()` 時安排的回呼。目前的工作完成後，事件循環會先處理微任務佇列，再繼續下一個工作。執行微任務時若又排入新的微任務，也會在這一輪處理。


簡單來說，事件循環 (Event Loop) 的執行流程如下：

1. 從宏任務佇列中取出一個任務，放到呼叫棧中執行。
2. 當呼叫棧中的任務執行完成後，檢查微任務佇列是否有任務需要執行，如果有，就依次執行微任務佇列中的任務，直到微任務佇列為空。
3. 重複步驟 1。

**最後，我們來看一個簡單的範例來理解宏任務和微任務的執行順序：**

```js
console.log('1');

setTimeout(function() {
  console.log('2');
  Promise.resolve().then(function() {
    console.log('3');
  });
}, 0);

Promise.resolve().then(function() {
  console.log('4');
});

// 1 4 2 3
```

1. 首先執行 `console.log('1')`。接著呼叫 `setTimeout` 註冊計時器，到期時就會排入執行回呼的工作。

2. 接著，Promise.resolve().then()也會被執行，它是**微任務 (Micro Task)**，所以它會被推到 **Micro Task Queue** 中，等待事件循環(Event Loop)來執行它。在這個微任務中，console.log('4')會被執行。

3. 當 Call Stack 被清空後，事件循環(Event Loop)會開始運行，它會首先檢查 **Micro Task Queue**，發現有一個微任務要執行，因此它會執行Promise.resolve().then()，印出'4'。

4. 接著，事件循環(Event Loop)會檢查 Callback Queue，發現有一個宏任務 (Macro Task) 要執行，因此它會執行setTimeout()的回調函式。在這個宏任務中，console.log('2')會被執行，然後Promise.resolve().then()又被呼叫，並且它又是微任務(Micro Task)，所以它會被推到 **Micro Task Queue** 中，等待事件循環(Event Loop)來執行它。

5. 這個計時器的工作完成後，事件循環又會檢查 **Micro Task Queue**，執行剛才排入的回呼並印出 `3`。


<br/>


## **Reference**
- [HTML Standard：Event loops](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops)
- [HTML Standard：Timers](https://html.spec.whatwg.org/multipage/timers-and-user-prompts.html#timers)
- [Node.js：`queueMicrotask()` 與 `process.nextTick()`](https://nodejs.org/api/process.html#when-to-use-queuemicrotask-vs-processnexttick)
- [JavaScript - For Loop 常見的面試問題 (call stack, web apis, callback queue)](https://www.youtube.com/watch?v=smSZ4spzcrw&t=369s&ab_channel=WeiWei) (@WeiWei Youtube)
- [所以說event loop到底是什麼玩意兒？| Philip Roberts | JSConf EU](https://www.youtube.com/watch?v=8aGhZQkoFbQ&ab_channel=JSConf)
- **[Loupe](http://latentflip.com/loupe/?code=JC5vbignYnV0dG9uJywgJ2NsaWNrJywgZnVuY3Rpb24gb25DbGljaygpIHsKICAgIHNldFRpbWVvdXQoZnVuY3Rpb24gdGltZXIoKSB7CiAgICAgICAgY29uc29sZS5sb2coJ1lvdSBjbGlja2VkIHRoZSBidXR0b24hJyk7ICAgIAogICAgfSwgMjAwMCk7Cn0pOwoKY29uc29sZS5sb2coIkhpISIpOwoKc2V0VGltZW91dChmdW5jdGlvbiB0aW1lb3V0KCkgewogICAgY29uc29sZS5sb2coIkNsaWNrIHRoZSBidXR0b24hIik7Cn0sIDUwMDApOwoKY29uc29sZS5sb2coIldlbGNvbWUgdG8gbG91cGUuIik7!!!PGJ1dHRvbj5DbGljayBtZSE8L2J1dHRvbj4%3D)**
- **[Debounce & Throttle — 那些前端開發應該要知道的小事(一)](https://medium.com/@alexian853/debounce-throttle-%E9%82%A3%E4%BA%9B%E5%89%8D%E7%AB%AF%E9%96%8B%E7%99%BC%E6%87%89%E8%A9%B2%E8%A6%81%E7%9F%A5%E9%81%93%E7%9A%84%E5%B0%8F%E4%BA%8B-%E4%B8%80-76a73a8cbc39)**
- **[[JS] 理解 JavaScript 中的事件循環、堆疊、佇列和併發模式（Learn event loop, stack, queue, and concurrency mode of JavaScript in depth）](https://pjchender.dev/javascript/js-event-loop-stack-queue/) (@PJCHENder)**
- **[Javascript : Event Queue & Event Loop](https://vocus.cc/article/62fbb9affd8978000155f039)**
- **[我知道你懂 Event Loop，但你了解到多深？](https://yeefun.github.io/event-loop-in-depth/)**
