---
title: Accessing a Vite and React App Running in Docker
sidebar_label: "[Troubleshooting] Accessing Vite from Outside Docker"
description: How I configured vite.config.js and a Dockerfile so I could reach the Vite dev server in a container using the host machine's IP address.
last_update:
  date: 2023-05-30
keywords:
  - Vite
  - React
  - Docker
tags:
  - Vite
---

## **The problem** {#問題}

I recently built a frontend-only React app with Vite. I wanted to run it in an isolated environment wherever I worked on it, so I put it in a Docker container. The container started, but I couldn't open the app in my browser. Here's the Dockerfile and the commands I ran.

- Dockerfile

```
FROM node:alpine
WORKDIR /usr/src/app
COPY . /usr/src/app/
RUN yarn install
EXPOSE 5173
CMD ["yarn", "dev"]
```

- Build command

```bash
docker build -t react-flow .
```

- Run command

```bash
docker run -dp 8080:5173 react-flow
```

![Browser unable to connect to the app](https://res.cloudinary.com/djtoo8orh/image/upload/v1685419015/Docusaurus%20Blog/Vite/React%20Project%20-%20Docker%20problem/docker-can_t-connect_qambiu.png)

![Vite startup output in the Docker logs](https://res.cloudinary.com/djtoo8orh/image/upload/v1685419015/Docusaurus%20Blog/Vite/React%20Project%20-%20Docker%20problem/docker-log_p3ste2.png)

<br/>

## **The cause** {#原因}

The two screenshots give a clue. The server was running inside Docker, but it wasn't accepting connections from outside the container. By default, Vite's dev server binds to `localhost`, so it only accepts connections from the local environment. To reach the server from a browser on another device, I needed it to listen on all addresses.

<br/>

## **The fix** {#解決方法}

I added these `server` options to `vite.config.js` and kept the container port at `5173`:

```js
// vite.config.js
export default defineConfig({
	...
  server: {
    host: true, // needed for the Docker Container port mapping to work
    strictPort: true,
    port: 5173, // Match the container port in Docker's mapping
  },
});
```

`host: true` makes Vite listen on all interfaces inside the container. With `strictPort: true`, Vite exits if `5173` is taken instead of switching to a port Docker hasn't published. Rebuild the image, remove the old container, and start a new one with the command above.

In `-p 8080:5173`, `8080` is the host port and `5173` is where Vite listens inside the container. Open `http://localhost:8080` on the host, or use the host machine's IP address with `:8080` from another device on the same network.

## **Reference** {#reference}

- **[Step By Step Guide To Dockerize React App Created Using Vite](https://javascript.plainenglish.io/step-by-step-guide-to-dockerize-react-app-created-using-vite-90772423f7fb)**
- **[Config - Server Options](https://vitejs.dev/config/server-options.html#server-port) (Vite)**
