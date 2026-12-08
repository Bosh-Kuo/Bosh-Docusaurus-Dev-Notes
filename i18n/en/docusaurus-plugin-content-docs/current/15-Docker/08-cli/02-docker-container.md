---
title: "Common Docker Commands: docker container"
sidebar_label: "docker container"
description: Commands for managing Docker containers, from starting and stopping them to copying files, running commands, reading logs, and monitoring resource use.
last_update:
  date: 2024-11-10
keywords: [Docker, docker container, Docker commands, container operations, container management]
tags: [Docker]
---

The `docker container` subcommands cover the lifecycle of a container, from creation to removal. You can also use them to read logs, copy files between the host and a container, open a shell, or check live CPU and memory usage.

### **`commit`: Turn a container's changes into an image** {#commit-創建容器當前狀態的映像}

| Description | Creates an image from a running or stopped container's filesystem changes and settings. Data in mounted volumes is excluded. |
| --- | --- |
| Usage | `docker container commit [OPTIONS] CONTAINER [REPOSITORY[:TAG]]` |
| Alias | `docker commit` |

```bash
docker commit my-container my-new-image
```

- `-m, --message` adds a message to the commit.
- `-a, --author` records the author's name in the image.

> See the [`docker container commit` options](https://docs.docker.com/reference/cli/docker/container/commit/).

### **`cp`: Copy files between a container and the host** {#cp-在容器與本地之間複製文件}

| Description | Copies files from a container to the host or the other way around |
| --- | --- |
| Usage | `docker container cp [OPTIONS] CONTAINER:SRC_PATH DEST_PATH` |
| Alias | `docker cp` |

```bash
docker cp my-container:/path/to/file /local/path
```

- `my-container:/path/to/file` identifies the source file inside the container.
- `/local/path` is the destination on the host.

Reverse the arguments to copy from the host into the container:

```bash
docker cp /local/path my-container:/path/to/destination
```

> See the [`docker container cp` options](https://docs.docker.com/reference/cli/docker/container/cp/).

### **`exec`: Run a command inside a running container** {#exec-在運行中的容器中執行命令}

| Description | Runs a command in a running container, such as opening an interactive shell |
| --- | --- |
| Usage | `docker container exec [OPTIONS] CONTAINER COMMAND [ARG...]` |
| Alias | `docker exec` |

```bash
docker container exec -it my-container /bin/bash
```

- `-i, --interactive` keeps standard input open.
- `-t, --tty` allocates a pseudo-terminal for the shell.

> See the [`docker container exec` options](https://docs.docker.com/reference/cli/docker/container/exec/).

### **`inspect`: View a container's details** {#inspect-查看容器詳細信息}

| Description | Shows the container's configuration as JSON |
| --- | --- |
| Usage | `docker container inspect [OPTIONS] CONTAINER [CONTAINER...]` |
| Related command | `docker inspect` also inspects other Docker objects |

```bash
docker inspect my-container
```

- `-f, --format` selects fields with a Go template. This example prints the container's IPv4 address on each attached network:

```bash
docker inspect --format '{{range $name, $net := .NetworkSettings.Networks}}{{printf "%s: %s\n" $name $net.IPAddress}}{{end}}' my-container
```

> See the [`docker container inspect` options](https://docs.docker.com/reference/cli/docker/container/inspect/).

### **`kill`: Send a signal to a container** {#kill-強制停止容器}

| Description | Sends a signal to the main process in a running container. The default, `SIGKILL`, terminates it immediately. |
| --- | --- |
| Usage | `docker container kill [OPTIONS] CONTAINER [CONTAINER...]` |
| Alias | `docker kill` |

```bash
docker kill my-container
```

- `-s, --signal` overrides the default signal. For example, to send `SIGTERM`:

```bash
docker kill -s SIGTERM my-container
```

> See the [`docker container kill` options](https://docs.docker.com/reference/cli/docker/container/kill/).

### **`logs`: Read a container's logs** {#logs-查看容器日誌}

| Description | Shows log output from the container |
| --- | --- |
| Usage | `docker container logs [OPTIONS] CONTAINER` |
| Alias | `docker logs` |

```bash
docker logs my-container
```

- `-f, --follow` streams new log output as it arrives.
- `--since` shows logs after a given time, for example `--since "2023-01-01T00:00:00"`.
- `-n, --tail` shows the last N lines. Use `--tail 100` for the last 100 lines.

> See the [`docker container logs` options](https://docs.docker.com/reference/cli/docker/container/logs/).

### **`ls`: List containers** {#ls-列出容器}

| Description | Lists running containers by default |
| --- | --- |
| Usage | `docker container ls [OPTIONS]` |
| Alias | `docker ps` |

```bash
docker ps
```

- `-a, --all` includes stopped containers.
- `-q, --quiet` prints just the container IDs, which is handy in scripts.
- `-f, --filter` filters the results. For example, `--filter status=exited` selects containers whose status is `exited`.

> See the [`docker container ls` options](https://docs.docker.com/reference/cli/docker/container/ls/).

### **`rename`: Rename a container** {#rename-重命名容器}

| Description | Changes an existing container's name |
| --- | --- |
| Usage | `docker container rename CONTAINER NEW_NAME` |
| Alias | `docker rename` |

```bash
docker rename old-name new-name
```

- `old-name` is the current name.
- `new-name` is the name you'd like to use from now on.

This is useful when you want to give the container a name that's easier to recognize.

> See the [`docker container rename` options](https://docs.docker.com/reference/cli/docker/container/rename/).

### **`restart`: Restart a container** {#restart-重啟容器}

| Description | Restarts a container |
| --- | --- |
| Usage | `docker container restart [OPTIONS] CONTAINER [CONTAINER...]` |
| Alias | `docker restart` |

```bash
docker restart my-container
```

- `-t, --timeout` sets how many seconds Docker waits for a container to stop before forcibly terminating it. If the container has no timeout set, the daemon defaults to 10 seconds for Linux containers and 30 seconds for Windows containers.

```bash
docker restart -t 5 my-container
```

Here, Docker waits up to five seconds for the container to stop before forcing it to exit and starting it again.

> See the [`docker container restart` options](https://docs.docker.com/reference/cli/docker/container/restart/).

### **`rm`: Remove a container** {#rm-刪除容器}

| Description | Removes one or more containers. Stop running containers first or use `--force`. |
| --- | --- |
| Usage | `docker container rm [OPTIONS] CONTAINER [CONTAINER...]` |
| Alias | `docker rm` |

```bash
docker rm my-container
```

- `-f, --force` sends `SIGKILL` to a running container and removes it.
- `-v, --volumes` also removes anonymous volumes associated with the container. Named volumes and bind-mounted host files stay in place.

> See the [`docker container rm` options](https://docs.docker.com/reference/cli/docker/container/rm/).

### **`run`: Create and start a container** {#run-創建並運行容器}

| Description | Creates a container from an image and starts it |
| --- | --- |
| Usage | `docker container run [OPTIONS] IMAGE [COMMAND] [ARG...]` |
| Alias | `docker run` |

```bash
docker run -d --name my-container -p 8080:80 nginx
```

- `-d` runs the container in the background, in detached mode.
- `--name` sets the container name to `my-container`.
- `-p` maps port `8080` on the host to port `80` in the container.

---

Here are some other common options:

- `--cpus` caps CPU usage. For example, `--cpus=1.5` gives the container up to one and a half CPUs' worth of processing time.
- `-e, --env` sets an environment variable. With `-e ENV=production`, the container can read `ENV`.
- `--env-file` reads variables from a file, for example `--env-file .env`. A line can be `KEY=VALUE` or just `KEY` to take the value from the CLI's environment.
- `-it` keeps standard input open and allocates a pseudo-terminal. Pair it with `/bin/bash` to open an interactive shell for debugging.
- `-m, --memory` caps memory use. For example, `--memory="512m"` sets a 512 MiB limit.
- `--mount` mounts storage into the container. Like `-v`, it can mount a host directory or a volume, but it spells out the mount type and options.

    ```bash
    --mount type=bind,source=/host/path,target=/container/path
    ```

    Common keys include:

    - **`type`** selects a mount type, such as `bind`, `volume`, or `tmpfs`.
        - `bind` mounts a file or directory from the host.
        - `volume` uses a Docker-managed volume.
        - `tmpfs` creates a temporary mount backed by memory on Linux. It disappears when the container stops, though its contents can be written to swap.
    - **`source`** is the host path for a bind mount or the name of a volume.
    - **`target`** is the path inside the container, like the destination portion of `-v`.
    - **`readonly`** makes the mount read-only.

    `--mount` makes the options explicit when you need more control over the mount.

- `--network` selects the network mode, for example `--network bridge`.
    - **`bridge`** is Docker's default bridge network on Linux.
    - **`host`** shares the host's network stack where host networking is supported.
    - **`none`** leaves the container without external networking.
- `--rm` automatically removes the container and its associated anonymous volumes when it exits, which is useful for short-lived tests.
- `-v, --volume` mounts storage into the container. For example, `-v /host/path:/container/path` bind-mounts a path from the host.
- `-w, --workdir` sets the working directory for the command inside the container.

> See the [`docker container run` options](https://docs.docker.com/reference/cli/docker/container/run/).

### **`start`: Start an existing container** {#start-啟動已存在的容器}

| Description | Starts a container that has already been created and is currently stopped |
| --- | --- |
| Usage | `docker container start [OPTIONS] CONTAINER [CONTAINER...]` |
| Alias | `docker start` |

```bash
docker start my-container
```

- `-i, --interactive` attaches standard input.

> See the [`docker container start` options](https://docs.docker.com/reference/cli/docker/container/start/).

### **`stats`: Monitor container resource usage** {#stats-實時監控容器資源使用情況}

| Description | Shows live resource usage such as CPU and memory |
| --- | --- |
| Usage | `docker container stats [OPTIONS] [CONTAINER...]` |
| Alias | `docker stats` |

```bash
docker stats my-container
```

- `--no-stream` takes one snapshot instead of continually updating.
- `-a, --all` includes stopped containers when listing containers.

> See the [`docker container stats` options](https://docs.docker.com/reference/cli/docker/container/stats/).

### **`stop`: Stop a running container** {#stop-停止正在運行的容器}

| Description | Signals a running container to stop, then sends `SIGKILL` if it doesn't exit in time |
| --- | --- |
| Usage | `docker container stop [OPTIONS] CONTAINER [CONTAINER...]` |
| Alias | `docker stop` |

```bash
docker stop my-container
```

- `-t, --timeout` sets the timeout in seconds, as in `-t 10`. If the container has no timeout set, the daemon defaults to 10 seconds for Linux containers and 30 seconds for Windows containers.

> See the [`docker container stop` options](https://docs.docker.com/reference/cli/docker/container/stop/).

## **Reference**

- [Docker: docker container](https://docs.docker.com/reference/cli/docker/container/)
