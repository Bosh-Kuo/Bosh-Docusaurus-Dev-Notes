---
title: "Common Docker Commands: docker volume"
sidebar_label: "docker volume"
description: "Create, inspect, list, and remove Docker volumes to keep container data across restarts and share it between containers."
last_update:
  date: 2026-03-13
keywords: [Docker, docker volume, common Docker commands, Docker volume management, Docker data persistence]
tags: [Docker]
---

Volumes let you keep data after a container stops or is removed, and several containers can share the same volume. Named volumes normally stay in place when you remove a container. With `docker run --rm`, Docker cleans up anonymous volumes it created for that container. Use `docker volume` to create named volumes, list or inspect them, and free disk space by removing volumes you no longer use.

### **`create`: Create a volume** {#create-建立-volume}

| Description | Create a volume where containers can write and keep data |
| --- | --- |
| Usage | `docker volume create [OPTIONS] [VOLUME]` |

```bash
docker volume create my-volume
```

If you leave out the name, Docker creates an anonymous volume and gives it a random name.

```bash
docker volume create
```

Mount the volume when you start a container with either `-v` or `--mount`.

```bash
docker run -d -v my-volume:/app/data my-app
```

- `-d, --driver` selects the volume driver. The default is `local`.
- `--label` adds metadata you can use to organize and filter volumes.
- `-o, --opt` passes options to the driver. For example, the following options create a volume backed by `tmpfs`.

```bash
docker volume create \
  --driver local \
  --opt type=tmpfs \
  --opt device=tmpfs \
  --opt o=size=100m,uid=1000 \
  my-tmpfs-volume
```

Data in `tmpfs` is temporary and disappears when the filesystem is unmounted. You can also use NFS to mount a remote directory.

```bash
docker volume create \
  --driver local \
  --opt type=nfs \
  --opt o=addr=192.168.1.1,rw \
  --opt device=:/path/to/dir \
  my-nfs-volume
```

:::tip
Two drivers can't use the same volume name. If the name already exists under the requested driver, Docker reuses the volume. If it belongs to a different driver, Docker reports an error.
:::

> See the [`docker volume create` reference](https://docs.docker.com/reference/cli/docker/volume/create/) for all options.

### **`inspect`: Inspect a volume** {#inspect-查看-volume-詳細資訊}

| Description | Show configuration details for one or more volumes as JSON |
| --- | --- |
| Usage | `docker volume inspect [OPTIONS] VOLUME [VOLUME...]` |

```bash
docker volume inspect my-volume
```

Here's what the output can look like.

```json
[
  {
    "CreatedAt": "2020-04-19T11:00:21Z",
    "Driver": "local",
    "Labels": {},
    "Mountpoint": "/var/lib/docker/volumes/my-volume/_data",
    "Name": "my-volume",
    "Options": {},
    "Scope": "local"
  }
]
```

- `-f, --format` uses a Go template to format the output. For example, you can print just the mount point.

```bash
docker volume inspect --format '{{ .Mountpoint }}' my-volume
```

> See the [`docker volume inspect` reference](https://docs.docker.com/reference/cli/docker/volume/inspect/) for all options.

### **`ls`: List volumes** {#ls-列出-volume}

| Description | List volumes managed by Docker, with each volume's driver and name |
| --- | --- |
| Usage | `docker volume ls [OPTIONS]` |

```bash
docker volume ls
```

- `-q, --quiet` prints only the volume names, which is handy in scripts.
- `-f, --filter` filters the list. For example, use it to list dangling volumes, which have no containers referring to them.

```bash
docker volume ls -f dangling=true
```

Here are a few common filters.

- `dangling=true` matches volumes that no container references.
- `driver=<driver>` matches volumes using the specified driver.
- `label=<key>` or `label=<key>=<value>` matches volumes with a label or a specific label value.
- `name=<name>` matches all or part of a volume name.

> See the [`docker volume ls` reference](https://docs.docker.com/reference/cli/docker/volume/ls/) for all options.

### **`prune`: Remove unused volumes** {#prune-清除未使用的-volume}

| Description | Remove unused local volumes. By default, only anonymous volumes are eligible |
| --- | --- |
| Usage | `docker volume prune [OPTIONS]` |

```bash
docker volume prune
```

- `-a, --all` includes unused named local volumes as well.
- `-f, --force` skips the confirmation prompt.
- `--filter` limits cleanup to volumes matching a label condition.

```bash
docker volume prune --filter "label=env=dev"
```

:::caution
By default, `docker volume prune` removes only unused **anonymous volumes**, those you didn't give a name. Use `-a` to include unused **named volumes**. Docker doesn't keep a copy you can restore after deletion. A stopped container can still reference a volume, so that volume is ineligible for cleanup.
:::

> See the [`docker volume prune` reference](https://docs.docker.com/reference/cli/docker/volume/prune/) for all options.

### **`rm`: Remove a volume** {#rm-刪除-volume}

| Description | Remove one or more volumes that no container references |
| --- | --- |
| Usage | `docker volume rm [OPTIONS] VOLUME [VOLUME...]` |

```bash
docker volume rm my-volume
```

To remove several volumes at once:

```bash
docker volume rm volume1 volume2 volume3
```

- `-f, --force` forces removal, for example by suppressing the error when the specified volume is already gone. A container reference still prevents removal.

:::caution
A stopped container can still reference a volume. Remove every container that references the volume before removing the volume itself.
:::

> See the [`docker volume rm` reference](https://docs.docker.com/reference/cli/docker/volume/rm/) for all options.

## **Reference**

- [**docker volume**](https://docs.docker.com/reference/cli/docker/volume/)
