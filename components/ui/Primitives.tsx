'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="breadcrumb" className="mb-2">
      <ol className="breadcrumb mb-0" style={{ fontSize: '12px' }}>
        {items.map((item, idx) => (
          <li
            key={idx}
            className={`breadcrumb-item ${idx === items.length - 1 ? 'active' : ''}`}
          >
            {item.href && idx !== items.length - 1 ? (
              <Link href={item.href} className="text-decoration-none" style={{ color: 'var(--sochiot-blue)' }}>
                {item.label}
              </Link>
            ) : (
              <span className="text-secondary">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHeader({
  title,
  subtitle,
  breadcrumbs,
  actions,
}: {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
}) {
  return (
    <div className="mb-4">
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
        <div>
          <h1 className="page-heading">{title}</h1>
          {subtitle && (
            <p className="mb-0 mt-1 text-label-xs">{subtitle}</p>
          )}
        </div>
        {actions && <div className="d-flex flex-wrap align-items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}

export function StatCard({
  label,
  value,
  sublabel,
  icon,
  tone = 'info',
}: {
  label: string;
  value: string | number;
  sublabel?: string;
  icon: string | React.ReactNode;
  tone?: 'navy' | 'success' | 'warning' | 'danger' | 'info';
}) {
  const toneColors: Record<string, string> = {
    navy: '#061A33',
    success: '#16A36A',
    warning: '#E9A23B',
    danger: '#DC4545',
    info: '#069FF0',
  };
  const color = toneColors[tone];

  return (
    <div className="sochiot-kpi-card">
      <div className="d-flex justify-content-between align-items-start gap-2">
        <span className="text-label-xs text-uppercase fw-semibold" style={{ letterSpacing: '0.04em', lineHeight: 1.3 }}>
          {label}
        </span>
        <span
          className="d-inline-flex align-items-center justify-content-center rounded-3 border"
          style={{
            width: 34,
            height: 34,
            backgroundColor: `${color}12`,
            borderColor: `${color}28`,
            color,
            flexShrink: 0,
          }}
        >
          {typeof icon === 'string' ? <i className={`bi ${icon}`} style={{ fontSize: 16 }} /> : icon}
        </span>
      </div>
      <div className="mt-2">
        <div style={{ fontSize: 26, fontWeight: 700, color: 'var(--sochiot-navy)', lineHeight: 1.15, letterSpacing: '-0.02em' }}>
          {value}
        </div>
        {sublabel && <div className="text-label-xs mt-1">{sublabel}</div>}
      </div>
    </div>
  );
}

export function StatusBadge({
  status,
  label,
  size = 'sm',
}: {
  status: string;
  label?: string;
  size?: 'sm' | 'md';
}) {
  const s = status.toUpperCase();
  let bg = '#E2E8F0';
  let fg = '#334155';

  if (['ONLINE', 'CONNECTED', 'SYNCED', 'IN_SYNC', 'ACKED', 'INSTALLED', 'ACTIVE', 'GOOD', 'PUSHED', 'HEALTHY', 'OK'].includes(s)) {
    bg = '#DCFCE7';
    fg = '#15803D';
  } else if (['PENDING', 'BUFFERING', 'RECONNECTING', 'QUEUED', 'SENT', 'DOWNLOADING', 'WARNING', 'PENDING_APPROVAL', 'RESYNC_PENDING'].includes(s)) {
    bg = '#FEF3C7';
    fg = '#B45309';
  } else if (['OFFLINE', 'DISCONNECTED', 'FAILED', 'TIMEOUT', 'REFUSED', 'CRITICAL', 'ROLLED_BACK', 'AUTH_FAILED', 'BADCOMMUNICATIONERROR'].includes(s)) {
    bg = '#FEE2E2';
    fg = '#B91C1C';
  } else if (['CLOUD_HOSTED', 'LOCAL_ON_PREM_ONLINE', 'INFO'].includes(s)) {
    bg = '#E0F2FE';
    fg = '#0369A1';
  }

  return (
    <span
      className="badge rounded-pill fw-semibold"
      style={{
        backgroundColor: bg,
        color: fg,
        fontSize: size === 'md' ? '13px' : '11px',
        padding: size === 'md' ? '6px 12px' : '4px 9px',
        letterSpacing: '0.015em',
      }}
    >
      {label || status}
    </span>
  );
}

export function ConnectionIndicator({
  connected,
  label,
}: {
  connected: boolean;
  label?: string;
}) {
  return (
    <span className="d-inline-flex align-items-center gap-2 px-2 py-1 rounded-pill border" style={{ fontSize: 12, borderColor: 'var(--sochiot-border)' }}>
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: '50%',
          backgroundColor: connected ? 'var(--sochiot-success)' : 'var(--sochiot-danger)',
          display: 'inline-block',
        }}
      />
      <span className="fw-medium">{label || (connected ? 'Live' : 'Disconnected')}</span>
    </span>
  );
}

export function SyncStatusIndicator({
  label,
  inSync,
  version,
}: {
  label: string;
  inSync: boolean;
  version?: number;
}) {
  return (
    <StatusBadge
      status={inSync ? 'IN_SYNC' : 'PENDING'}
      label={`${label}: ${inSync ? `In Sync (v${version ?? 1})` : `Pending (v${version ?? 1})`}`}
    />
  );
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search...',
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="input-group input-group-sm" style={{ maxWidth: 280 }}>
      <span className="input-group-text bg-white border-end-0 text-secondary">
        <i className="bi bi-search" />
      </span>
      <input
        type="search"
        className="form-control border-start-0"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

export function FilterDropdown({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Array<{ label: string; value: string }>;
  onChange: (val: string) => void;
}) {
  return (
    <div className="d-flex flex-column w-100">
      <label className="text-label-xs mb-1 fw-semibold">{label}</label>
      <select
        className="form-select form-select-sm"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">All</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function DateRangePicker({
  from,
  to,
  onFromChange,
  onToChange,
}: {
  from: string;
  to: string;
  onFromChange: (v: string) => void;
  onToChange: (v: string) => void;
}) {
  return (
    <div className="d-flex flex-wrap align-items-end gap-2">
      <div>
        <label className="text-label-xs mb-1 d-block">From</label>
        <input
          type="datetime-local"
          className="form-control form-control-sm"
          value={from}
          onChange={(e) => onFromChange(e.target.value)}
        />
      </div>
      <div>
        <label className="text-label-xs mb-1 d-block">To</label>
        <input
          type="datetime-local"
          className="form-control form-control-sm"
          value={to}
          onChange={(e) => onToChange(e.target.value)}
        />
      </div>
    </div>
  );
}

export function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="sochiot-card mb-3">
      <div className="mb-3 pb-2 border-bottom" style={{ borderColor: 'var(--sochiot-border)' }}>
        <h2 className="section-heading">{title}</h2>
        {description && <div className="text-label-xs mt-1">{description}</div>}
      </div>
      {children}
    </div>
  );
}

export function ConfigurationDrawer({
  open,
  title,
  subtitle,
  onClose,
  footer,
  children,
}: {
  open: boolean;
  title: string;
  subtitle?: string;
  onClose: () => void;
  footer?: React.ReactNode;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="sochiot-drawer-backdrop" onClick={onClose}>
      <div className="sochiot-drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="d-flex justify-content-between align-items-start p-3 border-bottom">
          <div>
            <h5 className="mb-0 fw-bold" style={{ color: 'var(--sochiot-navy)', fontSize: 16 }}>
              {title}
            </h5>
            {subtitle && <div className="text-label-xs mt-1">{subtitle}</div>}
          </div>
          <button type="button" className="btn btn-sm btn-light" onClick={onClose} aria-label="Close">
            <i className="bi bi-x-lg" />
          </button>
        </div>
        <div className="sochiot-drawer-body">{children}</div>
        {footer && (
          <div className="p-3 border-top bg-light d-flex justify-content-end gap-2">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export function ConfirmationModal({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  danger = false,
  loading = false,
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  danger?: boolean;
  loading?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  if (!open) return null;
  return (
    <div
      className="modal d-block"
      tabIndex={-1}
      style={{ backgroundColor: 'rgba(6, 26, 51, 0.5)' }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-sm" style={{ borderRadius: 12 }}>
          <div className="modal-header border-bottom">
            <h6 className="modal-title fw-bold" style={{ color: 'var(--sochiot-navy)' }}>
              {danger && <i className="bi bi-exclamation-triangle-fill text-danger me-2" />}
              {title}
            </h6>
            <button type="button" className="btn-close" onClick={onCancel} />
          </div>
          <div className="modal-body" style={{ fontSize: 13.5 }}>
            {message}
          </div>
          <div className="modal-footer border-top">
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={onCancel} disabled={loading}>
              Cancel
            </button>
            <button
              type="button"
              className={`btn btn-sm ${danger ? 'btn-danger' : 'btn-sochiot-primary'}`}
              onClick={onConfirm}
              disabled={loading}
            >
              {loading ? 'Processing...' : confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function EmptyState({
  icon = 'bi-inbox',
  title,
  message,
  action,
}: {
  icon?: string | React.ReactNode;
  title: string;
  message: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="text-center py-4 px-3">
      <div
        className="d-inline-flex align-items-center justify-content-center rounded-circle mb-2 border"
        style={{
          width: 46,
          height: 46,
          backgroundColor: '#F0F7FF',
          borderColor: '#DCEBFA',
          color: 'var(--sochiot-blue)',
        }}
      >
        {typeof icon === 'string' ? <i className={`bi ${icon}`} style={{ fontSize: 20 }} /> : icon}
      </div>
      <div className="fw-semibold" style={{ fontSize: 13.5, color: 'var(--sochiot-navy)' }}>
        {title}
      </div>
      <div className="text-label-xs mt-1 mb-2">{message}</div>
      {action}
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="alert alert-danger d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
      <div>
        <i className="bi bi-exclamation-octagon me-2" />
        <span>{message}</span>
      </div>
      {onRetry && (
        <button className="btn btn-sm btn-outline-danger" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}

export function LoadingSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="placeholder-glow py-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="mb-2">
          <span className="placeholder col-12 rounded-2" style={{ height: 28, opacity: 0.25 }} />
        </div>
      ))}
    </div>
  );
}

export function JsonViewer({ data, title }: { data: unknown; title?: string }) {
  const [copied, setCopied] = useState(false);
  const formatted = JSON.stringify(data, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-2">
        {title ? <span className="card-title-sm">{title}</span> : <span />}
        <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={handleCopy}>
          <i className={`bi ${copied ? 'bi-check2' : 'bi-clipboard'} me-1`} />
          {copied ? 'Copied' : 'Copy JSON'}
        </button>
      </div>
      <pre className="sochiot-code-box mb-0">{formatted}</pre>
    </div>
  );
}

export function CodeEditor({
  value,
  onChange,
  placeholder,
  rows = 4,
}: {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  rows?: number;
}) {
  return (
    <textarea
      className="form-control font-monospace"
      style={{ fontSize: 12.5, backgroundColor: '#0B192C', color: '#E2E8F0', borderColor: '#1E293B' }}
      rows={rows}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      spellCheck={false}
    />
  );
}

export function LiveValueCard({
  label,
  value,
  unit,
  subtext,
}: {
  label: string;
  value: string | number;
  unit?: string;
  subtext?: string;
}) {
  return (
    <div className="sochiot-card-compact">
      <div className="text-label-xs">{label}</div>
      <div className="d-flex align-items-baseline gap-1 mt-1">
        <span style={{ fontSize: 20, fontWeight: 700, color: 'var(--sochiot-navy)' }}>{value}</span>
        {unit && <span className="text-label-xs">{unit}</span>}
      </div>
      {subtext && <div className="text-label-xs mt-1">{subtext}</div>}
    </div>
  );
}

export function DeviceStatusCard({
  name,
  protocol,
  status,
  lastSeen,
}: {
  name: string;
  protocol: string;
  status: string;
  lastSeen?: string | null;
}) {
  return (
    <div className="sochiot-card-compact d-flex justify-content-between align-items-center">
      <div>
        <div className="fw-semibold">{name}</div>
        <div className="text-label-xs">{protocol}</div>
      </div>
      <div className="text-end">
        <StatusBadge status={status} />
        <div className="text-label-xs mt-1">{lastSeen ? new Date(lastSeen).toLocaleTimeString() : 'Never'}</div>
      </div>
    </div>
  );
}

export function PinMapPreview({ pins }: { pins: any[] }) {
  if (!pins || pins.length === 0) {
    return (
      <div className="alert alert-info mb-0" style={{ fontSize: 13 }}>
        <strong>Appliance Gateway Hardware Profile:</strong> This hardware platform uses fixed external industrial ports (RS-485, Ethernet LAN/WAN, 4G LTE, Wi-Fi) with no bare MCU GPIO pin mapping.
      </div>
    );
  }
  return (
    <div className="table-responsive">
      <table className="table sochiot-table">
        <thead>
          <tr>
            <th>Pin #</th>
            <th>GPIO</th>
            <th>Direction</th>
            <th>Function</th>
            <th>Logical Role</th>
          </tr>
        </thead>
        <tbody>
          {pins.map((p) => (
            <tr key={p.pinNumber}>
              <td className="fw-semibold">{p.pinNumber}</td>
              <td><code>{p.gpioName}</code></td>
              <td>{p.directionMode}</td>
              <td>{p.busFunction}</td>
              <td>{p.logicalTag ? <span className="badge bg-primary-subtle text-primary">{p.logicalTag}</span> : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const CLUSTER_PROTOCOL_DROPDOWN_OPTIONS = [
  { key: 'MODBUS_RTU', label: 'Modbus RTU (RS485 Serial)', route: 'modbus-rtu' },
  { key: 'MODBUS_TCP', label: 'Modbus TCP (Ethernet / LAN)', route: 'modbus-tcp' },
  { key: 'BACNET_IP', label: 'BACnet/IP (UDP)', route: 'bacnet' },
  { key: 'BACNET_MSTP', label: 'BACnet MS/TP (RS485)', route: 'bacnet' },
  { key: 'OPC_UA', label: 'OPC UA (Client / Secure Channel)', route: 'opcua' },
  { key: 'ONBOARD_IO', label: 'On-Board / Expander I/O Only', route: null },
] as const;

const COMMS_PROTOCOL_KEYS = ['MODBUS_RTU', 'MODBUS_TCP', 'BACNET_IP', 'BACNET_MSTP', 'OPC_UA'] as const;

export function getSelectedCommsProtocol(enabledProtocols: string[] = []): string {
  return (
    COMMS_PROTOCOL_KEYS.find((k) => enabledProtocols.includes(k)) ||
    (enabledProtocols.includes('ONBOARD_IO') ? 'ONBOARD_IO' : 'MODBUS_RTU')
  );
}

export function buildEnabledProtocolsList(selectedProtocol: string, enableOnboardIo: boolean): string[] {
  if (selectedProtocol === 'ONBOARD_IO') {
    return ['ONBOARD_IO'];
  }
  return enableOnboardIo ? [selectedProtocol, 'ONBOARD_IO'] : [selectedProtocol];
}

export function isCommsProtocolEnabled(
  enabledProtocols: string[] | undefined,
  protocolKey: 'MODBUS_RTU' | 'MODBUS_TCP' | 'BACNET' | 'OPC_UA'
): boolean {
  if (!enabledProtocols || enabledProtocols.length === 0) return false;
  if (protocolKey === 'BACNET') {
    return enabledProtocols.includes('BACNET_IP') || enabledProtocols.includes('BACNET_MSTP');
  }
  return enabledProtocols.includes(protocolKey);
}

export function ProtocolTabs({
  clusterUuid,
  enabledProtocols,
  activeProtocol,
}: {
  clusterUuid: string;
  enabledProtocols: string[];
  activeProtocol: string;
}) {
  const allTabs = [
    { key: 'MODBUS_RTU' as const, label: 'Modbus RTU', href: `/clusters/${clusterUuid}/comms/modbus-rtu`, icon: 'bi-usb-symbol' },
    { key: 'MODBUS_TCP' as const, label: 'Modbus TCP', href: `/clusters/${clusterUuid}/comms/modbus-tcp`, icon: 'bi-ethernet' },
    { key: 'BACNET' as const, label: 'BACnet', href: `/clusters/${clusterUuid}/comms/bacnet`, icon: 'bi-building-gear' },
    { key: 'OPC_UA' as const, label: 'OPC UA', href: `/clusters/${clusterUuid}/comms/opcua`, icon: 'bi-diagram-3' },
  ];

  const enabledTabs = allTabs.filter((t) => isCommsProtocolEnabled(enabledProtocols, t.key));
  const activeTabObj = allTabs.find((t) => t.key === activeProtocol);
  const currentEnabled = activeTabObj ? isCommsProtocolEnabled(enabledProtocols, activeTabObj.key) : false;
  const primaryEnabledTab = enabledTabs[0];

  return (
    <div className="mb-3">
      <div className="d-flex flex-wrap align-items-center gap-2">
        {allTabs.map((t) => {
          const isEnabled = isCommsProtocolEnabled(enabledProtocols, t.key);
          const isActive = activeProtocol === t.key;

          if (!isEnabled) {
            return (
              <button
                key={t.key}
                type="button"
                disabled
                aria-disabled="true"
                title="Disabled — select this protocol in Cluster Settings to enable"
                className="btn btn-sm d-inline-flex align-items-center gap-1"
                style={{
                  backgroundColor: '#F1F5F9',
                  borderColor: '#CBD5E1',
                  color: '#94A3B8',
                  cursor: 'not-allowed',
                  opacity: 0.7,
                }}
              >
                <i className={`bi ${t.icon}`} />
                <span>{t.label}</span>
                <i className="bi bi-lock-fill ms-1" style={{ fontSize: 10.5 }} />
              </button>
            );
          }

          return (
            <Link
              key={t.key}
              href={t.href}
              aria-current={isActive ? 'page' : undefined}
              className={`btn btn-sm ${isActive ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
            >
              <i className={`bi ${t.icon} me-1`} />
              {t.label}
            </Link>
          );
        })}
      </div>

      {!currentEnabled && (
        <div
          className="alert alert-warning d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3 mb-0 py-2 px-3"
          style={{ fontSize: 13, borderRadius: 10 }}
        >
          <div>
            <strong>{activeTabObj?.label || activeProtocol} is disabled</strong> for this Cluster.{' '}
            {primaryEnabledTab ? (
              <>
                Active protocol in Settings is <strong>{primaryEnabledTab.label}</strong>.
              </>
            ) : (
              <>No industrial communication protocol is currently enabled in Settings.</>
            )}
          </div>
          <div className="d-flex align-items-center gap-2">
            {primaryEnabledTab && (
              <Link href={primaryEnabledTab.href} className="btn btn-sm btn-sochiot-primary">
                Open {primaryEnabledTab.label}
              </Link>
            )}
            <Link href={`/clusters/${clusterUuid}/settings`} className="btn btn-sm btn-sochiot-outline">
              Change in Settings
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export function CommandHistoryTable({ commands }: { commands: any[] }) {
  if (!commands || commands.length === 0) {
    return <EmptyState title="No Commands Dispatched" message="Remote commands and ACKs will appear here." icon="bi-terminal" />;
  }
  return (
    <div className="table-responsive">
      <table className="table sochiot-table">
        <thead>
          <tr>
            <th>Timestamp</th>
            <th>User</th>
            <th>Action</th>
            <th>Payload</th>
            <th>Status</th>
            <th>Latency</th>
          </tr>
        </thead>
        <tbody>
          {commands.map((c) => (
            <tr key={c.id}>
              <td>{new Date(c.createdAt).toLocaleString()}</td>
              <td>{c.userEmail || 'System'}</td>
              <td className="fw-semibold">{c.action}</td>
              <td><code>{JSON.stringify(c.payloadJson)}</code></td>
              <td><StatusBadge status={c.status} /></td>
              <td>{c.latencyMs !== null && c.latencyMs !== undefined ? `${c.latencyMs} ms` : '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TelemetryChart({
  data,
  xKey,
  yKey,
  label,
  color = '#069FF0',
}: {
  data: any[];
  xKey: string;
  yKey: string;
  label: string;
  color?: string;
}) {
  if (!data || data.length === 0) {
    return <EmptyState title="No Chart Data" message="Waiting for recorded telemetry points." icon="bi-graph-up" />;
  }
  return (
    <div style={{ width: '100%', height: 240 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5EBF2" />
          <XAxis dataKey={xKey} tick={{ fontSize: 11, fill: '#64748B' }} />
          <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
          <Tooltip />
          <Line type="monotone" dataKey={yKey} name={label} stroke={color} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
