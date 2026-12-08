---
title: 圖解 OSI 七層網路參考模型
sidebar_label: "OSI Model"
description: 本篇筆記深度拆解 OSI 七層網路參考模型的設計哲學、每層核心職責、封裝機制，並詳細解析資料從 Client 到 Server 的完整旅程，以及 OSI 模型與 TCP/IP 模型的比較。
last_update:
  date: 2026-03-24
keywords:
  [
    "Networks",
    "OSI",
    "OSI Model",
    "TCP/IP",
    "Physical Layer",
    "Data Link Layer",
    "Network Layer",
    "Transport Layer",
    "Session Layer",
    "Presentation Layer",
    "Application Layer",
    "MAC",
    "IP",
    "TCP",
    "UDP",
    "網路",
    "通訊協定",
    "封裝",
    "路由",
  ]
tags: [Networks]
---

## **前言**

1970 年代末期，當一家企業同時採購了 IBM 的大型主機和 DEC 的 VAX 迷你電腦，會發現即便硬體都正常運作，網路線也接好了，但資料卻無法在兩台機器之間流通。這是因為不同廠商都使用截然不同的網路協定，跨廠商之間的裝置根本無法溝通。這在當時的網路環境中非常常見，因為 IBM 有自己的 SNA，DEC 有 DECnet，Xerox 有 XNS。這些協定各自為政，彼此水火不容，形成了「買了某家的設備，它就只能和自家的設備說話」的局面。

這種封閉生態讓企業跨廠商建置網路的成本極高，更嚴重阻礙了電腦互聯網路的普及。1984 年，國際標準化組織（ISO, International Organization for Standardization）提出了 **OSI 參考模型（Open Systems Interconnection Reference Model）**，試圖建立一套所有廠商都能遵循的通用框架。

OSI 是一種概念模型，它不規定網路「怎麼做」，而是定義網路「做什麼」——把複雜的通訊問題切割成七個各司其職的層次，每層只需解決自己範圍內的問題，並對相鄰層提供清晰的介面。這個「分而治之」的思想，成為後來所有網路協定設計的共同語言。

那麼，通訊究竟需要解決哪七種不同的問題？每一層又是如何環環相扣，最終讓資料從地球這端抵達那端？

:::tip 為什麼叫做「參考」模型？
當今網際網路的骨幹是 TCP/IP 協定組。OSI 則提供一套參考框架，方便我們理解不同層次的網路功能。

OSI 的真正價值在於**提供一套通用語言**：當工程師遇到網路問題時，可以說「這是 Layer 3 的問題」，其他工程師立刻就能定位到問題範圍——是 IP 定址或路由出了狀況。
:::

<br/>

## **OSI 七層架構總覽**

在深入各層之前，先建立一個完整的全局視角。

![OSI 七層參考模型](./assets/osi-seven-layers-overview.svg)

整個 OSI 模型可以從兩個維度來理解：

**從上到下（封裝 Encapsulation）**：當資料從應用程式向下傳遞時，各層協定會在資料外圍加上自己的標頭（Header）或尾端欄位，就像層層套信封一樣，這個過程稱為封裝。

**從下到上（解封裝 Decapsulation）**：資料抵達接收端後，每層協定會解讀並移除對應的標頭或尾端欄位，再把內容傳給上層，直到應用程式取得原始資料。

:::tip OSI 七層（L7 → L1）記憶口訣
記憶 OSI 七層**由上至下（L7 → L1）**，有個廣為人知的英文口訣：
**"All People Seem To Need Data Processing"**
**A**pplication → **P**resentation → **S**ession → **T**ransport → **N**etwork → **D**ata Link → **P**hysical

反過來，**由下至上（L1 → L7）** 也有一個口訣：
**"Please Do Not Throw Sausage Pizza Away"**
**P**hysical → **D**ata Link → **N**etwork → **T**ransport → **S**ession → **P**resentation → **A**pplication
:::

<br/>

## **深入解析各層職責**

### **L1：實體層 (Physical Layer)**

實體層是 OSI 模型的最底層，職責最為單純：**在物理介質上傳輸原始的二進位位元流（0 和 1）**。這層根本不關心這些 0 和 1 代表什麼含義，它只負責把位元從 A 點搬到 B 點，至於搬的是什麼，它一概不知。

定義「如何搬」是 L1 的核心工作。目前主流的三種物理傳輸介質各有其訊號形式與適用情境：

![L1 實體層：三種主要傳輸介質](./assets/osi-l1-physical-media.svg)

L1 的代表裝置是**集線器（Hub）**。集線器收到訊號後，會**將訊號重複送到其他埠口**。它完全不知道「這個訊號應該送給誰」。這種作法會浪費頻寬，也是乙太網路交換機（Switch）逐漸取代集線器的原因之一。


### **L2：資料連結層 (Data Link Layer)**

L1 解決了「如何傳輸位元」的問題，但留下了一個更根本的盲區：這些位元應該送給誰？在同一個區域網路（LAN）內，可能有數十台設備同時連接在同一台交換機上，如果只是無差別廣播，所有人都會收到所有人的訊息，這顯然行不通。**資料連結層的職責，就是在同一個區域網路內實現裝置到裝置之間的精準傳遞。**

資料到了 L2，會被封裝成**幀（Frame）**。乙太網路幀的標頭裡記載了來源與目標的 **MAC 地址（Media Access Control Address）**。網路卡（NIC）通常會有一個全球管理的出廠地址，但實際使用的地址也可以由本機設定或隨機產生。交換機會依這些地址決定把幀送到哪個埠口。

乙太網路的 MAC 地址由 **48 個位元**組成，通常寫成六組兩位的十六進位數字。

![MAC 地址結構](./assets/osi-l2-mac-address-structure.svg)

圖中以一種常見的 IEEE 分配方式為例。前 24 位元是 **OUI（Organizationally Unique Identifier）**，由 IEEE 分配給組織，後 24 位元則由該組織在自己的區塊內分配不重複的值。IEEE 的其他分配方式也有不同長度的前綴。整個 48 位元空間約有 281 兆個可能值。

那麼，交換機是如何利用 MAC 地址進行精準轉發的？它內部維護著一張 **MAC 地址表（MAC Address Table）**，記錄「哪個 MAC 地址在哪個埠口（Port）上」。當幀進來時，交換機會先學習來源 MAC 所在的埠口，再查表找目標 MAC。查得到就轉發到對應埠口。如果目標是未知的單播地址，交換機會把幀泛洪到同一個 VLAN 的其他埠口。收到對方的回覆時，再從回覆幀的來源欄位學到它的地址。


### **L3：網路層 (Network Layer)**

現在假設一個更大的問題：如果世界上所有設備都只靠 MAC 地址來尋址，路由器就沒辦法依照目標網段把地址分組，只能記住每台設備的位置，或者向全球泛洪。**L3 就是為了解決「跨越網段、跨越全球」這個更難的尋址問題。**

L3 使用 **IP 地址**進行定址，並將資料封裝成**封包（Packet）**。MAC 地址與 IP 地址最本質的差異，在於它們截然不同的「結構哲學」：

![MAC 地址 vs IP 地址](./assets/osi-l3-ip-vs-mac.svg)

MAC 地址是「扁平的（Flat）」——就像身分證號碼，看到「A123456789」完全不知道這個人在台北還是高雄，無法給路由器任何方向指引。IP 地址則是「層級化的（Hierarchical）」，像是有「國家 → 縣市 → 鄉鎮 → 門牌號」層次的郵遞地址。路由器比對 IP 地址的網路前綴，也就是開頭指定長度的位元，就能知道封包大致應該往哪送。

這個層級化設計催生了 **路由匯總（Route Summarization）**。以台大（NTU）的範例前綴 `140.112.0.0/16` 來說，它涵蓋 `140.112.0.0` 到 `140.112.255.255`。假設封包從美國出發，途經太平洋海底電纜，沿途的路由器完全不需要知道目標電腦在哪個系館，只要有一條涵蓋這個前綴的路由，就能把封包送往正確方向。用一條路由涵蓋多個網段或目的地，可以減少路由表裡需要保存的記錄。

那路由器的路由表又是從哪裡來的？路由器透過**動態路由協定**交換可達性資訊。BGP 用於自治系統之間，OSPF 則用於自治系統內部。以台大為例，邊界路由器可以宣告「透過我可以抵達 `140.112.0.0/16`」，其他路由器再依各自的政策選擇路由。當網路發生變動後，路由資訊重新穩定下來，這個過程稱為**路由收斂（Convergence）**。

最後還有一個常被忽略的問題：當路由器確認目標 IPv4 地址在直接相連的乙太網路上，它還需要對方的 MAC 地址才能封裝幀。若快取裡沒有這筆對應，就輪到 **ARP（Address Resolution Protocol）** 出場。路由器在區網廣播：「誰是 `140.112.1.5`？請告訴我你的 MAC 地址。」目標機器回覆後，路由器就能封裝並送出幀。

:::info L3 的其他核心職責
除了定址與路由，L3 還負責：
- **分片與重組（Fragmentation and Reassembly）**：當封包超過下層網路的最大傳輸單元（MTU），IPv4 路由器可以分片，前提是封包未設定禁止分片（Don't Fragment）旗標。IPv6 路由器會回報封包過大，只有發送端能分片。兩者都由目的端重組。
- **錯誤回報與診斷**：ICMP 會回報「目標不可達」等錯誤。`ping` 使用的則是 ICMP 的 Echo Request 和 Echo Reply。
:::


### **L4：傳輸層 (Transport Layer)**

有了 L2 的 MAC 地址和 L3 的 IP 地址，資料已經能夠抵達正確的**主機**。但一台主機上可能同時運行著瀏覽器、郵件客戶端、Slack、遊戲等無數個應用程式，資料抵達主機後，**要如何知道應該交給哪個應用程式？** 這是 L3 留下的未解問題，也正是 L4 存在的原因。

TCP 和 UDP 使用 16 位元的**連接埠號（Port Number）**來識別主機上的端點，範圍是 0 到 65535。常見服務都有預設連接埠，例如 HTTP 用 80、HTTPS 用 443、SSH 用 22。IANA 把連接埠分為知名埠（0–1023）、註冊埠（1024–49151）與動態或私人埠（49152–65535）。客戶端通常由作業系統分配**短暫連接埠（Ephemeral Port）**，而作業系統可以使用不同的範圍。TCP 用來源與目標的 IP 地址及連接埠識別連線，所以伺服器能區分同一個客戶端的不同連線，而多個瀏覽器分頁也可能共用一條連線。這就是 L4 的「進程到進程（Process-to-Process）」傳輸。

除了定位進程，L4 還讓使用者在兩種截然不同的傳輸哲學之間做選擇——**TCP** 與 **UDP**：

![TCP vs UDP：兩種傳輸哲學](./assets/osi-l4-tcp-vs-udp.svg)

|  **比較項目**  |      **TCP（傳輸控制協定）**       |      **UDP（用戶資料報協定）**       |
| :------------: | :--------------------------------: | :----------------------------------: |
|  **連線方式**  | 面向連線：須經「三向交握」建立連線 |    無連線：直接發送，不需事先溝通    |
| **傳遞方式** | 可靠、依序交付的位元組流 | 資料報可能遺失、重複或亂序 |
| **傳輸機制** | 確認應答（ACK）、重傳、流量控制 | 盡力傳輸（Best Effort），沒有內建確認應答或重傳 |
| **額外開銷** | 建立連線和重傳可能增加延遲 | 標頭較小，傳輸層不需交握 |
|  **資料單位**  |           Segment（段）            |          Datagram（資料報）          |
|  **標頭大小**  |           20 ~ 60 Bytes            |       固定 8 Bytes（極簡結構）       |
| **常見應用** | HTTP/1.1、HTTP/2、FTP、SMTP | 即時影音、VoIP、線上遊戲、許多 DNS 查詢 |

:::info 為什麼有些即時影音應用會選 UDP？
視訊通話時丟了幾個封包，畫面可能短暫破碎。等封包重傳回來，對話反而可能變得有延遲。當這個取捨合理時，應用程式可以使用 UDP，自行決定遲到的資料還有沒有用。隨選影片則常透過 HTTP 傳送，HTTP/3 使用的是 UDP 上的 QUIC，由 QUIC 提供可靠傳輸。
:::


### **L5：會話層 (Session Layer)**

有了 L4 的端到端傳輸能力，L5 關注的是更高層次的問題：**如何建立、維持一次有意義的通訊對話（Session），並在結束後乾淨地關閉它。** L4 解決的是「資料能不能送到」，L5 解決的是「這段對話有沒有被妥善管理」。

L5 的職責圍繞三件事。第一是**會話管理（Session Management）**，負責開啟與關閉兩個應用程式之間的邏輯會話。第二是**對話控制（Dialogue Control）**，協調通訊過程中哪一方可以在某個時間點傳送資料。

第三件事或許是 L5 最具工程價值的設計：**同步與檢查點（Synchronization & Checkpointing）**。在傳輸大型檔案時，L5 可以在資料流中定期插入「檢查點（Checkpoint）」作為已成功儲存的里程碑。

![L5 斷點續傳機制](./assets/osi-l5-checkpointing.svg)

如圖所示，若在傳輸進行到 60% 時網路中斷，系統可以從最近的檢查點（50%）恢復，而不必從頭重來。日常用到的斷點續傳也是類似的概念，例如下載器可以在 HTTP 應用層請求指定範圍的位元組。

:::note L5、L6、L7 在 TCP/IP 中的命運
在現代主流的 **TCP/IP 模型**中，OSI 的 L5（Session）、L6（Presentation）、L7（Application）三層被直接合併成一個「應用層（Application Layer）」。在日常開發實務中，這些職責都由應用程式框架或協定庫直接處理，很少被單獨討論。
:::


### **L6：表達層 (Presentation Layer)**

如果說 L4 負責「把資料運過去」，L5 負責「管理這段對話」，那 L6 負責的則是「確保雙方都看得懂資料的語言」。**L6 是網路的翻譯官，在資料送出前對其進行格式處理，在接收後還原為對方能讀取的形式。**

L6 的工作可以概括為三道處理程序：

![L6 表達層：資料的三道處理程序](./assets/osi-l6-data-pipeline.svg)

首先是**資料轉譯（Translation）**：確保不同系統之間字元編碼的一致性。早期電腦世界存在 EBCDIC、ASCII 等多種編碼格式，L6 負責在它們之間轉換，確保傳送方的「A」抵達接收方時仍然是「A」，而非亂碼。現代環境下，這個角色主要體現在 UTF-8 的普及上。

其次是**資料壓縮（Compression）**，減少傳輸所需的位元數。像影片的 H.264、圖片的 JPEG、音訊的 MP3，都是常見的例子。

最後是**資料加密（Encryption）**，把明文變成密文，避免封包在途中被攔截時，內容也被直接讀取。可以用 TLS 理解這個工作，但實際協定的分層未必和 OSI 一一對應。圖中的接收端會反向處理，先解密，再解壓縮並解讀編碼，最後把資料往上傳。


### **L7：應用層 (Application Layer)**

L7 是最接近使用者的一層，也最容易被誤解。**L7 不是「應用程式本身」**（Chrome、LINE 等），而是為這些應用程式提供**標準化網路服務介面**的協定層。應用程式只需呼叫 L7 提供的介面，L7 再往下把工作逐層交給 L6、L5……直到 L1 完成實際傳輸。

![L7 應用層：為應用程式提供網路服務介面](./assets/osi-l7-application-role.svg)

L7 定義了各種**應用協定**，讓不同軟體能用統一的語言交換資訊：

|      **協定**      |              **用途**              |
| :----------------: | :--------------------------------: |
|    HTTP / HTTPS    |       網頁瀏覽（超文字傳輸）       |
| DNS | 解析網域名稱，例如查詢對應的 IP 地址 |
| SMTP / POP3 / IMAP |        電子郵件的發送與接收        |
|     FTP / SFTP     |              檔案傳輸              |
|        SSH         |         安全的遠端連線管理         |
|        DHCP        |          動態分配 IP 地址          |
|     WebSocket      |  雙向即時通訊（聊天室、即時通知）  |

<br/>

## **封裝與解封裝機制 (Encapsulation & Decapsulation)**

理解了每一層的職責後，把它們串連起來的關鍵機制就是**封裝（Encapsulation）**。

當資料從應用層（L7）向下傳遞到實體層（L1）時，各層協定會像套信封一樣，加上自己的標頭（Header），有時也會加上尾端欄位，形成該層的協定資料單元（PDU, Protocol Data Unit）。

![封裝機制](./assets/osi-encapsulation.svg)

整個過程就像俄羅斯套娃：**L7–L5** 準備資料，**L4** 加上 TCP 標頭（包括 Port、序列號等欄位）封裝成 Segment，**L3** 加上 IP 標頭封裝成 Packet，**L2** 加上乙太網路標頭（MAC 地址）與幀尾（FCS 校驗碼）封裝成 Frame，**L1** 最後以電訊號、光脈衝或無線電波送出位元。

接收端執行相反的**解封裝（Decapsulation）**。L1 還原位元流，L2 檢查幀並取出封包，L3 處理 IP 標頭後把承載內容交給傳輸層，L4 依連接埠和其他連線資訊把資料送到對應的進程，上層再把資料還原成應用程式能理解的形式。

:::note 每一跳（Hop）發生了什麼？
封包跨越多個路由器時，有些欄位會改變。以下以沒有經過 NAT 的 IPv4 封包在乙太網路上的轉送為例。

| **欄位** | **經過一跳路由時是否改變？** | **原因** |
| --- | --- | --- |
| 來源 / 目標 MAC（L2） | 會，每段乙太網路連線都會換 | 新幀使用該段連線上傳送端與下一跳的地址 |
| 來源 / 目標 IP（L3） | 不變 | 用來識別原始來源與最終目的地 |
| 來源 / 目標 Port（L4） | 不變 | 用來識別傳輸層端點 |
| TTL（Time to Live） | 通常遞減 1 | 防止封包在路由器間無限循環 |
| IPv4 標頭校驗碼 | 會更新 | TTL 改變後，IPv4 標頭的內容也變了 |

路由器會拆除舊的 L2 幀、查路由表找下一跳、更新 IPv4 標頭，再為下一段連線封裝新的幀。交換機在同一段網路內轉送幀時，則會保留原本的來源與目標 MAC 地址。
:::

<br/>

## **資料的完整旅程：從 Client 到 Server**

理解了各層的職責與封裝機制後，可以把它們串起來，追蹤一個 HTTPS 請求從瀏覽器到遠端伺服器的完整旅程。本例使用 TCP、IPv4 與乙太網路，不經過 NAT。

### **封裝階段：Client 準備資料**

當在瀏覽器輸入網址並按下 Enter，一連串事件在幕後展開。
- L7 的 HTTP 協定格式化請求報文
- 上層處理資料格式和加密，並建立或重用對應的會話

- L4 的 TCP 加上標頭，其中包括作業系統分配的來源連接埠，以及目標連接埠（HTTPS 預設是 443）
- L3 再加上 Client IP 和 Server IP 封裝成 Packet

Client 知道目標是 Server IP，但因為 Server 在遠端，封包得先送往本地的**預設閘道（Gateway）**。如果快取裡沒有 Gateway 的 MAC 地址，就用 **ARP** 在區網詢問。取得地址後，L2 把 Packet 封裝成 Frame，標上 Client MAC（來源）和 Gateway MAC（目標），再由 L1 轉為訊號送出。

:::note ARP 廣播如何運作？
ARP Request 會放在乙太網路幀裡。來源 MAC 是發送方自己的，目標 MAC 則是乙太網路廣播地址 `FF:FF:FF:FF:FF:FF`。同一個廣播域內的裝置可以讀取幀內的 ARP Payload，確認詢問的 IPv4 地址是不是自己的。目標裝置（本例是 Gateway）會直接回覆**單播 ARP Reply**。發送方把 IP 與 MAC 的對應寫入 **ARP 快取**，快取有效時可以直接重用。

ARP 廣播只在本地廣播域內有效。因此 Client 可以找 Gateway 的 MAC 地址，卻無法跨過路由器去詢問遠端 Server 的 MAC。每台路由器只需取得自己在乙太網路上的下一跳地址，有需要時才發出 ARP 請求。
:::

```mermaid
sequenceDiagram
    participant CL as Client（L7-L4）
    participant CS as Switch（L2）
    participant GW as Gateway（L3）

    CL->>CL: L4 封裝：加入 src/dst Port → Segment
    CL->>CL: L3 封裝：加入 Client IP / Server IP → Packet
    CL->>CS: ARP 廣播：誰擁有 Gateway 的 IP？
    CS->>GW: Switch 泛洪 ARP 請求
    GW-->>CS: ARP Reply：我的 MAC 是...
    CS-->>CL: ARP Reply
    CL->>CL: L2 封裝：加入 Client MAC / Gateway MAC → Frame
    CL->>CS: Frame（L1 電訊號）
    CS->>GW: Switch 依 MAC 轉發 Frame
```

<br/>

### **躍點傳遞階段：封包穿越互聯網**

Gateway 的網路介面先還原位元並重組成幀。Gateway 拆除幀，讀取目標 IP 地址，查路由表找出**下一跳（Next Hop）**，並遞減 IPv4 TTL、更新標頭校驗碼。如果輸出介面是乙太網路，就從快取或透過 ARP 取得下一跳的 MAC 地址，重新封裝成幀送出。封包就這樣一跳一跳前進，直到抵達 Server 所在網段的路由器。

本例中的**來源與目標 IP 地址全程不變**，因為它們識別的是最初的起點和最終的終點。**來源與目標 MAC 地址**只對當前這段乙太網路連線有意義，所以每經過一跳路由，就會換成新幀上的一對地址。

```mermaid
sequenceDiagram
    participant GW as Client Gateway
    participant R1 as Router-1
    participant R2 as Router-2
    participant SG as Server Gateway

    Note over GW: 拆幀 → 依 IP 路由 → 更新 TTL 與校驗碼
    GW->>R1: 新 Frame（MAC：GW → R1）
    Note over R1: 拆幀 → 依 IP 路由 → 更新 TTL 與校驗碼
    R1->>R2: 新 Frame（MAC：R1 → R2）
    Note over R2: 拆幀 → 依 IP 路由 → 更新 TTL 與校驗碼
    R2->>SG: 新 Frame（MAC：R2 → SG）
    Note over GW,SG: 來源與目標 IP 地址維持不變，每跳重新封裝乙太網路 MAC
```

<br/>

### **解封裝階段：Server 接收資料**

封包抵達 Server 所在網段的最後一台 Gateway。Gateway 確認目標 IP 在本地網段，取得 Server 的 MAC 地址（有需要才用 ARP），再封裝成幀。交換機把幀轉送到 Server 的網路介面。

接下來是解封裝，方向與封裝相反。L2 檢查乙太網路幀並取出封包，L3 處理 IP 標頭並取出 TCP Segment，L4 識別連線，把位元組交給接收的進程。上層的 TLS 負責解密，應用程式再解析並處理 HTTP 請求。

```mermaid
sequenceDiagram
    participant SG as Server Gateway（L3）
    participant SS as Switch（L2）
    participant SV as Server

    SG->>SG: 取得 Server MAC（需要時用 ARP）→ 封裝 Frame
    SG->>SS: Frame（MAC：SG → Server）
    SS->>SV: Switch 依 MAC 轉發 Frame
    Note over SV: L2 檢查幀並取出封包
    Note over SV: L3 處理 IP 標頭並取出 TCP Segment
    Note over SV: L4 識別連線並交付位元組
    Note over SV: TLS 解密，應用程式解析並回應
```

<br/>

## **OSI vs TCP/IP 模型比較**

OSI 模型提出之前，網際網路的骨幹協定——**TCP/IP**——早已在美國國防部 DARPA 的 ARPANET 計畫中誕生並廣泛部署。與 OSI 由委員會從零設計不同，TCP/IP 是在真實網路問題的反覆磨練中演化出來的，層次劃分更少、更貼近工程實踐。

圖中的 TCP/IP 模型分成四層：底部的**網路存取層（Network Access Layer）**處理實體傳輸與 MAC 定址，大致對應 OSI 的 L1 和 L2。**網際網路層（Internet Layer）**負責 IP 定址與路由，對應 L3。**傳輸層（Transport Layer）**提供 TCP 與 UDP，對應 L4。最上方的**應用層（Application Layer）**涵蓋 L5 至 L7 的工作，包括會話管理、資料格式與加密。有些教材把實體層與資料連結層分開，因此會畫成五層。

![OSI vs TCP/IP 模型](./assets/osi-vs-tcpip.svg)

兩套模型的層次對應關係如圖所示：OSI 的 L7、L6、L5 被壓縮進 TCP/IP 的應用層，L4 傳輸層一一對應，L3 網路層對應網際網路層，L1 與 L2 合併為網路存取層。TCP/IP 犧牲了 OSI 在各子層上的精細劃分，換取了更扁平、更易於實作的架構。

TCP/IP 在 OSI 標準完成之前就已廣泛實作，大量的路由器、作業系統、網路軟體都以 TCP/IP 為基礎建置完成。到 OSI 正式發布時，改變整個世界網路基礎設施所需的代價已高不可攀。TCP/IP 勝出憑藉的並非技術優越性，而是**先發優勢與市場慣性**——這是協定演進史上常被引用的教訓。

即便如此，OSI 並未真正「輸掉」。現代工程師的共識是：**用 OSI 模型思考與溝通問題，用 TCP/IP 協定實際運作網路**。每當有人說「這是 Layer 3 的問題」，每當防火牆按層分類規則，每當面試官問「TCP 是哪一層？」——沿用的都是 OSI 留下的語言框架。這個參考模型以另一種形式留在網路工程師的思維方式裡。


<br/>

## **Reference**

- **[OSI Model - Algomaster System Design](https://algomaster.io/learn/system-design/osi)**
- **[OSI七层网络参考模型 互联网数据传输原理](https://www.youtube.com/watch?v=2NElqvIh53g)**
- **[What is OSI Model?](https://www.youtube.com/watch?v=Ilk7UXzV_Qc)**
- **[What is OSI Model | Real World Examples](https://www.youtube.com/watch?v=0y6FtKsg6J4)**
