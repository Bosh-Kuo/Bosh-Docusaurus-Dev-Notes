---
title: Common Docker Commands for Docker Compose
sidebar_label: "docker compose"
description: A reference for Docker Compose commands and global options, with examples for building, starting, stopping, inspecting, and working inside service containers.
last_update:
  date: 2026-03-13
keywords: [Docker, docker compose, Docker Compose Commands, Docker Multi-container Management, Docker Compose CLI]
tags: [Docker]
---

Docker Compose lets you define and run an application made up of several containers. You describe its services, networks, and volumes in a Compose file such as `compose.yaml` or `docker-compose.yml`. During development or deployment, a single `docker compose` command can start the whole stack, stop it, or check on it, saving you from managing containers one at a time.

### **Common global options** {#常用全域-options}

Put these options after `docker compose` and before the subcommand.

- `-f, --file` sets the path to a Compose file. Without it, Compose looks for a file such as `compose.yaml` or `docker-compose.yml`. Pass `-f` more than once to merge files in the order you list them.

  ```bash
  docker compose -f docker-compose.yml -f docker-compose.override.yml up
  ```

- `-p, --project-name` sets the project name. This is useful when you want several projects to use the same Compose file. If you don't set a name in the CLI, the environment, or the Compose file, Compose normally takes it from the project directory, which defaults to the directory containing the Compose file.

  ```bash
  docker compose -p my-project up -d
  ```

- `--env-file` selects the file Compose uses for variable interpolation. If you omit it, Compose looks for `.env`.
- `--profile` enables a profile for optional services. Repeat the option to enable several profiles.
- `--dry-run` previews what a command would change without changing the stack. Use it with commands that change state, such as `up`. Read-only commands such as `ps`, `ls`, and `logs` don't support it.

---

### **`build` — Build service images** {#build-建構服務映像}

| What it does | Builds images for services with a `build` configuration in the Compose file |
| --- | --- |
| Usage | `docker compose build [OPTIONS] [SERVICE...]` |

```bash
docker compose build
```

To rebuild a particular service, pass its name.

```bash
docker compose build web
```

- `--no-cache` rebuilds without reusing cached build steps.
- `--pull` asks Docker to check for newer base images when building.
- `--build-arg` passes a build argument, for example `--build-arg NODE_ENV=production`.
- `-q, --quiet` suppresses build output.

> See the [**docker compose build**](https://docs.docker.com/reference/cli/docker/compose/build/) reference for all options.

### **`config` — Validate and inspect the merged configuration** {#config-驗證並查看合併後的-compose-設定}

| What it does | Parses and prints the merged Compose configuration so you can verify what Compose will use |
| --- | --- |
| Usage | `docker compose config [OPTIONS] [SERVICE...]` |

```bash
docker compose config
```

`config` merges the files you pass with `-f`, resolves variables, and expands shorthand into its full form. It's a quick way to see the configuration that Compose actually resolved.

- `--services` prints only service names.
- `--volumes` prints only volume names.
- `--images` prints only image names.
- `-q, --quiet` validates the configuration without printing it. Errors still show up.

> See the [**docker compose config**](https://docs.docker.com/reference/cli/docker/compose/config/) reference for all options.

### **`down` — Stop and remove service resources** {#down-停止並移除所有資源}

| What it does | Stops service containers and removes them along with the Compose networks |
| --- | --- |
| Usage | `docker compose down [OPTIONS] [SERVICES]` |

```bash
docker compose down
```

By default, `down` removes these resources:

- Containers for services defined in the Compose file
- Networks defined in the Compose file, plus the default network if one is used

It keeps images and volumes by default. Anonymous volumes are kept, but a later `up` doesn't automatically mount the same ones. Compose always leaves external networks and volumes alone.

Common options:

- `-v, --volumes` also removes named volumes declared in the Compose file and anonymous volumes attached to the containers. **This deletes the data in those volumes.**
- `--rmi all` also removes all images used by the services. `--rmi local` limits removal to images without a custom tag.
- `--remove-orphans` removes containers for services that aren't defined in the current Compose file.
- `-t, --timeout` sets the shutdown timeout in seconds.

> See the [**docker compose down**](https://docs.docker.com/reference/cli/docker/compose/down/) reference for all options.

### **`exec` — Run a command in a running service container** {#exec-在執行中的服務容器內執行命令}

| What it does | Runs a command inside a container for the given service, much like `docker exec` |
| --- | --- |
| Usage | `docker compose exec [OPTIONS] SERVICE COMMAND [ARGS...]` |

```bash
docker compose exec web sh
```

`docker compose exec` starts in interactive mode and allocates a TTY by default, so you can open a shell without adding `-it`.

```bash
# Open a shell in the web service
docker compose exec web bash

# Run a one-off command in the db service
docker compose exec db psql -U postgres -c "\l"
```

- `-e, --env` sets an environment variable for the command.
- `-u, --user` sets the user who runs the command.
- `-w, --workdir` sets the command's working directory.
- `-d, --detach` runs the command in the background without attaching to the terminal.
- `--index` selects a container by its index if the service has more than one replica. Indexes start at 1.

> See the [**docker compose exec**](https://docs.docker.com/reference/cli/docker/compose/exec/) reference for all options.

### **`logs` — View service logs** {#logs-查看服務日誌}

| What it does | Shows log output from one or more services |
| --- | --- |
| Usage | `docker compose logs [OPTIONS] [SERVICE...]` |

```bash
# Show logs from every service
docker compose logs

# Show logs from the web service
docker compose logs web
```

- `-f, --follow` streams new log output as it comes in.
- `-n, --tail` shows the last N lines per container, for example `--tail 100`.
- `-t, --timestamps` prefixes each line with a timestamp.
- `--since` shows entries after the given time, for example `--since "2024-01-01T00:00:00"`.
- `--until` shows entries before the given time.
- `--no-log-prefix` hides the source prefix. This is handy when following a single service.

> See the [**docker compose logs**](https://docs.docker.com/reference/cli/docker/compose/logs/) reference for all options.

### **`ps` — List service containers and their status** {#ps-列出服務的容器狀態}

| What it does | Lists containers in the Compose project along with their status and port mappings |
| --- | --- |
| Usage | `docker compose ps [OPTIONS] [SERVICE...]` |

```bash
docker compose ps
```

- `-a, --all` includes stopped containers. The default view shows running containers.
- `-q, --quiet` prints only container IDs.
- `--services` prints only service names.
- `--status` filters containers by status, for example `--status running` or `--status exited`.

> See the [**docker compose ps**](https://docs.docker.com/reference/cli/docker/compose/ps/) reference for all options.

### **`pull` — Pull service images** {#pull-拉取服務映像}

| What it does | Pulls the images specified by the services in the Compose file without starting containers |
| --- | --- |
| Usage | `docker compose pull [OPTIONS] [SERVICE...]` |

```bash
# Pull images for all services
docker compose pull

# Pull the image for the db service
docker compose pull db
```

- `-q, --quiet` suppresses pull progress output.
- `--ignore-pull-failures` continues pulling other images if a pull fails.
- `--ignore-buildable` skips services with a `build` section, even if they also specify an `image`.
- `--include-deps` also pulls images for the services your selection depends on.

> See the [**docker compose pull**](https://docs.docker.com/reference/cli/docker/compose/pull/) reference for all options.

### **`restart` — Restart services** {#restart-重啟服務}

| What it does | Restarts stopped or running containers for all services or for the services you name |
| --- | --- |
| Usage | `docker compose restart [OPTIONS] [SERVICE...]` |

```bash
# Restart all services
docker compose restart

# Restart only the web service
docker compose restart web
```

- `-t, --timeout` sets the shutdown timeout in seconds.

:::caution
Restarting keeps the existing container configuration. If you change `compose.yaml`, for instance by changing environment variables, use `docker compose up` to recreate the affected containers with the new settings.
:::

> See the [**docker compose restart**](https://docs.docker.com/reference/cli/docker/compose/restart/) reference for all options.

### **`run` — Run a one-off command for a service** {#run-對服務執行一次性命令}

| What it does | Creates a new container for the given service and runs the command in it |
| --- | --- |
| Usage | `docker compose run [OPTIONS] SERVICE [COMMAND] [ARGS...]` |

```bash
docker compose run web bash
```

Use `exec` when the target container is already running. Use `run` when you want a fresh container for the task.

Some common uses:

```bash
# Run a database migration
docker compose run --rm web python manage.py migrate

# Open a Rails console
docker compose run --rm web rails console

# Connect from a one-off container to the running db service
docker compose run --rm db psql -h db -U postgres
```

- `--rm` removes the container when the command exits.
- `-e, --env` sets an environment variable.
- `--no-deps` skips starting dependent services.
- `-P, --service-ports` publishes the service's configured ports. By default, `run` leaves them unpublished.
- `-p, --publish` publishes a port you specify.
- `-d, --detach` runs the container in the background.

> See the [**docker compose run**](https://docs.docker.com/reference/cli/docker/compose/run/) reference for all options.

### **`up` — Create and start services** {#up-建立並啟動服務}

| What it does | Builds or pulls images as needed, then creates and starts service containers |
| --- | --- |
| Usage | `docker compose up [OPTIONS] [SERVICE...]` |

```bash
# Start in the foreground and attach to the terminal. Press Ctrl+C to stop.
docker compose up

# Start in the background
docker compose up -d
```

`up` is the command you'll reach for most often. It gets the images it needs according to the build and pull settings, creates or recreates containers as needed, and starts the services and their dependencies.

Common options:

- `-d, --detach` starts the containers in the background without attaching to them.
- `--build` runs a build before starting the containers. Docker can still use its build cache.
- `--no-build` skips building images. The pull policy still applies.
- `--force-recreate` recreates containers even when their configuration and images haven't changed.
- `--no-recreate` keeps existing containers even if their configuration or image has changed.
- `--remove-orphans` removes containers for services that aren't defined in the current Compose file.
- `--scale` sets the number of containers for a service, for example `--scale web=3`.
- `-V, --renew-anon-volumes` creates new anonymous volumes instead of reusing data from the previous containers.
- `--wait` starts in detached mode and waits until services are running or, if a health check is configured, healthy.
- `--pull` sets when to pull images. The choices are `always`, `missing`, and `never`.

> See the [**docker compose up**](https://docs.docker.com/reference/cli/docker/compose/up/) reference for all options.

### **`create` — Create service containers without starting them** {#create-建立服務容器不啟動}

| What it does | Prepares containers for services so you can start them later |
| --- | --- |
| Usage | `docker compose create [OPTIONS] [SERVICE...]` |

```bash
docker compose create
```

`create` prepares the containers and leaves them stopped. You can start them later with `docker compose start`. Use `up` to create and start them in one step.

- `--build` builds images before creating the containers.
- `--no-build` skips building images. The pull policy still applies.
- `--force-recreate` recreates containers even when their configuration and images haven't changed.
- `--no-recreate` keeps existing containers even if their configuration or image has changed.

> See the [**docker compose create**](https://docs.docker.com/reference/cli/docker/compose/create/) reference for all options.

### **`events` — Stream container events** {#events-監聽容器事件串流}

| What it does | Streams container events for the Compose project as they occur |
| --- | --- |
| Usage | `docker compose events [OPTIONS] [SERVICE...]` |

```bash
docker compose events
```

The stream includes events such as container creation, startup, and shutdown. Here's an example.

```
2015-11-20 18:01:03 web container create 213cf7...
2015-11-20 18:01:03 web container start 213cf7...
```

- `--json` writes one JSON object per line, which is useful for scripts.

```bash
docker compose events --json
```

- `--since` shows events after a given time.
- `--until` streams events up to a given time.

> See the [**docker compose events**](https://docs.docker.com/reference/cli/docker/compose/events/) reference for all options.

### **`images` — List images used by containers** {#images-列出容器使用的映像}

| What it does | Lists the images used by containers created for the Compose project |
| --- | --- |
| Usage | `docker compose images [OPTIONS] [SERVICE...]` |

```bash
docker compose images
```

- `-q, --quiet` prints only image IDs.

> See the [**docker compose images**](https://docs.docker.com/reference/cli/docker/compose/images/) reference for all options.

### **`kill` — Force-stop service containers** {#kill-強制終止服務容器}

| What it does | Sends `SIGKILL` to service containers by default |
| --- | --- |
| Usage | `docker compose kill [OPTIONS] [SERVICE...]` |

```bash
docker compose kill
```

`stop` gives the process time to shut down after a stop signal. By default, `kill` sends `SIGKILL` immediately, so the process gets no time to clean up.

- `-s, --signal` sends a different signal, such as `SIGINT`.

```bash
docker compose kill -s SIGINT
```

> See the [**docker compose kill**](https://docs.docker.com/reference/cli/docker/compose/kill/) reference for all options.

### **`ls` — List Compose projects** {#ls-列出所有-compose-專案}

| What it does | Lists running Compose projects on the current Docker host |
| --- | --- |
| Usage | `docker compose ls [OPTIONS]` |

```bash
docker compose ls
```

`ls` gives you a project-level view. Use `ps` to see individual service containers.

- `-a, --all` includes stopped projects.
- `-q, --quiet` prints only project names.
- `--filter` filters by project name, for example `--filter name=my-project`.

> See the [**docker compose ls**](https://docs.docker.com/reference/cli/docker/compose/ls/) reference for all options.

### **`pause` — Pause service containers** {#pause-暫停服務容器}

| What it does | Freezes the processes inside service containers and keeps the containers in place |
| --- | --- |
| Usage | `docker compose pause [SERVICE...]` |

```bash
docker compose pause
docker compose pause web
```

The paused processes stop using CPU while their memory and network state remain in place. Use `docker compose unpause` to resume them.

> See the [**docker compose pause**](https://docs.docker.com/reference/cli/docker/compose/pause/) reference for details.

### **`port` — Look up a service's published port** {#port-查詢服務的公開埠}

| What it does | Prints the host port mapped to a given port in a service container |
| --- | --- |
| Usage | `docker compose port [OPTIONS] SERVICE PRIVATE_PORT` |

```bash
# Find the host port mapped to port 80 in the web service
docker compose port web 80
```

- `--protocol` selects `tcp` (the default) or `udp`.
- `--index` selects a container if the service has multiple replicas.

> See the [**docker compose port**](https://docs.docker.com/reference/cli/docker/compose/port/) reference for all options.

### **`rm` — Remove stopped service containers** {#rm-刪除已停止的服務容器}

| What it does | Removes stopped service containers and leaves their volumes in place by default |
| --- | --- |
| Usage | `docker compose rm [OPTIONS] [SERVICE...]` |

```bash
docker compose rm
```

By default, `rm` removes only stopped containers and keeps their anonymous volumes. It also removes stopped one-off containers created by `docker compose run`.

- `-f, --force` skips the confirmation prompt.
- `-s, --stop` stops containers first if they're still running.
- `-v, --volumes` also deletes the containers' anonymous volumes.

:::caution
Removing a container also discards any data in its writable layer. That data is lost unless you've saved it somewhere outside the container.
:::

> See the [**docker compose rm**](https://docs.docker.com/reference/cli/docker/compose/rm/) reference for all options.

### **`start` — Start existing service containers** {#start-啟動已存在的服務容器}

| What it does | Starts service containers that have already been created |
| --- | --- |
| Usage | `docker compose start [SERVICE...]` |

```bash
docker compose start
docker compose start web
```

`start` works with existing containers. If you need Compose to create containers as well, use `up`. Pairing `stop` with `start` lets you bring an application down temporarily and bring it back using the same containers.

- `--wait` waits until services are running or, if a health check is configured, healthy.
- `--wait-timeout` sets how long to wait, in seconds.

> See the [**docker compose start**](https://docs.docker.com/reference/cli/docker/compose/start/) reference for all options.

### **`stats` — Monitor container resource use** {#stats-即時監控容器資源使用}

| What it does | Streams container resource statistics such as CPU, memory, and network usage |
| --- | --- |
| Usage | `docker compose stats [OPTIONS] [SERVICE]` |

```bash
docker compose stats
```

- `-a, --all` includes stopped containers in the output.
- `--no-stream` takes a single snapshot instead of continuously updating.
- `--format` customizes the output with a Go template.

> See the [**docker compose stats**](https://docs.docker.com/reference/cli/docker/compose/stats/) reference for all options.

### **`stop` — Stop service containers** {#stop-停止服務容器}

| What it does | Stops running service containers and keeps them available to start again |
| --- | --- |
| Usage | `docker compose stop [OPTIONS] [SERVICE...]` |

```bash
docker compose stop
docker compose stop web
```

`stop` keeps the containers and networks in place. You can run `docker compose start` to bring the containers back. Use `docker compose down` when you also want to remove the containers and networks.

- `-t, --timeout` sets how many seconds to wait for a graceful exit before forcibly stopping the container. The stop signal is normally `SIGTERM` and can be configured.

> See the [**docker compose stop**](https://docs.docker.com/reference/cli/docker/compose/stop/) reference for all options.

### **`top` — Show processes running inside containers** {#top-查看容器中的執行中進程}

| What it does | Lists the processes running inside each service container, much like `top` |
| --- | --- |
| Usage | `docker compose top [SERVICE...]` |

```bash
docker compose top
```

Example output:

```
example_foo_1
UID    PID     PPID    C    STIME    TTY    TIME        CMD
root   142353  142331  2    15:33    ?      00:00:00    ping localhost -c 5
```

> See the [**docker compose top**](https://docs.docker.com/reference/cli/docker/compose/top/) reference for details.

### **`unpause` — Resume paused service containers** {#unpause-恢復已暫停的服務容器}

| What it does | Resumes service containers suspended by `pause` |
| --- | --- |
| Usage | `docker compose unpause [SERVICE...]` |

```bash
docker compose unpause
docker compose unpause web
```

> See the [**docker compose unpause**](https://docs.docker.com/reference/cli/docker/compose/unpause/) reference for details.

## **Reference**

- [**docker compose**](https://docs.docker.com/reference/cli/docker/compose/)
