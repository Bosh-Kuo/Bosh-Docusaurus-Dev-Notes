---
title: "Bind Mounts in Docker: Sharing Local Files with a Container"
sidebar_label: "Bind Mounts"
description: "Use Docker bind mounts to share local files with a container. Learn the CLI and Compose syntax, try it with Nginx, and troubleshoot permissions and performance."
last_update:
  date: 2024-11-01
keywords: [Docker, Docker bind mount, Docker local file sharing, Docker volume vs bind mount, Docker directory mounts]
tags: [Docker]
---

Docker containers are designed to isolate an application. You build an image with the dependencies it needs to run, without relying on what's installed on the host. Sometimes, though, you want the container to see your local edits as you work or to read a config file from your machine. The container can't access those host files on its own. That's where mounts come in.

## **Two ways to mount files in Docker: volumes and bind mounts** {#兩種-docker-檔案掛載方式volume-和-bind-mount}

Docker gives you two main ways to share files between a host and a container: **volumes** and **bind mounts**. They both make files available inside the container, but they're managed differently and fit different jobs.

### **Docker volumes** {#docker-volume資料卷}

Volumes are Docker's way of persisting data such as database files or application settings. Removing a container leaves its named volume and data in place unless you remove the volume separately.

Volumes have a few advantages:

1. **Docker manages the storage.** You don't have to pick a path on the host.
2. **Containers can share the data.** Multiple containers can mount the same volume, for example when several services need access to the same files.
3. **The data has a dedicated location.** With the default driver, Docker stores it in a directory of its own. You don't have to mount an existing application directory on the host.

Here's a volume mount:

```bash
docker run -d -v my_volume:/app/data my_image
```

`my_volume` is the Docker volume. Inside the container, it appears at `/app/data`.

### **Bind mounts** {#bind-mount綁定掛載}

A bind mount lets you choose a file or directory on the host and make it available inside the container. This is especially handy during development. You can edit your code on the host and see the new files inside the container without rebuilding the image.

Here's what makes bind mounts handy:

1. **Edits show up right away.** You can change a mounted file on the host and see the new contents inside the container without a rebuild.
2. **You choose what to share.** Pick the host path and decide where it appears in the container.
3. **Testing is easier.** You can keep editing and trying things out without restarting the container for every change.

Here's a bind mount:

```bash
docker run -d -v /path/to/local/folder:/app/folder my_image
```

`/path/to/local/folder` is the host directory. The container sees it at `/app/folder`.

### **Volumes vs. bind mounts: when should you use each?** {#volume-vs-bind-mount什麼時候該用哪一個}

| Feature | Volume | Bind mount |
| --- | --- | --- |
| **Management** | Managed by Docker | You specify the host path |
| **Common use** | Persistent application data, including in production | Sharing changes to local files during development |
| **File location** | Chosen by Docker | You choose the existing host files or directory to share |

If containers generate and use the data and it needs to survive when they're recreated, a **volume** is usually a good fit. If the host and container need to work with the same files, such as source code during development and testing, use a **bind mount**.

## **How do you set up a bind mount?** {#如何在-docker-中實作-bind-mount-掛載}

### **Mount a host path with `docker run -v` or `--mount`** {#在-docker-run-指令中使用--v-或---mount-選項進行-bind-mount}

Both `-v` and `--mount` can bind-mount a file or directory. The source path is on the Docker daemon's host. If you're connected to a remote daemon, you can't use a bind mount to share files from the computer running the CLI. Each flag takes a different approach.

- **Use `-v` for a short command.**

    The compact syntax comes in handy during development. If the source path is missing, Docker tries to create it as a directory on the host.

    ```bash
    docker run -v /HOST/PATH:/CONTAINER/PATH -it nginx
    ```

    The command mounts `/HOST/PATH` at `/CONTAINER/PATH`. Edits to files on the host show up at that path inside the container.

- **Use `--mount` for explicit options.**

    You spell out the mount type, source, and target. By default, Docker reports an error if the source is missing. If you do want Docker to create the source directory, you can pass `bind-create-src`.

    ```bash
    docker run --mount type=bind,source=/HOST/PATH,target=/CONTAINER/PATH,readonly nginx
    ```

> Docker recommends `--mount` in general. It makes each part of the mount explicit and supports more options. Its default behavior also helps catch typos in source paths.

### **Choose read-only or read-write access** {#設定掛載檔案的權限只讀與讀寫模式}

**1. Read-only**

If the application only needs to read the files, mount them with `ro`. This is handy for static assets or config files that the application should leave alone.

```bash
docker run -v "$HOME/mycode:/app:ro" my-image
# Or:
docker run --mount "type=bind,source=$HOME/mycode,target=/app,readonly" my-image
```

The application can read the files under `/app` but can't write to the mount.

**2. Read-write**

If the container should be able to modify files in the host directory, give it read-write access. This is the default. With `-v` you can spell it out as `rw`, while with `--mount` you can leave off `readonly`.

```bash
docker run -v "$HOME/mycode:/app:rw" my-image
# Or:
docker run --mount "type=bind,source=$HOME/mycode,target=/app" my-image
```

Changes made on either side are visible on the other, which is useful when you're iterating on code or tests.

### **Configure bind mounts in Docker Compose** {#docker-compose-中配置-bind-mount}

In Docker Compose, you can use bind mounts to share host files or directories with one or more services. As you edit files on the host, the containers see the changes without having to be recreated.

- **Basic syntax**

    List bind mounts under a service's `volumes` key. For a local deployment, a relative source path is resolved from the directory containing the Compose file.

    ```yaml
    services:
      service-name:
        image: image-name
        volumes:
          - "./host-path:/container-path:ro"
    ```

- **Example 1. Mount a frontend project**

    Suppose the source for a frontend app lives in `./frontend` and you want the container to see your local edits while you work.

    ```yaml
    services:
      frontend:
        image: node:latest
        volumes:
          - ./frontend:/app:rw
        working_dir: /app
        command: ["npm", "start"]
    ```

    This mounts `frontend` at `/app`, so edits on the host show up inside the container. The example assumes the project already has the dependencies it needs to run `npm start`. Whether the page reloads automatically depends on how the app watches for changes.

- **Example 2. Share a directory between containers**

    If several containers need the same static files, point each one at the same host directory.

    ```yaml
    services:
      frontend:
        image: nginx:latest
        volumes:
          - ./static-files:/usr/share/nginx/html:ro

      backend:
        image: my-backend-image
        volumes:
          - ./static-files:/app/static:ro
    ```

    Both services mount `static-files`. The frontend sees it at `/usr/share/nginx/html`, and the backend sees it at `/app/static`. The `ro` option prevents either container from accidentally editing or deleting the files.

- **Example 3. Give each mount its own access mode**

    One service can also mount several directories or files. Say you need to:

    1. Mount `config` at `/app/config` so the app can read its settings.
    2. Mount `logs` at `/app/logs` and let the app write its logs there.
    3. Mount `.env` at `/app/.env` so the app can read it. The mount itself doesn't set any container environment variables.

    The `docker-compose.yml` file could look like this:

    ```yaml
    services:
      app:
        image: my-application-image
        volumes:
          - ./config:/app/config:ro
          - ./logs:/app/logs:rw
          - ./.env:/app/.env:ro
    ```

    Each source has its own destination and access mode. The app can write logs while keeping its config and `.env` file read-only.

## **Try it out** {#實戰操作範例}

### **Serve a local file with `docker run`** {#使用-docker-run-挂載本地檔案到容器}

Let's mount a local directory in a container and see what happens when we edit a file on the host.

1. **Create a directory and a file.**

    On the host, create `~/myapp` and add a simple page.

    ```bash
    mkdir ~/myapp
    echo "Hello, Docker" > ~/myapp/index.html
    ```

    You now have an `index.html` file in `~/myapp` that contains `"Hello, Docker"`.

1. **Start a container with the directory mounted.**

    Start an Nginx container and mount `~/myapp` at `/usr/share/nginx/html`. Nginx can then serve files straight from your local directory.

    ```
    docker run -d --name my-nginx -p 8080:80 -v ~/myapp:/usr/share/nginx/html:ro nginx
    ```

    - `-d` runs the container in the background.
    - `--name my-nginx` gives the container the name `my-nginx`.
    - `-p 8080:80` maps port `8080` on the host to port `80` in the container, so you can reach Nginx at `localhost:8080`.
    - `-v ~/myapp:/usr/share/nginx/html:ro` mounts `~/myapp` at `/usr/share/nginx/html` with read-only access.

1. **Check the mount.**

    Open `http://localhost:8080` in your browser. You should see “Hello, Docker” from your local file.

1. **Edit the file.**

    Change `~/myapp/index.html` to read “Hello, Docker! Welcome to Bind Mount”, then refresh the page. The new text should appear without restarting the container.

### **Serve the same file with Docker Compose** {#使用-docker-compose-挂載本地檔案}

Now let's do the same thing with Docker Compose. If the CLI container is still running, stop it with `docker stop my-nginx` to free up port `8080` on the host.

1. **Use the same directory and file as before.**
2. **Create the Compose file.**

    Create `docker-compose.yml` with the following contents:

    ```yaml
    services:
      web:
        image: nginx
        ports:
          - "8080:80"
        volumes:
          - ~/myapp:/usr/share/nginx/html:ro
    ```

    - `services.web.image: nginx` selects the Nginx image for the service.
    - The `"8080:80"` entry under `services.web.ports` maps host port `8080` to container port `80`.
    - The `~/myapp:/usr/share/nginx/html:ro` entry under `services.web.volumes` mounts the `myapp` directory from your home directory at `/usr/share/nginx/html` with read-only access.

3. **Start the service.**

    ```bash
    docker compose up -d
    ```

    Compose starts Nginx with the port mapping and bind mount in place.

4. **Check the mount.**

    Open `http://localhost:8080` again. You should see the last saved contents of `index.html`, just as in the CLI example.

5. **Edit the file and check again.**

    Make another change to `~/myapp/index.html` and refresh your browser. The new content should appear.

6. **Stop the service and clean up.**

    When you're done, stop the service and remove the containers and network that Compose created for this project.

    ```bash
    docker compose down
    ```

## **Common issues and things to watch for** {#注意事項與常見問題}

### **1. Permissions** {#1-權限問題}

The user and group IDs in the container can differ from those on the host. If a service like Nginx runs as a user that can't access the mounted files, you might see `403 Forbidden` or “Permission denied.”

- **Adjust permissions on the host.** Use `chmod` to give the container process the access it needs. For the public page in the Nginx example, Nginx needs to enter the directory and read `index.html`.

    ```bash
    chmod a+rx "$HOME/myapp"
    chmod a+r "$HOME/myapp/index.html"
    ```

- **Run the container with `--user`.** If the image supports running with a custom UID and GID, you can run the process with the same numeric IDs as your host user. The host permissions and mount mode still determine what the process can read or write.

    ```bash
    docker run --user "$(id -u):$(id -g)" -v "$HOME/myapp:/app" my-image
    ```

### **2. Performance** {#2-性能考量}

When you run Linux containers in Docker Desktop on macOS or Windows, the Docker daemon runs in a Linux VM. If an application reads and writes mounted host files frequently, crossing that boundary can add overhead compared with running directly on a Linux host.

Here are a few things to try:

- **Use Synchronized file shares.** Some Docker Desktop setups offer this feature to speed up file sharing between the host and the VM.
- **Use a volume.** If you don't need to access the files directly from the host, consider a Docker volume. Keeping the data in Docker Desktop's Linux VM avoids the overhead of sharing files across the boundary, which helps for workloads such as databases that read and write persistent data frequently.
- **Mount only what you need.** Share the specific files or directories you work on during development. That can reduce the amount of file sharing Docker needs to handle.

### **3. Troubleshooting** {#3-問題排查}

Here are some errors you might run into:

- **403 Forbidden.** Check that the mounted directory contains the files Nginx needs and that the Nginx process can read them.
- **No such file or directory.** Check that the source path exists on the Docker host and that you spelled it correctly.
- **Permission denied.** Check the file and directory permissions, along with the mount's access mode.

To see what Docker actually mounted, use the `my-nginx` container from the CLI example. If you stopped it to try Compose, run `docker compose down` to free the port, then restart it with `docker start my-nginx`.

- **List the files at the mount point.** You should see the host directory's files in the container.

    ```bash
    docker exec -it my-nginx ls /usr/share/nginx/html
    ```

- **Check the mount configuration.** Use `docker inspect` to verify the mount type, source, target, and whether it's writable.

    ```bash
    docker inspect my-nginx | grep Mounts -A 10
    ```

- **Check permissions and ownership.** Use `ls -l` inside the container to see the owner and permissions of the mounted files.

    ```bash
    docker exec -it my-nginx ls -l /usr/share/nginx/html
    ```

## **Reference**

- [**Sharing local files with containers**](https://docs.docker.com/get-started/docker-concepts/running-containers/sharing-local-files/#volume-versus-bind-mounts)
- [**docker run — Add bind mounts or volumes using the --mount flag**](https://docs.docker.com/reference/cli/docker/container/run/#mount)
- [**docker run — Mount volume (-v)**](https://docs.docker.com/reference/cli/docker/container/run/#volume)
- [**Bind mounts**](https://docs.docker.com/engine/storage/bind-mounts/)
