---
title: Smaller Docker Images with Multi-stage Builds
sidebar_label: "Multi-stage Build"
description: How Docker multi-stage builds work, with Go and Node.js examples that keep build tools and development dependencies out of the runtime image.
last_update:
  date: 2024-10-25
keywords: [Docker, Docker Multi-stage Build, Docker Image Optimization, Docker Build Techniques]
tags: [Docker]
---

> Packaging an app usually means downloading dependencies, compiling or bundling the code, and then running it. It's easy to do all of that in a single Docker build stage. The catch is that the image you deploy can end up carrying everything you needed to build it. Let's look at how multi-stage builds help separate the two.

## **How Docker multi-stage builds work** {#認識-docker-multi-stage-build}

### **The problem with a single-stage Dockerfile** {#傳統-dockerfile-的挑戰}

A single-stage Dockerfile can take care of everything from downloading dependencies to compiling the application. Here's a typical Go example.

```dockerfile title="Dockerfile"
FROM golang:1.16.0-alpine3.13

WORKDIR /app

# Copy the Go module files and download dependencies
COPY go.mod go.sum ./
RUN go mod download

# Copy the source code
COPY . .

# Check, test, and compile the code
RUN go vet ./... && go test ./... && go build -o /app/server

CMD ["/app/server"]

```

This Dockerfile downloads dependencies, checks and tests the code, and compiles the server. The final image still carries the Go toolchain, the source code, and the build and test dependencies. All of that adds up.

Larger images take longer to transfer and deploy, especially when you ship updates frequently. The extra tools and packages also give you a larger attack surface to maintain.

### **How multi-stage builds help** {#docker-multi-stage-build-的解決方案}

Docker introduced **multi-stage builds** in version 17.05. A single Dockerfile can define several stages, each with a different job and environment. The first might compile or package the app. The final stage can then copy just the build output and **keep only the files the app needs at runtime**.

That can make the final image considerably smaller. Projects with involved build steps or lots of dependencies, such as Go, C/C++, or Java apps, are good candidates. Build the binary or package in an earlier stage, then put it in a runtime image with the dependencies it needs. Leaving the build tools behind also reduces the image's attack surface.

## **Multi-stage build syntax** {#multi-stage-build-的基本語法}

### **Using more than one `FROM` instruction** {#多次使用-from-指令}

Each `FROM` instruction starts a new stage with its own base image and working environment. The stages can do different jobs.

```dockerfile title="Dockerfile"
# Stage 1: Build
FROM golang:1.16.0-alpine3.13 AS builder

WORKDIR /workspace

# Download dependencies
COPY go.mod go.sum ./
RUN go mod download

# Copy the source and build the server
COPY . .
RUN go build -o server

# Stage 2: Runtime
FROM alpine:latest

WORKDIR /app

# Copy the compiled application from the builder stage
COPY --from=builder /workspace/server .

# Set the command that runs when the container starts
CMD ["./server"]
```

The first stage uses `golang:1.16.0-alpine3.13` and is named `builder`. The second uses Alpine as a smaller base and copies over the compiled app. The build tools and development dependencies stay in the builder stage.

These examples use Go 1.16 and Node.js 14, both of which are out of support. For a new project, choose supported versions and compatible build and runtime images.

### **Using `COPY --from`** {#使用-copy---from-指令}

`COPY --from=<stage>` copies files from another stage. In the example above, `COPY --from=builder /workspace/server .` takes the compiled server from `builder` and puts it in the runtime stage's working directory. The source path is absolute within the builder stage, and the destination `.` is relative to the runtime stage's `WORKDIR`.

## **Multi-stage builds in practice** {#multi-stage-build-的實際應用範例}

### **Example with a Node.js application** {#範例nodejs-應用的-multi-stage-build}

Let's try the same approach on an Express app with this layout.

```jsx
my-node-app/
├── package.json
├── package-lock.json
└── app.js
```

A single-stage Dockerfile might look like this.

```dockerfile title="Dockerfile"
FROM node:14

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

CMD ["node", "app.js"]
```

The `node:14` base image includes build tools and packages that the app may never use at runtime. We can install dependencies in one stage and switch to a smaller base for the final image.

```dockerfile title="Dockerfile"
# Stage 1: Build
FROM node:14 AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Stage 2: Runtime
FROM node:14-slim

WORKDIR /app

COPY --from=builder /app .

CMD ["node", "app.js"]
```

The builder installs the dependencies and prepares the application files. The final stage uses the smaller `node:14-slim` base, which leaves out tools that came with the full base image. This example still copies all of `/app`, including development dependencies. The next optimization shows how to keep those out as well.

### **Example with a Go application** {#範例golang-應用的-multi-stage-build}

A Go HTTP server is a classic case for a multi-stage build. A single-stage Dockerfile might look like this.

```dockerfile title="Dockerfile"
FROM golang:1.16.0-alpine3.13

WORKDIR /app

COPY . .

RUN go build -o server

CMD ["/app/server"]
```

That ships the whole Go development environment with the executable. Here's the multi-stage version.

```dockerfile title="Dockerfile"
# Stage 1: Build
FROM golang:1.16.0-alpine3.13 AS builder

WORKDIR /workspace

COPY . .

RUN go build -o server

# Stage 2: Runtime
FROM alpine:latest

WORKDIR /app

COPY --from=builder /workspace/server .

CMD ["./server"]
```

The first stage compiles the server. The second copies just the executable onto Alpine, leaving the compiler and source files behind. The smaller image is quicker to transfer and deploy. If the server needs shared libraries, certificates, or other runtime files, include those in the final stage too.

## **Optimizing and troubleshooting multi-stage builds** {#multi-stage-build-的最佳化技巧與常見問題}

There are a few ways to trim the runtime image further and build it more efficiently. We'll also look at common problems you might run into along the way.

### **Keep only the runtime dependencies** {#精簡建構環境與依賴}

We can use a full development environment to build the app, then copy only the files needed at runtime. For the Node.js example, prune the development dependencies in the builder **before** copying files to the runtime stage.

```dockerfile title="Dockerfile"
# Stage 1: Build
FROM node:14 AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Remove development dependencies before copying to the runtime stage
RUN npm prune --production

# Stage 2: Runtime
FROM node:14-slim

WORKDIR /app

COPY --from=builder /app/package*.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/app.js .

CMD ["node", "app.js"]
```

If we copy the development dependencies first and prune them in the final stage, the earlier image layer still contains their files. Pruning in the builder keeps them out of the final image. Add any other runtime files your app needs, and exclude local `node_modules` with `.dockerignore` so `COPY . .` doesn't overwrite the container's dependencies.

### **Reduce image layers** {#減少映像層數}

A `RUN` instruction can add a filesystem layer. When a step creates temporary files, clean them up in the same instruction so they don't take up space in an earlier layer. Here's an example for a base image that uses APT.

```dockerfile title="Dockerfile"
# Install the package and clean up in one RUN instruction
RUN apt-get update && apt-get install -y curl && \
    apt-get clean && rm -rf /var/lib/apt/lists/*
```

The cleanup happens before Docker records the layer. The temporary package lists stay out of the final image.

### **Common problems and fixes** {#常見問題與解決方案}

- **Incorrect paths.** When `COPY --from` fails, check where the source stage actually wrote the file. Docker resolves the source path from that stage's filesystem root and the destination relative to the current stage's working directory if it isn't absolute.
- **Incompatible dependencies.** Changing base images can change the system libraries available to a binary or native Node.js module. Use compatible build and runtime images, and install any shared libraries the app needs at runtime.
- **Unexpectedly large images.** Check what the runtime stage copies and which files its layers add. If an earlier layer already contains temporary files or development dependencies, deleting them in a later layer won't recover the space.

### **Debugging a multi-stage build** {#如何除錯-multi-stage-build}

Here are a few ways to narrow down a build problem.

1. **Build up to a particular stage with `--target`**

   Build `builder` and the stages it depends on so you can check the result before moving on.

   ```bash
   docker build --target builder -t myapp-builder .
   ```

2. **Inspect image history with `docker history`**

   The history shows the recorded instructions and layer sizes. This can point you to a step that added more to the image than you expected.

   ```bash
   docker history myapp
   ```

3. **Add build-time messages with `RUN echo`**

   Add a message near the step you're debugging so you can see how far the build got.

   ```dockerfile title="Dockerfile"
   RUN echo "Build complete. Starting tests..."
   ```

## **Reference**

- [**Multi-stage builds**](https://docs.docker.com/get-started/docker-concepts/building-images/multi-stage-builds/)
- [**Dockerfile notes on multi-stage builds**](https://amikai.github.io/2021/03/01/docker-multi-stage-build/)
- [**Docker multi-stage build tutorial**](https://myapollo.com.tw/blog/docker-multistage-builds/)
