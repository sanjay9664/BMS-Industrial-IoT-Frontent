# SochIoT BMS Frontend — Production Docker & Docker Hub Guide

## 1. Architecture Overview (Multi-Stage Build)
- **Builder Stage (`node:22-alpine`)**: Installs dependencies deterministically with `npm ci`, runs strict `npm run typecheck`, and compiles the optimized Vite production bundle (`dist/`).
- **Runtime Stage (`nginx:1.27.4-alpine`)**: Serves static assets (`77.1 MB` total image size) with:
  - React Router SPA fallback (`try_files $uri $uri/ /index.html`)
  - Gzip compression & immutable asset caching (`/assets/*`)
  - Container healthcheck endpoint (`/healthz` -> `200 ok`)
  - Optional dynamic backend reverse proxy via `BACKEND_UPSTREAM` (`/api/`, `/socket.io/`, `/nginx-health`, `/swagger`)

## 2. Files Added / Updated
- `frontend/Dockerfile` — Multi-stage production build with `VITE_*` build arguments
- `frontend/.dockerignore` — Keeps `node_modules/`, `dist/`, `.git/`, and `.env` out of Docker build context (`1.54 MB`)
- `frontend/docker/entrypoint.sh` — Configures Nginx SPA + optional `BACKEND_UPSTREAM` proxy at container boot
- `frontend/docker-compose.yml` — Standalone frontend deployment on port `3000`

## 3. Build Image Locally
```powershell
cd frontend
docker build -t sochiot-frontend:v2.0.0 -t sochiot-frontend:latest .
```

Optional standalone demo image (no backend required):
```powershell
docker build --build-arg VITE_USE_BACKEND=false -t sochiot-frontend:demo .
```

## 4. Run Locally with Docker Compose (Frontend Only)
```powershell
cd frontend
docker compose up -d
```
Open `http://localhost:3000`.

Or run directly with `docker run`:
```powershell
docker run -d -p 3000:80 --name sochiot-frontend `
  --add-host=host.docker.internal:host-gateway `
  -e BACKEND_UPSTREAM=http://host.docker.internal:8080 `
  sochiot-frontend:v2.0.0
```

## 5. Push Image to Docker Hub (`docker push`)
Replace `<dockerhub-username>` with your Docker Hub username (e.g. `raj967`):

```powershell
# 1. Login to Docker Hub
docker login

# 2. Tag local image with your Docker Hub repository
docker tag sochiot-frontend:v2.0.0 <dockerhub-username>/sochiot-frontend:v2.0.0
docker tag sochiot-frontend:v2.0.0 <dockerhub-username>/sochiot-frontend:latest

# 3. Push versioned and latest tags
docker push <dockerhub-username>/sochiot-frontend:v2.0.0
docker push <dockerhub-username>/sochiot-frontend:latest
```

## 6. Pull & Run on Any Server
```bash
docker pull <dockerhub-username>/sochiot-frontend:v2.0.0
docker run -d -p 3000:80 --name sochiot-frontend \
  -e BACKEND_UPSTREAM=http://<backend-host>:8080 \
  <dockerhub-username>/sochiot-frontend:v2.0.0
```
