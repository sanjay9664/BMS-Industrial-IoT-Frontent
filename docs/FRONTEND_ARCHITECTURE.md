# SochIoT BMS Platform — Frontend Architecture

## 1. Tech Stack & Folder Structure
- **Framework**: React 19 + Vite 7 + TypeScript 5.7 (strict mode) + React Router DOM 7
- **UI & Visualization**: Bootstrap 5, Bootstrap Icons, Lucide React, Inter & JetBrains Mono fonts, Recharts, Leaflet
- **Data & State**: TanStack Query v5, Zustand v5, React Hook Form + Zod, WebSockets (`/ws`)
- **Build Optimization**: Route-level `React.lazy` + `Suspense` code splitting and Vite `manualChunks` (`vendor-react`, `vendor-query`, `vendor-charts`, `vendor-maps`, `vendor-icons`)

```text
frontend/
├── docs/                          # PRD, Audit & Changelog, Architecture & Checklist
├── public/                        # Static assets, logo, favicon
├── src/
│   ├── __tests__/                 # Vitest + Testing Library UI & schema tests
│   ├── components/
│   │   ├── cluster/               # ClusterWorkspaceShell (sticky header & workspace tabs)
│   │   ├── common/                # Reusable primitives (PageHeader, StatCard, Modal, Drawer, DataTable, ProtocolTabs)
│   │   └── layout/                # AppShell, AppSidebar, AppHeader, ToastNotifications, NotFoundPage
│   ├── features/
│   │   ├── auth/                  # LoginPage (standalone vs live backend isolation)
│   │   ├── clusters/              # ClustersPage, Settings, Devices, Rules, Health & comms/ (RTU, TCP, BACnet, OPC UA)
│   │   ├── dashboard/             # DashboardPage & FleetDeploymentMap
│   │   ├── events/                # EventExplorerPage (Decoded vs Raw JSON + CSV/XLSX export)
│   │   ├── hardware-models/       # HardwareModelsPage, HardwareModelStudioPage, LinuxGatewayStudio
│   │   ├── mqtt/                  # MqttConfigPage & MqttConfigFields
│   │   ├── ota/                   # OtaFirmwarePage
│   │   └── templates/             # TemplatesPage & TemplateBuilderPage
│   ├── hooks/                     # WebSocket live telemetry hook
│   ├── lib/                       # Typed API client, standalone demoApi, zero-dep XLSX/CSV spreadsheet helper
│   ├── shared/                    # @sochiot/shared: Zod schemas, MCU definitions, pin validator, event decoder, safe math
│   ├── stores/                    # Zustand UI, auth & MQTT profile store
│   ├── styles/                    # Inter typography, Bootstrap 5 overrides, enterprise theme
│   ├── types/                     # Domain TypeScript interfaces (src/types/domain.ts)
│   ├── App.tsx                    # Lazy-loaded route table + 404 fallback
│   ├── Providers.tsx              # UiErrorBoundary + QueryClientProvider + AppShell
│   └── main.tsx                   # Vite entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

---

## 2. Frontend Route Structure (Dashboard + 6 Device & Assets Modules)

1. **Dashboard** (`/dashboard`) — Screen 1: Fleet Overview & Server Mode Dashboard
2. **Device & Assets** (Collapsible Sidebar Group):
   - **Clusters** (`/clusters`) — Cluster Registry Table + Zod-Validated `+ New Cluster` Drawer
     - **Cluster Workspace** (`/clusters/:uuid/*`) — Sticky Header (Name, hwId, HW Model badge -> Pin Map Preview Drawer, Location, Online/Offline, Config & Pin Map Version/Sync Pills, `Push Pin Map & Config Now`)
       - `Settings` (`/clusters/:uuid/settings`) — Screen 2: Cluster Onboarding & Settings
       - `Communications` (`/clusters/:uuid/comms/*`) — Conditional Sub-Tabs (locked when disabled in Settings):
         - `Modbus RTU` (`/clusters/:uuid/comms/modbus-rtu`) — Screen 11
         - `Modbus TCP` (`/clusters/:uuid/comms/modbus-tcp`) — Screen 12
         - `BACnet` (`/clusters/:uuid/comms/bacnet`) — Screen 13
         - `OPC UA` (`/clusters/:uuid/comms/opcua`) — Screen 14
       - `Sub-Devices` (`/clusters/:uuid/devices`) — Screen 3: Native, LAN/BMS & 3rd-Party MQTT Devices
       - `Local Rules` (`/clusters/:uuid/rules`) — Screen 6: Offline Rule Engine Builder
       - `Health & Control` (`/clusters/:uuid/health`) — Screen 7: Diagnostics, Live Commands & Audit
   - **Hardware Models** (`/hardware-models`, `/hardware-models/:id`) — Screen 10: Standalone Pin Mapping & Linux Gateway Studio
   - **Device Templates** (`/templates`, `/templates/:id`) — Screen 4: Template & Module Builder + Screen 5: Event Field Slide-Over Drawer
   - **OTA Firmware** (`/ota`) — Screen 8: Firmware Repository & Canary Rollouts
   - **Event Explorer** (`/events`) — Screen 9: Raw/Decoded Telemetry & Bulk Dump Monitor
   - **MQTT Config** (`/mqtt-config`) — Reusable Named MQTT Credential Profile Registry

---

## 3. Future Customer / Operator BMS Monitoring Extension (Modular Isolation)

The 14+ engineering & fleet screens remain strictly isolated from future customer-facing views (Site Overview, Building Overview, Floor/Area View, AC/AHU/Chiller/Pump/DG/Energy Meter Dashboards, Alarm Inbox, Energy Reports).

- Future customer routes should live under a dedicated feature directory (`src/features/customer/sites/...`) and consume `/api/v1/devices/:deviceUuid/events?decoded=true` and `/api/v1/devices/:deviceUuid/commands` endpoints without altering the engineering sidebar.
