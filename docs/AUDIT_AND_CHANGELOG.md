# Frontend Audit Report & Professional Refactor Changelog

**Project:** SochIoT Smart BMS Frontend (`@sochiot/frontend` v2.0.0)  
**Audit Scope:** Entire `frontend/` workspace (folder architecture, TypeScript configuration, Vite build, routing, state management, components, security, exports, tests, and documentation)

---

## 1. Executive Audit Summary (Issues Found Before Refactor)

| # | Area | Finding | Severity | Resolution Applied |
|---|---|---|---|---|
| 1 | **Folder Architecture** | Hybrid Next.js + Vite layout: source files lived outside `src/` in Next.js-style root folders (`app/`, `components/`, `hooks/`, `lib/`, `stores/`, `styles/`) with bracketed names (`[uuid]`, `[id]`) despite running Vite + React Router. | **High** | Consolidated 100% of application source into standard `src/` feature-based architecture (`src/features/`, `src/components/`, `src/types/`, `src/hooks/`, `src/lib/`, `src/stores/`, `src/styles/`, `src/shared/`). Removed obsolete root folders. |
| 2 | **Bundle Size & Code Splitting** | `src/App.tsx` eagerly imported all 17 pages, Recharts, and Leaflet into a single **1,219.47 kB** JS bundle (`dist/assets/index-*.js`), triggering Vite's >500 kB chunk warning. | **High** | Implemented `React.lazy()` + `Suspense` route splitting across all pages and added `manualChunks` in `vite.config.ts` (`vendor-react`, `vendor-query`, `vendor-charts`, `vendor-maps`, `vendor-icons`). |
| 3 | **Event Explorer `.xlsx` Export Bug** | `EventExplorerPage` in standalone mode wrote raw CSV text into a `.xlsx` file download (`new Blob([csv], { type: 'text/csv' })` with `sochiot-events.xlsx`), causing Excel file corruption warnings. | **High** | Wired `downloadXlsxWorkbook()` from `src/lib/spreadsheet.ts` so standalone `.xlsx` exports generate genuine valid OpenXML `.xlsx` binary workbooks. |
| 4 | **Auth Security Hygiene** | `LoginPage` pre-filled `admin@sochiot.com` / `SochIoT@2026!` and rendered a public default-credentials autofill button unconditionally, even when connected to a live production backend. | **High** | Gated default credential pre-fill and the demo credentials helper strictly behind `isStandaloneMode()`. Live backend mode starts clean with no hardcoded credentials shown. |
| 5 | **Type Safety (`any` & Untyped API)** | `apiFetch<T = any>` defaulted to `any`, hiding 250+ untyped API usages across pages and offering no centralized domain model definitions. | **Medium** | Changed `apiFetch<T = unknown>`, created `src/types/domain.ts` with strict domain interfaces (`ClusterRecord`, `HardwareModelSummary`, `DeviceTemplateRecord`, `DashboardOverviewResponse`, etc.), and typed queries/mutations across all feature pages. |
| 6 | **Unused Zod Schemas in UI Forms** | `@sochiot/shared` defined `createClusterSchema`, `createHardwareModelSchema`, and `createTemplateSchema`, but UI create modals/drawers bypassed them. | **Medium** | Wired Zod `.safeParse()` validation with inline error banners into `ClustersPage`, `HardwareModelsPage`, and `TemplatesPage` create flows. |
| 7 | **DataTable Search & Pagination Bugs** | `DataTable` searched `JSON.stringify(row)` (including sensitive `wifiPassword` fields) and didn't clamp `page` in an effect when filtered data shrank. | **Medium** | Added `extractPrimitiveSearchText()` skipping password keys, column-aware `searchValue` support, and automatic page clamping when `page > totalPages`. |
| 8 | **Monolithic Page Components** | `HardwareModelStudioPage` was 2,096 lines; inline Bootstrap modals were duplicated; `ClusterWorkspaceShell` rendered `null` if cluster was missing. | **Medium** | Extracted `LinuxGatewayStudio` into `src/features/hardware-models/LinuxGatewayStudio.tsx`; added reusable accessible `Modal` primitive (`Escape` key + `role="dialog"`); added `EmptyState` fallback for missing clusters. |
| 9 | **UX & Safety Gaps** | Unknown routes silently redirected (`* -> /dashboard`) instead of showing a 404 screen; `MqttConfigPage` deleted profiles immediately without confirmation; `uiStore` toast timers weren't cleared on manual dismiss. | **Medium** | Added `NotFoundPage` (`*` route), `ConfirmationModal` for MQTT profile deletion, and `toastTimers` cleanup in `uiStore.ts`. Added `Escape` key & ARIA dialog semantics to `ConfigurationDrawer` and `ConfirmationModal`. |
| 10 | **Tooling & Docs Drift** | `package.json` lacked `typecheck` and `verify` scripts; `tsconfig.json` `@/*` pointed to root `./*` instead of `./src/*`; docs claimed "6 sidebar entries" and listed old `app/` folders. | **Low** | Added `npm run typecheck` and `npm run verify`, updated `@/*` alias to `./src/*` across `tsconfig.json`, `vite.config.ts`, and `vitest.config.ts`, and updated architecture docs + added full PRD. |

---

## 2. Final Audited Directory Structure

```text
frontend/
├── docs/
│   ├── PRD.md                         # Complete Product Requirements Document
│   ├── AUDIT_AND_CHANGELOG.md         # This audit report & detailed changelog
│   ├── FRONTEND_ARCHITECTURE.md       # Updated Vite + React feature architecture
│   └── IMPLEMENTATION_CHECKLIST.md    # Screen & core setup verification checklist
├── public/                            # Static brand assets (favicon, logo, images)
├── src/
│   ├── __tests__/
│   │   └── frontend.test.tsx          # UI, schema, routing, DataTable, XLSX & page smoke tests
│   ├── components/
│   │   ├── cluster/
│   │   │   └── ClusterWorkspaceShell.tsx
│   │   ├── common/
│   │   │   ├── DataTable.tsx
│   │   │   └── Primitives.tsx
│   │   └── layout/
│   │       ├── AppShell.tsx
│   │       └── NotFoundPage.tsx
│   ├── features/
│   │   ├── auth/
│   │   │   └── LoginPage.tsx
│   │   ├── clusters/
│   │   │   ├── comms/
│   │   │   │   ├── BacnetCommsPage.tsx
│   │   │   │   ├── ModbusRtuPage.tsx
│   │   │   │   ├── ModbusTcpPage.tsx
│   │   │   │   └── OpcUaCommsPage.tsx
│   │   │   ├── ClusterDevicesPage.tsx
│   │   │   ├── ClusterHealthPage.tsx
│   │   │   ├── ClusterRulesPage.tsx
│   │   │   ├── ClusterSettingsPage.tsx
│   │   │   └── ClustersPage.tsx
│   │   ├── dashboard/
│   │   │   ├── DashboardPage.tsx
│   │   │   └── FleetDeploymentMap.tsx
│   │   ├── events/
│   │   │   └── EventExplorerPage.tsx
│   │   ├── hardware-models/
│   │   │   ├── HardwareModelStudioPage.tsx
│   │   │   ├── HardwareModelsPage.tsx
│   │   │   └── LinuxGatewayStudio.tsx
│   │   ├── mqtt/
│   │   │   ├── MqttConfigFields.tsx
│   │   │   └── MqttConfigPage.tsx
│   │   ├── ota/
│   │   │   └── OtaFirmwarePage.tsx
│   │   └── templates/
│   │       ├── TemplateBuilderPage.tsx
│   │       └── TemplatesPage.tsx
│   ├── hooks/
│   │   └── useWebSocket.ts
│   ├── lib/
│   │   ├── api.ts
│   │   ├── demoApi.ts
│   │   └── spreadsheet.ts
│   ├── shared/                        # @sochiot/shared (constants, schemas, utils, tests)
│   ├── stores/
│   │   └── uiStore.ts
│   ├── styles/
│   │   └── sochiot.css
│   ├── types/
│   │   └── domain.ts
│   ├── App.tsx                        # Lazy-loaded routes + Suspense + 404 fallback
│   ├── Providers.tsx                  # ErrorBoundary + TanStack Query + AppShell
│   └── main.tsx                       # Application entrypoint
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

---

## 3. Detailed File-by-File Changelog

- **`src/types/domain.ts`** *(New)*: Added centralized TypeScript interfaces (`AuthUser`, `ClusterRecord`, `CustomTopicsConfig`, `HardwareModelSummary`, `DeviceTemplateRecord`, `SubDeviceRecord`, `LocalRuleRecord`, `CommandAuditRecord`, `OtaReleaseRecord`, `OtaDeploymentRecord`, `DecodedEventRow`, `RawEventDocument`, `DashboardOverviewResponse`).
- **`src/App.tsx`** *(Refactored)*: Switched all 17 route components to `React.lazy` with a `LoadingSkeleton` `Suspense` fallback; added `<NotFoundPage />` on `*`.
- **`src/Providers.tsx`** *(Moved & Updated)*: Moved from `app/providers.tsx` into `src/Providers.tsx`.
- **`src/components/common/Primitives.tsx`** *(Upgraded)*: Added reusable accessible `Modal` component; added `Escape` key handler and `role="dialog"` / `aria-modal="true"` to `ConfigurationDrawer` and `ConfirmationModal`; replaced `any` in `PinMapPreview`, `CommandHistoryTable`, and `TelemetryChart` with domain types.
- **`src/components/common/DataTable.tsx`** *(Fixed & Upgraded)*: Replaced unsafe `JSON.stringify(row)` filtering with recursive primitive extraction that excludes password fields; added `searchValue` column hook and `page > totalPages` clamping effect.
- **`src/components/layout/AppShell.tsx`** *(Moved & Upgraded)*: Typed `AuthUser` & `ClusterRecord` queries, added `aria-label` to toast dismiss buttons, updated sidebar footer mode label (`Standalone Demo Mode` vs `Self-Hosted Control`).
- **`src/components/layout/NotFoundPage.tsx`** *(New)*: Dedicated 404 route fallback with navigation back to `/dashboard`.
- **`src/components/cluster/ClusterWorkspaceShell.tsx`** *(Upgraded)*: Typed `ClusterRecord`, added `EmptyState` fallback if cluster is missing.
- **`src/features/auth/LoginPage.tsx`** *(Security Hardened)*: Scoped demo credential prefill and autofill button exclusively to `isStandaloneMode()`.
- **`src/features/events/EventExplorerPage.tsx`** *(Bug Fixed)*: Fixed standalone `.xlsx` export to generate genuine `.xlsx` workbooks via `downloadXlsxWorkbook()`; added error toast handling and breadcrumbs.
- **`src/features/clusters/ClustersPage.tsx`**, **`src/features/hardware-models/HardwareModelsPage.tsx`**, **`src/features/templates/TemplatesPage.tsx`** *(Upgraded)*: Integrated `createClusterSchema`, `createHardwareModelSchema`, and `createTemplateSchema` Zod validation with inline errors; migrated to reusable `Modal`; added breadcrumbs.
- **`src/features/hardware-models/LinuxGatewayStudio.tsx`** *(Extracted)*: Extracted 350+ line Linux Gateway configuration UI out of `HardwareModelStudioPage.tsx`.
- **`src/features/mqtt/MqttConfigPage.tsx`** *(Upgraded)*: Added `ConfirmationModal` before deleting an MQTT config profile and breadcrumbs.
- **`src/stores/uiStore.ts`** *(Upgraded)*: Added toast timer cleanup map (`toastTimers`) on manual dismiss and normalized stored MQTT profile parsing.
- **`src/lib/api.ts` & `src/hooks/useWebSocket.ts`** *(Upgraded)*: Strict `import.meta.env` typing, `ApiError.name`, and `apiFetch<T = unknown>` default.
- **`vite.config.ts`, `vitest.config.ts`, `tsconfig.json`, `package.json`** *(Updated)*: Unified `@/*` path alias to `./src/*`, added Vite `manualChunks`, added `typecheck` and `verify` scripts.
- **`src/__tests__/frontend.test.tsx`** *(Expanded)*: Updated imports and added tests for `NotFoundPage`, `DataTable` password-safe search filtering, and `LoginPage` standalone credential helper.

---

## 4. Verification & Bundle Size Benchmark

| Check | Before Refactor | After Refactor |
|---|---|---|
| **TypeScript (`npm run typecheck`)** | Untyped `apiFetch<T = any>` masked errors | **0 errors** (`tsc --noEmit` strict) |
| **Vitest (`npm test`)** | 19 tests (2 files) | **21 tests passed (2 files)** |
| **Production Build (`npm run build`)** | 1,219.47 kB single JS chunk (`>500 kB` warning) | **313.99 kB** entry JS (**-74.3%**), 0 warnings, route & vendor code-splitting |
