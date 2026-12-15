import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Download, FileSpreadsheet } from 'lucide-react';
import { EVENT_SOURCES } from '@sochiot/shared';
import { apiFetch, getApiBaseUrl, getStoredToken, isStandaloneMode } from '@/lib/api';
import { demoExportEventsCsv } from '@/lib/demoApi';
import { downloadXlsxWorkbook } from '@/lib/spreadsheet';
import { useUiStore } from '@/stores/uiStore';
import {
  DateRangePicker,
  EmptyState,
  ErrorState,
  JsonViewer,
  LoadingSkeleton,
  PageHeader,
  StatusBadge,
} from '@/components/common/Primitives';
import type { ClusterRecord, DecodedEventRow, RawEventDocument, SubDeviceRecord } from '@/types/domain';

interface EventsResponse {
  total: number;
  decodedRows: DecodedEventRow[];
  items: RawEventDocument[];
}

export default function EventExplorerPage() {
  const [searchParams] = useSearchParams();
  const addToast = useUiStore((s) => s.addToast);
  const [clusterUuid, setClusterUuid] = useState(searchParams.get('clusterUuid') || '');
  const [deviceUuid, setDeviceUuid] = useState(searchParams.get('deviceUuid') || '');
  const [moduleId, setModuleId] = useState('');
  const [source, setSource] = useState('ALL');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<'DECODED' | 'RAW'>('DECODED');
  const [expandedJsonIdx, setExpandedJsonIdx] = useState<number | null>(0);

  useEffect(() => {
    const cu = searchParams.get('clusterUuid');
    const du = searchParams.get('deviceUuid');
    if (cu !== null) setClusterUuid(cu);
    if (du !== null) setDeviceUuid(du);
  }, [searchParams]);

  const { data: clustersData } = useQuery<{ items: ClusterRecord[] }>({
    queryKey: ['clusters-filter'],
    queryFn: () => apiFetch<{ items: ClusterRecord[] }>('/clusters?pageSize=200'),
  });

  const { data: devices = [] } = useQuery<SubDeviceRecord[]>({
    queryKey: ['cluster-devices-filter', clusterUuid],
    queryFn: () => apiFetch<SubDeviceRecord[]>(`/clusters/${clusterUuid}/devices`),
    enabled: Boolean(clusterUuid),
  });

  const queryParams = new URLSearchParams({
    page: String(page),
    pageSize: '50',
    ...(clusterUuid ? { clusterUuid } : {}),
    ...(deviceUuid ? { deviceUuid } : {}),
    ...(moduleId ? { moduleId } : {}),
    ...(source !== 'ALL' ? { source } : {}),
    ...(from ? { from: new Date(from).toISOString() } : {}),
    ...(to ? { to: new Date(to).toISOString() } : {}),
  }).toString();

  const { data, isLoading, error, refetch } = useQuery<EventsResponse>({
    queryKey: ['events', queryParams],
    queryFn: () => apiFetch<EventsResponse>(`/events?${queryParams}`),
  });

  const handleExport = async (format: 'csv' | 'xlsx') => {
    try {
      if (isStandaloneMode()) {
        if (format === 'xlsx') {
          const rows = (data?.decodedRows || []).map((r) => [
            new Date(r.timestamp).toISOString(),
            r.deviceName,
            r.moduleId,
            r.field,
            r.displayName,
            String(r.value),
            r.unit || '',
            r.source,
          ]);
          downloadXlsxWorkbook(
            'sochiot-events.xlsx',
            ['Timestamp', 'Device', 'ModuleId', 'Field', 'DisplayName', 'Value', 'Unit', 'Source'],
            rows,
            'TelemetryEvents'
          );
          addToast({ type: 'success', title: 'XLSX Exported', message: `Exported ${rows.length} decoded telemetry row(s).` });
          return;
        }
        const csv = demoExportEventsCsv(queryParams);
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'sochiot-events.csv';
        a.click();
        URL.revokeObjectURL(url);
        return;
      }

      const token = getStoredToken();
      const res = await fetch(`${getApiBaseUrl()}/events/export?format=${format}&${queryParams}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) {
        throw new Error(`Export failed (${res.status})`);
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sochiot-events.${format}`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      addToast({ type: 'error', title: 'Export Failed', message: (err as Error).message });
    }
  };

  const clusters = clustersData?.items || [];
  const total = data?.total || 0;
  const totalPages = Math.max(1, Math.ceil(total / 50));

  return (
    <div>
      <PageHeader
        title="Raw Event Explorer & Bulk Dump Monitor"
        subtitle="Inspect immutable MongoDB Time-Series telemetry packets alongside live read-time Template decoding"
        breadcrumbs={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Event Explorer' }]}
        actions={
          <div className="d-flex flex-wrap gap-2">
            <div className="btn-group btn-group-sm">
              <button
                type="button"
                className={`btn ${viewMode === 'DECODED' ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
                onClick={() => setViewMode('DECODED')}
              >
                Decoded Table View
              </button>
              <button
                type="button"
                className={`btn ${viewMode === 'RAW' ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
                onClick={() => setViewMode('RAW')}
              >
                Raw MongoDB JSON View
              </button>
            </div>
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => handleExport('csv')}>
              <Download size={14} />
              <span>Export CSV</span>
            </button>
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => handleExport('xlsx')}>
              <FileSpreadsheet size={14} />
              <span>Export XLSX</span>
            </button>
          </div>
        }
      />

      {/* Query Filter Bar */}
      <div className="sochiot-card-compact mb-3">
        <div className="d-flex flex-wrap align-items-end gap-3">
          <div style={{ minWidth: 180 }}>
            <label className="text-label-xs mb-1 d-block">Cluster</label>
            <select
              className="form-select form-select-sm"
              value={clusterUuid}
              onChange={(e) => {
                setClusterUuid(e.target.value);
                setDeviceUuid('');
                setPage(1);
              }}
            >
              <option value="">All Clusters</option>
              {clusters.map((c) => (
                <option key={c.gatewayUuid} value={c.gatewayUuid}>{c.name} ({c.hwId})</option>
              ))}
            </select>
          </div>

          <div style={{ minWidth: 180 }}>
            <label className="text-label-xs mb-1 d-block">Device</label>
            <select
              className="form-select form-select-sm"
              value={deviceUuid}
              onChange={(e) => {
                setDeviceUuid(e.target.value);
                setPage(1);
              }}
              disabled={!clusterUuid}
            >
              <option value="">All Devices</option>
              {devices.map((d) => (
                <option key={d.deviceUuid} value={d.deviceUuid}>{d.name}</option>
              ))}
            </select>
          </div>

          <div style={{ width: 100 }}>
            <label className="text-label-xs mb-1 d-block">Module #</label>
            <input
              type="number"
              className="form-control form-control-sm"
              value={moduleId}
              onChange={(e) => setModuleId(e.target.value)}
              placeholder="Any"
            />
          </div>

          <div style={{ minWidth: 135 }}>
            <label className="text-label-xs mb-1 d-block">Source</label>
            <select className="form-select form-select-sm" value={source} onChange={(e) => setSource(e.target.value)}>
              <option value="ALL">ALL</option>
              {EVENT_SOURCES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          <DateRangePicker from={from} to={to} onFromChange={setFrom} onToChange={setTo} />

          <button type="button" className="btn btn-sm btn-sochiot-primary" onClick={() => refetch()}>
            Query
          </button>
        </div>
      </div>

      {error && <ErrorState message={(error as Error).message} onRetry={() => refetch()} />}

      <div className="sochiot-card">
        {isLoading ? (
          <LoadingSkeleton rows={6} />
        ) : viewMode === 'DECODED' ? (
          !data?.decodedRows?.length ? (
            <EmptyState title="No Telemetry Events Found" message="Raw events ingested from MQTT, SD bulk dumps, or protocol collectors will appear here." icon="bi-activity" />
          ) : (
            <div className="table-responsive">
              <table className="table sochiot-table">
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>Device</th>
                    <th>Module</th>
                    <th>Field</th>
                    <th>Display Name</th>
                    <th>Decoded Value</th>
                    <th>Raw</th>
                    <th>Unit</th>
                    <th>Source</th>
                  </tr>
                </thead>
                <tbody>
                  {data.decodedRows.map((r, idx) => (
                    <tr key={idx}>
                      <td>{new Date(r.timestamp).toLocaleString()}</td>
                      <td>{r.deviceName}</td>
                      <td>{r.moduleId}</td>
                      <td><code>{r.field}</code></td>
                      <td>{r.displayName}</td>
                      <td className="fw-bold">{String(r.value)}</td>
                      <td><code>{String(r.rawValue)}</code></td>
                      <td>{r.unit || '—'}</td>
                      <td><StatusBadge status="INFO" label={r.source} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )
        ) : !data?.items?.length ? (
          <EmptyState title="No Raw MongoDB Documents" message="Adjust filters or send telemetry events." icon="bi-braces" />
        ) : (
          <div className="d-flex flex-column gap-2">
            {data.items.map((doc, idx) => {
              const expanded = expandedJsonIdx === idx;
              return (
                <div key={doc._id || idx} className="border rounded-3 p-2">
                  <div
                    role="button"
                    className="d-flex flex-wrap justify-content-between align-items-center gap-2"
                    onClick={() => setExpandedJsonIdx(expanded ? null : idx)}
                  >
                    <div className="d-flex align-items-center gap-2">
                      <i className={`bi bi-chevron-${expanded ? 'down' : 'right'}`} />
                      <StatusBadge status="INFO" label={doc.meta?.source || 'LIVE'} />
                      <code>{doc.meta?.deviceUuid}</code>
                      <span className="text-label-xs">Mod #{doc.meta?.moduleId}</span>
                      {doc.batchId && <span className="badge bg-warning-subtle text-dark">Batch: {doc.batchId}</span>}
                    </div>
                    <div className="text-label-xs">
                      Gen: {new Date(doc.generatedAt).toLocaleString()} · Recv: {new Date(doc.receivedAt).toLocaleTimeString()}
                    </div>
                  </div>
                  {expanded && (
                    <div className="mt-2">
                      <JsonViewer data={doc} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Server-Side Pagination */}
        <div className="d-flex justify-content-between align-items-center mt-3">
          <span className="text-label-xs">Total Raw Packets: {total}</span>
          <div className="btn-group btn-group-sm">
            <button type="button" className="btn btn-sochiot-outline" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
              Prev
            </button>
            <button type="button" className="btn btn-sochiot-outline" disabled>
              Page {page} / {totalPages}
            </button>
            <button type="button" className="btn btn-sochiot-outline" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
