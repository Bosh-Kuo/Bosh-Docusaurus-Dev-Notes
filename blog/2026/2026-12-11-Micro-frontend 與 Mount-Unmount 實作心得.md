---
title: Micro-frontend 實作心得：用 Mount/Unmount 把新 Codebase 的程式碼接回舊專案
slug: micro-frontend-mount-unmount
authors: bosh
description: 記錄我為了把新技術棧開發的功能放進舊專案，研究 micro-frontend 的過程：它的定義、與 Modular Monolith 的差別、常見的整合方式、Mount/Unmount + ESM 的運作原理、用 Shadow DOM 做 CSS 隔離，以及實際遇到的難點與心得。
keywords:
  [Micro-frontend, 微前端, Mount/Unmount, ESM, Shadow DOM, CSS 隔離, Module Federation, React, createRoot]
tags: [React, Micro-frontend, 實作紀錄]
date: 2026-12-11
image: https://res.cloudinary.com/djtoo8orh/image/upload/v1796977470/ChatGPT_%E5%9C%96%E5%83%8F_2026%E5%B9%B412%E6%9C%8811%E6%97%A5_%E4%B8%8B%E5%8D%8804_22_55_1_lvngwg.png
---

import {
  CallbackRefDemo,
  LifecyclePlayer,
  PortalDemo,
  PropertyRuleDemo,
  ShadowIsolationDemo,
} from '@site/src/components/ExampleComponents/MicroFrontend';

最近在工作上碰到一個需求：客戶長期使用的舊平台需要一個全新的流程編輯器，但我不想再用舊平台那套陳舊的技術棧寫它，而是想用我們新的 codebase 的新技術棧一次寫好，再放回舊平台給客戶使用。為了做到這件事，我花了一段時間研究 micro-frontend，也做了一個 POC 驗證 **Mount/Unmount + ESM** 這種整合方式。這個過程修正了我對 micro-frontend 的一些誤解，也讓我第一次比較完整地理解 Shadow DOM 在 CSS 隔離上能做到什麼、做不到什麼。這篇文章記錄我從問題出發、選擇方案、理解原理，到實作時踩到的坑與一些心得。

<!-- truncate -->

## **契機：當舊專案遇到新需求**

舊平台是客戶已經用了很多年的系統，技術棧停在 React 16、MUI v4 與 React Flow v11，套件版本陳舊，也累積了不少長期難以改動的設計缺陷。目前我們正在著手開發新平台作為下一代產品，目標是取代技術陳舊、接近改不動的舊專案。新平台用的是 React 19、Tailwind CSS v4、shadcn/ui、zustand 與 @xyflow/react。

我們的舊平台長期下來累積了大量難以改動的技術債，開發新功能的麻煩程度也因為這些技術債而不斷上升中。這次舊平台要做的新功能是一個全螢幕的流程編輯器，有自己的一套節點類型，畫面上也大量使用 Tooltip、Select、Dialog 這類彈出層。

過去，如果客戶有大型新功能的需求，我們常常會建議另外做一個客製化專案來提供新功能，避免繼續在舊專案上疊加功能。但這次客戶的需求是讓編輯器直接出現在舊平台裡，而我實在不想再用 React 16 和 MUI v4 從頭寫一個這麼複雜的編輯器。

![舊平台與新平台的技術棧，以及新功能夾在中間的處境](../assets/micro-frontend/problem.svg)

### **三條路，只有一條不會製造新的技術債**

我能想到的做法有三種：

![三種做法的比較：在舊平台用舊技術寫、先升級舊平台、在新平台寫再嵌進舊平台](../assets/micro-frontend/three-paths.svg)

- **A. 在舊平台用舊技術寫**：最快開始，但新功能會繼續疊在舊套件上。等到之後要搬到新平台時，又得再寫一次。
- **B. 先把舊平台整個升級**：React、MUI、React Flow 要一起升，影響的是整個客戶在用的系統，風險和成本都遠超過一個編輯器。
- **C. 在新平台寫，再嵌進舊平台**：新功能用新技術一次寫好，未來新平台也能直接使用。代價是我得解決「兩個專案怎麼拼在同一頁」這個問題。

我想藉這次機會嘗試看看第三條路，而「把兩個獨立開發的前端拼在同一頁」，正是 micro-frontend 在處理的事情。

<br/>

## **什麼是 Micro-frontend ?**

Martin Fowler 網站上那篇經典的 [Micro Frontends](https://martinfowler.com/articles/micro-frontends.html)（Cam Jackson，2019）是這樣定義的：

> An architectural style where independently deliverable frontend applications are composed into a greater whole.

翻成我自己的理解：**micro-frontend 是一種把多個可以獨立交付的前端應用，組合成一個完整產品的架構風格**。它把後端 microservices 的想法延伸到前端，業界在談它的時候，通常會提到這幾個特性：

- **獨立交付與部署**：每個部分可以有自己的 repo、自己的建置流程，改版時不必把整個產品一起重新發布。
- **技術棧無關**：每個部分可以選自己的框架與版本，不需要和其他部分統一。
- **程式碼與執行環境隔離**：各自的程式碼不共用全域狀態，也不依賴彼此的內部實作。
- **漸進式升級**：可以把老舊系統一塊一塊換成新的技術，而不是整個打掉重寫。
- **團隊自主**：不同團隊各自負責一塊功能，從前端一路負責到後端。

組合起來的時候，會有兩種角色：

- **宿主應用**（host application，也常叫 shell 或 container app）：負責頁面外框、路由與登入，決定什麼時候載入哪個子應用。在我的情境裡，是舊平台。
- **子應用**（micro app、remote，或直接叫 micro-frontend）：負責頁面裡的一塊功能。在我的情境裡，是新平台打包出來的流程編輯器。

![一個頁面由宿主應用與兩個子應用組成，各自來自不同的 repo、各自建置與部署](../assets/micro-frontend/mfe-composition.svg)

:::caution 名詞撞車

待會會提到的 Shadow DOM 裡也有一個「host」，指的是掛上 shadow root 的那個元素。為了避免混淆，這篇文章把整個舊平台稱為**宿主應用**，掛上 shadow root 的那個元素稱為**容器元素**（或 shadow host）。

:::

不管用哪種實作方式，要把子應用放進宿主，都得回答這四個問題。後面的章節會一一對應回這張表：

| 問題     | 要回答的事                         |
| :------- | :--------------------------------- |
| **載入** | 子應用的程式碼怎麼進到宿主的頁面？ |
| **掛載** | 畫在哪裡？什麼時候出現、拆掉？     |
| **溝通** | 資料怎麼傳進去？事件怎麼傳回來？   |
| **隔離** | 兩邊的 JS 與 CSS 怎麼互不干擾？    |

### **Micro-frontend 與 Modular Monolith 的差別**

研究的過程中，我發現大多數時候團隊開發真正需要的其實是 **Modular Monolith（模組化單體架構）**，而不是 micro-frontend。兩者都在「切分功能邊界」，差別在於**邊界畫在哪裡**：

![Modular Monolith 是一個 repo、一次建置、一次部署；Micro-frontend 是多個 repo 各自建置部署，在瀏覽器裡組合](../assets/micro-frontend/monolith-vs-mfe.svg)

|                  | Modular Monolith                   | Micro-frontend                         |
| :--------------- | :--------------------------------- | :------------------------------------- |
| **邊界在哪裡**   | 程式碼結構：資料夾、模組、匯出規則 | 交付單位：各自的 repo、建置與部署      |
| **建置與部署**   | 一次建置、一次部署                 | 各自建置、各自部署                     |
| **技術棧**       | 全專案共用同一套                   | 每個子應用可以不同                     |
| **執行期**       | 同一個 React、同一份全域 CSS       | 可能有多個 runtime，要自己處理隔離     |
| **跨模組的改動** | 一個 PR 就能改完、型別一路檢查     | 要協調多個專案的版本與介面             |
| **主要成本**     | 維持模組邊界的紀律                 | 載入、溝通、隔離、樣式一致性的基礎建設 |

Modular Monolith 的邊界是「約定」出來的，靠目錄結構和 lint 規則維持；micro-frontend 的邊界是「部署」出來的，靠獨立的建置與執行期組合維持。後者能換來技術棧與發布節奏的獨立，代價是所有跨邊界的事情都會變難。如果只是想讓程式碼好維護、團隊分工清楚，Modular Monolith 通常就夠了。

### **Micro-frontend 常見的整合方式**

Fowler 那篇文章把整合方式分成幾類：

| 整合方式                   | 做法                                                       |
| :------------------------- | :--------------------------------------------------------- |
| **伺服器端模板組合**       | 伺服器把各個子應用的 HTML 片段組成一頁再送出               |
| **建置期整合**             | 子應用發成套件，宿主把它們當依賴一起打包                   |
| **執行期整合：iframe**     | 每個子應用是一個獨立網頁，用 iframe 嵌進來                 |
| **執行期整合：JavaScript** | 宿主在執行期載入子應用的 JS，呼叫它提供的函式渲染到指定元素 |
| **執行期整合：Web Components** | 子應用包成自訂 HTML 標籤，宿主直接使用                 |

single-spa、qiankun、Module Federation 這些工具，大多落在「執行期整合：JavaScript」這一類，只是各自加上了路由調度、依賴共用之類的功能。對照我的情境，實際能考慮的選項有這五種：

![五種整合方式的示意：直接共用元件、iframe、Module Federation、Web Components、Mount/Unmount](../assets/micro-frontend/integration-options.svg)

- **直接共用 React 元件**：把編輯器發成 npm 套件，宿主直接在 JSX 裡使用。
- **iframe**：把子應用當成另一個網頁嵌進來，隔離最徹底。
- **Module Federation**：在執行期共用模組，常用來讓多個應用共用同一份 React。
- **Web Components**：把子應用包成自訂 HTML 標籤。
- **Mount/Unmount + ESM**：宿主給一個 DOM 容器，子應用用自己的 React 在裡面渲染。

我的做法是用 **Mount/Unmount + ESM**。宿主在需要時用動態 `import()` 載入子應用，再呼叫 `mount()` 把它掛到指定的容器裡，關閉時則呼叫 `unmount()`。宿主透過 props 傳入資料，子應用透過 callback 把事件傳回去。兩邊各自使用自己的 React root，子應用的 CSS 樣式表則用 Shadow DOM 隔離。

整理這些整合方式的時候，我也修正了自己以前的一個誤解。在這次研究之前，我一直以為 micro-frontend 專指 Module Federation 這個技術，因為每次看到相關文章，幾乎都在講 `remoteEntry.js`、`exposes`、`shared` 這些設定，久了就把兩者畫上了等號。直到實際比較過幾種整合方式，我才理解到：**micro-frontend 是一種前端架構風格（Architectural Style），而不是特定的框架、技術或設計模式。** 因此，使用 Module Federation、iframe 或 Web Components，不一定代表採用了微前端架構；反過來，不使用這些技術，也可以實現微前端。

:::note 怎麼判斷是不是 micro-frontend？

判斷一個系統是不是 micro-frontend，看的是「交付單位怎麼切」，而不是「用了哪個技術」。在同一個 repo 裡用 Module Federation 拆 chunk 共用元件，本質上仍是一個單體；反過來，只要子應用能獨立開發與交付，宿主在執行期把它掛上去，用最樸素的 `import()` 加上一個 `mount()` 函式也是 micro-frontend。

:::

:::tip 我的 POC 算哪一種？

照 Fowler 的分類，我目前把子應用打包成 ESM 檔，再交給宿主一起建置，其實比較接近「建置期整合」：子應用每次改版，宿主都要重新建置一次，還沒有做到真正的獨立部署。Fowler 也提到建置期整合會變成各部分一起發布的「lockstep release」。如果之後要讓子應用獨立部署，宿主可以改成在執行期從一個 URL 載入子應用的 ESM，`mount()` 這層介面完全不用改。

:::

### **回到我的問題：為什麼選 Mount/Unmount + ESM**

我的限制很明確：

- 宿主是 **React 16**，子應用是 **React 19**，兩邊的 React 版本不可能統一。
- 編輯器要**全螢幕**，而且有大量 Tooltip、Select、Dialog 之類的彈出層。
- 宿主與子應用要能**互傳物件與函式**，例如初始資料、儲存與關閉的 callback。
- 兩邊的 CSS 生態完全不同（MUI v4 的 JSS 對上 Tailwind CSS），必須能**隔離**。

拿這些限制逐一比對：

| 方案                    | React 版本可以不同   | 全螢幕與彈出層 | 互傳物件與函式      | CSS 隔離              | 額外成本                         |
| :---------------------- | :------------------- | :------------- | :------------------ | :-------------------- | :------------------------------- |
| 直接共用元件            | ❌ 不行              | ✅             | ✅                  | ❌ 沒有               | 低                               |
| iframe                  | ✅                   | ❌ 被框住      | ❌ 只能 postMessage | ✅ 完全隔離           | 另一份頁面的載入、登入與尺寸同步 |
| Module Federation       | ⚠️ 共用 React 就不行 | ✅             | ✅                  | ❌ 要另外處理         | 兩邊的建置設定                   |
| Web Components          | ✅                   | ✅             | ⚠️ React 16 不方便  | ✅ 可搭配 Shadow DOM  | 中                               |
| **Mount/Unmount + ESM** | ✅                   | ✅             | ✅                  | ✅ 搭配 Shadow DOM    | 低，但邊界情況要自己處理         |

- **直接共用元件**行不通的原因很單純：同一棵元件樹只能由一個 React 執行，React 16 跑不了用 React 19 hooks 寫成的元件。
- **iframe** 的隔離最徹底，但它是另一個網頁：彈出層和 overlay 出不了框，資料只能透過 `postMessage` 序列化傳遞，還要另外處理登入狀態與尺寸同步。
- **Module Federation** 的強項是共用依賴，但兩邊版本不同就共用不起來，等於沒有用到它的優勢，卻要改兩邊的建置設定。
- **Web Components** 其實就是 Mount/Unmount 的一種包裝（`connectedCallback` 對應 mount，`disconnectedCallback` 對應 unmount），但 React 16 對 custom element 的支援不好，傳物件和接事件都要靠 ref 手動處理。

single-spa、qiankun 這類框架的核心，其實也是 `bootstrap / mount / unmount` 這組生命週期，外加路由與多個子應用的調度。我只有一個子應用，而且由宿主自己決定什麼時候開關，所以只取最核心的 mount / unmount，不引入整套框架。

<br/>

## **Mount/Unmount 的原理**

### **宿主只交出一個容器，子應用自己帶 React 來**

我習慣把它想成插座和電器：宿主提供插座（DOM 容器），子應用自己帶電器和馬達（React runtime）。兩邊之間的介面只有一個函式：

```ts title="子應用對外公開的介面"
export function mount(
  host: HTMLElement,
  props: {
    primaryColor?: string; // 宿主的主題色
    onClose?: () => void; // 使用者關閉編輯器時呼叫
    onSave?: (draft: FlowDraft) => void; // 使用者儲存時呼叫，draft 是純 JSON
  },
): {
  update(next: Partial<typeof props>): void; // 更新 props，不重新 mount
  unmount(): void; // 拆掉並清理乾淨
};
```

![宿主與子應用之間只透過 mount、update、unmount 與 callback 溝通](../assets/micro-frontend/mount-contract.svg)

穿過中間那條線的，全都是**DOM 節點、普通物件和普通函式**。這些是任何 JavaScript 程式都看得懂的東西，跟用哪個版本的 React、甚至有沒有用 React 都無關。這就是 React 16 和 React 19 能在同一頁共存的關鍵。

### **一次完整的生命週期**

```mermaid
sequenceDiagram
    autonumber
    participant H as 宿主應用（React 16）
    participant D as 容器元素（DOM）
    participant A as 子應用（React 19）

    rect rgba(46, 111, 142, 0.08)
    Note over H,A: 開啟
    H->>D: 建立空的容器
    H->>A: import() 載入子應用
    H->>A: mount(容器, props)
    A->>D: 建立 shadow root 與 React root，渲染畫面
    A-->>H: 回傳 { update, unmount }
    end
    rect rgba(194, 65, 12, 0.06)
    Note over H,A: 使用中
    H->>A: update(新的 props)
    A-->>H: 呼叫 callback：onSave、onClose
    end
    rect rgba(46, 111, 142, 0.08)
    Note over H,A: 關閉
    H->>A: unmount()
    A->>D: 清掉自己建立的一切
    H->>D: 移除容器
    end
```

1. 宿主決定「現在要開編輯器」，在畫面上準備一個空的容器元素。
2. 子應用的程式碼在這時才下載，宿主的首頁不會因此變大。
3. 宿主把容器和初始資料交給子應用。
4. 子應用在容器上建立 shadow root 和自己的 React root。從此容器內部歸子應用管。
5. 宿主拿到兩個普通函式，之後只靠它們控制子應用。
6. 宿主的資料變了（例如主題色），只要 `update`，不必重新掛載，子應用的狀態都會保留。
7. 子應用要通知宿主時，就呼叫宿主當初給的函式。
8. 宿主決定關閉，請子應用自己收拾。
9. 子應用卸載 React root、移除事件監聽與樣式，不留下任何東西。
10. 宿主把容器拿掉，畫面回到原本的樣子。

### **為什麼一定要交接 DOM 節點，而不是元件？**

最直覺的做法，是把子應用的元件直接寫在宿主的 JSX 裡，但這條路走不通。新需求的元件寫在宿主的 JSX 裡，就會由宿主的 React 16 建立元素、執行它的 `useState`，可是元件內部用的是 React 19 的 hooks，React 16 找不到對應的 dispatcher，就會丟出 Invalid hook call，兩個版本的元素格式也不相容。

**同一棵元件樹只能由一個 React 執行。** 所以宿主只渲染一個空的 `<div>`，把這個 DOM 節點交出去，子應用再用自己的 React 在節點裡建立另一棵樹。這樣行得通，是因為 React 本來就允許同一個網頁有多個 React root：每呼叫一次 `createRoot(元素)` 就是一個，各自用 `root.render()` 開始、用 `root.unmount()` 結束。Mount/Unmount 只是讓兩個 root 屬於不同版本的 React，彼此透過一個 DOM 節點交接。

實作的時候，我給自己定了三條規則：

- **每個節點只有一個主人**：容器元素本身歸宿主；容器**裡面**的一切歸子應用。宿主永遠不碰容器的內容，子應用也不碰容器外面。
- **mount 與 unmount 一定成對**：子應用在 mount 時建立的東西（React root、事件監聽、樣式），都要在 unmount 時收回，反覆開關才不會越積越多。
- **資料變了用 update，不重新 mount**：重新 mount 會讓子應用的狀態全部消失（例如畫布上已經拉好的節點），update 只更新 props，狀態保留。

<br/>

## **CSS 隔離**

### **兩邊的全域樣式會互相打到**

JavaScript 靠「各自的 React root」分開了，但 CSS 不一樣：**載入到頁面的 CSS 預設對整個頁面生效**。兩個專案放在同一頁，雙向都會出事：

![沒有隔離時，舊平台的全域 CSS 打到新功能，新功能的 CSS 打到舊畫面](../assets/micro-frontend/css-collision.svg)

1. 舊平台全域載入了 React Flow v11 的樣式，class 名稱和 @xyflow/react 一樣是 `.react-flow__node`，會改到新的編輯器；`body * { font-family }` 這類規則也會套到編輯器上。
2. 新功能的 Tailwind CSS 會重設 `*` 的 margin、`button` 的外觀，如果直接進入頁面，就會改到 MUI 的舊畫面。

常見的隔離方式我也比較過：

| 做法                    | 能不能擋住對方的全域規則                                   |
| :---------------------- | :--------------------------------------------------------- |
| 命名前綴、CSS Modules   | 只能管住自己的 class，擋不住 `body *`、`button` 這種選擇器 |
| iframe                  | 擋得住，但前面已經因為彈出層與溝通成本排除                 |
| **Shadow DOM**          | 瀏覽器原生的樣式邊界，雙向都擋                             |

### **以 Shadow DOM + `all: initial` 隔離 CSS 樣式表範圍** {#shadow-dom-擋住選擇器但擋不住繼承}

為了避免新舊專案的 CSS 互相干擾，我們可以用 Shadow DOM 隔離兩邊的 CSS 樣式表範圍。只要在容器元素上呼叫 `attachShadow()`，就會在它底下開一棵獨立的子樹（shadow root）。瀏覽器把 document 和每個 shadow root 當成各自的範圍（tree scope），**樣式表只作用在自己的範圍，選擇器不會跨過邊界**。

![外部選擇器進不去 shadow root，內部樣式出不去；但外部規則選得到容器元素本身，可繼承屬性會從容器傳進去](../assets/micro-frontend/shadow-boundary.svg)

一開始我以為這樣就隔離乾淨了，實測才發現：選擇器的路確實被擋住，但「繼承」走的是元素的父子關係。外部的 `body *` 選不到 shadow root 裡的元素，卻**選得到容器元素本身**（它是 body 的後代），容器身上的字型、字距、顏色就會一路繼承進去。下面這個實驗是真的在瀏覽器裡建立 shadow root，可以直接觀察：

<ShadowIsolationDemo />

所以我在 shadow root 的第一層元素上加了 `all: initial`，把所有繼承來的屬性切斷，再重新指定需要的字型與顏色。`all` 不會影響 CSS 自訂屬性，所以主題變數仍然能正常往下傳。

### **Shadow DOM 的四個漏洞**

除了繼承，還有幾件事是 Shadow DOM 擋不住、或在 shadow root 裡會失效的：

| 漏洞               | 原因                                                                                       | 我的處理                                  |
| :----------------- | :----------------------------------------------------------------------------------------- | :---------------------------------------- |
| **可繼承屬性**     | 外部規則選得到容器元素，字型、字距、顏色會繼承進去                                         | shadow 第一層 `all: initial` 切斷再重設   |
| **rem 單位**       | rem 永遠以 document 的 `<html>` 字級計算，宿主改字級就會跟著縮放                           | 舊平台維持 16px，記錄為風險               |
| **全域註冊的規則** | `@property`、`@font-face` 是向整份文件註冊的定義，寫在 shadow root 裡會被忽略              | `@property` 搬到 document；字型由宿主載入 |
| **跑出去的彈出層** | Tooltip、Select 的 portal 預設掛到 `document.body`，離開 shadow root 就拿不到樣式          | 提供一個 shadow root 內的 portal 容器     |

其中最不直覺的是 `@property`。Tailwind CSS v4 的 `shadow-md` 大致會產生 `box-shadow: var(--tw-ring-shadow), var(--tw-shadow)`，元素沒有加 `ring-*` 時，`--tw-ring-shadow` 靠 `@property` 宣告的初始值 `0 0 #0000` 撐住。一旦 `@property` 被忽略，`var()` 沒有值，**整條 box-shadow 宣告就失效**，陰影直接消失：

<PropertyRuleDemo />

`@property` 和 `@font-face` 的共同點是：它們不是「讓某些元素套用某些樣式」，而是「向整份文件註冊一個定義」，例如字型清單屬於 `document.fonts`。所以我的做法是把 `@property` 從 CSS 字串裡抽出來，掛到 document 上；字型則乾脆不打包，直接使用宿主已經載入的字型。

<br/>

## **實作總覽**

### **同一件事，兩個專案各負責一半**

實作時最容易混亂的，是分不清楚現在在看哪一邊的程式碼。我把兩邊的責任整理成這樣：

| 宿主應用（舊平台）                         | 子應用（新平台）                             |
| :----------------------------------------- | :------------------------------------------- |
| 決定何時開、何時關                         | 對外提供 `mount()`                           |
| 提供全螢幕的容器元素                       | 在容器上建立 shadow root，隔離 CSS           |
| 用 `import()` 載入子應用                   | 把自己的樣式放進 shadow root                 |
| 傳入資料與 callback，資料變了呼叫 `update` | 建立自己的 React 19 root                     |
| 關閉時呼叫 `unmount`                       | 讓彈出層留在 shadow root 裡                  |
| 處理宿主自己的事：捲動鎖定、事件冒泡       | 收到 `unmount` 就清乾淨；打包成 ESM          |

### **實際的 DOM 怎麼長出來、又怎麼消失**

前面的生命週期是概念版，下面是實作版：每一步標出是哪一邊在執行、DOM 變成什麼樣子、對應哪段程式碼。

<LifecyclePlayer />

### **宿主應用視角**

宿主這一側的工作全部集中在一個元件裡，可以歸納成四件事：給容器、載入、轉交、收尾。

```jsx title="EditorHost.jsx（宿主）"
function EditorHost({ onClose }) {
  const containerRef = useRef(null); // ① 給容器：之後指向容器 div
  const instanceRef = useRef(null); // 存 mount() 回傳的 { update, unmount }
  const onCloseRef = useRef(onClose); // ③ 轉交：永遠保存最新的 onClose
  onCloseRef.current = onClose;
  const primaryColor = useTheme().palette.primary.main;

  useEffect(() => {
    let cancelled = false;
    // ② 載入：用到才下載
    import('@new-platform/micro-apps/flow-editor').then(({ mount }) => {
      if (cancelled || !containerRef.current) return;
      instanceRef.current = mount(containerRef.current, {
        primaryColor,
        onClose: () => onCloseRef.current(),
      });
    });
    // ④ 收尾
    return () => {
      cancelled = true;
      instanceRef.current?.unmount();
      instanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    instanceRef.current?.update({ primaryColor });
  }, [primaryColor]);

  // ① 給容器：直接建在 body 底下
  return ReactDOM.createPortal(
    <div ref={containerRef} style={{ position: 'fixed', inset: 0, zIndex: 1300 }} />,
    document.body,
  );
}
```

#### **給容器：用 createPortal 把 div 直接建在 body 底下**

React 預設把子元件的 DOM 放在父元件的 DOM 裡。`createPortal(div, document.body)` 讓這個 div **從一開始就建在 body 底下**，但它在元件樹中仍然是列表頁的子元件，所以 context 照樣讀得到，關閉時 React 也會自動把它移除。這樣做是為了避開祖先元素的 `transform`、`overflow`：只要祖先有 `transform`，`position: fixed` 就會改成相對於那個祖先定位，沒辦法蓋滿畫面。

<PortalDemo />

容器準備好之後，`ref` 讓宿主拿到真實的 DOM 節點，再當成一般參數傳給 `mount()`。子應用不知道宿主用什麼框架，它只拿到一個 `HTMLElement`。

#### **載入：`import()` 用到才下載，`cancelled` 防止「載完人已經走了」**

動態 `import()` 讓打包工具把子應用切成獨立的 chunk，只有使用者打開編輯器時才下載。但下載需要時間，如果下載期間使用者就離開了，cleanup 會先把 `cancelled` 設成 `true`，下載完成時就不會把子應用掛到一個已經不存在的容器上，留下沒人清理的 React root。

#### **轉交：callback 為什麼要用 useRef 包一層**

這是我一開始最困惑的地方。關鍵在於 **mount 只執行一次**（effect 依賴是 `[]`），但父層每次 render 都可能給一個新的 `onClose`：

<CallbackRefDemo />

- **直接傳**：mount 時抓住當下的 `onClose`，之後永遠是它，也就是 stale closure。現在的 `onClose` 只是關閉 state，暫時看不出問題，但只要它用到會變動的 state，就會讀到舊值。
- **放進依賴**：父層傳的是 inline 箭頭函式，每次 render 都是新的參考，於是每次都 unmount 再 mount，畫布上的東西全部消失。
- **用 ref 轉接**：傳出去的轉接函式永遠不變，被呼叫時才去讀 ref 的當下值。這通常叫 **latest ref pattern**，React 19 的 `useEffectEvent` 就是官方版本；宿主是 React 16，只能手寫。

主題色這類「資料」的變化，則交給 `update()` 轉交，不重新 mount。

#### **收尾，以及宿主要多注意的兩件事**

Host 卸載時，cleanup 呼叫 `unmount()` 讓子應用自己清理，接著 React 16 把容器從 body 移除。除此之外，有兩件事是宿主要特別注意的。

第一件是**事件會沿著宿主的元件樹冒泡**。React 16 把事件監聽器掛在 `document` 上。在編輯器裡點擊時，原生事件冒泡出 shadow root，瀏覽器會把 `event.target` 換成容器元素（這叫 retarget），React 16 就把它當成「點了 EditorHost 的 div」，再沿著**元件樹**通知更上層的元件：

```mermaid
flowchart LR
    A["子應用的按鈕<br/>React 19 先處理"] --> B["跨出 shadow root<br/>target 換成容器"]
    B --> C["到達 document<br/>React 16 接手"]
    C --> D["沿元件樹冒泡<br/>EditorHost → 列表頁"]

    classDef app fill:#fbe9df,stroke:#c2410c,color:#1e293b,stroke-width:2px;
    classDef host fill:#e3eef3,stroke:#2e6f8e,color:#1e293b,stroke-width:2px;
    classDef edge fill:#fff,stroke:#1e293b,color:#1e293b,stroke-width:2px,stroke-dasharray:5 4;
    class A app;
    class B edge;
    class C,D host;
```

如果宿主的祖先元件有全域快捷鍵之類的 `onKeyDown`，在編輯器裡打字也可能觸發它。React Flow 的點擊選取也曾因為 retarget 出問題：它用 `event.target` 判斷滑鼠是否在節點外放開，結果每次點擊都被當成在外面放開。在 shadow DOM 外要判斷真正被點到的元素，應該用 `event.composedPath()[0]`。

第二件是**捲動鎖定要鎖 `<html>`，不要鎖 `<body>`**。編輯器開著的時候，宿主要鎖住背景頁面的捲動；而編輯器裡的 Base UI Dialog 開啟時，也會自己鎖一次捲動。Base UI 的做法是：開啟時先記住 `<body>` 當下的 inline style，關閉後等到下一個 tick 才把記住的值寫回去。如果宿主也鎖在 `<body>` 上，雙方就會互相覆寫：

![宿主鎖 body 時，Base UI 會在宿主還原之後，把它記住的 overflow: hidden 寫回去；改鎖 html 後，Base UI 直接略過鎖定，body 從頭到尾沒被改動](../assets/micro-frontend/scroll-lock.svg)

問題出在第二步：Base UI 記住的「原始值」其實是宿主剛鎖上去的 `hidden`。等宿主先把 `<body>` 還原，Base UI 又在下一個 tick 把 `hidden` 寫回去，頁面就從此不能捲動。改鎖 `<html>` 之後，Base UI 開啟時發現 `<html>` 已經是 `overflow: hidden`，就直接略過自己的鎖定，完全不去動 `<body>`，兩邊也就不會再互相覆寫。

### **子應用視角**

子應用對外只有一個 `mount()`，真正的工作交給一個和編輯器無關的共用工具，之後新的子應用也能重用：

```tsx title="flow-editor/index.tsx（子應用）"
export function mount(host: HTMLElement, initialProps: FlowEditorProps = {}) {
  const shadow = createShadowMount(host, { styleId: 'flow-editor', css });
  let props = initialProps;

  const render = () => {
    shadow.setThemeVariables({ '--primary': props.primaryColor, '--ring': props.primaryColor });
    shadow.render(
      <PortalContainerContext.Provider value={shadow.portalRoot}>
        <FlowEditor onClose={props.onClose} onSave={props.onSave} />
      </PortalContainerContext.Provider>,
    );
  };

  render();
  return {
    update(next) {
      props = { ...props, ...next };
      render();
    },
    unmount() {
      shadow.unmount();
    },
  };
}
```

#### **第一步：在容器上開 shadow root，蓋出三層結構**

```ts title="utils/shadowMount.ts（子應用）"
export function createShadowMount(host: HTMLElement, { styleId, css }: ShadowMountOptions) {
  // 同一個元素只能 attachShadow 一次，有就重用
  const shadowRoot = host.shadowRoot ?? host.attachShadow({ mode: 'open' });
  shadowRoot.replaceChildren();
  shadowRoot.adoptedStyleSheets = [getSharedStyles(styleId, css).shadowSheet];

  const themeScope = document.createElement('div'); // 主題變數與繼承邊界
  themeScope.style.display = 'contents';
  const appRoot = document.createElement('div'); // React root 的位置
  appRoot.style.height = '100%';
  const portalRoot = document.createElement('div'); // 彈出層的落腳處
  themeScope.append(appRoot, portalRoot);
  shadowRoot.append(themeScope);

  let root: Root | null = createRoot(appRoot);

  return {
    portalRoot,
    render: (node: ReactNode) => root?.render(node),
    setThemeVariables(variables: Record<string, string | undefined>) {
      for (const [name, value] of Object.entries(variables)) {
        if (value) themeScope.style.setProperty(name, value);
        else themeScope.style.removeProperty(name);
      }
    },
    unmount() {
      root?.unmount();
      root = null;
      shadowRoot.replaceChildren();
      shadowRoot.adoptedStyleSheets = [];
    },
  };
}
```

建出來的結構長這樣：

```text
<div> 容器元素                      ← 宿主提供
└ #shadow-root (open)               ← 子應用的樣式表放這裡
  └ theme-scope                     ← display: contents；主題變數、all: initial
    ├ app-root                      ← createRoot() 的位置
    └ portal-root                   ← Tooltip、Select、Dialog 的落腳處
document.adoptedStyleSheets += [@property 規則]
```

`attachShadow()` 和 `shadowRoot` 都是瀏覽器內建的 Web Components API，和 React 無關，一般的 `<div>` 本來就能用。這裡有兩個要點：

- **同一個元素只能 attachShadow 一次**，而且建立後無法移除，所以先看 `host.shadowRoot` 有沒有現成的可以重用。這也讓它能撐過 React 18 以上 StrictMode「mount → cleanup → mount」的重跑。
- **有了 shadow root，瀏覽器就改畫 shadow tree**。元素原本的子元素（light DOM）只會出現在 `<slot>` 的位置，所以宿主的容器必須是空的，放在裡面的 loading 會在 mount 後消失。

theme-scope 用 `display: contents`，自己不產生盒子，只當主題變數和字型的源頭；它同時包住 app-root 與 portal-root，彈出層才拿得到同一套主題。主題色是用 inline style 設在 theme-scope 上的 CSS 變數，優先權最高，底下所有元素都會繼承。

#### **第二步：把 CSS 放進 shadow root**

shadow root 裡沒有 `<link>` 可以用，所以 CSS 要先變成字串，再變成「可以掛到 shadow root 上的樣式表物件」：

```mermaid
flowchart LR
    A["styles.css"] -->|"Vite ?inline"| B["一段 CSS 字串"]
    B -->|"splitPropertyRules"| C["其餘 CSS"]
    B -->|"splitPropertyRules"| D["@property 規則"]
    C --> E["shadowSheet<br/>→ shadowRoot.adoptedStyleSheets"]
    D --> F["documentSheet<br/>→ document.adoptedStyleSheets<br/>（只加一次）"]

    classDef app fill:#fbe9df,stroke:#c2410c,color:#1e293b,stroke-width:2px;
    classDef doc fill:#e3eef3,stroke:#2e6f8e,color:#1e293b,stroke-width:2px;
    class A,B,C,E app;
    class D,F doc;
```

```ts title="utils/shadowMount.ts（子應用）"
const PROPERTY_RULE_PATTERN = /@property\s+--[\w-]+\s*\{[^}]*\}/g;
const sharedStylesById = new Map<string, SharedStyles>();

function getSharedStyles(styleId: string, css: string): SharedStyles {
  const cached = sharedStylesById.get(styleId);
  if (cached) return cached;

  const propertyCss = (css.match(PROPERTY_RULE_PATTERN) ?? []).join('\n');
  const shadowSheet = new CSSStyleSheet();
  shadowSheet.replaceSync(css.replace(PROPERTY_RULE_PATTERN, ''));
  const documentSheet = new CSSStyleSheet();
  documentSheet.replaceSync(propertyCss);
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, documentSheet];

  const styles = { shadowSheet, documentSheet };
  sharedStylesById.set(styleId, styles);
  return styles;
}
```

`new CSSStyleSheet()` 建立的叫 **constructable stylesheet**，`replaceSync(css字串)` 會用字串整個取代它的內容。它不在 DOM 裡，可以同時被多個 shadow root 共用：CSS 只需要解析一次，我實測連續開關 20 次，document 上的樣式表也只有 1 張。開發時改 Tailwind class，HMR 只要對同一張表呼叫 `replaceSync`，所有實例就會立刻更新，不用整頁重新載入。

#### **第三步：讓彈出層留在 shadow root 裡**

Base UI 的 Tooltip、Select、Dialog 預設會掛到 `document.body`，在子應用裡就會跑出 shadow root、拿不到樣式。我的做法是用一個 Context 把 portal-root 傳下去，再把 shadcn/ui 元件裡的 Portal 各改一行：

```tsx title="components/ui/popover.tsx（子應用）"
<PopoverPrimitive.Portal container={usePortalContainer()}>
```

這個改動不會影響新平台本身：新平台正常渲染時沒有 Provider，`usePortalContainer()` 回傳 `undefined`，等於沒傳 `container`，Base UI 照舊掛到 body。只有透過 `mount()` 渲染時，外層才有 Provider。

:::caution
之後用 `shadcn add` 新增有彈出層的元件時，CLI 產生的程式碼不會有 `container`，要記得手動補上。忘記補的話，新平台本身一切正常，只有在子應用裡會壞，所以不容易發現。
:::

#### **第四步：styles.css 的三個關鍵寫法**

```css title="flow-editor/styles.css（子應用）"
@import '../../index.css'; /* 新平台的 Tailwind 與 design token，單一來源 */
@import '@xyflow/react/dist/style.css' layer(components); /* ① 放進 layer */
@source not '../../pages'; /* ② 不從新平台的頁面收集 class */

@layer base {
  /* ③ 切斷從容器元素繼承來的一切，再重新指定 */
  [data-slot='mfe-theme-scope'] {
    all: initial;
    display: contents;
    font-family: 'Roboto', 'Noto Sans TC', sans-serif;
  }
}
```

1. **`@layer`**：Tailwind 宣告了 `theme < base < components < utilities` 的順序，越後面優先權越高；**沒放進任何 layer 的 CSS 比所有 layer 都高**。所以 React Flow 的預設樣式要放進 `components`，元件上的 utility class 才改得動它。
2. **`@source not`**：Tailwind 只為原始碼裡出現的 class 產生 CSS。子應用 import 了新平台的 `index.css`，會掃描整個 `src`；排除新平台的頁面之後，內嵌的 CSS 從 182 kB 降到 144 kB。
3. **`all: initial`**：就是前面補「繼承」漏洞的那一行。另外 token 的選擇器也要從 `:root` 改成 `:root, :host`，因為在 shadow root 的樣式表裡，`:root` 選不到任何東西。

### **打包與交付**

```mermaid
flowchart LR
    A["子應用原始碼"] -->|"Vite library mode<br/>只輸出 ES 格式"| B["flow-editor.js<br/>單一檔案，CSS 以字串內嵌"]
    B -->|"POC 階段手動複製<br/>之後改發私有 npm registry"| C["宿主的依賴"]
    C -->|"alias 或套件名稱"| D["import()"]
    D -->|"打包工具切成獨立 chunk"| E["按下「新增」才下載"]

    classDef app fill:#fbe9df,stroke:#c2410c,color:#1e293b,stroke-width:2px;
    classDef host fill:#e3eef3,stroke:#2e6f8e,color:#1e293b,stroke-width:2px;
    class A,B app;
    class C,D,E host;
```

子應用端的建置有幾個重點：

- **不把 React 設成 external**：宿主是 React 16，子應用必須自帶 React 19。代價是體積，最後產物大約 840 kB（gzip 後 255 kB），只在打開編輯器時才下載。
- **手動 define `process.env.NODE_ENV`**：library mode 不會替換它，不設的話宿主會拿到 React 的開發版本。
- **另外開壓縮**：library mode 的 ES 輸出預設保留空白，留給下游做 tree-shaking，但這份產物是直接載入的完整應用，所以要自己開 minify。
- **不帶字型**：`@font-face` 在 shadow root 裡無效，而且 library mode 會把字型的所有語系子集都 base64 內嵌，體積會大增。

開發時我另外做了一個 playground 頁面，用和宿主一模一樣的 `mount()` 路徑掛載子應用，還能一鍵注入舊平台風格的全域 CSS、反覆開關，不需要啟動舊平台的後端與登入。真正不順的是跨專案驗證：每次要到舊平台確認，都得先 build 再把檔案複製過去。

<br/>

## **實作後遇到的難點與心得**

POC 能動之後，我開始思考如果要正式上線，還有哪些事情是 micro-frontend 特別難處理的，以及這套做法到底值不值得。

### **呼叫宿主的 API：傳函式，不傳 token**

只要子應用需要打宿主後端的 API，就勢必得處理 access token。最直接的做法是把 token 傳給子應用，但這樣子應用就得自己面對 token 在宿主那邊的生命週期：token 什麼時候過期、誰負責 refresh、使用者在別的分頁登出時子應用怎麼知道，還有 401、403 這些權限相關的例外要怎麼處理。這些邏輯宿主早就寫好了，子應用再寫一份，等於有兩套要同步。

```mermaid
flowchart LR
    subgraph A["做法一：傳 token"]
        direction TB
        H1["宿主"] -->|"accessToken"| C1["子應用"]
        C1 -->|"自己帶 token 呼叫"| API1[("宿主後端")]
        C1 -.- N1["過期、refresh、登出、<br/>401／403 都要自己處理"]
    end
    subgraph B["做法二：傳 API 函式"]
        direction TB
        C2["子應用"] -->|"觸發 onSave(draft)"| H2["宿主"]
        H2 -->|"用宿主自己的 API client<br/>與攔截器"| API2[("宿主後端")]
        C2 -.- N2["只知道「事件發生時<br/>要做這個動作」"]
    end
    %% 隱形連線：讓兩個 subgraph 左右並排
    A ~~~ B

    classDef host fill:#e3eef3,stroke:#2e6f8e,color:#1e293b,stroke-width:2px;
    classDef app fill:#fbe9df,stroke:#c2410c,color:#1e293b,stroke-width:2px;
    classDef note fill:#fff,stroke:#94a3b8,color:#475569,stroke-dasharray:5 4;
    class H1,H2,API1,API2 host;
    class C1,C2 app;
    class N1,N2 note;
```

我自己的做法是第二種：**把要打給宿主後端的 API function 當作 props 傳給子應用**。對子應用來說，這些 function 就是「觸發某個事件時要做的動作」，它不會知道某個 callback 是不是在呼叫 API，也不需要碰到 token：

```jsx title="宿主"
mount(containerRef.current, {
  onSave: (draft) => flowApi.save(flowId, draft),
  loadVariables: () => flowApi.fetchVariables(botId),
  onClose: () => onCloseRef.current(),
});
```

這樣 token 的取得、refresh 和攔截器都留在宿主，子應用只要處理「這個 Promise 成功或失敗」。不過權限相關的例外還是得兩邊說好：例如 API 回傳 401 時，宿主的攔截器會把使用者導去登入頁，但這時子應用還開著，編輯到一半的內容要不要先保留？403 要由宿主跳提示，還是讓子應用在畫面上顯示？這些都是要在介面上明確約定的事情。

### **風格一致性與共用的 design system**

Shadow DOM 解決的是「樣式不要互相汙染」，但它反而讓「樣式要看起來一致」變得更難。宿主是 MUI，子應用是 shadcn/ui，同一頁上同時出現兩套按鈕、兩種圓角與陰影，使用者一眼就看得出是拼起來的。我目前只做到把宿主的主題色傳進子應用，字型也沿用宿主載入的那套。如果同一個頁面會長期並存不同服務的元件，最好還是能共用一套 design system，至少讓色彩、字級、間距這些 token 有同一個來源。

### **跨服務的狀態管理**

宿主和子應用是不同的專案、不同的服務，凡是涉及跨服務的狀態，都不是簡單的事。例如子應用編輯到一半，宿主那邊切換了使用者或者組織，子應用要怎麼得知？兩邊各自有快取，資料改了之後誰負責讓另一邊重新拿？在單一專案裡，這些事情用一個 store 或一個 query key 就解決了；拆成兩個應用之後，每一個都要變成明確的介面，而且兩邊的版本要對得上。

### **Micro-frontend 比較像是不得已時的選擇**

做完這次 POC，我對 micro-frontend 的看法變得比較保守。它確實解決了我最初的問題：React 16 和 React 19 可以共存、新功能可以用新技術寫、CSS 也能隔離乾淨。但為了讓兩個專案拼在一起，我多寫了一整層「交接」的程式碼：Shadow DOM 的掛載工具、`@property` 的搬移、portal 容器、捲動鎖定的處理、callback 的轉接，還有一份隨時要和宿主對齊的介面。這些都是在單一專案裡完全不需要的成本。

或許是因為我對 micro-frontend 的應用經驗還不夠深，目前也沒有遇到其他非用不可的應用場景，我目前會覺得 micro-frontend 對於我來說比較像是**非不得已時才做的選擇**，不適合在專案初期就導入。在單一專案下開發，型別一路檢查、狀態一個 store 管、樣式一套 design system，肯定還是方便不少。

另外有一個讓我有點矛盾的地方。當初希望在子應用上用新的技術棧開發，就是為了讓程式碼更乾淨、更好維護，或者說希望寫一次程式碼，同時用在舊平台與新平台。但實際用了 micro-frontend 之後，反而在新專案裡寫了不少迎合或妥協於舊應用的程式碼：shadcn 元件要多傳一個 portal 容器、token 的選擇器要多加 `:host`、要自己處理宿主的捲動鎖與事件冒泡，這些都讓新專案的程式碼顯得沒那麼優雅。這部分的取捨是否值得可能要等到真的上線、維護一段時間之後，才會有比較完整的答案。

<br/>

## **Reference**

- **[Micro Frontends，Cam Jackson，martinfowler.com](https://martinfowler.com/articles/micro-frontends.html)**
- **[Micro Frontends - extending the microservice idea to frontend development](https://micro-frontends.org/)**
- **[createRoot，React](https://react.dev/reference/react-dom/client/createRoot)**
- **[createPortal，React](https://react.dev/reference/react-dom/createPortal)**
- **[Using shadow DOM，MDN](https://developer.mozilla.org/en-US/docs/Web/API/Web_components/Using_shadow_DOM)**
- **[Document: adoptedStyleSheets，MDN](https://developer.mozilla.org/en-US/docs/Web/API/Document/adoptedStyleSheets)**
- **[@property，MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@property)**
- **[@layer，MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer)**
- **[Detecting classes in source files，Tailwind CSS](https://tailwindcss.com/docs/detecting-classes-in-source-files)**
- **[Building for Production: Library Mode，Vite](https://vite.dev/guide/build.html#library-mode)**
- **[single-spa](https://single-spa.js.org/)**
- **[Module Federation](https://module-federation.io/)**
