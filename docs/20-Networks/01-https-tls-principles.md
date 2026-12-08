---
title: 圖解 HTTPS / TLS 原理：從密碼學機制到安全交握流程
sidebar_label: "HTTPS & TLS"
description: 本篇筆記將從頭詳細講解 HTTPS 的通訊原理，包含 HTTP 與 HTTPS 的差異、對稱與非對稱加密演算法、數位憑證與 CA 簽章的作用，並透過序列圖完整拆解 TLS 的交握流程與相關安全攻擊。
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
    "網路",
    "通訊協定",
    "加密",
    "交握",
    "憑證",
  ]
tags: [Networks]
---

## **前言**

網際網路就像是一個巨大的郵局，早期在 HTTPS 還沒發展之前，我們使用的 **HTTP (HyperText Transfer Protocol)** 協定本質上就是在寄送「明信片」。當你在網站上填寫個人資料、甚至是匯款帳號並點擊送出時，這些資料就赤裸裸地寫在明信片上。中途經過的電信商、路由器節點，甚至是剛好坐在你旁邊連著同一個咖啡廳 Wi-Fi 的駭客，只要稍微看一眼，就能把機密看光光。不僅如此，他們甚至還能偷偷拿橡皮擦把明信片上的匯款帳號改成他們自己的，而收件人完全不會發現。

HTTPS 在 HTTP 外加上一層安全通訊，防止竊聽與篡改。接下來我會從這張明信片出發，一步一步把 HTTPS 的保護機制拼起來。

<br/>

## **SSL/TLS：為通訊披上加密外衣**

HTTP 與 HTTPS 最明顯的差異，就是 HTTPS 會加密連線。**TLS** 像套在 HTTP 訊息外面的裝甲，資料送出時加密，接收時解密。

![HTTP vs HTTPS](./assets/http-vs-https.svg)

### **SSL 與 TLS 的區別**

在網路安全協定的發展史上，一定經常聽到 SSL 和 TLS 這兩個詞，這兩個詞常常會被搞混或者互換使用，實際上他們是完全不同的東西，但它們之間確實有歷史淵源：
- **SSL (Secure Sockets Layer)**：由 [網景公司 (Netscape)](https://zh.wikipedia.org/zh-tw/%E7%BD%91%E6%99%AF) 在 1990 年代開發。SSL 3.0 存在嚴重的安全漏洞，已被棄用。
- **TLS (Transport Layer Security)**：[IETF (網際網路工程任務組)](https://zh.wikipedia.org/zh-tw/%E4%BA%92%E8%81%AF%E7%B6%B2%E5%B7%A5%E7%A8%8B%E4%BB%BB%E5%8B%99%E7%B5%84) 在 SSL 3.0 的基礎上修改並制定 TLS 標準。今天網路上的安全連線常見 TLS 1.2 與 TLS 1.3。

:::info 日常溝通的慣用語
SSL 這個舊名字一直沿用下來。業界至今仍會把伺服器在 TLS 連線上提供的憑證稱為「SSL 憑證」或「SSL/TLS 憑證」。
:::

### **TLS 的作用**

![TLS 提供的三項安全保障](./assets/tls-cia-triad.svg)

明白了 TLS 的身世後，我們來看看它到底能做什麼。TLS 在開放網路上提供三項安全保障：

1. **加密（Confidentiality，保密性）**：
   確保資料在傳輸過程中被轉換成人類與機器都無法直接閱讀的亂碼（密文）。即使駭客從中攔截了封包，沒有「解密鑰匙」也只會看到一堆毫無意義的亂碼字串，隱藏從第三方傳輸的機密資料。
2. **驗證（Authentication，身分真實性）**：
   讓你確認對方可以證明自己有權使用你要連線的名稱。舉例來說，你要連的是 Google，就得確認對方確實能證明它有權使用那個網域。
3. **完整性（Integrity，防篡改）**：
   TLS 也會驗證每筆傳輸記錄的完整性。現代加密套件使用認證加密，有些舊套件則用獨立的訊息鑑別碼（MAC）。如果有人在途中偷改匯款帳號，接收端會察覺。

### **TLS 在 OSI 模型的位置**

前面提到 TLS 就像是在 HTTP 訊息外圍，套上了一層可以進行「加解密與隱藏」的裝甲。那麼 TLS 在 OSI 模型中位於哪裡呢？

以透過 TCP 傳輸的 HTTP/1.1 或 HTTP/2 為例，HTTP 位於應用層（第 7 層），TCP 位於傳輸層（第 4 層），TLS 介於兩者之間。借用 OSI 模型來理解，加解密像是**表達層（第 6 層）**的工作，交握與連線狀態管理則與**會議層（第 5 層）**有些重疊。

瀏覽器要發送 HTTP 請求時，會先把資料交給 TLS 保護，再交給 TCP 傳送；接收端的流程則相反。我很喜歡這種分層設計，因為 HTTP 只要把資料交給下一層，讓 TLS 處理加密。HTTP/3 走的是另一條路，使用在 UDP 上運作、內建 TLS 1.3 的 QUIC。

![TLS in OSI Model](./assets/tls-in-osi-model.svg)

<br/>

## **從 HTTP 演進到 HTTPS 的過程**

了解了 TLS 的工作崗位後，我們可以從明信片出發，一步一步拼出它的保護機制。每解決一個問題，就會遇到下一個問題。

### **對稱加密：同一個保險箱，同一把鑰匙**

為了解決明信片被看光的問題，最直覺的想法就是買一個「保險箱」。

- **原理：** 加密和解密使用**同一把鑰匙**（所以稱為「對稱」）。我用這把鑰匙把資料鎖上（加密為密文），你收到後必須用「一模一樣的鑰匙」打開（解密為明文）。現代最常見的高級對稱加密演算法是 **AES**。
- **優點：** 數學運算非常單純，**速度極快**！非常適合用來加密像高畫質影片、大型檔案這種海量資料。
- **致命缺點：金鑰配送問題（Key Distribution Problem）**。
  想像一下，我要怎麼把這把鑰匙交給你？如果直接在同一個開放網路上傳送，有人攔到鑰匙，就可以打開之後用這把鑰匙鎖上的每個保險箱。

![Symmetric Encryption Sequence](./assets/symmetric-encryption-sequence.svg)

### **非對稱加密：公鑰加密，私鑰解密**

公鑰密碼學用的是成對的**公鑰（Public Key）**與**私鑰（Private Key）**。RSA 可以用來做公鑰加密；其他公鑰技術，例如橢圓曲線密碼學，也可用於金鑰協議或數位簽章。下面先用公鑰加密來舉例。

- **公鑰（大家都能拿）：** 就像是一個 **「只能投進去、但打不開」的存錢筒投遞口**，或是沒有上鎖的掛鎖。你可以大方地把公鑰廣播給全世界，駭客拿到也沒關係，因為公鑰**只能用來鎖上資料**。
- **私鑰（只有自己有）：** 就像是**存錢筒底部的專屬解鎖鑰匙**。這把鑰匙永遠藏在伺服器的深處，絕對不透過網路寄送。
- **通訊過程：** 
  1. 伺服器先把「公鑰（沒有鎖上的掛鎖）」傳給用戶。
  2. 用戶把想說的秘密放進箱子，用公鑰「咔嚓」鎖上傳送出去。
  3. 因為這世界上只有伺服器擁有那把「私鑰」，所以即使駭客攔截到上鎖的箱子，他也無能為力，只有伺服器打得開。
- **缺點：** 公鑰運算比對稱加密昂貴，也只能直接處理有限長度的資料，並不適合拿來加密整個網頁的圖文內容。

![Asymmetric Encryption Sequence](./assets/asymmetric-encryption-sequence.svg)

### **HTTPS 的雙劍合璧：先用非對稱加密交換鑰匙，再用對稱加密加密資料**

對稱加密很快，卻得先想辦法取得金鑰。公鑰密碼學可以負責第一步，再由對稱加密保護後續資料，這就是**混合加密**。以下是經典的 **TLS 1.2 RSA 金鑰交換**範例。

1. **先用非對稱加密（安全交換）：** 
   伺服器先把自己的「公鑰」寄給瀏覽器。瀏覽器在本地隨機產生一組短暫、一次性的「對稱加密鑰匙材料」，也稱為「**預主密鑰（Premaster Secret）**」，並用剛剛拿到的公鑰把它鎖起來，安全地寄回給伺服器。
2. **私鑰解密獲取金鑰：**
   全世界只有伺服器有私鑰，因此也只有伺服器能解開那個箱子，拿到那把材料。
3. **改用對稱加密通訊（極速傳輸）：** 
   剛才安全傳遞的只是初步的鑰匙材料（**Premaster Secret**），伺服器解開後，雙方會在各自的電腦上，將其進一步算出 **Master Secret (主密鑰)**，最後再從中衍生出用來保護傳輸的 **Session Keys（會話金鑰）**。
   雙方會推導出同一組會話金鑰，各用自己的寫入金鑰保護送出的 HTTP 資料，接收時則使用對方的寫入金鑰。

![Hybrid Encryption Sequence](./assets/hybrid-encryption-sequence.svg)

:::info 名詞釐清：Premaster Secret、Master Secret 與 Session Keys
這裡傳送的不是直接用來加密的金鑰。在這個 TLS 1.2 範例中，金鑰材料會經過三個階段：

1. **Premaster Secret (預主密鑰)**：這是 Client 在本地隨機產生的「**初步原物料**」。它是整個加密過程中最關鍵的機密，Client 會用 Server 的公鑰把它鎖上，並安全的傳遞給 Server。
2. **Master Secret（主密鑰）**：雙方將 Premaster Secret 和一開始交換的 Client Random、Server Random 交給 TLS 的偽隨機函數，推導出 48 bytes 的 Master Secret。
3. **Session Keys（會話金鑰）**：雙方再用 Master Secret 推導出 Client 和 Server 各自的寫入金鑰。依加密套件而定，還可能衍生獨立的 MAC 金鑰或初始化向量。

所以流程圖中用 RSA 加密傳送的是 **Premaster Secret**，而保護傳輸的會話金鑰則由雙方各自推導。
:::

### **中間人攻擊（Man-in-the-Middle, MitM）**

上面這套由非對稱加密引導，最終導向對稱加密通訊的機制看似無懈可擊。但如果你仔細思考，會發現它存在一個致命的盲區：**在第一步，Client 其實並不知道拿到的公鑰是否真的是 Server 的**。 

這個盲區就是惡名昭彰的 **中間人攻擊 (MitM)** 的攻擊點。那麼，什麼是中間人攻擊呢？最簡單的理解方法就是：**「駭客對 Client 假扮成 Server，同時對 Server 假扮成 Client」**。

![中間人攻擊 (MitM) 序列圖](./assets/mitm-attack-sequence.svg)

在這個尚未驗證身分的 RSA 示意流程中，破口就在 Server 將公鑰傳給 Client 的瞬間。如果中間人潛伏在你的網路上：
1. **攔截與假冒**：駭客攔截了目標伺服器的真實公鑰。接著，駭客自己偷偷生成了一對「駭客公鑰」與「駭客私鑰」，然後把「駭客公鑰」傳給你的瀏覽器，假扮自己是伺服器。
2. **騙取 Premaster Secret A**：瀏覽器毫不知情，用假公鑰加密 `Premaster Secret A`。駭客用自己的私鑰解開後，就能推導出與瀏覽器通訊的第一組會話金鑰。
3. **用 Premaster Secret B 與 Server 連線**：駭客另外生成 `Premaster Secret B`，用真正的伺服器公鑰加密並傳給 Server，假扮自己是 Client。Server 解開後，雙方會推導出另一組會話金鑰。

從此之後，Client 和 Server 以為他們正在一對一通訊。駭客卻可以先用第一組金鑰解開資料，偷看或修改後再用第二組金鑰加密傳給 Server。**整個問題的根源，就是我們還沒有辦法確認公鑰到底是誰的。**

<br/>

## **CA 憑證：打破中間人攻擊的信任機制**

為了解決這個信任盲區，網路世界引入了最具權威的第三方公證人體系：**憑證授權中心 (Certificate Authority, 簡稱 CA)**。有了 CA，HTTPS 這塊安全拼圖才算真正完整。

### **憑證的作用：解決伺服器公鑰的信任問題**

Client 無法直接信任從網路另一端傳來的公鑰，因此瀏覽器會收到一張**由 CA 簽發的數位憑證（Digital Certificate）**，讓它核對公鑰與網站名稱的對應關係。

你可以把憑證想像成一張有簽名的身分證，裡面包著伺服器的公鑰。瀏覽器要確認憑證能連到它信任的 CA、憑證涵蓋正在造訪的網域，以及伺服器能在交握中證明自己持有對應的私鑰。

![Certificate Trust Sequence](./assets/certificate-trust-sequence.svg)

### **CA 憑證的信任問題：如何相信憑證是由 CA 發的？**

問題又來了，如果駭客自己偽造了一張假的憑證傳給你怎麼辦？這時候就要利用密碼學的另一項技術：**數位簽章 (Digital Signature)**。

![CA 數位簽章概念](./assets/ca-signature-concept.svg)

數位簽章就像古代信使在信封口滴上熱蠟，再蓋上國王的印章。有人在途中拆信，換掉裡面的公鑰，原本的蠟封就對不上了。CA 的簽章私鑰就像那個專屬印章；只要拿到正確的公鑰，驗證簽章便能確認 CA 簽過這份內容。

### **CA 憑證上有什麼內容**

國際上通常採用 **X.509** 首要標準來規範憑證的格式。一張合格的數位憑證會包含以下重要資訊：

- **版本號 (Version) & 序號 (Serial Number)**：憑證的基本身分證號碼。
- **簽章演算法 (Signature Algorithm)**：標示這張憑證是用哪種數學方法簽名的（例如：`sha256WithRSAEncryption`）。
- **發行者 (Issuer)**：這張憑證是誰核發的？（例如赫赫有名的 DigiCert, Let's Encrypt）。
- **有效期限 (Validity)**：憑證的起始與過期日期。
- **主體（Subject）與主體別名（Subject Alternative Name，SAN）**：Subject 記錄憑證頒給的實體；瀏覽器核對的 DNS 名稱（例如 `www.google.com`）則放在 SAN 擴充欄位。
- **主體公鑰 (Subject Public Key Info)**：**這是最最最關鍵的部分！該目標伺服器的真實公鑰就包在這裡面。**
- **數位簽章 (Digital Signature)**：附在憑證末端的「國王印章」，用來保護以上所有的資訊。

### **CA 憑證上的數位簽章是怎麼被簽出來的？又是如何被驗證的？**

**簽署階段（CA 端在核發憑證時的動作）：**
1. **取雜湊值（指紋）**：以搭配 SHA-256 的 RSA 簽章為例，CA 把憑證的待簽署部分（`TBSCertificate`）做雜湊，得到固定長度的指紋。就算只改一個字，指紋通常也會完全不一樣。
2. **用私鑰簽署**：CA 使用私鑰與簽章演算法簽署內容。以 RSA 為例，演算法會對雜湊值做編碼，再執行 RSA 簽章運算。結果就是附在憑證後面的數位簽章。

**驗證階段（你的瀏覽器收到憑證時的動作）：**
1. **動作 A（自己算）**：瀏覽器拿出憑證的已簽署內容，依簽章演算法重新算出指紋。
2. **動作 B（驗簽）**：瀏覽器用簽發者的公鑰驗證簽章。在 RSA 範例中，驗證演算法會檢查簽章對應的編碼是否符合剛算出的指紋。
3. **確認結果**：簽章通過驗證，代表這份內容和簽發者當初簽署的內容一致。瀏覽器仍需確認它信任這個簽發者，而且憑證對這次連線有效。

:::info 公鑰與私鑰的兩種用途
看到這裡你可能會想，怎麼兩個地方都用到公私鑰？
就像技術蛋老師舉的例子：可樂可以拿來喝，也可以拿來沖馬桶。同樣的東西可以有很不一樣的用法，重點是兩種運算各自做了什麼。

- **用來「保密」時**：發送者用接收方的公鑰加密，接收方用自己的私鑰解密。
- **用來簽署時**：簽署者用自己的私鑰簽章，拿到對應公鑰的人可以驗證。簽章和驗證使用各自的演算法與編碼。
:::

### **為什麼中間人沒辦法偽造 CA 憑證？**

假使駭客攔截了憑證，偷偷把裡面的「伺服器公鑰」換成「駭客自己的公鑰」，會發生什麼事？

![中間人無法偽造憑證](./assets/mitm-fake-certificate.svg)

- 當瀏覽器執行**動作 A**時，因為公鑰被偷換，算出來的指紋會改變。
- **動作 B**會拿簽發者的公鑰來驗證原有簽章。原本的簽章是針對舊內容產生的，無法通過驗證。
- 瀏覽器會拒絕這張憑證，並可能顯示「您的連線不是私人連線」之類的警告。

如果駭客連簽章也一起換掉呢？沒有 CA 鎖在金庫裡的私鑰，就無法做出能用該簽發者公鑰驗過的簽章。這就擋下了前面示範的公鑰偷換。

### **不過 Client 是如何拿到 CA 的公鑰的呢？**

問題來到最後一關：我的瀏覽器怎麼會有「CA 的公鑰」？誰又能保證這個 CA 公鑰不是駭客塞給我的？

答案是：**作業系統與軟體供應商的內建清單。**
作業系統與瀏覽器通常會隨附**根憑證信任庫（Root CA Certificate Store）**。這些受信任的根憑證帶有 CA 的公鑰。實際使用哪一份清單，視作業系統、瀏覽器和本機設定而定。

當你信任這套軟體和它的信任庫，就也接受了它選擇信任哪些根憑證。

### **信任鏈 (Trust Chain)**

在真實的網路世界中，**根 CA (Root CA)** 的位階太高也太神聖了，為了安全起見，這些簽發根憑證的伺服器通常是處於「物理斷網」狀態的（離線儲存）。如果全世界的網站都直接找根 CA 簽名，那不但效率低下，還會增加根 CA 私鑰暴露的風險。

因此根 CA 可以透過**憑證鏈（Certificate Chain）**委派簽發權限：
1. **根 CA (Root CA)**：高高在上，用自己的私鑰去簽署並核發憑證給「中繼 CA」。
2. **中繼 CA（Intermediate CA）**：在自身憑證允許的範圍內簽發伺服器憑證。憑證鏈也可能包含多層中繼 CA。

![信任鏈傳遞機制](./assets/trust-chain.svg)

瀏覽器連上網站時，伺服器通常會一起送來自己的憑證與建立憑證鏈所需的中繼憑證。根憑證通常已經在瀏覽器或系統的信任庫裡。
你的電腦會像剝洋蔥一樣，一層一層往上驗證：
- 用「中繼 CA 憑證裡面的中繼公鑰」去驗證「伺服器憑證的簽章」真的是**中繼 CA** 簽的。
- 再用上一層簽發者的公鑰驗證中繼憑證，一層一層往上，直到找到已信任的根憑證。

憑證鏈除了必須能連到信任庫裡的根憑證，也要通過有效期限、CA 權限限制等檢查。

### **為什麼要有信任鏈？為什麼不直接跟根 CA 申請證書？**

這樣可以把損害控制在受影響的分支。

![信任鏈作為風險控管的樹根結構](./assets/trust-chain-tree.svg)

可以把信任鏈想像成一棵樹。中繼 CA 的私鑰遭竊，好比有一根樹枝斷了。簽發者可以撤銷這張中繼憑證，分支底下的憑證需要更換，其他分支不會因此自動失去信任。

如果遭竊的是根 CA 的私鑰，影響就大得多。信任這個根的軟體平台得移除或停止信任它，原本連到這個根的憑證也可能受影響。所以最好讓根私鑰待在金庫，由中繼 CA 負責日常簽發。

### **實戰演練：從瀏覽器查看網站的 CA 憑證**

了解了這麼多關於憑證的原理後，現在我們來親自操作看看，如何從瀏覽器中看到我們所訪問的網站的憑證：

1. 首先，點擊瀏覽器網址列左邊的按鈕，可以打開安全資訊面板，找到網站的憑證。
   ![瀏覽器查看 CA 憑證](https://res.cloudinary.com/djtoo8orh/image/upload/v1773192622/Docusaurus%20Blog/Networks/HTTPS%20and%20TLS/ca-cert_nwgn1w.png)

2. 在憑證詳細資訊中找到「發行者 (Issuer)」，可以看到是哪個 CA 頒發了這個憑證。
   ![尋找憑證發行者](https://res.cloudinary.com/djtoo8orh/image/upload/v1773192621/Docusaurus%20Blog/Networks/HTTPS%20and%20TLS/cert-issuer_d0mdaw.png)

3. 我們可以用 Mac 的 Spotlight 開啟「鑰匙圈存取（Keychain Access）」，搜尋簽發者的 CN（Common Name）。我在這個範例中找到了對應的 CA 憑證。中繼憑證也可能由伺服器隨憑證鏈一起送來。
   ![系統內建 CA 憑證](https://res.cloudinary.com/djtoo8orh/image/upload/v1773192622/Docusaurus%20Blog/Networks/HTTPS%20and%20TLS/mac-ca-cert_agfe1u.png)

4. 用戶端使用簽發者憑證上的公鑰，驗證網站憑證的數位簽章。
   ![驗證憑證簽章](https://res.cloudinary.com/djtoo8orh/image/upload/v1773192622/Docusaurus%20Blog/Networks/HTTPS%20and%20TLS/sign_lveqcb.png)

5. 最後，瀏覽器會核對 **Subject Alternative Name（SAN）** 中的 DNS 名稱是否符合正在造訪的域名。憑證檢視器也可能顯示 Subject 的 CN。網域驗證型憑證確認的是簽發時對該網域的控制權，無法用它判斷網站的經營者或內容是否可靠。
   ![檢查憑證主體網域](https://res.cloudinary.com/djtoo8orh/image/upload/v1773192621/Docusaurus%20Blog/Networks/HTTPS%20and%20TLS/ca-cert-domain_dvqgb6.png)

<br/>

## **TLS 交握流程 (TLS Handshake)**

有了上面所有的基礎功，終於能把積木拼在一起了。以下用經典的 **TLS 1.2 搭配 RSA 金鑰交換**示範。這是舊式流程，但很適合用來理解各個機制。從按下 Enter 到送出第一個 HTTP 請求，可以分成四個階段：

### **1. 建立連線 (TCP Handshake)**

在進行任何加密溝通之前，網路的底層必須先有一條暢通的聯絡管道。這就是著名的 **TCP 三方交握 (Three-way Handshake)**：
- Client 發送 `TCP SYN` 請求建立連線。
- Server 回覆 `TCP SYN + ACK` 同意建立。
- Client 回傳 `TCP ACK` 確認收到。

到這裡，代表雙方網路連線已建立，可以開始交流了。

### **2. 查驗身分 (Certificate Check)**

雙方先打招呼，伺服器也會出示身分證明：
- **`ClientHello`**：Client 送出 TLS 版本、支援的 Cipher Suites，以及新產生的 **Client Random**。
- **`ServerHello`**：Server 選擇雙方都支援的版本與套件，並送回 **Server Random**。
- **`Certificate`**：Server 送出包含自身公鑰的簽署憑證，以及建立憑證鏈需要的中繼憑證。
- **`ServerHelloDone`**：「我的自我介紹跟證件都給完了，換你了！」

> Client 會在本機驗證憑證鏈能否連到信任的根憑證，檢查簽章和有效期限，並核對伺服器憑證涵蓋要求的域名。

### **3. 金鑰交換 (Key Exchange)**

接下來由公鑰加密把金鑰材料安全地交給對方，再切換到對稱加密：
- **`ClientKeyExchange`**：Client 在本機產生 **Premaster Secret**，用憑證裡的伺服器公鑰加密後送給 Server。
- **幕後合成**：Server 用私鑰解開密文。此時雙方都有 Client Random、Server Random 和 Premaster Secret，各自推導出同一份主密鑰與同一組分方向的會話金鑰。
- **Client 的 `ChangeCipherSpec`**：「金鑰準備好了，接下來送出的記錄要切換到新的加密狀態。」
- **Client 的 `Finished`**：第一筆用新金鑰保護的記錄會帶上驗證資料，由主密鑰與交握紀錄推導而來。這就像一次小考，讓 Server 確認雙方看到相同的交握、推導出相同的密鑰。
- **Server 的 `ChangeCipherSpec`**：Server 檢查 Client 的 `Finished` 後，也切換自己送出記錄的加密狀態。
- **Server 的 `Finished`**：Server 送出自己受到保護的驗證資料，交給 Client 檢查。

### **4. 資料傳輸 (Data Transmission)**

- 雙方驗證 `Finished` 訊息後，交握大功告成。
- HTTP 請求與回應，包括圖片、影片和文字，都可以放進 Application Data 記錄，用各自方向的對稱金鑰保護。

為了將上面這個壯麗的過程具象化，我們把上述四個階段轉化為序列圖：

```mermaid
sequenceDiagram
    participant C as Client (瀏覽器)
    participant S as Server (伺服器)

    rect rgb(234, 246, 255)
    Note over C, S: 1. TCP Handshake (建立底層網路連線)
    C->>S: TCP SYN
    S->>C: TCP SYN + ACK
    C->>S: TCP ACK
    end
    
    Note over C, S: ── TCP Connection Established ──
    
    rect rgb(227, 249, 230)
    Note over C, S: 2. Certificate Check (打招呼與驗證身分)
    C->>S: ClientHello (TLS 版本, 加密套件, Client Random)
    S->>C: ServerHello (選定版本與套件, Server Random)
    S->>C: Certificate (包含 Server 公鑰的憑證)
    S->>C: ServerHelloDone
    end
    
    Note over C: Client 驗證憑證鏈、有效期限和域名<br/>在本機產生 Premaster Secret

    rect rgb(253, 239, 239)
    Note over C, S: 3. Key Exchange (交換密鑰並切換加密模式)
    C->>S: ClientKeyExchange (用 Server 公鑰加密 Premaster Secret)
    Note over S: Server 用私鑰解開 Premaster Secret<br/>雙方推導出分方向的會話金鑰
    C->>S: ChangeCipherSpec (切換 Client 送出記錄的加密狀態)
    C->>S: Finished (受到保護的交握驗證資料)
    S->>C: ChangeCipherSpec (切換 Server 送出記錄的加密狀態)
    S->>C: Finished (受到保護的交握驗證資料)
    end
    
    Note over C, S: ── TLS 交握大功告成！🎉 ──
    
    rect rgb(255, 248, 225)
    Note over C, S: 4. Data Transmission (安全的高速 HTTP 傳輸)
    C->>S: Application Data (用 Client 寫入金鑰保護)
    S->>C: Application Data (用 Server 寫入金鑰保護)
    end
```

:::note 補充：傳統 RSA 的隱患與前向保密 (Forward Secrecy)
如果有人當時側錄這場交握，多年後又偷到伺服器的長期私鑰呢？在 RSA 金鑰交換中，對方可以解開側錄的 Premaster Secret，推導出當年的會話金鑰，進而讀取捕捉到的流量。

ECDHE 等臨時金鑰協議提供**前向保密（Forward Secrecy）**。後來拿到長期驗證私鑰，也不會因此知道舊連線的臨時密鑰。TLS 1.3 移除了 RSA 金鑰交換，但仍可使用 RSA 簽章。TLS 1.3 也支援僅使用 PSK 的金鑰交換及 0-RTT 早期資料，兩者的前向保密保障和使用臨時金鑰協議的交握不同。這部分就留待未來的文章再深入探討吧！
:::

<br/>

## **結語**

老實說，在真正花時間梳理這篇文章之前，我對 HTTPS 的機制一直處於一知半解的狀態。我只大略知道它是「先用非對稱加密，再用對稱加密」的組合，也隱約知道這世上有個東西叫做「憑證」，但卻從沒搞懂憑證到底是從哪裡來的，又是用來防禦什麼。

直到寫完這篇筆記，我才看清這些機制是怎麼接起來的：HTTP 訊息會被偷看，所以要加密；加密需要先取得金鑰，所以用上了公鑰密碼學；為了有效率地傳大量資料，後續流量改用對稱加密；為了防止中間人偷換公鑰，還需要憑證與信任鏈。

HTTPS 並不單純只是把密碼學的技術拼湊在一起，它更是經過數十年的碰撞與修補，堆疊出的人類智慧結晶。希望這篇循序漸進的拆解，能幫助大家建構出這條清晰的 HTTPS 演進脈絡！

<br/>

## **Reference**

- **[什么是TLS、数字证书、数字签名](https://www.youtube.com/watch?v=qp-p4AaUTBc)**
- **[数字签名和CA数字证书的核心原理和作用](https://www.youtube.com/watch?v=1EoQmU5N8QE)**
- **[HTTPS是什么？加密原理和证书。SSL/TLS握手过程](https://www.youtube.com/watch?v=Kw2P1RR-3k8)**
- **[說只有對方聽得懂的話-HTTPS & SSL & TLS](https://ithelp.ithome.com.tw/m/articles/10305691)**
- **[後端協定基礎知識建置-HTTPS 憑證握手流程](https://ithelp.ithome.com.tw/m/articles/10350839)**
- **[HTTPS(一) -- 基础知识（密钥、对称加密、非对称加密、数字签名、数字证书](https://blog.51cto.com/u_15290941/3047577)**
- **[搞懂 TLS 1.2 金鑰交換原理與握手](https://blog.louisif.me/posts/understanding-tls-1-2-key-exchange-and-handshake/)**
- **[RFC 5246: TLS 1.2](https://www.rfc-editor.org/rfc/rfc5246.html)**
- **[RFC 8446: TLS 1.3](https://www.rfc-editor.org/rfc/rfc8446.html)**
- **[RFC 5280: The X.509 Certificate and CRL Profile](https://www.rfc-editor.org/rfc/rfc5280.html)**
- **[RFC 9525: Service Identity in TLS](https://www.rfc-editor.org/rfc/rfc9525.html)**
- **[RFC 9001: Using TLS to Secure QUIC](https://www.rfc-editor.org/rfc/rfc9001.html)**
- **[RFC 7568: Deprecating SSL 3.0](https://www.rfc-editor.org/rfc/rfc7568.html)**
