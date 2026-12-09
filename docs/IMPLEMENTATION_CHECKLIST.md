# SochIoT BMS Frontend — Screen Implementation Checklist

## Core Setup & Shared Validation
- [x] Standalone Vite + React + TypeScript + Bootstrap 5 setup (`vite.config.ts`, `vitest.config.ts`, `tsconfig.json`, `Dockerfile`)
- [x] Shared schemas, MCU constants, pin validator, safe math tester, and event decoder (`src/shared/`)
- [x] Typed API client (`lib/api.ts`), WebSocket telemetry hook (`hooks/useWebSocket.ts`), Zustand stores (`stores/`), and AppShell navigation (`components/layout/AppShell.tsx`)

## Engineering & Fleet Screens (Screens 1–14)
- [x] Screen 1: Fleet Overview Dashboard (`/dashboard`) with live KPIs, server mode badge, bridge state, filters, Recharts distributions, activity, alarms & health
- [x] Screen 2: Cluster Onboarding & Settings (`/clusters`, `/clusters/:uuid/settings`) + Sticky Cluster Workspace Header + Pin Map Preview Drawer
- [x] Screen 3: Sub-Device Management (`/clusters/:uuid/devices`) with 3 onboarding cards, conditional protocol addressing, 3rd-party MQTT ACL creds & Test Payload Simulator
- [x] Screen 4: Device Template & Module Builder (`/templates`, `/templates/:id`) 3-panel layout + Bulk CSV Import
- [x] Screen 5: Event Field Configuration Slide-Over Drawer (6 groups, Boolean master override, IEEE-754 float lock, Bit Section split validator, Safe math tester, Command control)
- [x] Screen 6: Local Rule Engine Builder (`/clusters/:uuid/rules`) with nested 1-level AND/OR groups, Hardware Model I/O tags, Modbus & RTC schedules
- [x] Screen 7: Device Health & Remote Command Console (`/clusters/:uuid/health`) with 35KB DRAM warning, SD stats, live command controls, command audit table
- [x] Screen 8: OTA Firmware Management (`/ota`) with `.bin` upload, SHA-256, multi-model compatibility, canary batch rollout, progress/retry
- [x] Screen 9: Raw Event Explorer & Bulk Dump Monitor (`/events`) with Decoded vs Raw JSON toggle, deep links, server pagination, CSV/XLSX export
- [x] Screen 10: Hardware Model & Pin Mapping Studio (`/hardware-models`, `/hardware-models/:id`) with Master Matrix, 6 Peripheral Bus Sub-Tabs, Pin Validator, CSV Import/Export, `hw_pinmap` JSON preview
- [x] Screen 11: Modbus RTU Communication (`/clusters/:uuid/comms/modbus-rtu`) + Serial framing + Slave registry + Live Bus Scanner & Frame Monitor Drawer
- [x] Screen 12: Modbus TCP Communication (`/clusters/:uuid/comms/modbus-tcp`) + Targets + TCP-to-RTU Bridge + Test Register Read + Socket Health
- [x] Screen 13: BACnet Communication (`/clusters/:uuid/comms/bacnet`) — BACnet/IP & MS/TP, BBMD, APDU, Who-Is/I-Am Discovery, Object Browser, COV/Poll, Priority 1–16
- [x] Screen 14: OPC UA Communication (`/clusters/:uuid/comms/opcua`) — Security Policies/Modes, X.509 Certs & Trust Store (no auto-trust), Node Browser, Subscriptions & Deadband, Quality Diagnostics
