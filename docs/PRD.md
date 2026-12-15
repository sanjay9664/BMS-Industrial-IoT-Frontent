# Product Requirements Document (PRD) — SochIoT Smart BMS & Industrial IoT Frontend Platform

**Product Name:** SochIoT Smart BMS Control Room (`@sochiot/frontend`)  
**Version:** 2.0.0  
**Status:** Active Engineering Release (Audited & Refactored Architecture)  
**Target Users:** BMS Commissioning Engineers, Field Technicians, System Administrators, Fleet Operators

---

## 1. Executive Summary & Vision

The **SochIoT Smart BMS Frontend** is the unified engineering control room and fleet commissioning portal for the SochIoT Independent BMS & Industrial IoT Platform. It enables engineering teams to provision physical **ESP32 CDI gateways** and **Linux-based / Virtual Local Server collectors**, bind PCB hardware pin maps (`hw_pinmap`), author protocol-agnostic device register/object templates, configure industrial fieldbus stacks (**Modbus RTU**, **Modbus TCP**, **BACnet/IP & MS/TP**, **OPC UA**, **On-Board/Expander I/O**, and **3rd-Party MQTT**), deploy offline edge rules, manage signed OTA firmware rollouts, and inspect raw vs. read-time decoded telemetry events.

The frontend operates seamlessly in two modes:
1. **Standalone Demo Mode (Default when `VITE_USE_BACKEND` is unset):** Backed by a deterministic, persistent `localStorage` simulation engine (`src/lib/demoApi.ts`) for offline demos, QA, and UI verification without requiring Docker/PostgreSQL/MongoDB.
2. **Live Backend Mode (`VITE_USE_BACKEND=true` or explicit `VITE_API_URL`):** Connects over REST (`/api/v1`) and WebSockets (`/ws`) to the SochIoT backend gateway / Config Engine / Device Event Engine.

---

## 2. User Personas & Access Control (RBAC)

| Role | Primary Responsibilities | Key Workflows |
|---|---|---|
| **ADMIN** | Full tenant, gateway, security, OTA, and MQTT profile administration | Approve pending clusters, trust OPC UA server certificates, launch fleet OTA rollouts, manage MQTT broker profiles |
| **ENGINEER** | Hardware pin-mapping, template authoring, protocol bus setup, local edge rules | Design PCB pin maps, build Modbus/BACnet/OPC UA templates, validate bitfields/math expressions, run bus scans |
| **OPERATOR** | Daily fleet monitoring, remote diagnostics, command dispatch, event export | Monitor dashboard KPIs & map, inspect health telemetry, issue `WRITE_FIELD` commands, export CSV/XLSX logs |
| **VIEWER** | Read-only fleet & telemetry inspection | View Fleet Overview, read-only Pin Map Preview Drawer, inspect Raw/Decoded Event Explorer |

---

## 3. Information Architecture & Navigation

The portal uses a persistent left sidebar (`AppSidebar`) and top operational header (`AppHeader`):

### 3.1 Top-Level Navigation
1. **Dashboard** (`/dashboard`) — Fleet Overview, Server/Bridge Status, Filters, KPIs, Charts & Deployment Map
2. **Device & Assets** (Collapsible Navigation Group):
   - **Clusters** (`/clusters`) — Gateway Registry + Onboarding Drawer + Cluster Workspace (`/clusters/:uuid/*`)
   - **Hardware Models** (`/hardware-models`, `/hardware-models/:id`) — PCB Pin Mapping & Linux Gateway Studio
   - **Device Templates** (`/templates`, `/templates/:id`) — Reusable Equipment Blueprints & Event Field Configuration
   - **OTA Firmware** (`/ota`) — Signed `.bin` Repository & Canary Batch Rollout Campaigns
   - **Event Explorer** (`/events`) — Raw MongoDB Packet & Read-Time Decoded Telemetry Inspector + CSV/XLSX Export
   - **MQTT Config** (`/mqtt-config`) — Reusable Named MQTT Credential Profiles

### 3.2 Cluster Workspace (`/clusters/:uuid/*`)
Every cluster opens into a sticky workspace header (`ClusterWorkspaceShell`) displaying:
- Cluster name, online/offline/pending status badge, Virtual Local Server indicator
- Hardware ID (`hwId`), assigned Site/Location, clickable Hardware Model pill (opens read-only **Pin Map Preview Drawer**)
- Dual sync indicators: **Config Sync (`vN`)** and **Pin Map Sync (`vN`)**
- Immediate **`Push Pin Map & Config Now`** action

Workspace tabs:
1. **Settings** (`/clusters/:uuid/settings`)
2. **Communications** (`/clusters/:uuid/comms/*` — conditionally shown when an industrial fieldbus is enabled; locks inactive protocols via `ProtocolTabs`)
3. **Sub-Devices** (`/clusters/:uuid/devices`)
4. **Local Rules** (`/clusters/:uuid/rules`)
5. **Health & Control** (`/clusters/:uuid/health`)

---

## 4. Functional Requirements by Screen

### 4.1 Authentication (`LoginPage`)
- Email + password validation with inline alerts, password visibility toggle, and "Remember Me" email persistence (`localStorage`).
- **Security Isolation:** Demo credential autofill (`admin@sochiot.com`) is rendered **only** in Standalone Demo Mode (`isStandaloneMode() === true`) and strictly hidden in Live Backend Mode.
- Automatic `401 Unauthorized` event handling (`sochiot:unauthorized`) clears stale JWT tokens and returns the user to sign-in.

### 4.2 Screen 1 — Fleet Overview Dashboard (`/dashboard`)
- **Server & Collector Telemetry Pills:** Server mode (`CLOUD_HOSTED` / `LOCAL_ON_PREM_*`), EMQX bridge state, active MQTT connections, active protocol collectors, last refresh timestamp.
- **6-Axis Horizontal Fleet Filter Panel:** Filter by Tenant, Location, Hardware Model, Active Protocol, Cluster Status, and Sync State.
- **7 Operational KPI Cards:** Total Clusters, Online Clusters, Offline Clusters, Total Devices, Pending Resync, Active Alarms, SD Backfill Queue.
- **Visualizations:** Gateway Online/Offline Donut Chart (`Recharts`), Device Distribution by Protocol Bar Chart (`Recharts`), Interactive **Fleet Deployment Map** (`Leaflet` with Esri Street, Satellite, OpenStreetMap, and Offline Grid fallback).
- **Operational Summary Tables:** Recent Gateway Activity, Pending Synchronization (config & pinmap version diffs), Recent Alarms, and Latest Device Health Summary (flagging `Internal DRAM < 35 KB`).

### 4.3 Screen 2 — Cluster Registry & Settings (`/clusters`, `/clusters/:uuid/settings`)
- **Cluster Registry Table:** Searchable/sortable `DataTable` with Wi-Fi SSID/masked password reveal, 4G APN, Ethernet mode, protocol chips, sync badges, Force Resync, and Restart confirmation modal.
- **New Cluster Onboarding Drawer:** Validated via `createClusterSchema` (Zod) enforcing 6–32 char `hwId`, UUID hardware model binding, location selection, network mode (`ETHERNET`, `WIFI`, `4G_LTE`), active protocol selection, intervals, and advanced MQTT topic overrides.
- **Cluster Settings Page:** Edit identity, hardware model (with pin-map resync warning), location, network credentials, single primary communication protocol + On-Board I/O toggle, polling/health intervals, scheduled daily restart (`HH:MM`), primary MQTT topic configuration (`event`, `bulk`, `health`, `status` with `ACTIVE`/`INACTIVE` toggles), and multi-broker Third-Party MQTT targets.

### 4.4 Screen 3 — Sub-Device Onboarding (`/clusters/:uuid/devices`)
- **Three Onboarding Modes:**
  1. **Native (ESP32 Bus):** Modbus RTU (`RS485_1`, Slave ID) or On-Board I/O (`hwId`).
  2. **LAN / BMS:** Modbus TCP (Target IP/Port/Unit ID), BACnet (Device Instance/IP), or OPC UA (Endpoint/Node Prefix).
  3. **3rd-Party MQTT:** Custom Device ID, payload format (`JSON` / `HEX` / `CSV`), reusable MQTT profile selection, topic status toggles, JSONPath/field mappings, one-time ACL password issuance modal, and live **Test Payload Simulator**.

### 4.5 Screens 4 & 5 — Device Template & Event Field Builder (`/templates`, `/templates/:id`)
- **Template Library:** Create (Zod-validated via `createTemplateSchema`), search, open builder, or delete templates.
- **3-Panel Template Builder:**
  - Template metadata & linked device resync flag
  - Module selector (`modNumber`, `TELEMETRY` / `COMMAND`, poll & MQTT publish intervals)
  - Field register/tag table + **Bulk Excel (`.xlsx`) / CSV Import**
- **Event Field Slide-Over Drawer (Screen 5):**
  - Addressing (`FC1`–`FC16`, `AI`/`AV`/`BI`/`BV`, `NS`, `DIRECT_GPIO`, `PCF_CH`, `ADS_CH`) & `snake_case` `fieldName` validation
  - Data encoding: Boolean master override, Byte size (`1|2|4|8`), IEEE-754 float lock, Signedness, Endianness (`ABCD`, `DCBA`, `BADC`, `CDAB`)
  - **Bit Section Split Validator** (`validateBitSections`): ensures zero overlapping bit ranges and bounds within `byteSize * 8`
  - **Safe Custom Math Tester** (`safeEvaluateExpression` / `validateMathExpression`): zero-`eval` recursive-descent parser supporting `x`, arithmetic operators, and whitelisted math functions (`abs`, `round`, `floor`, `ceil`, `min`, `max`, `sqrt`, `pow`)
  - **Command Control & Profiles:** `TOGGLE`, `ENUM`, `RANGE`, BACnet priority (1–16) & relinquish, confirmation prompt flag, and `TEXT` / `MIXED_TEXT` (`ON`/`OFF`/`AUTO`/`MANUAL`) command profile blocks.

### 4.6 Screen 6 — Offline Local Rule Engine (`/clusters/:uuid/rules`)
- Build edge rules executed directly on the ESP32 gateway when offline:
  - Top-level `AND`/`OR` combinator + 1-level nested condition groups
  - Condition sources dynamically populated from the Cluster's Hardware Model I/O tags (`INPUT_*`, `AI_*`), Modbus register references `(slave)register`, and RTC `DATE_TIME` schedules (day-of-week + time)
  - Consequences: Hardware `OUTPUT_*`, Modbus register write, or priority `EMIT_EVENT`

### 4.7 Screen 7 — Device Health & Remote Command Console (`/clusters/:uuid/health`)
- **Health Cards:** Memory (with `Internal DRAM < 35 KB` critical badge), SD Card storage & backfill queue, Signal RSSI / Uptime, Firmware & Applied Pin Map version.
- **Remote Actions:** Update scheduled restart time, update MQTT topics, Force Pin Map & Module Resync, Trigger SD Bulk Sync, Immediate Gateway Restart (with confirmation modal).
- **Live Controls & Telemetry History:** Interactive command dispatch for writable template fields (`WRITE_FIELD`) + real-time Recharts history + **Command Audit Table** (`QUEUED` -> `SENT` -> `ACKED` / `TIMEOUT` with latency ms).

### 4.8 Screen 8 — OTA Firmware Management (`/ota`)
- **Firmware Repository:** Upload `.bin` image, target MCU arch (`ESP32-D0WD`, `ESP32-S3`), multi-model compatibility tags, release notes, and server-side SHA-256 verification.
- **Canary Rollout Campaigns:** Filter target clusters by location/model, configure canary batch size, monitor live rollout progress bars/statuses (`PENDING`, `DOWNLOADING`, `INSTALLED`, `ROLLED_BACK`, `FAILED`), and trigger per-cluster retries.

### 4.9 Screen 9 — Raw Event Explorer & Bulk Dump Monitor (`/events`)
- Filter by Cluster, Device, Module #, Event Source (`LIVE`, `SD_BULK`, `THIRD_PARTY`, `MODBUS_TCP`, `BACNET`, `OPC_UA`), and Date/Time range (`From` / `To`).
- Toggle between **Decoded Table View** (read-time template decoding) and **Raw MongoDB JSON View** (expandable packet inspection with copyable JSON).
- Server-side pagination (`50` per page) and **CSV / real `.xlsx` binary export** (`buildXlsxBytes` in standalone mode, backend stream in live mode).

### 4.10 Screen 10 — Hardware Model & Pin Mapping Studio (`/hardware-models`, `/hardware-models/:id`)
- Create (Zod-validated via `createHardwareModelSchema`), clone, or delete PCB / Gateway Hardware Models.
- **MCU Mode (`ESP32-*`):**
  - Master GPIO Matrix + 6 peripheral sub-tabs: Direct GPIO (`DI`/`DO`/`ADC`), I2C Bus (`100kHz`/`400kHz`), PCF8574/8575 Expanders, ADS1115/1015 ADCs, RS485/UART (`UART0`–`UART2` + DE/RE polarity), SPI (`Eth`/`SD`).
  - Live **Pin Validator** (`validateHardwarePinMap`) detecting GPIO conflicts, flash-pin hazards (GPIO 6–11), input-only output violations (GPIO 34–39), and strapping-pin advisories.
  - `.xlsx` / `.csv` pin-map import/export and canonical `hw_pinmap` JSON preview.
- **Appliance Mode (`Linux-Based Industrial IoT Gateway`):**
  - Renders `LinuxGatewayStudio` for fixed industrial ports (RS-485, 4G LTE, Ethernet/Wi-Fi, power/temp), OpenWrt edge scripting, and multi-cloud/OpenVPN/TLS 1.3 security.

### 4.11 Screens 11–14 — Industrial Protocol Communication Studios (`/clusters/:uuid/comms/*`)
- **Screen 11 (`modbus-rtu`):** Hardware UART port binding, baud/parity/stop-bits framing, coalescing, and Live Bus Scanner Drawer.
- **Screen 12 (`modbus-tcp`):** Target PLC/meter registry, TCP-to-RTU Bridge CIDR allowlist, and Test Register Read diagnostics.
- **Screen 13 (`bacnet`):** BACnet/IP & MS/TP transport settings, BBMD, APDU timeouts, Who-Is/I-Am Discovery, Object Browser, and one-click mapping into Device Templates.
- **Screen 14 (`opcua`):** Security policies/modes, explicit X.509 Server Certificate trust workflow (zero auto-trust), Node Browser, Subscriptions/Deadband, and Quality Status Code diagnostics.

### 4.12 MQTT Config Registry (`/mqtt-config`)
- Create, edit, and safely delete (with confirmation modal) named MQTT credential profiles stored locally and selectable across Cluster Settings and 3rd-Party MQTT Device onboarding without exposing duplicate broker selections.

---

## 5. Non-Functional Requirements

| Category | Requirement |
|---|---|
| **Performance** | Route-level lazy code splitting (`React.lazy` + `Suspense`) + vendor chunking (`vendor-react`, `vendor-query`, `vendor-charts`, `vendor-maps`, `vendor-icons`) keeping initial entry chunk lightweight. |
| **Type Safety** | Strict TypeScript (`strict: true`, `tsc --noEmit` passing cleanly) with centralized domain models (`src/types/domain.ts`) and shared `@sochiot/shared` Zod contracts. |
| **Security** | Zero `eval()`/`Function()` in custom math expressions (`safeMath.ts`); password masking in tables & DataTable search; no exposed demo credentials in live backend mode; explicit OPC UA certificate trust; accessible `Escape`-dismissible dialogs. |
| **Real-Time** | Auto-reconnecting WebSocket client (`useRealtimeWebSocket`) invalidating TanStack Query caches on `CLUSTER_STATUS`, `HEALTH_UPDATE`, `COMMAND_ACK`, `OTA_PROGRESS`, and `ALARM`. |
| **Resilience** | Top-level `UiErrorBoundary` with cache recovery, clear loading skeletons, retryable `ErrorState` banners, and dedicated `NotFoundPage` for unknown routes. |
| **Customer Isolation** | Engineering & fleet screens remain strictly decoupled from future customer/operator building dashboards (`/sites/...`), which will consume decoded event and command APIs cleanly. |
