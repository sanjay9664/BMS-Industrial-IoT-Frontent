# BMS-Industrial-IoT-Frontent

Enterprise frontend for the **SochIoT Independent BMS & Industrial IoT Platform v2.0**.

## Tech Stack
- **UI**: React 19, Vite, TypeScript, React Router DOM, Bootstrap 5, Bootstrap Icons, Lucide React, Inter font
- **State & Data**: TanStack Query, Zustand, React Hook Form, Zod, Recharts, Leaflet, WebSockets
- **Strictly 6 Top-Level Sidebar Entries**: Dashboard (`/dashboard`), Clusters (`/clusters`), Hardware Models (`/hardware-models`), Device Templates (`/templates`), OTA Firmware (`/ota`), Event Explorer (`/events`) — with Cluster Workspace tabs & Slide-Over Drawers covering all 14 PRD screens.

## Quick Start (Development)
1. Optional: copy `.env.example` to `.env` if you need custom `VITE_API_URL` or `VITE_WS_URL` (by default Vite proxies `/api`, `/healthz`, `/ota-files`, and `/ws` to `http://127.0.0.1:4000`).
2. Install dependencies and run the dev server:
   ```bash
   npm install
   npm run dev
   ```
3. Run tests and production build:
   ```bash
   npm test
   npm run build
   ```
4. Open `http://localhost:3000` (development seed login: `admin@sochiot.com` / `SochIoT@2026!`).

## Documentation
- [Frontend Architecture](docs/FRONTEND_ARCHITECTURE.md)
- [Screen Implementation Checklist](docs/IMPLEMENTATION_CHECKLIST.md)
