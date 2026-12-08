---
title: 使用 Multi-stage Build 高效建構輕量化 Docker 映像
sidebar_label: "Multi-stage Build"
description: Docker Multi-stage Build 是一種有效減少映像大小、提升構建效率的技術。本篇文章將帶你深入了解 Multi-stage Build 的原理、基本語法，並通過實際範例展示如何優化你的映像，讓應用程式更輕量、更高效地運行，解決傳統 Dockerfile 造成的映像肥大問題。
last_update:
  date: 2024-10-25
keywords: [Docker, Docker Multi-stage Build, Docker 映像優化, Docker 構建技巧]
tags: [Docker]
---

> **前言:**  
在軟體開發的流程中，打包應用程式是一個不可或缺的環節，通常需要經歷下載依賴、編譯程式碼、打包應用，然後執行的步驟。傳統的 Dockerfile 會將所有這些步驟集中在同一個建構過程中，雖然操作簡單直觀，但也伴隨著一些潛在的問題。今天，我們要介紹 **Docker Multi-stage Build** 這個強大工具，看看它如何幫助我們優化建構流程並提升應用部署的效率。
>


## **認識 Docker Multi-stage Build**

### **傳統 Dockerfile 的挑戰**

在傳統的 Dockerfile 中，我們建構映像的過程通常包含所有步驟，從下載依賴到編譯應用程式。舉個例子，這是一個常見的 Dockerfile：

```dockerfile title="Dockerfile"
FROM golang:1.16.0-alpine3.13

WORKDIR /app

# 複製 go module 和 sum 檔案並下載依賴
COPY go.mod go.sum ./
RUN go mod download

# 複製所有原始碼
COPY . .

# 執行程式碼檢查、測試及編譯
RUN go vet ./... && go test ./... && go build -o /app/server

CMD ["/app/server"]

```

這樣的 Dockerfile 執行了所有步驟，包括下載依賴、程式碼檢查、測試和編譯。而在映像建構完成後，映像仍會保留原始碼、編譯器、開發工具與測試依賴，導致映像非常龐大。

這樣的巨大映像檔會造成幾個問題。首先，映像越大，部署速度就越慢，尤其是當你需要頻繁更新應用程式時。其次，映像中包含不必要的工具和依賴，增加了安全風險和潛在的攻擊面。

### **Docker Multi-stage Build 的解決方案**

為了應對映像肥大的問題，Docker 在 17.05 版本引入了 **Multi-stage Build**。這種技術讓我們能夠在一個 Dockerfile 中定義多個建構階段，每個階段可以有不同的用途和配置。舉例來說，我們可以在第一個階段進行編譯和打包的過程，然後在第二個階段中，僅複製編譯後的可執行檔到最終的映像中，並且**只保留執行應用所需的文件**。

這種方法能顯著縮減映像的大小，因為不必要的開發工具和依賴都不會被打包進最終的映像。Multi-stage Build 尤其適合建構步驟複雜、依賴繁多的應用程式，如 Go、C/C++ 或 Java 等語言開發的專案。我們可以先在前期階段產生執行檔或套件，再把建構產物與執行所需的依賴放入最終映像，減少映像大小，也縮小攻擊面。

## **Multi-stage Build 的基本語法**

### **多次使用 `FROM` 指令**

在 Multi-stage Build 中，我們可以在同一個 Dockerfile 中多次使用 `FROM` 指令來定義不同的建構階段。每個階段都會有自己的基底映像和工作環境，用來完成不同的任務。例如：

```dockerfile title="Dockerfile"
# 第一階段：建構階段
FROM golang:1.16.0-alpine3.13 AS builder

WORKDIR /workspace

# 安裝所有依賴
COPY go.mod go.sum ./
RUN go mod download

# 複製所有原始碼並進行建構
COPY . .
RUN go build -o server

# 第二階段：運行階段
FROM alpine:latest

WORKDIR /app

# 從 builder 階段複製建構好的應用程式
COPY --from=builder /workspace/server .

# 設定容器的啟動指令
CMD ["./server"]
```

在這個範例中，我們將建構步驟放在第一個階段，並使用 `golang:1.16.0-alpine3.13` 作為基底映像，這個階段被命名為 `builder`。接著，在第二個階段中，我們選擇使用較小的 `alpine` 基底映像，來建立一個精簡的運行環境。這種做法可以顯著減少最終映像的大小，因為最終映像只包含了執行應用所需的文件，而不包含建構工具和開發依賴。

範例保留原本的 Go 1.16 與 Node.js 14 標籤，兩者都已停止支援。新專案請改用仍受支援的版本，並選擇相容的建構與執行環境。

### **使用 `COPY --from` 指令**

`COPY --from=<stage>` 指令允許我們從之前的建構階段中，將文件複製到當前階段。例如，在上述範例中，`COPY --from=builder /workspace/server .` 的作用是把第一階段中建構好的應用程式從 `builder` 複製到運行階段。來源路徑以 `builder` 階段的檔案系統根目錄為基準，目的地 `.` 則相對於運行階段的 `WORKDIR`。

## **Multi-stage Build 的實際應用範例**

### **範例：Node.js 應用的 Multi-stage Build**

讓我們來看一下如何使用 Multi-stage Build 來優化一個 Node.js 應用。假設我們有一個使用 Express 框架的應用程式，其目錄結構如下：

```jsx
my-node-app/
├── package.json
├── package-lock.json
└── app.js
```

傳統的 Dockerfile 可能長這樣：

```dockerfile title="Dockerfile"
FROM node:14

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

CMD ["node", "app.js"]
```

這種寫法的問題在於，生成的映像會非常龐大，因為 `node:14` 映像本身包含了許多開發工具和不必要的套件。使用 Multi-stage Build 可以顯著減少最終映像的大小，以下是改進後的寫法：

```dockerfile title="Dockerfile"
# 第一階段：建構階段
FROM node:14 AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# 第二階段：運行階段
FROM node:14-slim

WORKDIR /app

COPY --from=builder /app .

CMD ["node", "app.js"]
```

`builder` 階段安裝依賴並準備應用程式檔案，運行階段則改用較小的 `node:14-slim`，省去完整基底映像內附的部分工具。不過這裡仍會複製整個 `/app`，也包含開發依賴。下方的最佳化範例會再把開發依賴排除。

### **範例：Golang 應用的 Multi-stage Build**

Golang 應用是使用 Multi-stage Build 的經典範例之一。假設我們有一個簡單的 HTTP 伺服器程式，傳統的 Dockerfile 通常會這樣寫：

```dockerfile title="Dockerfile"
FROM golang:1.16.0-alpine3.13

WORKDIR /app

COPY . .

RUN go build -o server

CMD ["/app/server"]
```

這種方式會把所有 Golang 開發工具都打包進映像中，但實際上，我們只需要最終編譯好的執行檔。下面是使用 Multi-stage Build 進行優化的做法：

```dockerfile title="Dockerfile"
# 第一階段：建構階段
FROM golang:1.16.0-alpine3.13 AS builder

WORKDIR /workspace

COPY . .

RUN go build -o server

# 第二階段：運行階段
FROM alpine:latest

WORKDIR /app

COPY --from=builder /workspace/server .

CMD ["./server"]
```

這種方式讓我們在第一階段完成應用的編譯，並在第二階段中使用精簡的 `alpine` 映像來建立最終運行環境。這樣做的好處是，最終的映像只包含應用程式所需的執行檔，從而大幅減少映像的大小，加快傳輸和部署速度。如果伺服器還需要共享函式庫、憑證或其他執行檔案，也要一併放入最終映像。

## **Multi-stage Build 的最佳化技巧與常見問題**

在使用 Multi-stage Build 時，有一些常見的最佳化方法可以幫助我們進一步縮小映像大小並提升建構效率。同時，在建構過程中也可能會遇到一些常見的問題。以下將介紹如何最佳化建構流程並應對這些問題。

### **精簡建構環境與依賴**

在建構階段中，我們通常會安裝大量的依賴和開發工具，但這些在最終運行映像中通常是不需要的。因此，我們可以在第一階段（建構階段）使用較完整的開發環境進行編譯，然後在最後的運行階段只保留真正需要的檔案和依賴。以 Node.js 專案為例，我們在建構階段先刪除開發依賴，再把必要檔案複製到運行階段：

```dockerfile title="Dockerfile"
# 第一階段：建構階段
FROM node:14 AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# 先刪除開發依賴，再複製到運行階段
RUN npm prune --production

# 第二階段：運行階段
FROM node:14-slim

WORKDIR /app

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/app.js .

CMD ["node", "app.js"]
```

如果先把開發依賴複製到運行階段，再用 `RUN` 刪除，先前的映像層仍會佔用空間。在 `builder` 階段先清理，就能讓開發依賴留在最終映像之外。請依應用程式需求補上其他執行檔案，並用 `.dockerignore` 排除本機的 `node_modules`，避免 `COPY . .` 覆寫容器內的依賴。

### **減少映像層數**

會改變檔案系統的 `RUN` 指令會新增映像層。把建立暫存檔和清理的步驟放在同一個 `RUN`，就不會讓暫存檔留在較早的映像層。以下以使用 APT 的基底映像為例：

```dockerfile title="Dockerfile"
# 使用單一 RUN 指令合併多個步驟
RUN apt-get update && apt-get install -y curl && \
    apt-get clean && rm -rf /var/lib/apt/lists/*
```

Docker 記錄映像層時，暫存的套件清單已經清理完畢，因此不會佔用最終映像的空間。

### **常見問題與解決方案**

在使用 Multi-stage Build 時，可能會遇到以下幾個常見問題：

- **路徑錯誤**：如果 `COPY --from` 失敗，確認來源階段實際輸出檔案的位置。Docker 從來源階段的檔案系統根目錄解析來源路徑，而相對目的地則以目前階段的工作目錄為基準。
- **依賴衝突**：切換基底映像可能改變執行檔或 Node.js 原生模組可用的系統函式庫。請選擇相容的建構與執行映像，並在運行階段安裝應用所需的共享函式庫。
- **映像大小意外增大**：檢查運行階段複製了哪些檔案，以及各映像層新增了什麼。若暫存檔或開發依賴已進入較早的映像層，在後續映像層刪除也不會釋出空間。

### **如何除錯 Multi-stage Build**

當我們使用 Multi-stage Build 建構映像時，如果遇到問題，可以通過以下幾種方式進行除錯：

1. **使用 `--target` 指定建構的階段**
    
    可以在建構指令中使用 `--target` 來指定建構的目標階段，這樣可以逐步檢查每個階段的建構結果。例如：
    
    ```bash
    docker build --target builder -t myapp-builder .
    ```
    
    這會以指定階段為建構目標，並建構它所需的階段，讓你先檢查目前的結果。
    
2. **使用 `docker history` 查看映像層**
    
    可以通過 `docker history` 指令來查看建立映像層的指令與各層大小，幫助排查哪些步驟造成了映像體積過大。例如：
    
    ```bash
    docker history myapp
    ```
    
3. **在每個階段增加 `RUN echo` 等除錯訊息**
    
    在 Dockerfile 中增加一些除錯訊息，幫助定位問題。例如：
    
    ```dockerfile title="Dockerfile"
    RUN echo "建構完畢，開始測試..."
    ```
    

## **Reference**

- [**Multi-stage builds**](https://docs.docker.com/get-started/docker-concepts/building-images/multi-stage-builds/)
- [**Dockerfile - Multi-stage build 筆記**](https://amikai.github.io/2021/03/01/docker-multi-stage-build/)
- [**Docker multi-stage builds 教學**](https://myapollo.com.tw/blog/docker-multistage-builds/)