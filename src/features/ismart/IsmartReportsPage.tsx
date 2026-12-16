import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Building,
  Calendar,
  ChevronDown,
  Cpu,
  Download,
  Eye,
  Radio,
} from 'lucide-react';
import { Modal, PageHeader, StatusBadge } from '@/components/common/Primitives';
import { downloadXlsxWorkbook } from '@/lib/spreadsheet';
import { useUiStore } from '@/stores/uiStore';
import { useIsmartStore } from './ismartStore';
import { LocationCascader } from './reports/LocationCascader';

type ReportTab = 'REALTIME' | 'REPORT' | 'AUDIT';
type DateRangePreset =
  | 'Since 10 mins'
  | 'Since 1 hour'
  | 'Today'
  | 'Yesterday'
  | 'Select Day'
  | 'By Date Range';

interface TelemetryRow {
  id: string;
  building: string;
  hardwareName: string;
  hardwareKind: 'Device' | 'Gateway';
  moduleType: string;
  formattedSummary: string;
  rawPairs: Array<[string, string]>;
  dateTime: string;
  ageMins: number;
}

interface AuditLogRow {
  id: string;
  user: string;
  functionality: string;
  operationMode: string;
  target: string;
  dateTime: string;
  ageMins: number;
  details: string;
}

const TELEMETRY_ROWS: TelemetryRow[] = [
  {
    id: 'tr-1',
    building: 'Central Noida Building',
    hardwareName: 'METER-237176',
    hardwareKind: 'Device',
    moduleType: 'general',
    formattedSummary: 'Active Power: 174.2 kW · Voltage R-Y: 415.4 V · PF: 0.98',
    rawPairs: [
      ['moduleId', '1105'],
      ['3,0', '1023'],
      ['3,4', '0'],
      ['3,6', '63.46999740600586'],
    ],
    dateTime: 'Dec 16, 2026 14:56:54',
    ageMins: 5,
  },
  {
    id: 'tr-2',
    building: 'Central Noida Building',
    hardwareName: 'Maxblis_VFD-3',
    hardwareKind: 'Device',
    moduleType: 'RULE_ENGINE_V3',
    formattedSummary: 'Drive Freq: 48.5 Hz · Motor Current: 21.4 A · State: RUNNING',
    rawPairs: [
      ['moduleId', '1105'],
      ['3,0', '1017'],
      ['3,4', '0'],
      ['3,6', '63.57999801635742'],
    ],
    dateTime: 'Dec 16, 2026 14:56:46',
    ageMins: 8,
  },
  {
    id: 'tr-3',
    building: 'Central Noida Building',
    hardwareName: 'IO_VFD',
    hardwareKind: 'Device',
    moduleType: 'IO_OUTPUT',
    formattedSummary: 'DO_1: ON · DO_2: OFF · Chiller Interlock: NORMAL',
    rawPairs: [
      ['moduleId', '1105'],
      ['3,0', '1010'],
      ['3,4', '0'],
      ['3,6', '63.6099967956543'],
    ],
    dateTime: 'Dec 16, 2026 14:56:38',
    ageMins: 35,
  },
  {
    id: 'tr-4',
    building: 'D-28 Sector 6 Plant Site',
    hardwareName: '419C_SOCHIOT SAAS Ver 2.0_VFD',
    hardwareKind: 'Gateway',
    moduleType: 'Cluster',
    formattedSummary: 'Heartbeat: 30s · Connected Nodes: 5 · RSSI: -62 dBm',
    rawPairs: [
      ['moduleId', '2001'],
      ['heartbeat_sec', '30'],
      ['nodes_online', '5'],
    ],
    dateTime: 'Dec 16, 2026 13:10:36',
    ageMins: 180,
  },
  {
    id: 'tr-5',
    building: 'Ecotech III Substation Site',
    hardwareName: 'EMULATED',
    hardwareKind: 'Gateway',
    moduleType: 'Cluster',
    formattedSummary: 'Relay Status: HEALTHY · Bus Voltage: 418.1 V',
    rawPairs: [
      ['moduleId', '2004'],
      ['relay_ok', '1'],
      ['v_avg', '418.1'],
    ],
    dateTime: 'Dec 15, 2026 17:39:24',
    ageMins: 1400,
  },
];

const AUDIT_ROWS: AuditLogRow[] = [
  {
    id: 'au-1',
    user: 'Shashank',
    functionality: 'Gateway',
    operationMode: 'Update',
    target: '419C_SOCHIOT SAAS Ver 2.0_VFD',
    dateTime: 'Dec 16, 2026 14:52:38',
    ageMins: 6,
    details: 'Updated heartbeat interval to 30s and synced cluster template CLUSTER_Ver_2.0.',
  },
  {
    id: 'au-2',
    user: 'Shashank',
    functionality: 'Rule Engine',
    operationMode: 'Create',
    target: 'High Demand Shedding Trigger',
    dateTime: 'Dec 16, 2026 14:15:10',
    ageMins: 42,
    details: 'Created threshold trigger kW_total > 450 kW with relay_do_1 OFF consequence.',
  },
  {
    id: 'au-3',
    user: 'Super Admin',
    functionality: 'Location',
    operationMode: 'Update',
    target: 'Central Noida Building',
    dateTime: 'Dec 16, 2026 08:41:12',
    ageMins: 380,
    details: 'Verified GPS coordinates (28.6279, 77.3649) and Asset bindings.',
  },
  {
    id: 'au-4',
    user: 'Shashank',
    functionality: 'Template',
    operationMode: 'Create',
    target: 'SUNSTAR_SP_SU81',
    dateTime: 'Dec 15, 2026 15:26:35',
    ageMins: 1400,
    details: 'Added Device Template mapping Pump Module and DG Sync sub-modules.',
  },
];

const DATE_PRESETS: DateRangePreset[] = [
  'Since 10 mins',
  'Since 1 hour',
  'Today',
  'Yesterday',
  'Select Day',
  'By Date Range',
];

function KpiIconPill({
  label,
  value,
  bg,
  color,
  icon,
}: {
  label: string;
  value: number;
  bg: string;
  color: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="d-flex flex-column align-items-start">
      <div className="fw-medium mb-1" style={{ fontSize: 12, color: '#334155' }}>
        {label}
      </div>
      <div className="d-inline-flex align-items-center gap-2">
        <span
          className="d-inline-flex align-items-center justify-content-center rounded-circle"
          style={{ width: 28, height: 28, backgroundColor: bg, color }}
        >
          {icon}
        </span>
        <span className="fw-bold tabular-nums" style={{ fontSize: 17, color: '#0F172A' }}>
          {value}
        </span>
      </div>
    </div>
  );
}

export default function IsmartReportsPage() {
  const locations = useIsmartStore((s) => s.locations);
  const networkingGateways = useIsmartStore((s) => s.networkingGateways);
  const deviceEntities = useIsmartStore((s) => s.deviceEntities);
  const addToast = useUiStore((s) => s.addToast);

  const [selectedLocId, setSelectedLocId] = useState<string | null>('loc-site-central');
  const [selectedDevice, setSelectedDevice] = useState<string>('ALL');
  const [tab, setTab] = useState<ReportTab>('REALTIME');
  const [formatted, setFormatted] = useState(true);
  const [dateRange, setDateRange] = useState<DateRangePreset>('Today');
  const [dateMenuOpen, setDateMenuOpen] = useState(false);
  const [customDay, setCustomDay] = useState('2026-12-16');
  const [rangeStart, setRangeStart] = useState('2026-12-15');
  const [rangeEnd, setRangeEnd] = useState('2026-12-16');
  const [auditDetail, setAuditDetail] = useState<AuditLogRow | null>(null);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const dateMenuRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dateMenuRef.current && !dateMenuRef.current.contains(e.target as Node)) {
        setDateMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const selectedLocation = useMemo(
    () => locations.find((l) => l.id === selectedLocId) || null,
    [locations, selectedLocId]
  );

  // Compute location-scoped KPI counters matching screenshot
  const kpis = useMemo(() => {
    const buildings = locations.filter((l) => l.type === 'SITE_BUILDING');
    const assets = locations.filter((l) => l.type === 'ASSET');
    const locName = selectedLocation?.name;

    const scopedBuildings = locName
      ? buildings.filter(
          (b) => b.name === locName || b.city === selectedLocation?.city
        ).length || 1
      : buildings.length;

    const scopedClusters = locName
      ? networkingGateways.filter((g) => g.locationPath.includes(locName)).length
      : networkingGateways.length;

    const scopedPanels = locName
      ? assets.filter((a) => a.city === selectedLocation?.city).length
      : assets.length;

    const scopedDevices = locName
      ? deviceEntities.filter((d) => d.locationPath.includes(locName)).length
      : deviceEntities.length;

    return {
      totalBuildings: scopedBuildings,
      linkedClusters: scopedClusters,
      linkedPanels: scopedPanels,
      linkedDevices: scopedDevices,
    };
  }, [locations, networkingGateways, deviceEntities, selectedLocation]);

  const hardwareChoices = useMemo(
    () => [
      ...networkingGateways.map((g) => g.name),
      ...deviceEntities.map((d) => d.name),
    ],
    [networkingGateways, deviceEntities]
  );

  const matchesDateRange = (ageMins: number) => {
    if (tab === 'REALTIME') return true;
    if (dateRange === 'Since 10 mins') return ageMins <= 10;
    if (dateRange === 'Since 1 hour') return ageMins <= 60;
    if (dateRange === 'Today') return ageMins <= 1440;
    if (dateRange === 'Yesterday') return ageMins > 720;
    return true;
  };

  const filteredTelemetry = useMemo(
    () =>
      TELEMETRY_ROWS.filter((row) => {
        if (selectedLocation?.type === 'SITE_BUILDING' && row.building !== selectedLocation.name) {
          return false;
        }
        if (selectedDevice !== 'ALL' && row.hardwareName !== selectedDevice) return false;
        return matchesDateRange(row.ageMins);
      }),
    [selectedLocation, selectedDevice, tab, dateRange]
  );

  const filteredAudit = useMemo(
    () => AUDIT_ROWS.filter((a) => matchesDateRange(a.ageMins)),
    [tab, dateRange]
  );

  const handleDownload = () => {
    if (tab === 'AUDIT') {
      downloadXlsxWorkbook(
        'ismartaccess-audit-logs.xlsx',
        ['User', 'Functionality', 'Operation Mode', 'Target', 'Date & Time'],
        filteredAudit.map((r) => [r.user, r.functionality, r.operationMode, r.target, r.dateTime]),
        'AuditLogs'
      );
      addToast({ type: 'success', title: 'Audit Logs Downloaded', message: 'Saved ismartaccess-audit-logs.xlsx' });
    } else {
      downloadXlsxWorkbook(
        'ismartaccess-telemetry-report.xlsx',
        ['Building', 'Hardware Info', 'Module Type', 'Data', 'Date & Time'],
        filteredTelemetry.map((r) => [r.building, r.hardwareName, r.moduleType, r.formattedSummary, r.dateTime]),
        'TelemetryReport'
      );
      addToast({ type: 'success', title: 'Report Downloaded', message: 'Saved ismartaccess-telemetry-report.xlsx' });
    }
  };

  const activeTotal = tab === 'AUDIT' ? filteredAudit.length : filteredTelemetry.length;
  const totalPages = Math.max(1, Math.ceil(activeTotal / pageSize));

  return (
    <div>
      <PageHeader
        title="Reports"
        subtitle="Real-time device telemetry stream, historical exportable reports & audit trail"
        breadcrumbs={[{ label: 'iSmartAccess BMS', href: '/ismart/locations' }, { label: 'Reports' }]}
      />

      {/* Top Filter Bar + 4 Circular Icon KPI Metrics matching reference screenshots */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
        <div className="d-flex flex-wrap align-items-center gap-2">
          <LocationCascader
            locations={locations}
            selectedId={selectedLocId}
            onChange={(node) => {
              setSelectedLocId(node ? node.id : null);
              setPage(1);
            }}
          />

          <select
            aria-label="Select Gateway/Device"
            className="form-select form-select-sm fw-medium"
            style={{ minWidth: 205, height: 34 }}
            value={selectedDevice}
            onChange={(e) => {
              setSelectedDevice(e.target.value);
              setPage(1);
            }}
          >
            <option value="ALL">Select Gateway/Device</option>
            {hardwareChoices.map((hw) => (
              <option key={hw} value={hw}>
                {hw}
              </option>
            ))}
          </select>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-4">
          <KpiIconPill
            label="Total Buildings"
            value={kpis.totalBuildings}
            bg="#CCFBF1"
            color="#0F766E"
            icon={<Building size={14} />}
          />
          <KpiIconPill
            label="Linked Clusters"
            value={kpis.linkedClusters}
            bg="#FEE2E2"
            color="#B91C1C"
            icon={<Radio size={14} />}
          />
          <KpiIconPill
            label="Linked Panels"
            value={kpis.linkedPanels}
            bg="#DCFCE7"
            color="#15803D"
            icon={<Box size={14} />}
          />
          <KpiIconPill
            label="Linked Devices"
            value={kpis.linkedDevices}
            bg="#EDE9FE"
            color="#6D28D9"
            icon={<Cpu size={14} />}
          />
        </div>
      </div>

      {/* Main Card with Segmented Tabs + Controls + Table */}
      <div className="sochiot-elevated-card">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
          <div className="ismart-segmented-bar" role="tablist" aria-label="Reports Views">
            {(
              [
                { key: 'REALTIME', step: 1, label: 'Realtime Events', count: filteredTelemetry.length },
                { key: 'REPORT', step: 2, label: 'Report', count: filteredTelemetry.length },
                { key: 'AUDIT', step: 3, label: 'Audit Logs', count: filteredAudit.length },
              ] as const
            ).map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`ismart-seg-tab ${active ? 'active' : ''}`}
                  onClick={() => {
                    setTab(t.key);
                    setPage(1);
                  }}
                >
                  <span className="ismart-seg-step">{t.step}</span>
                  <span>{t.label}</span>
                  <span className="ismart-seg-count">{t.count}</span>
                </button>
              );
            })}
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            {tab !== 'AUDIT' && (
              <div className="form-check form-switch m-0 d-flex align-items-center gap-2 me-2">
                <input
                  id="ismart-report-formatted"
                  className="form-check-input m-0"
                  type="checkbox"
                  role="switch"
                  checked={formatted}
                  onChange={(e) => setFormatted(e.target.checked)}
                />
                <label htmlFor="ismart-report-formatted" className="form-check-label fw-semibold small">
                  Formatted
                </label>
              </div>
            )}

            {(tab === 'REPORT' || tab === 'AUDIT') && (
              <>
                <div ref={dateMenuRef} className="position-relative">
                  <button
                    type="button"
                    className="btn btn-sm btn-sochiot-outline d-inline-flex align-items-center gap-2 px-3"
                    onClick={() => setDateMenuOpen((o) => !o)}
                  >
                    <Calendar size={14} className="text-primary" />
                    <span>{dateRange === 'Today' ? 'Select Date Range' : dateRange}</span>
                    <ChevronDown size={13} />
                  </button>

                  {dateMenuOpen && (
                    <div
                      className="position-absolute bg-white border rounded-3 p-1"
                      style={{
                        top: 'calc(100% + 4px)',
                        right: 0,
                        minWidth: 185,
                        zIndex: 1050,
                        borderColor: '#E2E8F0',
                        boxShadow: 'rgba(149, 157, 165, 0.25) 0px 8px 24px',
                      }}
                    >
                      {DATE_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          className={`w-100 btn btn-sm text-start border-0 rounded-2 px-3 py-2 ${
                            dateRange === preset ? 'fw-semibold bg-light text-primary' : 'text-dark'
                          }`}
                          onClick={() => {
                            setDateRange(preset);
                            setDateMenuOpen(false);
                          }}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {dateRange === 'Select Day' && (
                  <input
                    type="date"
                    className="form-control form-control-sm"
                    style={{ width: 145 }}
                    value={customDay}
                    onChange={(e) => setCustomDay(e.target.value)}
                  />
                )}

                {dateRange === 'By Date Range' && (
                  <div className="d-inline-flex align-items-center gap-1">
                    <input
                      type="date"
                      className="form-control form-control-sm"
                      style={{ width: 135 }}
                      value={rangeStart}
                      onChange={(e) => setRangeStart(e.target.value)}
                    />
                    <span className="small text-muted">to</span>
                    <input
                      type="date"
                      className="form-control form-control-sm"
                      style={{ width: 135 }}
                      value={rangeEnd}
                      onChange={(e) => setRangeEnd(e.target.value)}
                    />
                  </div>
                )}

                <button
                  type="button"
                  className="btn btn-sm d-inline-flex align-items-center gap-1 fw-semibold px-3"
                  style={{
                    backgroundColor: '#EEF2FF',
                    color: '#1D4ED8',
                    border: '1px solid #C7D2FE',
                  }}
                  onClick={handleDownload}
                >
                  <Download size={14} />
                  <span>Download</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Telemetry Tables (Realtime Events & Report tabs) */}
        {(tab === 'REALTIME' || tab === 'REPORT') && (
          <div className="sochiot-table-wrap">
            <table className="table ismart-list-table align-middle mb-0">
              <thead>
                <tr>
                  <th>Building</th>
                  <th>Hardware Info</th>
                  <th>Module Type</th>
                  <th>Data</th>
                  <th>Date &amp; Time</th>
                </tr>
              </thead>
              <tbody>
                {filteredTelemetry.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center text-muted py-5">
                      No Data matching selected filters
                    </td>
                  </tr>
                ) : (
                  filteredTelemetry
                    .slice((page - 1) * pageSize, page * pageSize)
                    .map((row) => (
                      <tr key={row.id} title={row.hardwareName}>
                        <td className="fw-medium">{row.building}</td>
                        <td>
                          <div className="d-inline-flex align-items-center gap-2">
                            <span
                              className="d-inline-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                              style={{ width: 30, height: 30, backgroundColor: '#ECFEFF', color: '#0891B2' }}
                            >
                              {row.hardwareKind === 'Gateway' ? <Radio size={14} /> : <Cpu size={14} />}
                            </span>
                            <div>
                              <div className="fw-semibold text-dark">{row.hardwareKind}</div>
                              <div className="text-label-xs">{row.hardwareName}</div>
                            </div>
                          </div>
                        </td>
                        <td><code>{row.moduleType}</code></td>
                        <td>
                          {formatted ? (
                            <span className="fw-medium text-dark">{row.formattedSummary}</span>
                          ) : (
                            <div className="d-flex flex-column gap-1 font-monospace" style={{ fontSize: 11.5 }}>
                              {row.rawPairs.map(([k, v]) => (
                                <div key={k}>
                                  <span className="text-muted">&quot;{k}&quot;</span> : <span>&quot;{v}&quot;</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </td>
                        <td className="text-muted small">{row.dateTime}</td>
                      </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Audit Logs Table */}
        {tab === 'AUDIT' && (
          <div className="sochiot-table-wrap">
            <table className="table ismart-list-table align-middle mb-0">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Functionality</th>
                  <th>Operation Mode</th>
                  <th>Target</th>
                  <th>Date &amp; Time</th>
                  <th className="text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredAudit.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="text-center text-muted py-5">
                      No Audit Logs for selected period
                    </td>
                  </tr>
                ) : (
                  filteredAudit
                    .slice((page - 1) * pageSize, page * pageSize)
                    .map((row) => (
                      <tr
                        key={row.id}
                        title={`${row.user} — ${row.target}`}
                        onClick={() => setAuditDetail(row)}
                      >
                        <td className="fw-semibold">{row.user}</td>
                        <td><span className="badge rounded-pill" style={{ backgroundColor: '#EFF6FF', color: '#1D4ED8' }}>{row.functionality}</span></td>
                        <td><StatusBadge status={row.operationMode === 'Create' ? 'ACTIVE' : 'INFO'} label={row.operationMode} /></td>
                        <td className="fw-medium text-primary">{row.target}</td>
                        <td className="text-muted small">{row.dateTime}</td>
                        <td className="text-end" onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            className="btn btn-sm btn-light border p-1 px-2 text-primary"
                            title="View Audit Detail"
                            onClick={() => setAuditDetail(row)}
                          >
                            <Eye size={14} />
                          </button>
                        </td>
                      </tr>
                    ))
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Clean Pagination Footer matching screenshots */}
        <div className="d-flex flex-wrap justify-content-end align-items-center gap-2 mt-3">
          <div className="d-inline-flex align-items-center gap-1">
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              &lt;
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                className={`btn btn-sm ${page === n ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
                onClick={() => setPage(n)}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              &gt;
            </button>
          </div>

          <select
            className="form-select form-select-sm"
            style={{ width: 105 }}
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
          >
            <option value={10}>10 / page</option>
            <option value={25}>25 / page</option>
            <option value={50}>50 / page</option>
          </select>
        </div>
      </div>

      {/* Audit Log Detail Modal */}
      <Modal
        open={Boolean(auditDetail)}
        title={`Audit Entry — ${auditDetail?.target || ''}`}
        onClose={() => setAuditDetail(null)}
      >
        {auditDetail && (
          <div className="border rounded-3 overflow-hidden" style={{ borderColor: '#E2E8F0' }}>
            <table className="table table-sm mb-0">
              <tbody>
                <tr>
                  <th className="bg-light text-secondary px-3 py-2" style={{ width: '32%' }}>User</th>
                  <td className="px-3 py-2 fw-semibold">{auditDetail.user}</td>
                </tr>
                <tr>
                  <th className="bg-light text-secondary px-3 py-2">Functionality</th>
                  <td className="px-3 py-2">{auditDetail.functionality}</td>
                </tr>
                <tr>
                  <th className="bg-light text-secondary px-3 py-2">Operation Mode</th>
                  <td className="px-3 py-2">{auditDetail.operationMode}</td>
                </tr>
                <tr>
                  <th className="bg-light text-secondary px-3 py-2">Target</th>
                  <td className="px-3 py-2">{auditDetail.target}</td>
                </tr>
                <tr>
                  <th className="bg-light text-secondary px-3 py-2">Date &amp; Time</th>
                  <td className="px-3 py-2">{auditDetail.dateTime}</td>
                </tr>
                <tr>
                  <th className="bg-light text-secondary px-3 py-2">Summary</th>
                  <td className="px-3 py-2">{auditDetail.details}</td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </Modal>
    </div>
  );
}
