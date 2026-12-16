import React from 'react';
import { ArrowLeft, Box, Cpu, Layers, Radio } from 'lucide-react';
import { StatusBadge } from '@/components/common/Primitives';
import type { DetailRecord } from './DetailModalViews';

function CompactMetricTile({
  label,
  value,
  sublabel,
  icon,
  tone = 'info',
}: {
  label: string;
  value: React.ReactNode;
  sublabel?: string;
  icon: React.ReactNode;
  tone?: 'info' | 'navy' | 'success' | 'warning';
}) {
  const palette =
    tone === 'success'
      ? { bg: '#ECFDF5', color: '#15803D', border: '#A7F3D0' }
      : tone === 'warning'
        ? { bg: '#FFFBEB', color: '#B45309', border: '#FDE68A' }
        : tone === 'navy'
          ? { bg: '#F1F5F9', color: '#0F294A', border: '#CBD5E1' }
          : { bg: '#EFF6FF', color: '#1D4ED8', border: '#BFDBFE' };

  return (
    <div
      className="ismart-count-tile d-flex align-items-center gap-3 px-3 py-2 h-100"
      style={{ minHeight: 62 }}
      title={typeof value === 'string' ? value : sublabel}
    >
      <div
        className="d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
        style={{
          width: 34,
          height: 34,
          backgroundColor: palette.bg,
          color: palette.color,
          border: `1px solid ${palette.border}`,
        }}
      >
        {icon}
      </div>
      <div className="overflow-hidden flex-grow-1">
        <div
          className="text-uppercase fw-semibold text-truncate"
          style={{ fontSize: 10.5, letterSpacing: '0.05em', color: '#64748B' }}
        >
          {label}
        </div>
        <div
          className="fw-bold text-truncate tabular-nums"
          style={{ fontSize: 14.5, color: '#0F172A', lineHeight: 1.3 }}
        >
          {value}
        </div>
        {sublabel && (
          <div className="text-truncate" style={{ fontSize: 11, color: '#94A3B8' }}>
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
}

export function ItemDetailPage({
  detail,
  onBack,
}: {
  detail: DetailRecord;
  onBack: () => void;
}) {
  let categoryLabel = '';
  let itemTitle = '';

  if (detail.kind === 'NETWORK_TEMPLATE') {
    categoryLabel = 'Templates / Network Template';
    itemTitle = detail.item.name;
  } else if (detail.kind === 'MODULE_TYPE') {
    categoryLabel = 'Templates / Module Type';
    itemTitle = detail.item.displayName;
  } else if (detail.kind === 'MODULE_TEMPLATE') {
    categoryLabel = 'Templates / Module Template';
    itemTitle = detail.item.name;
  } else if (detail.kind === 'DEVICE_TEMPLATE') {
    categoryLabel = 'Templates / Device Template';
    itemTitle = detail.item.name;
  } else if (detail.kind === 'NETWORKING_GATEWAY') {
    categoryLabel = 'Entities / Networking Gateway';
    itemTitle = detail.item.name;
  } else if (detail.kind === 'MODULE_GROUP') {
    categoryLabel = 'Entities / Module Groups';
    itemTitle = detail.item.name;
  } else if (detail.kind === 'DEVICE_ENTITY') {
    categoryLabel = 'Entities / Devices';
    itemTitle = detail.item.name;
  }

  return (
    <div className="sochiot-elevated-card">
      {/* Top Page Bar with Back Button */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 pb-3 mb-3 border-bottom">
        <div className="d-flex align-items-center gap-3">
          <button
            type="button"
            className="btn btn-sm btn-sochiot-outline d-inline-flex align-items-center gap-2 px-3"
            onClick={onBack}
          >
            <ArrowLeft size={15} />
            <span>Back to List</span>
          </button>
          <div>
            <div className="text-label-xs">{categoryLabel}</div>
            <h5 className="fw-bold mb-0" style={{ color: '#0F172A' }}>
              {itemTitle}
            </h5>
          </div>
        </div>
        <StatusBadge status="ACTIVE" label="VERIFIED" />
      </div>

      {/* 1. Network Template Full Page */}
      {detail.kind === 'NETWORK_TEMPLATE' && (
        <>
          <div className="row g-2 mb-3">
            <div className="col-sm-4">
              <CompactMetricTile label="Node Type" value={detail.item.nodeType} icon={<Radio size={15} />} tone="info" />
            </div>
            <div className="col-sm-4">
              <CompactMetricTile label="Configured Fields" value={detail.item.fields.length} icon={<Layers size={15} />} tone="navy" />
            </div>
            <div className="col-sm-4">
              <CompactMetricTile label="Last Updated" value={detail.item.lastUpdated} icon={<Box size={15} />} tone="success" />
            </div>
          </div>

          <h6 className="fw-bold mb-2">Network Fields ({detail.item.fields.length})</h6>
          <div className="sochiot-table-wrap">
            <table className="table ismart-list-table">
              <thead>
                <tr>
                  <th>Display Name</th>
                  <th>Field Name</th>
                  <th>Field Type</th>
                  <th>Data Type</th>
                </tr>
              </thead>
              <tbody>
                {detail.item.fields.length === 0 ? (
                  <tr><td colSpan={4} className="text-center text-muted py-4">No fields defined</td></tr>
                ) : (
                  detail.item.fields.map((f) => (
                    <tr key={f.id} title={f.displayName}>
                      <td className="fw-semibold">{f.displayName}</td>
                      <td><code>{f.fieldName}</code></td>
                      <td><StatusBadge status={f.fieldType === 'Write' ? 'WARNING' : 'INFO'} label={f.fieldType} /></td>
                      <td>{f.dataType}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* 2. Module Type Full Page */}
      {detail.kind === 'MODULE_TYPE' && (
        <div className="row g-3 align-items-start">
          <div className="col-md-3">
            <CompactMetricTile label="Identifier" value={detail.item.identifier} icon={<Layers size={15} />} tone="info" />
          </div>
          <div className="col-md-9">
            <div className="border rounded-3 overflow-hidden" style={{ borderColor: '#E2E8F0' }}>
              <table className="table table-sm mb-0 align-middle">
                <tbody>
                  <tr>
                    <th className="bg-light text-secondary px-3 py-2" style={{ width: '32%' }}>Display Name</th>
                    <td className="px-3 py-2 fw-semibold">{detail.item.displayName}</td>
                  </tr>
                  <tr>
                    <th className="bg-light text-secondary px-3 py-2">System Name</th>
                    <td className="px-3 py-2"><code>{detail.item.name}</code></td>
                  </tr>
                  <tr>
                    <th className="bg-light text-secondary px-3 py-2">Identifier</th>
                    <td className="px-3 py-2">{detail.item.identifier}</td>
                  </tr>
                  <tr>
                    <th className="bg-light text-secondary px-3 py-2">Description</th>
                    <td className="px-3 py-2">{detail.item.description || '--'}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 3. Module Template Full Page */}
      {detail.kind === 'MODULE_TEMPLATE' && (
        <>
          <div className="row g-2 mb-3">
            <div className="col-6 col-md-3">
              <CompactMetricTile label="Module Type" value={detail.item.moduleType} icon={<Layers size={15} />} tone="info" />
            </div>
            <div className="col-6 col-md-3">
              <CompactMetricTile label="SubType" value={detail.item.moduleSubType} icon={<Box size={15} />} tone="navy" />
            </div>
            <div className="col-6 col-md-3">
              <CompactMetricTile label="Setting Fields" value={detail.item.settingFields.length} icon={<Cpu size={15} />} tone="success" />
            </div>
            <div className="col-6 col-md-3">
              <CompactMetricTile label="Event Fields" value={detail.item.eventFields.length} icon={<Radio size={15} />} tone="warning" />
            </div>
          </div>

          <h6 className="fw-bold mb-2">Setting Fields ({detail.item.settingFields.length})</h6>
          <div className="sochiot-table-wrap mb-3">
            <table className="table ismart-list-table">
              <thead>
                <tr>
                  <th>Field Name</th>
                  <th>Display Name</th>
                  <th>Data Type</th>
                  <th>Unit</th>
                  <th>Default Value</th>
                  <th>Use as Command</th>
                </tr>
              </thead>
              <tbody>
                {detail.item.settingFields.length === 0 ? (
                  <tr><td colSpan={6} className="text-center text-muted py-3">No setting fields</td></tr>
                ) : (
                  detail.item.settingFields.map((f) => (
                    <tr key={f.id} title={f.displayName}>
                      <td><code>{f.fieldName}</code></td>
                      <td className="fw-semibold">{f.displayName}</td>
                      <td>{f.dataType}</td>
                      <td>{f.unit || '--'}</td>
                      <td><code>{f.defaultValue || '--'}</code></td>
                      <td>{f.useAsCommand ? <StatusBadge status="ACTIVE" label="YES" /> : 'No'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <h6 className="fw-bold mb-2">Event Fields ({detail.item.eventFields.length})</h6>
          <div className="sochiot-table-wrap">
            <table className="table ismart-list-table">
              <thead>
                <tr>
                  <th>Field Name</th>
                  <th>Display Name</th>
                  <th>Data Type</th>
                  <th>Unit</th>
                  <th>Default Value</th>
                </tr>
              </thead>
              <tbody>
                {detail.item.eventFields.length === 0 ? (
                  <tr><td colSpan={5} className="text-center text-muted py-3">No event fields</td></tr>
                ) : (
                  detail.item.eventFields.map((f) => (
                    <tr key={f.id} title={f.displayName}>
                      <td><code>{f.fieldName}</code></td>
                      <td className="fw-semibold">{f.displayName}</td>
                      <td>{f.dataType}</td>
                      <td>{f.unit || '--'}</td>
                      <td><code>{f.defaultValue || '--'}</code></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* 4. Device Template Full Page */}
      {detail.kind === 'DEVICE_TEMPLATE' && (
        <>
          <div className="row g-2 mb-3">
            <div className="col-sm-4">
              <CompactMetricTile label="Mapped Modules" value={detail.item.modules.length} icon={<Layers size={15} />} tone="info" />
            </div>
            <div className="col-sm-4">
              <CompactMetricTile label="In Use Entities" value={detail.item.inUseEntities} icon={<Cpu size={15} />} tone="success" />
            </div>
            <div className="col-sm-4">
              <CompactMetricTile label="Last Updated" value={detail.item.lastUpdated} icon={<Box size={15} />} tone="navy" />
            </div>
          </div>

          <div className="p-2 px-3 rounded-3 border bg-light mb-3" style={{ borderColor: '#E2E8F0' }}>
            <div className="text-label-xs">Description</div>
            <div className="fw-medium small">{detail.item.description || 'No description provided.'}</div>
          </div>

          <h6 className="fw-bold mb-2">Included Modules ({detail.item.modules.length})</h6>
          <div className="sochiot-table-wrap">
            <table className="table ismart-list-table">
              <thead>
                <tr>
                  <th>Module Name</th>
                  <th>Module Number</th>
                  <th>Module Type</th>
                  <th>Module Template</th>
                </tr>
              </thead>
              <tbody>
                {detail.item.modules.length === 0 ? (
                  <tr><td colSpan={4} className="text-center text-muted py-3">No modules attached</td></tr>
                ) : (
                  detail.item.modules.map((m) => (
                    <tr key={m.id} title={m.moduleName}>
                      <td className="fw-semibold">{m.moduleName}</td>
                      <td>{m.moduleNumber}</td>
                      <td><code>{m.moduleType}</code></td>
                      <td>{m.moduleTemplate}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* 5. Networking Gateway Full Page */}
      {detail.kind === 'NETWORKING_GATEWAY' && (
        <>
          <div className="row g-2 mb-3">
            <div className="col-6 col-md-3">
              <CompactMetricTile label="Hardware Type" value={detail.item.hardwareType} icon={<Radio size={15} />} tone="info" />
            </div>
            <div className="col-6 col-md-3">
              <CompactMetricTile label="Connection" value={detail.item.connectionType} icon={<Box size={15} />} tone="navy" />
            </div>
            <div className="col-6 col-md-3">
              <CompactMetricTile label="Child Nodes" value={detail.item.numberOfNodes} icon={<Cpu size={15} />} tone="success" />
            </div>
            <div className="col-6 col-md-3">
              <CompactMetricTile label="Template" value={detail.item.templateName} icon={<Layers size={15} />} tone="info" />
            </div>
          </div>

          <div className="border rounded-3 overflow-hidden mb-3" style={{ borderColor: '#E2E8F0' }}>
            <table className="table table-sm mb-0 align-middle">
              <tbody>
                <tr>
                  <th className="bg-light text-secondary px-3 py-2" style={{ width: '25%' }}>Location Scope</th>
                  <td className="px-3 py-2 fw-medium">{detail.item.locationPath}</td>
                </tr>
                <tr>
                  <th className="bg-light text-secondary px-3 py-2">Hardware Icon &amp; Mobility</th>
                  <td className="px-3 py-2">{detail.item.icon} · {detail.item.mobilityType}</td>
                </tr>
                <tr>
                  <th className="bg-light text-secondary px-3 py-2">Last Updated</th>
                  <td className="px-3 py-2">{detail.item.lastUpdated}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h6 className="fw-bold mb-2">Network Fields ({detail.item.networkFields.length})</h6>
          <div className="sochiot-table-wrap mb-3">
            <table className="table ismart-list-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Data Type</th>
                  <th>Field Type</th>
                  <th>Value</th>
                  <th>Supported Value</th>
                </tr>
              </thead>
              <tbody>
                {detail.item.networkFields.length === 0 ? (
                  <tr><td colSpan={5} className="text-center text-muted py-3">No network fields configured</td></tr>
                ) : (
                  detail.item.networkFields.map((f) => (
                    <tr key={f.fieldName} title={f.fieldName}>
                      <td className="fw-semibold">{f.fieldName}</td>
                      <td>{f.dataType}</td>
                      <td>{f.fieldType}</td>
                      <td><code>{f.value || '--'}</code></td>
                      <td>{f.supportedValue}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <h6 className="fw-bold mb-2">Connected Devices ({detail.attachedDevices.length})</h6>
          <div className="sochiot-table-wrap">
            <table className="table ismart-list-table">
              <thead>
                <tr>
                  <th>Device Name</th>
                  <th>Template</th>
                  <th>Modules</th>
                  <th>Last Updated</th>
                </tr>
              </thead>
              <tbody>
                {detail.attachedDevices.length === 0 ? (
                  <tr><td colSpan={4} className="text-center text-muted py-3">No child devices attached yet</td></tr>
                ) : (
                  detail.attachedDevices.map((d) => (
                    <tr key={d.id} title={d.name}>
                      <td className="fw-semibold">{d.name}</td>
                      <td><code>{d.templateName}</code></td>
                      <td>{d.modules.length}</td>
                      <td>{d.lastUpdated}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* 6. Module Group Full Page */}
      {detail.kind === 'MODULE_GROUP' && (
        <div className="border rounded-3 overflow-hidden" style={{ borderColor: '#E2E8F0' }}>
          <table className="table table-sm mb-0 align-middle">
            <tbody>
              <tr>
                <th className="bg-light text-secondary px-3 py-2" style={{ width: '28%' }}>Group Name</th>
                <td className="px-3 py-2 fw-semibold">{detail.item.name}</td>
              </tr>
              <tr>
                <th className="bg-light text-secondary px-3 py-2">Location</th>
                <td className="px-3 py-2">{detail.item.locationPath}</td>
              </tr>
              <tr>
                <th className="bg-light text-secondary px-3 py-2">Module Type</th>
                <td className="px-3 py-2"><code>{detail.item.moduleType}</code></td>
              </tr>
              <tr>
                <th className="bg-light text-secondary px-3 py-2">Last Updated</th>
                <td className="px-3 py-2">{detail.item.lastUpdated}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* 7. Device Entity Full Page */}
      {detail.kind === 'DEVICE_ENTITY' && (
        <>
          <div className="row g-2 mb-3">
            <div className="col-6 col-md-3">
              <CompactMetricTile label="Parent Gateway" value={detail.item.parentNode} icon={<Radio size={15} />} tone="info" />
            </div>
            <div className="col-6 col-md-3">
              <CompactMetricTile label="Template" value={detail.item.templateName} icon={<Layers size={15} />} tone="navy" />
            </div>
            <div className="col-6 col-md-3">
              <CompactMetricTile label="Total Modules" value={detail.item.modules.length} icon={<Box size={15} />} tone="success" />
            </div>
            <div className="col-6 col-md-3">
              <CompactMetricTile label="Connection" value={detail.item.connectionType} icon={<Cpu size={15} />} tone="info" />
            </div>
          </div>

          <div className="border rounded-3 overflow-hidden mb-3" style={{ borderColor: '#E2E8F0' }}>
            <table className="table table-sm mb-0 align-middle">
              <tbody>
                <tr>
                  <th className="bg-light text-secondary px-3 py-2" style={{ width: '25%' }}>Location Scope</th>
                  <td className="px-3 py-2">{detail.item.locationPath}</td>
                </tr>
                <tr>
                  <th className="bg-light text-secondary px-3 py-2">Hardware Icon &amp; Mobility</th>
                  <td className="px-3 py-2">{detail.item.icon} · {detail.item.mobilityType}</td>
                </tr>
                <tr>
                  <th className="bg-light text-secondary px-3 py-2">Coordinates</th>
                  <td className="px-3 py-2">
                    {detail.item.latitude && detail.item.longitude
                      ? <code>{detail.item.latitude}, {detail.item.longitude}</code>
                      : '--'}
                  </td>
                </tr>
                <tr>
                  <th className="bg-light text-secondary px-3 py-2">Last Updated</th>
                  <td className="px-3 py-2">{detail.item.lastUpdated}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h6 className="fw-bold mb-2">Attached Modules ({detail.item.modules.length})</h6>
          <div className="sochiot-table-wrap">
            <table className="table ismart-list-table">
              <thead>
                <tr>
                  <th>Module Name</th>
                  <th>Module Number</th>
                  <th>Module Type</th>
                  <th>Module SubType</th>
                </tr>
              </thead>
              <tbody>
                {detail.item.modules.length === 0 ? (
                  <tr><td colSpan={4} className="text-center text-muted py-3">No modules configured</td></tr>
                ) : (
                  detail.item.modules.map((m) => (
                    <tr key={`${m.moduleName}-${m.moduleNumber}`} title={m.moduleName}>
                      <td className="fw-semibold">{m.moduleName}</td>
                      <td>{m.moduleNumber}</td>
                      <td><code>{m.moduleType}</code></td>
                      <td>{m.moduleSubType}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
