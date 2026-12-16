# =============================================================================
# SochIoT Smart BMS Frontend — Production Multi-Stage Dockerfile
# Stage 1: Build optimized Vite bundle
# Stage 2: Serve static SPA + optional backend reverse proxy via Nginx Alpine
# =============================================================================

FROM node:22-alpine AS builder
WORKDIR /app

# Install dependencies deterministically
COPY package.json package-lock.json ./
RUN npm ci

# Copy application source & configs (filtered by .dockerignore)
COPY index.html tsconfig.json vite.config.ts vitest.config.ts ./
COPY public ./public
COPY src ./src

# Build-time Vite configuration (override via --build-arg when building)
ARG VITE_USE_BACKEND=true
ARG VITE_API_URL=/api/v1
ARG VITE_CONFIG_API_URL=/api/config/v1
ARG VITE_EVENT_API_URL=/api/events/v1
ARG VITE_WS_URL=/socket.io
ARG VITE_SERVER_MODE=LOCAL_ON_PREM_ONLINE

ENV VITE_USE_BACKEND=$VITE_USE_BACKEND \
    VITE_API_URL=$VITE_API_URL \
    VITE_CONFIG_API_URL=$VITE_CONFIG_API_URL \
    VITE_EVENT_API_URL=$VITE_EVENT_API_URL \
    VITE_WS_URL=$VITE_WS_URL \
    VITE_SERVER_MODE=$VITE_SERVER_MODE

RUN npm run typecheck && npm run build

# =============================================================================
# Production Runtime Stage (Nginx Alpine ~45MB)
# =============================================================================
FROM nginx:1.27.4-alpine AS runner

COPY --from=builder /app/dist /usr/share/nginx/html
COPY docker/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

# Optional runtime backend proxy target (e.g. http://host.docker.internal:8080 or http://nginx:8080)
ENV BACKEND_UPSTREAM=""

EXPOSE 80

HEALTHCHECK --interval=15s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/healthz >/dev/null 2>&1 || exit 1

ENTRYPOINT ["/entrypoint.sh"]
