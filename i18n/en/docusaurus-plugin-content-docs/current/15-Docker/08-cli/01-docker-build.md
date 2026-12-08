---
title: "Common Docker Commands: docker build"
sidebar_label: "docker build"
description: How to build a Docker image from a Dockerfile and control tags, build arguments, contexts, target stages, networking, and progress output.
last_update:
  date: 2024-10-28
keywords: [Docker, docker build, Dockerfile]
tags: [Docker]
---

`docker build` takes a Dockerfile and packages your app, its dependencies, and any other files it needs into a reusable image. You can give the image a tag, choose which files the build can see, or build just one stage. The resulting image gives you a consistent runtime environment wherever you run it.

### **Basic syntax and an example** {#基本語法與範例}

:::tip
Docker uses BuildKit through Buildx by default for Linux container builds. `docker build` is an alias for `docker buildx build`, although it selects the default builder unless you specify another one. The legacy builder is still used for Windows container mode or when you set `DOCKER_BUILDKIT=0` on a Docker version that supports opting out.

See [Build context with the legacy builder](https://docs.docker.com/reference/cli/docker/build-legacy/#build-context-with-the-legacy-builder) for details on how the older builder handles the context.
:::

Here's the basic syntax for building an image.

| Description | Builds an image |
| --- | --- |
| Usage | `docker build [OPTIONS] PATH \| URL \| -` |
| Aliases | `docker buildx build`, `docker image build`, `docker builder build` |

```bash
docker build -f Dockerfile.custom -t my-app:latest --build-arg NODE_ENV=production --no-cache .
```

- **PATH** is the local directory used as the build context, such as `.` for the current directory or `./myapp`. The context is the set of files the build can access.
- **URL** can point to a remote Git repository, a tar archive, or a plain-text Dockerfile. A plain-text Dockerfile supplies build instructions without a filesystem context.
- **`-`** reads from standard input. A plain-text stream supplies the Dockerfile without a filesystem context. A tar stream supplies the context. To read a Dockerfile from standard input while still using the current directory as the context, run `docker build -f - .`.

### **`--tag, -t`: Tag the image** {#--tag--t-給建構的映像打標籤tag}

Give the resulting image a name and tag, typically in the form `<name>:<tag>`:

```bash
docker build -t my-app:latest .
```

Here, `my-app` is the image name and `latest` is the tag. If you supply a name without a tag, Docker uses `latest`.

### **`--file, -f`: Pick a Dockerfile** {#--file--f-指定要使用的-dockerfile-路徑}

The default is the `Dockerfile` at the root of the build context. Use `-f` to point to a different one:

```bash
docker build -f ./custom-dir/MyDockerfile -t custom-image .
```

### **`--build-arg`: Pass a build argument** {#--build-arg-傳遞建構時參數}

Pass values to the build, such as setting the `NODE_ENV` build argument:

```bash
docker build --build-arg NODE_ENV=production -t my-app .
```

Declare the argument with `ARG` in the Dockerfile before using it:

```docker
ARG NODE_ENV
RUN echo "Building for environment: $NODE_ENV"
```

### **`--no-cache`: Skip the build cache** {#--no-cache-禁用快取}

Use this when you want Docker to rebuild the steps instead of reusing their cached results. Add `--pull` if you also want it to check for a newer base image.

```bash
docker build --no-cache -t my-app:latest .
```

### **`--target`: Build a specific stage** {#--target-多階段建構中的目標階段}

In a multi-stage Dockerfile, `--target` selects the stage to use as the result. BuildKit builds that stage and any stages it depends on. It skips stages the target doesn't need.

For example, this Dockerfile has two stages:

```Dockerfile
FROM debian AS build-env
# Compile the application here
RUN echo "Building in the build environment..."

FROM alpine AS production-env
# Set up the final production environment
RUN echo "Setting up production environment..."
```

To build the `build-env` stage on its own:

```bash
docker build --target build-env -t my-app-builder .
```

This selects `build-env` and skips `production-env`.

### **`--build-context`: Add named build contexts** {#--build-context-指定額外的建構上下文}

You can give additional directories their own context names. For example, pass the frontend and backend as two separate contexts:

```bash
docker build --build-context frontend=./frontend --build-context backend=./backend -t my-app .
```

Use those names in `COPY --from`. The source path `/` starts at the root of each named context, so there's no need to repeat the directory name. Once the files are in place, run the install and build commands appropriate for each project.

```Dockerfile
FROM node:lts AS builder
WORKDIR /app
COPY --from=frontend / ./frontend/
COPY --from=backend / ./backend/
```

### **`--network`: Set the network mode for the build** {#--network-設定建構時的網路模式}

This controls networking for `RUN` instructions:

```bash
docker build --network host -t my-app .
```

- **default** uses the builder's default network.
- **none** gives the build step no external network access.
- **host** uses the builder host's network. Depending on your BuildKit setup, this can require the `network.host` entitlement.

### **`--progress`: Choose how to display build progress** {#--progress-控制建構進度顯示方式}

```bash
docker build --progress=plain -t my-app .
```

- **auto** picks the display mode based on the environment. This is the default.
- **plain** prints text output that's easy to keep in a log.
- **tty** gives you an interactive progress display in the terminal.
- **rawjson** emits JSON progress events for other tools to consume.

## **Reference**

- [Docker: Build context](https://docs.docker.com/build/concepts/context/)
- [Docker: Legacy builder](https://docs.docker.com/reference/cli/docker/build-legacy/)
- [Docker: docker buildx build](https://docs.docker.com/reference/cli/docker/buildx/build/#file)
