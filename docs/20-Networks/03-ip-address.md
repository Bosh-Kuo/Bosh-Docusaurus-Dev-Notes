---
title: 圖解 IP Address：從定址原理到路由機制
sidebar_label: "IP Address"
description: 本篇筆記深度拆解 IP 位址的設計哲學，涵蓋 IPv4 結構、Classful Addressing 的興衰、CIDR 彈性分配、公私 IP 與 NAT 原理、IPv6 格式、特殊 IP 地址語義，以及路由機制與 BGP 協定。
last_update:
  date: 2026-03-27
keywords:
  [
    "Networks",
    "IP Address",
    "IPv4",
    "IPv6",
    "CIDR",
    "NAT",
    "Subnet",
    "Subnet Mask",
    "Routing",
    "BGP",
    "DHCP",
    "Public IP",
    "Private IP",
    "Classful Addressing",
    "網路",
    "定址",
    "路由",
  ]
tags: [Networks]
---

## **前言**

每一次瀏覽器發出請求、每一次手機打開 App、每一次視訊通話的封包在網路上流動，背後都依賴著一套精密的定址系統，這套系統必須在全球數十億台設備中，精確地找到正確的目的地。這套系統的核心就是 **IP Address（網際網路協定位址）**。

IP 位址有兩個版本：**IPv4** 是 1970 年代設計、至今仍是網路骨幹的版本；**IPv6** 則是 1990 年代為了應對 IPv4 耗盡而設計的繼任者，讓每台冰箱、每個門鈴感測器都能擁有自己的全球唯一位址。這篇筆記會涵蓋位址的結構、全球分配體系、私有網路與公網如何共存、封包如何在路由器之間找到目的地。

<br/>

## **IP Address：網路世界的定址基礎**

IP Address 可以看作分配給**網路介面**的數字標籤。一台設備可以有多個位址，路由器依封包的目的 IP 決定往哪裡轉發。在我之前寫的 [OSI 七層模型筆記](./02-osi-model.md) 中有提到，IP 位址工作在 **L3（Network Layer）**，負責跨網路的邏輯定址。L2 的 MAC 位址識別本地鏈路上的介面，IP 位址則可用來跨網路路由。

IP 位址有兩個版本。**IPv4** 是 32 位元的位址，以**四個十進位數字**表示（例如 `192.168.1.1`），總共約 43 億個可能的位址——這個數字在 1980 年代設計者的眼中已經遠超需求，但最終在智慧型手機和 IoT 時代被證明遠遠不夠。**IPv6** 是 128 位元的位址，以**十六進位分組**表示（例如 `2001:db8::1`），可容納約 3.4×10³⁸ 個位址，提供了更大的位址空間。這篇筆記的重心在 IPv4，理解 IPv4 的設計與演進是掌握現代網路定址體系的基礎；IPv6 的格式與共存機制會在後面獨立說明。

<br/>

## **IPv4 的地址格式與歷史演進**

### **32 位元的地址結構**

一個 IPv4 位址是一個 **32 位元的二進位數字**。為了讓人類便於閱讀，它被拆成四個 8-bit 的群組（稱為 **Octet**），每個 Octet 轉換成十進位，用 `.` 隔開，這種表示法稱為**點分十進位（dotted-decimal notation）**。每個 Octet 的範圍是 0～255（2⁸ = 256 種值），因此一個 IPv4 位址看起來像 `192.168.1.100`。

![IPv4 地址的 32 位元結構](./assets/ip-ipv4-address-structure.svg)

32 個 bits 總共能表達 2³² ≈ **43 億個唯一地址**。1970 年代 IPv4 被設計出來時，全世界只有少數幾百台電腦連接在 ARPANET 上，43 億這個數字看起來綽綽有餘。沒有人預見到幾十年後每個人都會隨身攜帶多部智慧型手機、平板，家裡每個電器都可能連網，雲端服務商同時管理數百萬台虛擬機器。

### **地址的組成：Network Portion 與 Host Portion**

一個 IP 位址在概念上分為兩個部分：**Network Portion（網路部分）** 與 **Host Portion（主機部分）**。可以把它想像成電話號碼的結構：區碼（area code）識別的是「哪個地區」，局號加分機識別的是「哪個特定用戶」。IP 位址中的網路部分決定「這台設備屬於哪個網路」，主機部分決定「該網路中的哪台設備」。

這個階層式設計是路由效率的關鍵。路由器不需要知道全世界每一台設備的精確位置，只需根據封包目標 IP 的「網路前綴」決定下一跳方向，再由目標網路內的本地裝置負責最後一段精細投遞，就像快遞公司先按郵遞區號分揀到對應城市，再由當地配送員按門牌號碼投遞。

不過這個設計成立的前提是：32 個 bits 中，哪些 bits 屬於網路部分、哪些屬於主機部分，必須有一個清楚定義的邊界。而第一個系統性回答這個問題的方案，就是 **Classful Addressing**。

### **早期的分配方式：Classful Addressing**

早期（1981 年，RFC 791）的 IPv4 採用 **Classful Addressing** 的思路解決這個問題：根據 IP 位址的**最高幾個位元（leading bits）** 來決定它屬於哪個「類別（Class）」，每個 Class 有固定的網路／主機部分邊界。

![IPv4 地址類別（Classful Addressing）](./assets/ip-address-classes.svg)

- **Class A** 的最高位元固定為 `0`，第一個 Octet 有 128 種位元模式。扣除保留的 `0.0.0.0/8` 和 `127.0.0.0/8`，一般網路編號是 1～126，共 126 個。以 `10.0.0.1` 為例：第一個 Octet 是 `00001010`，最高位元是 `0`，所以是 Class A。前 8 bits 是網路部分，後 24 bits 是主機部分，Subnet Mask 為 `255.0.0.0`（/8）。一個 /8 網路最多可分配 16,777,214 個主機位址。

- **Class B** 最高兩位元固定為 `10`，第一 Octet 範圍 128～191。以 `172.16.0.1` 為例：第一個 Octet `10101100`，前兩位元是 `10`，確認為 Class B。網路邊界在第 16 個 bit，Subnet Mask `255.255.0.0`（/16），每個 Class B 網路最多容納 65,534 台主機，全球 16,384 個 Class B 區塊，適合中型組織。

- **Class C** 最高三位元固定為 `110`，第一 Octet 範圍 192～223。以 `192.168.1.1` 為例：第一個 Octet `11000000`，前三位元是 `110`，確認為 Class C。網路邊界在第 24 個 bit，Subnet Mask `255.255.255.0`（/24），每個 Class C 網路只有 254 個可用主機位址，但全球有超過 200 萬個 Class C 區塊可分配，適合小型網路。

- **Class D**（前四位元 `1110`，第一 Octet 224～239）保留給 **Multicast** 用途：一次將封包發送給一組設備，不分配給一般主機。

- **Class E**（前四位元 `1111`，240～255）歷來是保留空間，其中 `255.255.255.255` 是有限廣播位址。`127.0.0.0/8` 則保留給 Loopback，所以沒有列入上圖的一般 Class A 範圍。

### **Subnet Mask：明確劃定網路邊界**

看到上面那張表中每個 Class 都有一個對應的 Default **Subnet Mask**，這個 Subnet Mask 正是用來明確指出 IP 位址中哪些 bits 屬於網路部分的工具。Subnet Mask 是一個 32 位元的數字，結構非常固定：前段為連續的 `1`（對應網路部分），後段為連續的 `0`（對應主機部分），中間不能穿插。

要從 IP 位址中提取網路位址，只需要將 IP 與 Subnet Mask 做 **AND 運算**。以 `192.168.1.100` 搭配 `255.255.255.0` 為例：

```
IP:   11000000.10101000.00000001.01100100  (192.168.1.100)
Mask: 11111111.11111111.11111111.00000000  (255.255.255.0)
AND:  11000000.10101000.00000001.00000000  (192.168.1.0)  ← 網路位址
```

結果 `192.168.1.0` 就是這台設備所在的 **Network Address（網路位址）**。同一個 /24 網路內所有設備做 AND 運算，結果都會是 `192.168.1.0`，這正是路由器用來判斷「這台設備是否和我在同一個網路」的方法。

Subnet Mask 與 CIDR 前綴表示法其實代表完全相同的資訊：`255.255.255.0` 就是 `/24`（24 個 `1` 位元），`255.255.0.0` 就是 `/16`，`255.0.0.0` 就是 `/8`。CIDR 前綴表示法更簡潔，也順帶引出了下一個問題：如果可以自由指定前綴長度，而不侷限在 /8、/16、/24，整個地址分配的效率會不會大幅改善？

<br/>

## **CIDR：彈性的現代分配方案**

### **Classful Addressing 的致命缺陷**

Classful Addressing 的問題在於**粒度太粗**，因為它只提供三種實際可用的尺寸：/8（約 1,677 萬個主機）、/16（約 6.5 萬個主機）、/24（254 個主機）。這三個固定尺寸在現實需求面前顯得極度僵化。

假設某個中型公司需要容納 1,000 台設備。`Class C` 的 /24 只有 254 個可用 IP，完全不夠；那就只能申請 `Class B` 的 /16，得到 65,534 個可用 IP。但公司只需要 1,000 個，剩餘的 64,534 個地址白白浪費——**浪費率高達 98.5%**。更嚴重的是，全球只有 16,384 個 Class B 區塊。1990 年代初，需要 300 到幾千個 IP 的公司統統往 Class B 擠，這些區塊被迅速耗盡。整個 Classful 體系正在以驚人的速度燒掉 IPv4 有限的地址空間。解決方案在 1993 年以 RFC 1519 的形式出現，這就是 **CIDR**。

### **前綴表示法與任意位元分割**

CIDR（Classless Inter-Domain Routing）移除了 Class 的概念，允許網路／主機的分割點落在 **32 個 bits 中的任意位置**。表示方式是 `IP/前綴長度`，例如 `192.168.1.0/24`、`10.0.0.0/22`、`172.16.0.0/12`。

回到剛才的 1,000 台主機問題：用 CIDR 申請一個 `/22` 區塊——主機部分有 32-22 = 10 個 bits，可容納 2¹⁰ = 1,024 個地址，扣除保留的 2 個（Network Address 和 Broadcast Address），剩 1,022 個可用 IP。幾乎完美對應需求，浪費幾乎可以忽略不計。這種任意前綴長度的彈性，就是 CIDR 的核心創新：分割點可以落在 bit 22、bit 18、bit 27，完全根據實際需求裁切。

### **Network Address 與 Broadcast Address**

在一般的 IPv4 子網路中，有兩個保留位址。**Network Address（網路位址）** 的主機部分 bits 全為 `0`，用來識別子網路本身。**Broadcast Address（廣播位址）** 的主機部分 bits 全為 `1`，可用來將封包送給子網路內的所有主機。

![CIDR 地址劃分：Network Address 與 Broadcast Address](./assets/ip-cidr-breakdown.svg)

以 `192.168.1.0/24` 為例：主機部分有 8 個 bits，共 256 個地址（2⁸）。`192.168.1.0` 是 Network Address（保留），`192.168.1.255` 是 Broadcast Address（保留），實際可分配給設備的是 `192.168.1.1` 到 `192.168.1.254`，共 254 個。

:::tip 快速計算可用主機數
一般 IPv4 子網路的可用主機數 = **2^(32-N) - 2**，其中 N 是前綴長度。

例如 /24 = 2⁸ - 2 = 254，/22 = 2¹⁰ - 2 = 1,022，/30 = 2² - 2 = 2。點對點連線使用 /31 時是例外，依 RFC 3021，兩個位址都可以使用。
:::

### **常用 CIDR 區塊速查表**

CIDR 的各個前綴長度對應不同的 Subnet Mask 和可用主機數量，以下是開發和維運中最常見的幾個區塊：

![常用 CIDR 區塊速查表](./assets/ip-cidr-reference-table.svg)

`/32` 是一個特殊情況，主機部分有 0 個 bits，代表「精確的單一主機位址」。在路由規則或防火牆規則中，`/32` 用來精確匹配一個特定 IP，不多不少。而 `/0`（未列在表中）則是完全相反的另一個極端，前綴長度為 0 代表「匹配所有 IP」，這就是路由表中的**預設路由（Default Route）**，也就是「如果沒有更具體的路由條目，就走這條路」的意思，路由機制章節會再深入說明。

### **以 VPC 子網路劃分為例**

CIDR 在雲端基礎設施設計中是每天都在用的工具。以 AWS VPC 為例，假設建立了一個 `10.0.0.0/16` 的 VPC：`/16` 前綴意味著前 16 個 bits（即前兩個 Octet：`10.0`）是這個 VPC 的固定**網路識別符**，剩下的 16 bits（後兩個 Octet）是可供 VPC 內部自由分配的空間，總共 2¹⁶ = 65,536 個 IP，涵蓋範圍 `10.0.0.0` 到 `10.0.255.255`。

接著可以用 `/24` 把空間切成多個子網路。`10.0.1.0/24` 的前三個 Octet `10.0.1` 識別特定子網路，最後一個 Octet 留給子網路內的位址。AWS 在這個子網路保留前四個和最後一個位址，因此可分配範圍是 `10.0.1.4` 到 `10.0.1.254`，共 251 個。

可以把 `/16` 的 VPC 想像成一個社區，每個 `/24` 子網路就是社區裡的一條街道。`10.0.1.0/24`（Web 伺服器）、`10.0.2.0/24`（資料庫）、`10.0.3.0/24`（內部服務）是同一個社區內的三條街道。子網路可以關聯不同的路由表與網路 ACL，安全群組則套用於資源的網路介面。

<br/>

## **公有 IP 與私有 IP**

前面我們知道 IPv4 只有 43 億個地址，而且 Classful Addressing 浪費了大量的空間。但即使 CIDR 提高了效率，43 億個地址終究是有限的，那全球的 IP 地址是如何分配和管理的呢？

### **全球地址分配體系：IANA → RIR → ISP**

IPv4 位址空間的全球分配有一套層級體系。最上層是 **IANA（Internet Assigned Numbers Authority）**，負責頂層分配與特殊用途位址登記，並將大塊位址分配給五個 **RIR（Regional Internet Registry，區域網際網路登記機構）**：ARIN 服務美國、加拿大與部分加勒比地區，RIPE NCC 服務歐洲、中東與部分中亞地區，**APNIC 服務亞太地區，包含台灣**，LACNIC 服務拉丁美洲與部分加勒比地區，AFRINIC 服務非洲。RIR 再將位址空間分配給 ISP 等組織，ISP 則可將位址分配給用戶。

:::info 什麼是 ISP？
ISP（Internet Service Provider，網際網路服務供應商）是提供網路連線的公司。台灣常見的 ISP 包括中華電信、台灣大哥大、遠傳電信。家用連線可能取得公有位址，也可能在 ISP 自己的 NAT 後面。
:::

### **私有地址：保留給內網的專屬空間**

有一個問題讓我第一次思考到時覺得很有趣：如果全球的公有 IP 地址有限，而且都被分配給了各個 ISP 和機構，那家裡的筆電、手機這些設備是怎麼取得 IP 的？難道公有 IP 足夠多到可以讓每一台家用設備都有一個專屬的公有位址？

答案是否定的。大多數設備並沒有自己的公有 IP。**RFC 1918** 定義了三個永久保留為「私有用途」的 IP 範圍，這些地址**永遠不會在公網上路由**，可以在任何私有網路中自由重複使用：

- `10.0.0.0/8`（約 1,677 萬個地址）
- `172.16.0.0/12`（約 104 萬個地址）
- `192.168.0.0/16`（約 6.5 萬個地址）

這些私有範圍在 IP 空間分配時就被切割保留，不進入 IANA 的公有分配池。因為私有地址永遠不在公網路由，兩個完全不同的家庭都可以使用 `192.168.1.x`，毫無衝突，這些私有 IP 只需要在各自的網路內唯一即可，就像兩棟不同大樓都可以有「3 樓 301 室」，彼此互不干擾。這也解答了前言裡的問題。

:::warning
家用路由器的 WAN 位址不一定是公有位址。使用**電信級 NAT（CGNAT）** 的 ISP 可以分配 `100.64.0.0/10` 的共享位址，某些部署也會使用 RFC 1918 私有位址。這時只設定家用路由器的 Port Forwarding，還是無法穿過 ISP 的 NAT。
:::

### **靜態 IP 與動態 IP**

ISP 分配的公有 IP 可以是**動態 IP（Dynamic IP）**。位址來自共享的位址池，重新連線或重新分配後可能改變，這個月是你的位址，下個月可能就分配給鄰居。**靜態 IP（Static IP）** 則是固定分配，通常需要額外費用。固定的公有位址可讓外部用戶更容易找到自架服務。

假設在家裡架了一台 Home Server，公有 IP 從 `203.x.x.x` 變成 `210.x.x.x`，使用舊位址的連線就無法再連到你。**DDNS（Dynamic DNS）** 可以讓路由器上的程式在位址變更後更新域名（如 `myhome.ddns.net`）的 DNS 記錄。等更新生效，用戶就能用同一個域名找到新位址。DDNS 無法穿過 CGNAT。

靜態與動態同樣可以描述內網的**私有 IP**。裝置可以向路由器的 DHCP 服務取得位址，也可以手動設定。對 Home Server 來說，手動設定或 DHCP 保留都可以讓私有 IP 維持在 `192.168.1.100`，這樣路由器的 Port Forwarding 規則（將外部連入 80 port 的連線轉給 `192.168.1.100:80`）就不會因為內網位址改變而失效。

那內網裝置是如何自動取得私有 IP 的呢？這就是 DHCP 的工作。

### **DHCP：IP 地址的自動配發機制**

**DHCP（Dynamic Host Configuration Protocol）** 是設備加入網路時自動取得 IP 配置的機制。在有 DHCP 服務的情況下，設備不需要手動設定任何網路參數，一切由協定自動完成。

取得新租約時會經過 **DORA** 四步驟：設備向 `255.255.255.255` 發送 **Discover** 廣播，此時還沒有位址，來源填 `0.0.0.0`。DHCP Server 回應 **Offer**，提出位址與租約期限。設備廣播 **Request** 選擇 Offer，最後 DHCP Server 回覆 **Acknowledgment**，確認租約。

DHCP 配發的不只是 IP 位址，而是一整套網路配置：**IP 地址 + Subnet Mask**（告訴設備自己在哪個子網路）、**Default Gateway（預設閘道）**（路由器的 IP，讓設備知道送往外部的封包要交給誰）、**DNS Server IP**（讓設備能做域名解析）。在大多數家庭網路中，路由器同時扮演 DHCP Server（負責分發私有 IP 給內網設備）和 NAT Gateway（負責將私有 IP 轉換為公有 IP 以連接網際網路）兩個角色。

:::note
DHCP 是一個值得單獨深入探討的協定，這裡只介紹它與 IP 地址分配的關聯。之後會有一篇單獨的 DHCP 筆記涵蓋完整的協定細節。
:::

### **NAT：讓私有地址連上網際網路**

現在我們知道內網裝置拿到的是私有 IP，而私有 IP 不在公網上路由。但我的筆電明明就是透過 Wi-Fi 在瀏覽網頁，這中間是怎麼發生的？答案是 **NAT（Network Address Translation）**。

NAT 運行在路由器上，核心機制是維護一張**連線追蹤表（Connection Tracking Table）**。當筆電（`192.168.1.2:54321`）向 Google 發出請求時，路由器攔截封包，把來源地址從私有 IP:Port 替換成自己的公有 IP:Port（例如 `203.x.x.x:40001`），此步驟稱為 **SNAT（Source NAT）**，同時在追蹤表中記錄 `192.168.1.2:54321 ↔ 203.x.x.x:40001` 的對應關係。封包送出後，Google 只看到公有 IP，回應封包送回 `203.x.x.x:40001`，路由器查詢追蹤表，反向映射回 `192.168.1.2:54321`，再轉送給筆電。

![NAT 運作原理](./assets/ip-nat-operation.svg)

至於**從外部主動發起連線到內部設備**，例如在家架 Web Server，需要設定 **DNAT / Port Forwarding**，把連到公有 IP 的 80 port 轉給 `192.168.1.100:80`。沒有既有對應或轉發規則時，路由器就沒有可用的位址轉換。家用路由器的防火牆也可以擋下未經請求的連線，防火牆與 NAT 各自負責不同工作。在 AWS VPC 中，公有 Load Balancer 可替私有子網路內的 EC2 接收對外流量，公有 NAT Gateway 則讓 EC2 主動對外建立連線。

:::info NAT 的副作用
NAT 雖然延緩了 IPv4 耗盡的危機，但它破壞了網際網路原本「端對端透明（end-to-end transparency）」的設計哲學，這個哲學要求兩端直接通訊，中間路由器只轉送封包而不修改內容。NAT 的存在讓 FTP、VoIP、P2P 等協定的實作複雜化（因為這些協定有時在封包 payload 裡攜帶 IP 地址，NAT 必須深入應用層才能正確替換）。此外，連線追蹤表是有狀態的資料結構，在高流量場景下可能成為瓶頸。
:::

<br/>

## **IPv6：下一代定址協定**

NAT 解決了燃眉之急，但它本質上是一種 workaround，而非根本解法。IPv6 則從根本增加位址空間，讓每台設備都有機會取得全球唯一的位址。

### **128 位元的地址格式**

2011 年 2 月 3 日，IANA 正式宣布 IPv4 頂層地址池耗盡，將最後五個 /8 區塊分配給五個 RIR。事實上早在 1998 年，RFC 2460 就已定義了 IPv6 作為長期解方。IPv6 使用 **128 位元**的地址，可容納 2¹²⁸ ≈ **3.4 × 10³⁸** 個位址，就算拿地球上的沙粒來比，這個數量也要大得多。

IPv6 的書寫格式是 **8 組 16 位元的十六進位數字**，組與組之間用冒號隔開。完整格式例如：`2001:0db8:0000:0000:0000:0000:0000:0001`。

![IPv6 地址格式](./assets/ip-ipv6-format.svg)

### **縮寫規則**

完整的 IPv6 位址相當冗長。**規則一**：省略每組的前導零，`0db8` 寫成 `db8`，`0000` 寫成 `0`，得到 `2001:db8:0:0:0:0:0:1`。**規則二**：依 RFC 5952 的標準寫法，使用 `::` 取代最長的一段連續零群組（至少兩組）；長度相同時取第一段。範例中間有五組 `0`，合併後得到 `2001:db8::1`。

值得注意的是，`::` 在一個地址中**只能使用一次**。原因很直覺：如果一個地址裡出現兩個 `::`，就無法確定每個 `::` 各代表幾個零群組，地址會產生歧義，無法唯一還原。

### **雙棧（Dual Stack）與 IPv4/IPv6 共存**

IPv4 不會在 IPv6 普及後立刻消失。目前最常見的過渡方式是**雙棧（Dual Stack）**：設備同時配備 IPv4 和 IPv6 兩個位址，可以用任一協定通訊。現代作業系統、路由器、智慧型手機都支援雙棧。

在實際連線選擇上，**Happy Eyeballs（RFC 8305）** 可以避免卡在無法連通的路徑。域名同時有 A 和 AAAA 記錄時，客戶端會排序候選位址，通常優先嘗試 IPv6，必要時錯開時間嘗試其他位址。RFC 建議的預設嘗試間隔是 250 ms，先建立成功的連線就留下來用。2025 年中，[Google 的 IPv6 採用統計](https://www.google.com/intl/en/ipv6/statistics.html) 顯示，約有一半的 Google 用戶透過 IPv6 存取服務。大量舊設備、軟體與 ISP 基礎設施仍使用 IPv4，兩個版本還會繼續共存。

使用全球唯一的 IPv6 位址時，通常不需要用 NAT 共用稀缺的公有位址，FTP、VoIP 和 P2P 等應用也能少處理一層位址轉換。兩端能否互相連線仍取決於路由與防火牆規則。

<br/>

## **特殊用途的 IP 地址**

在 IPv4 的 43 億個地址中，有一部分並非分配給一般用途，而是保留給特定的技術用途。了解這些特殊地址，在日常開發和除錯時非常實用，尤其是當奇怪的 IP 出現在 logs 或 network config 中時，能夠立即辨識它的語義往往是快速定位問題的關鍵。

### **127.0.0.1：Loopback 位址**

`127.0.0.1` 是 `localhost` 常用的 IPv4 回環位址。封包留在作業系統的網路堆疊裡，送回同一台機器上的程序，不經過實體網卡或路由器。

正因如此，`localhost:3000` 指的就是這台機器上的 3000 port，開發時可以用它連到本機的 Dev Server。整個 `127.0.0.0/8` 都保留給 IPv4 Loopback，最常用的是 `127.0.0.1`。`localhost` 也可能解析為 IPv6 回環位址 `::1`。

### **0.0.0.0：萬用匹配符**

`0.0.0.0` 有三個常見用法。作為**綁定位址**時，`0.0.0.0:8080` 代表在本機所有 IPv4 介面的 8080 port 監聽。其他機器是否連得進來仍取決於防火牆和網路；`127.0.0.1:8080` 則只監聽 IPv4 回環介面。作為 **DHCP Discover 的來源位址**時，代表設備還沒有取得位址。路由表中的 `0.0.0.0/0` 則是**預設路由**，只有在沒有更具體的前綴符合目的 IP 時才使用。

### **169.254.x.x：Link-Local 位址**

`169.254.0.0/16` 是 IPv4 的 **Link-Local** 位址範圍，在 Windows 也稱 **APIPA（Automatic Private IP Addressing）**。如果設備拿不到 DHCP 租約，有些系統會自動從 `169.254.1.0` 到 `169.254.254.255` 選一個位址，透過 ARP 確認沒有衝突。設備仍能在本地鏈路通訊，但路由器不會將這些封包轉發到其他網路。

在實際除錯時，如果原本預期拿到 DHCP 租約，卻看到 `169.254.x.x`，可以檢查網路線、Wi-Fi、DHCP 服務以及位址池是否已用完。

### **255.255.255.255：有限廣播位址**

`255.255.255.255` 稱為**有限廣播位址（Limited Broadcast Address）**，發送到這個地址的封包會被轉送給**本地網路上的所有設備**，但路由器不會跨網路轉發，廣播範圍嚴格限定在同一個鏈路或子網路內。這與**定向廣播（Directed Broadcast）** 不同，後者例如 `192.168.1.255` 是針對特定 /24 子網路的廣播，在技術上可以被路由（但現代路由器通常禁止），而 `255.255.255.255` 則是真正的「對當前鏈路所有設備廣播」。`255.255.255.255` 最常見的使用場景正是 DHCP Discover——設備還沒有 IP，不知道 DHCP Server 在哪，只能廣播尋找。

![特殊用途 IP 地址速查表](./assets/ip-special-addresses.svg)

<br/>

## **IP 路由原理**

了解了 IP 地址的結構和分配方式後，剩下一個關鍵問題：當一個封包發出去，它是如何在全球數十億台設備中找到正確的目的地？

### **Hop-by-Hop Forwarding**

在之前寫的 [OSI 筆記](./02-osi-model.md) 中提到，L3 負責跨網路的邏輯定址。實際的轉發方式稱為 **Hop-by-Hop Forwarding（逐跳轉發）**：從筆電發出的一個 HTTP 請求，抵達目標伺服器之前，可能要經過十幾個路由器。每個路由器只負責把封包送往「下一跳（next hop）」，它不知道也不需要知道完整的路徑，就像在陌生城市問路，每個人只告訴你下一個路口怎麼走。

經過 Ethernet 或 Wi-Fi 等鏈路時，路由器會以新鏈路的 MAC 位址重新封裝 L2 frame。L3 的來源與目的 IP 位址通常維持不變，除非經過 NAT 等位址轉換。這就是兩層各自的工作。

### **最長前綴匹配（Longest Prefix Match）**

路由器轉發封包時，要從路由表中找出應該送往哪個 next hop。路由表裡可能有數百萬條記錄，一個封包的目標 IP 可能同時符合多條規則。**Longest Prefix Match（最長前綴匹配）** 是路由決策的核心規則：在所有匹配的路由條目中，選擇**前綴長度最長（最具體）的那一條**。

![最長前綴匹配](./assets/ip-routing-longest-prefix-match.svg)

以封包目標 IP `10.0.1.5` 為例，路由表中可能同時存在：`0.0.0.0/0`（預設路由，符合一切）、`10.0.0.0/8`（符合所有 10.x.x.x）、`10.0.1.0/24`（符合 10.0.1.0 到 10.0.1.255）。三條規則都符合，但路由器選擇 `/24`，因為它前綴最長、最精確，最能反映封包真實的目標子網路。前綴越長越優先；`0.0.0.0/0` 的預設路由是最後的退路，只有完全沒有更精確匹配時才啟用。

### **TTL 機制與 traceroute**

IPv4 封包有一個 8-bit 的 **TTL（Time To Live）** 欄位。初始值取決於發送端，Linux/macOS 常見是 64，Windows 常見是 128。路由器轉發時至少減 1，TTL 到期就丟棄封包，通常會向來源回傳 **ICMP Time Exceeded**。這能防止封包在路由迴圈裡無限循環。

![TTL 遞減與 traceroute](./assets/ip-traceroute-ttl.svg)

`traceroute`（macOS/Linux）或 `tracert`（Windows）會從 TTL=1 開始送探針。第一個路由器丟掉封包後可能回傳 ICMP Time Exceeded，接著 TTL=2 的探針可讓第二跳回覆，依此類推直到抵達目的地。探針可能使用 UDP、ICMP 或 TCP，視工具與選項而定。`* * *` 表示探針逾時，後續 hop 仍有可能回覆。

### **BGP 與 Facebook 斷網事件**

區域網路或資料中心內的路由可能由 OSPF、IS-IS 等協定維護。網際網路上的**自治系統（Autonomous System, AS）** 則透過 **BGP（Border Gateway Protocol）** 交換路由。ISP、雲端服務商或大型企業都可能營運 AS，宣告哪些前綴可以經由自己到達。其他 AS 再依宣告與自己的政策選擇路由。

2021 年 10 月 4 日，Facebook 在評估骨幹網路容量時執行了一道維護指令，使資料中心彼此斷線。權威 DNS 站點無法連到資料中心後，撤回了 DNS 前綴的 BGP 宣告。除了原本的網路中斷，用戶也無法連到這些權威 DNS 伺服器解析 Facebook 的域名。內部工具和一般遠端存取也受影響，工程師得親自到場並通過實體安全管制才能著手修復。事件持續了約六小時。

網際網路的路由基礎設施分布全球，服務卻仍依賴其他網路保有一條可用路徑。一道維護指令就能讓這麼大的服務幾乎從網路上消失。理解路由如何宣告與撤回，就能看出這種規模的事故是如何發生的。

<br/>

## **網路診斷工具箱**

掌握了 IP 定址與路由的原理後，這些命令列工具就不再是黑盒子，而是可以對應到具體 OSI 層次的精準測量儀器。

### **ping**

`ping` 使用 **ICMP Echo Request** 協定（OSI L3），向目標發送探針並測量 RTT（Round-Trip Time）。一條 `ping google.com` 同時測試了 DNS 解析、ICMP 可達性與基本延遲。

```bash
ping google.com          # 持續發送（Linux/macOS 按 Ctrl+C 停止）
ping -c 4 google.com     # 只發 4 個封包後自動停止（macOS/Linux）
ping -n 4 google.com     # Windows 的等價寫法
```

需要注意的是，ICMP 很容易被防火牆封鎖。`ping` 失敗不一定代表目標主機不可達，TCP/UDP 服務可能仍然完全正常運作。遇到 `ping` 不通的情況，應該進一步用 `telnet` 或 `curl` 測試應用層是否還活著，而不是直接下結論說「機器掛了」。

### **traceroute / tracert**

`traceroute` 可以用來找出延遲或丟包從哪個 hop 開始。如果延遲在某一跳升高且後續幾跳也持續偏高，就值得往那段路徑查。單一 hop 的延遲偏高或出現 `* * *`，而後續 hop 正常，可能只是該路由器對自己的回覆做了限速或過濾。

```bash
traceroute google.com        # macOS / Linux
tracert google.com           # Windows
traceroute -n google.com     # 不做 DNS 反解，輸出更快
```

### **telnet**

`telnet` 可以快速測試某個 port 的 **TCP 連通性**。連線後出現空白畫面或歡迎訊息，通常表示 TCP 交握成功。`Connection refused` 表示連線遭到主動拒絕，可能是沒有服務監聽，或是防火牆拒絕。逾時則可能是封包或回覆被丟棄。連到 443 port 只測到了 TCP，要確認 TLS 交握與 HTTP 回應，可以用 `curl`。

```bash
telnet 192.168.1.5 3306   # 測試 MySQL port 是否開著
telnet api.example.com 443  # 測試 HTTPS port 連通性
```

:::warning
`telnet` 是明文傳輸協定，絕對不能用於生產環境的實際通訊，僅作為除錯工具。
:::

### **curl**

`curl` 在 HTTP/HTTPS 應用層（L7）進行測試，是測試 API 和 Web 服務最強大的工具之一。

```bash
curl -I https://example.com
# 發送 HEAD 請求，檢查狀態碼與回應標頭，不下載 body

curl -v https://example.com
# 顯示連線細節，包括 HTTPS 的 TLS 交握與 HTTP 標頭

curl -X POST https://api.example.com/endpoint \
  -H "Content-Type: application/json" \
  -d '{"key": "val"}'
# 發送 JSON POST 請求，測試 API 的標準用法

curl -o /dev/null -s -w "%{http_code} %{time_total}s\n" https://example.com
# 只印出 HTTP 狀態碼和總耗時，適合快速健康檢查
```

### **dig / nslookup**

`dig` 和 `nslookup` 是 DNS 查詢工具。DNS 設定改了但還沒看到結果時，可以用 `dig @8.8.8.8` 比較預設解析器和 Google Public DNS 的回答。Google Public DNS 是遞迴解析器，也可能回傳快取。如果要知道域名目前發布了什麼記錄，應直接查詢權威 DNS，再和遞迴解析器的回答比較。

```bash
dig example.com              # 查詢 A 記錄（IPv4）
dig example.com AAAA         # 查詢 AAAA 記錄（IPv6）
dig @8.8.8.8 example.com     # 指定用 Google DNS 查詢，繞過本機快取
dig +short example.com       # 簡短列出答案，省略其他詳細資訊

nslookup example.com         # 語法更簡單的替代工具，功能類似
```

### **ss / netstat**

`ss` 用於查看本機的網路連線狀態與監聽中的 port，是排查「port 被佔用」或「服務有沒有起來」的第一步。

```bash
ss -tulnp
# -t TCP  -u UDP  -l 只顯示 listening  -n 顯示數字位址及連接埠  -p 顯示程序資訊

ss -tulnp | grep 8080
# 找出是哪個程序佔用了 port 8080（排查 "address already in use" 錯誤）

ss -tnp
# 查看非 listening 的 TCP socket，包含目前的 outbound 連線
```

### **ip addr / ifconfig**

`ip addr` 可以先確認設備實際取得的位址。原本預期拿到 DHCP 租約卻顯示 `169.254.x.x` 時，可以從設備如何取得網路設定開始排查。

```bash
ip addr                      # Linux，列出所有介面的 IP、Subnet Mask、狀態
ip addr show eth0            # 只看 eth0 介面
ifconfig                     # macOS / BSD，功能相同
```

有了這些工具，加上對 IP 定址各層原理的理解，網路問題的排查就能從「盲目重啟」轉為有系統的逐層定位：先確認 IP 可達（ping），再確認 TCP 可通（telnet），最後確認應用層回應正確（curl），每一步都清楚對應到網路堆疊的某個層次。

<br/>

## **Reference**

- **[IP Address – AlgoMaster](https://algomaster.io/learn/system-design/ip-address)**
- **[Subnetting - How it works and Why | YouTube](https://www.youtube.com/watch?v=BKAwuBbMuvk)**
- **[IP Addresses & Subnetting - Practical Networking | YouTube](https://www.youtube.com/watch?v=FDLMyYRkj3A)**
- **[IANA Number Resources](https://www.iana.org/numbers)**
- **[RFC 4632: CIDR](https://www.rfc-editor.org/rfc/rfc4632.html)**
- **[RFC 3021: Using /31 Prefixes on Point-to-Point Links](https://www.rfc-editor.org/rfc/rfc3021.html)**
- **[AWS: IPv4 Subnet Sizing](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html)**
- **[AWS: NAT Gateways](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html)**
- **[RFC 3022: Traditional IP Network Address Translator](https://www.rfc-editor.org/rfc/rfc3022.html)**
- **[RFC 6598: Shared Address Space for Carrier-Grade NAT](https://www.rfc-editor.org/rfc/rfc6598.html)**
- **[RFC 5952: IPv6 Address Text Representation](https://www.rfc-editor.org/rfc/rfc5952.html)**
- **[RFC 8305: Happy Eyeballs Version 2](https://www.rfc-editor.org/rfc/rfc8305.html)**
- **[RFC 3927: IPv4 Link-Local Addresses](https://www.rfc-editor.org/rfc/rfc3927.html)**
- **[RFC 2644: Default Handling of Directed Broadcasts](https://www.rfc-editor.org/rfc/rfc2644.html)**
- **[Meta Engineering: More Details About the October 4 Outage](https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/)**
- **[Introduction to Google Public DNS](https://developers.google.com/speed/public-dns/docs/intro)**
