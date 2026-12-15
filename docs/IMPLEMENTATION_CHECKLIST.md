# SochIoT BMS Frontend — Screen Implementation Checklist

## Core Setup & Shared Validation
- [x] Standalone Vite 7 + React 19 + TypeScript 5.7 (strict) + Bootstrap 5 setup (`vite.config.ts`, `vitest.config.ts`, `tsconfig.json`, `Dockerfile`)
- [x] Standard `src/` feature-based directory architecture (`src/features/`, `src/components/`, `src/types/`, `src/hooks/`, `src/lib/`, `src/stores/`, `src/styles/`)
- [x] Route-level lazy code splitting (`React.lazy` + `Suspense`) & Rollup vendor chunking
- [x] Shared schemas, MCU constants, pin validator, safe math tester, and event decoder (`src/shared/`)
- [x] Centralized domain TypeScript models (`src/types/domain.ts`), typed API client (`src/lib/api.ts`), WebSocket telemetry hook (`src/hooks/useWebSocket.ts`), Zustand store (`src/stores/uiStore.ts`), AppShell navigation (`src/components/layout/AppShell.tsx`), and `NotFoundPage`

## Engineering & Fleet Screens (Screens 1–14 + MQTT Config)
- [x] Screen 1: Fleet Overview Dashboard (`/dashboard`) with live KPIs, server mode badge, bridge state, filters, Recharts distributions, Leaflet deployment map, activity, alarms & health
- [x] Screen 2: Cluster Onboarding & Settings (`/clusters`, `/clusters/:uuid/settings`) + Zod validation + Sticky Cluster Workspace Header + Pin Map Preview Drawer
- [x] Screen 3: Sub-Device Management (`/clusters/:uuid/devices`) with 3 onboarding cards, conditional protocol addressing, 3rd-party MQTT ACL creds & Test Payload Simulator
- [x] Screen 4: Device Template & Module Builder (`/templates`, `/templates/:id`) 3-panel layout + Zod validation + Bulk CSV/XLSX Import
- [x] Screen 5: Event Field Configuration Slide-Over Drawer (Boolean master override, IEEE-754 float lock, Bit Section split validator, Safe math tester, Command control & command profiles)
- [x] Screen 6: Local Rule Engine Builder (`/clusters/:uuid/rules`) with nested 1-level AND/OR groups, Hardware Model I/O tags, Modbus & RTC schedules
- [x] Screen 7: Device Health & Remote Command Console (`/clusters/:uuid/health`) with 35KB DRAM warning, SD stats, live command controls, command audit table
- [x] Screen 8: OTA Firmware Management (`/ota`) with `.bin` upload, SHA-256, multi-model compatibility, canary batch rollout, progress/retry
- [x] Screen 9: Raw Event Explorer & Bulk Dump Monitor (`/events`) with Decoded vs Raw JSON toggle, deep links, server pagination, CSV & genuine `.xlsx` binary export
- [x] Screen 10: Hardware Model & Pin Mapping Studio (`/hardware-models`, `/hardware-models/:id`) with Master Matrix, 6 Peripheral Bus Sub-Tabs, Linux Gateway Studio, Pin Validator, CSV/XLSX Import/Export, `hw_pinmap` JSON preview
- [x] Screen 11: Modbus RTU Communication (`/clusters/:uuid/comms/modbus-rtu`) + Serial framing + Slave registry + Live Bus Scanner & Frame Monitor Drawer
- [x] Screen 12: Modbus TCP Communication (`/clusters/:uuid/comms/modbus-tcp`) + Targets + TCP-to-RTU Bridge + Test Register Read + Socket Health
- [x] Screen 13: BACnet Communication (`/clusters/:uuid/comms/bacnet`) — BACnet/IP & MS/TP, BBMD, APDU, Who-Is/I-Am Discovery, Object Browser, COV/Poll, Priority 1–16
- [x] Screen 14: OPC UA Communication (`/clusters/:uuid/comms/opcua`) — Security Policies/Modes, X.509 Certs & Trust Store (no auto-trust), Node Browser, Subscriptions & Deadband, Quality Diagnostics
- [x] MQTT Config Registry (`/mqtt-config`) — Named MQTT credential profiles with edit & confirmation-guarded deletion
