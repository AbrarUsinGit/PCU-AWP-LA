# Addition

## Run
Open index.html and enter two values.

Docker steps: Install/start Docker Desktop or Docker Engine. In this folder run `docker run --rm -p 8080:80 -v "${PWD}:/usr/share/nginx/html:ro" nginx:alpine`, then visit http://localhost:8080. Ctrl+C stops it. NVIDIA GPU support is unnecessary here; for GPU computing install the NVIDIA driver and Container Toolkit, then test with `docker run --rm --gpus all nvidia/cuda:12.4.1-base-ubuntu22.04 nvidia-smi` using a compatible CUDA image.
