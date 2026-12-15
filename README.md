# SochIoT Smart BMS — Industrial IoT Frontend

Enterprise frontend for the **SochIoT Independent BMS & Industrial IoT Platform v2.0**.

## Tech Stack
- **UI**: React 19, Vite 7, TypeScript 5.7, React Router DOM 7, Bootstrap 5, Bootstrap Icons, Lucide React, Inter & JetBrains Mono
- **State & Data**: TanStack Query v5, Zustand v5, React Hook Form + Zod, Recharts, Leaflet, WebSockets
- **Navigation**: Dashboard (`/dashboard`) + Device & Assets group: Clusters (`/clusters`), Hardware Models (`/hardware-models`), Device Templates (`/templates`), OTA Firmware (`/ota`), Event Explorer (`/events`), MQTT Config (`/mqtt-config`) — covering all 14+ engineering screens & Cluster Workspace tabs.

## Quick Start (Development)
1. Optional: copy `.env.example` to `.env` if you need custom `VITE_API_URL`, `VITE_WS_URL`, or `VITE_USE_BACKEND=true` (by default Vite proxies `/api`, `/healthz`, `/ota-files`, and `/ws` to `http://127.0.0.1:4000`, and runs in Standalone Demo Mode unless `VITE_USE_BACKEND=true` or an HTTP `VITE_API_URL` is provided).
2. Install dependencies and run the dev server:
   ```bash
   npm install
   npm run dev
   ```
3. Run typecheck, tests, and production build:
   ```bash
   npm run verify
   ```
4. Open `http://localhost:3000` (standalone demo login: `admin@sochiot.com` / `SochIoT@2026!`).

## Documentation
- [Product Requirements Document (PRD)](docs/PRD.md)
- [Frontend Audit Report & Changelog](docs/AUDIT_AND_CHANGELOG.md)
- [Frontend Architecture](docs/FRONTEND_ARCHITECTURE.md)
- [Screen Implementation Checklist](docs/IMPLEMENTATION_CHECKLIST.md)
