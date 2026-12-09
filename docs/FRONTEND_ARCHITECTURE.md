# SochIoT BMS Platform — Frontend Architecture

## 1. Tech Stack & Folder Structure
- **Framework**: React 19 + Vite + TypeScript + React Router DOM
- **UI & Visualization**: Bootstrap 5, Bootstrap Icons, Lucide React, Inter font, Recharts, Leaflet
- **Data & State**: TanStack Query, Zustand, React Hook Form + Zod, WebSockets (`/ws`)

```text
frontend/
├── app/                       # 6 top-level routes + Cluster Workspace nested routes
├── components/                # Reusable enterprise UI library (AppShell, Primitives, etc.)
├── docs/                      # Frontend architecture & screen implementation checklist
├── hooks/                     # TanStack Query + WebSocket live telemetry hooks
├── lib/                       # API client and frontend helpers
├── public/                    # Static assets, logo, favicon
├── src/
│   ├── shared/                # Shared Zod schemas, constants, pin validator, event decoder, safe math
│   └── __tests__/             # Vitest + Testing Library UI & schema tests
├── stores/                    # Zustand UI & WebSocket state stores
└── styles/                    # Inter typography, Bootstrap 5 overrides, enterprise theme
```

---

## 2. Frontend Route Structure (Strictly 6 Top-Level Sidebar Entries)

1. **Dashboard** (`/dashboard`) — Screen 1: Fleet Overview & Server Mode Dashboard
2. **Clusters** (`/clusters`) — Cluster Registry Table + `+ New Cluster` Wizard
   - **Cluster Workspace** (`/clusters/:uuid/*`) — Sticky Header (Name, hwId, HW Model badge -> Pin Map Preview Drawer, Location, Online/Offline, Config & Pin Map Version/Sync Pills, `Push Pin Map & Config Now`)
     - `Settings` (`/clusters/:uuid/settings`) — Screen 2: Cluster Onboarding & Settings
     - `Communications` (`/clusters/:uuid/comms/*`) — Conditional Sub-Tabs (only shown when enabled in Settings):
       - `Modbus RTU` (`/clusters/:uuid/comms/modbus-rtu`) — Screen 11
       - `Modbus TCP` (`/clusters/:uuid/comms/modbus-tcp`) — Screen 12
       - `BACnet` (`/clusters/:uuid/comms/bacnet`) — Screen 13
       - `OPC UA` (`/clusters/:uuid/comms/opcua`) — Screen 14
     - `Sub-Devices` (`/clusters/:uuid/devices`) — Screen 3: Native, LAN/BMS & 3rd-Party MQTT Devices
     - `Local Rules` (`/clusters/:uuid/rules`) — Screen 6: Offline Rule Engine Builder
     - `Health & Control` (`/clusters/:uuid/health`) — Screen 7: Diagnostics, Live Commands & Audit
3. **Hardware Models** (`/hardware-models`, `/hardware-models/:id`) — Screen 10: Standalone Pin Mapping Studio
4. **Device Templates** (`/templates`, `/templates/:id`) — Screen 4: Template & Module Builder + Screen 5: Event Field Slide-Over Drawer
5. **OTA Firmware** (`/ota`) — Screen 8: Firmware Repository & Canary Rollouts
6. **Event Explorer** (`/events`) — Screen 9: Raw/Decoded Telemetry & Bulk Dump Monitor

---

## 3. Future Customer / Operator BMS Monitoring Extension (Modular Isolation)

In accordance with Section 27, the 14 engineering & fleet screens are kept strictly isolated from future customer-facing views (Site Overview, Building Overview, Floor/Area View, AC/AHU/Chiller/Pump/DG/Energy Meter Dashboards, Alarm Inbox, Energy Reports).

- Future customer routes should live under a dedicated route group (`app/(customer)/sites/...`) and consume `/api/v1/devices/:deviceUuid/events?decoded=true` and `/api/v1/devices/:deviceUuid/commands` endpoints without altering the 6-entry engineering sidebar.
