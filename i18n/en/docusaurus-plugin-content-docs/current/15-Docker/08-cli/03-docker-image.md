---
title: "Common Docker Commands: docker image"
sidebar_label: "docker image"
description: A guide to pulling, pushing, listing, tagging, and removing Docker images, with examples for inspecting image history and moving images as tar archives.
last_update:
  date: 2026-03-13
keywords: [Docker, docker image, Docker commands, image operations, image management]
tags: [Docker]
---

The `docker image` subcommands cover an image's lifecycle, from pulling it to tagging, pushing, or cleaning it up. You can pull from Docker Hub or a private registry, push a local image to a remote repository, inspect an image's configuration and build history, or save it as a tar archive for offline transfer.

### **`history`: View an image's build history** {#history-查看映像的建構歷史}

| Description | Shows the image history, including the commands, sizes, and creation times of its entries |
| --- | --- |
| Usage | `docker image history [OPTIONS] IMAGE` |
| Alias | `docker history` |

```bash
docker history my-app:latest
```

- `--no-trunc` shows the full output, including the complete commands.
- `-q, --quiet` prints just the image IDs listed in the history. Some entries can show `<missing>`.
- `-H, --human` displays sizes and dates in human-readable form. It's enabled by default.

> See the [`docker image history` options](https://docs.docker.com/reference/cli/docker/image/history/).

### **`inspect`: View an image's details** {#inspect-查看映像詳細資訊}

| Description | Shows the configuration of one or more images as JSON |
| --- | --- |
| Usage | `docker image inspect [OPTIONS] IMAGE [IMAGE...]` |
| Related command | `docker inspect` also inspects other Docker objects |

```bash
docker image inspect nginx:latest
```

- `-f, --format` selects fields with a Go template. For example, print the image's operating system:

```bash
docker image inspect --format '{{ .Os }}' nginx:latest
```

> See the [`docker image inspect` options](https://docs.docker.com/reference/cli/docker/image/inspect/).

### **`load`: Load images from a tar archive** {#load-從-tar-檔案載入映像}

| Description | Restores images and tags from an archive. It also accepts archives compressed with gzip, bzip2, xz, or zstd. |
| --- | --- |
| Usage | `docker image load [OPTIONS]` |
| Alias | `docker load` |

```bash
docker load -i my-app.tar
```

- `-i, --input` reads the archive from a file. Without this option, Docker reads from standard input.
- `-q, --quiet` suppresses progress output while loading.

You can also redirect an archive to standard input:

```bash
docker load < my-app.tar.gz
```

> See the [`docker image load` options](https://docs.docker.com/reference/cli/docker/image/load/).

### **`ls`: List images** {#ls-列出映像}

| Description | Lists top-level local images by default, with their repository, tag, ID, creation time, and size |
| --- | --- |
| Usage | `docker image ls [OPTIONS] [REPOSITORY[:TAG]]` |
| Alias | `docker images` |

```bash
docker images
```

- `-a, --all` includes intermediate images as well. To list just dangling images, use the filter below.
- `-q, --quiet` prints only the image IDs, which is handy in scripts.
- `-f, --filter` filters the list. For example, to show just dangling images:

```bash
docker images -f dangling=true
```

- `--no-trunc` displays the full image IDs.

> See the [`docker image ls` options](https://docs.docker.com/reference/cli/docker/image/ls/).

### **`prune`: Remove unused images** {#prune-清除未使用的映像}

| Description | Removes dangling images by default. With `-a`, it removes all images that no container references. |
| --- | --- |
| Usage | `docker image prune [OPTIONS]` |

```bash
docker image prune
```

- `-a, --all` also removes tagged images if no container references them.
- `-f, --force` skips the confirmation prompt.
- `--filter` narrows down what Docker removes. For example, prune only unused images created more than 24 hours ago:

```bash
docker image prune -a --filter "until=24h"
```

:::tip
For pruning, Docker treats an image as **dangling** if it has no tag and no container references it. You can end up with one when you rebuild under the same tag and the tag moves to the new image.
:::

> See the [`docker image prune` options](https://docs.docker.com/reference/cli/docker/image/prune/).

### **`pull`: Pull an image from a registry** {#pull-從-registry-拉取映像}

| Description | Downloads an image from Docker Hub or another registry |
| --- | --- |
| Usage | `docker image pull [OPTIONS] NAME[:TAG\|@DIGEST]` |
| Alias | `docker pull` |

```bash
docker pull nginx:latest
```

- `-a, --all-tags` pulls every tag in the repository.
- `--platform` selects a target platform such as `linux/amd64` or `linux/arm64`.

You can also pull from a private registry:

```bash
docker pull myregistry.example.com/my-app:1.0
```

To pin the exact image reference even if a tag later moves, pull by digest. Replace the shortened digest below with a real SHA-256 digest:

```bash
docker pull nginx@sha256:abc123...
```

> See the [`docker image pull` options](https://docs.docker.com/reference/cli/docker/image/pull/).

### **`push`: Push an image to a registry** {#push-推送映像至-registry}

| Description | Uploads a local image to Docker Hub or a private registry |
| --- | --- |
| Usage | `docker image push [OPTIONS] NAME[:TAG]` |
| Alias | `docker push` |

```bash
docker push myusername/my-app:latest
```

- `-a, --all-tags` pushes all local tags for that repository.

:::tip
Run `docker login` to authenticate before pushing. The progress bar shows uncompressed layer sizes. Docker sends compressed layers, so the amount transferred can differ from what the bar shows.
:::

> See the [`docker image push` options](https://docs.docker.com/reference/cli/docker/image/push/).

### **`rm`: Remove an image** {#rm-刪除映像}

| Description | Removes or untags local images |
| --- | --- |
| Usage | `docker image rm [OPTIONS] IMAGE [IMAGE...]` |
| Alias | `docker rmi` |

```bash
docker rmi my-app:latest
```

- `-f, --force` can override some removal conflicts, such as when you specify an image ID that has multiple tags. Other references can still prevent deletion.
- `--no-prune` keeps untagged parent images from being removed automatically.

:::caution
If an image has several tags, removing it by tag removes just that tag. Removing the last tag can remove the local image too, provided nothing else keeps it in use.
:::

> See the [`docker image rm` options](https://docs.docker.com/reference/cli/docker/image/rm/).

### **`save`: Save images to a tar archive** {#save-將映像匯出為-tar-檔案}

| Description | Saves one or more images to a tar archive with their parent layers and the selected tags. Use `docker load` to restore them. |
| --- | --- |
| Usage | `docker image save [OPTIONS] IMAGE [IMAGE...]` |
| Alias | `docker save` |

```bash
docker save -o my-app.tar my-app:latest
```

- `-o, --output` writes the tar archive to a file. Without this option, Docker writes to standard output.

You can pipe it through gzip to reduce the size:

```bash
docker save my-app:latest | gzip > my-app.tar.gz
```

> See the [`docker image save` options](https://docs.docker.com/reference/cli/docker/image/save/).

### **`tag`: Add a tag to an image** {#tag-為映像新增標籤}

| Description | Creates another name or tag that points to the same image |
| --- | --- |
| Usage | `docker image tag SOURCE_IMAGE[:TAG] TARGET_IMAGE[:TAG]` |
| Alias | `docker tag` |

```bash
docker tag my-app:latest myusername/my-app:1.0
```

The full format of a tagged image reference is:

```
[HOST[:PORT]/]NAMESPACE/REPOSITORY[:TAG]
```

- **HOST** is the registry hostname. It defaults to `docker.io` (Docker Hub).
- **PORT** is the registry port. A private registry might use `:5000`, for example.
- **NAMESPACE/REPOSITORY** gives the namespace and repository name. On Docker Hub, official images use the `library` namespace.
- **TAG** is the tag, which defaults to `latest`.

One common use for `tag` is adding a registry prefix before pushing:

```bash
docker tag my-app:latest myregistry.example.com/my-app:1.0
docker push myregistry.example.com/my-app:1.0
```

> See the [`docker image tag` options](https://docs.docker.com/reference/cli/docker/image/tag/).

## **Reference**

- [Docker: docker image](https://docs.docker.com/reference/cli/docker/image/)
