# Addition and Docker Container

## Run the addition program

Open `index.html` in a browser, enter two numbers, and select **Add**.

## Run the website in a Docker container

Install Docker Desktop (or Docker Engine) and start it. From this folder, run:

```text
docker run --name addition-site -d -p 8080:80 -v "${PWD}:/usr/share/nginx/html:ro" nginx:alpine
```

Open `http://localhost:8080` in a browser. The official Nginx container serves the assignment files; no NVIDIA GPU is required. To stop and remove the container, run `docker rm -f addition-site`.
