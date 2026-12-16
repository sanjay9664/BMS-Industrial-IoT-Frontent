import React from 'react';
import { Box, Cpu, Layers, Radio } from 'lucide-react';
import { Modal, StatusBadge } from '@/components/common/Primitives';
import type {
  DeviceEntity,
  DeviceTemplateItem,
  ModuleGroupEntity,
  ModuleTemplateItem,
  ModuleTypeItem,
  NetworkTemplateItem,
  NetworkingGatewayEntity,
} from '../ismartStore';

export type DetailRecord =
  | { kind: 'NETWORK_TEMPLATE'; item: NetworkTemplateItem }
  | { kind: 'MODULE_TYPE'; item: ModuleTypeItem }
  | { kind: 'MODULE_TEMPLATE'; item: ModuleTemplateItem }
  | { kind: 'DEVICE_TEMPLATE'; item: DeviceTemplateItem }
  | { kind: 'NETWORKING_GATEWAY'; item: NetworkingGatewayEntity; attachedDevices: DeviceEntity[] }
  | { kind: 'MODULE_GROUP'; item: ModuleGroupEntity }
  | { kind: 'DEVICE_ENTITY'; item: DeviceEntity };

function KeyValueGrid({ rows }: { rows: Array<{ label: string; value: React.ReactNode }> }) {
  return (
    <div
      className="border rounded-3 overflow-hidden mb-3"
      style={{ borderColor: '#E2E8F0' }}
    >
      <table className="table table-sm mb-0 align-middle">
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <th className="bg-light text-secondary fw-semibold px-3 py-2" style={{ width: '34%', fontSize: 12.5 }}>
                {r.label}
              </th>
              <td className="px-3 py-2" style={{ fontSize: 13 }}>
                {r.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ItemDetailModal({
  detail,
  onClose,
}: {
  detail: DetailRecord | null;
  onClose: () => void;
}) {
  if (!detail) return null;

  let title = '';
  if (detail.kind === 'NETWORK_TEMPLATE') title = `Network Template — ${detail.item.name}`;
  if (detail.kind === 'MODULE_TYPE') title = `Module Type — ${detail.item.displayName}`;
  if (detail.kind === 'MODULE_TEMPLATE') title = `Module Template — ${detail.item.name}`;
  if (detail.kind === 'DEVICE_TEMPLATE') title = `Device Template — ${detail.item.name}`;
  if (detail.kind === 'NETWORKING_GATEWAY') title = `Networking Gateway — ${detail.item.name}`;
  if (detail.kind === 'MODULE_GROUP') title = `Module Group — ${detail.item.name}`;
  if (detail.kind === 'DEVICE_ENTITY') title = `Device — ${detail.item.name}`;

  return (
    <Modal
      open={Boolean(detail)}
      size="lg"
      title={title}
      onClose={onClose}
      footer={
        <button type="button" className="btn btn-sm btn-sochiot-primary px-4" onClick={onClose}>
          Close
        </button>
      }
    >
      {detail.kind === 'NETWORK_TEMPLATE' && (
        <>
          <KeyValueGrid
            rows={[
              { label: 'Template Name', value: <span className="fw-semibold">{detail.item.name}</span> },
              { label: 'Node Type', value: <StatusBadge status="INFO" label={detail.item.nodeType} /> },
              { label: 'Configured Fields', value: detail.item.fields.length },
              { label: 'Last Updated', value: detail.item.lastUpdated },
            ]}
          />
          <h6 className="fw-bold mb-2">Network Fields ({detail.item.fields.length})</h6>
          <div className="sochiot-table-wrap">
            <table className="table sochiot-table">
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
                  <tr><td colSpan={4} className="text-center text-muted py-3">No fields defined</td></tr>
                ) : (
                  detail.item.fields.map((f) => (
                    <tr key={f.id}>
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

      {detail.kind === 'MODULE_TYPE' && (
        <KeyValueGrid
          rows={[
            { label: 'Display Name', value: <span className="fw-semibold">{detail.item.displayName}</span> },
            { label: 'System Name', value: <code>{detail.item.name}</code> },
            { label: 'Identifier', value: <span className="badge bg-light text-dark border">{detail.item.identifier}</span> },
            { label: 'Description', value: detail.item.description || '--' },
          ]}
        />
      )}

      {detail.kind === 'MODULE_TEMPLATE' && (
        <>
          <KeyValueGrid
            rows={[
              { label: 'Template Name', value: <span className="fw-semibold">{detail.item.name}</span> },
              { label: 'Module Type', value: <code>{detail.item.moduleType}</code> },
              { label: 'Module SubType', value: detail.item.moduleSubType },
              { label: 'Last Updated', value: detail.item.lastUpdated },
            ]}
          />
          <h6 className="fw-bold mb-2">Setting Fields ({detail.item.settingFields.length})</h6>
          <div className="sochiot-table-wrap mb-3">
            <table className="table sochiot-table">
              <thead>
                <tr>
                  <th>Field Name</th>
                  <th>Display Name</th>
                  <th>Data Type</th>
                  <th>Unit</th>
                  <th>Default</th>
                  <th>Command</th>
                </tr>
              </thead>
              <tbody>
                {detail.item.settingFields.length === 0 ? (
                  <tr><td colSpan={6} className="text-center text-muted py-3">No setting fields</td></tr>
                ) : (
                  detail.item.settingFields.map((f) => (
                    <tr key={f.id}>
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
            <table className="table sochiot-table">
              <thead>
                <tr>
                  <th>Field Name</th>
                  <th>Display Name</th>
                  <th>Data Type</th>
                  <th>Unit</th>
                  <th>Default</th>
                </tr>
              </thead>
              <tbody>
                {detail.item.eventFields.length === 0 ? (
                  <tr><td colSpan={5} className="text-center text-muted py-3">No event fields</td></tr>
                ) : (
                  detail.item.eventFields.map((f) => (
                    <tr key={f.id}>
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

      {detail.kind === 'DEVICE_TEMPLATE' && (
        <>
          <KeyValueGrid
            rows={[
              { label: 'Template Name', value: <span className="fw-semibold">{detail.item.name}</span> },
              { label: 'Description', value: detail.item.description || '--' },
              { label: 'In Use Entities', value: detail.item.inUseEntities },
              { label: 'Last Updated', value: detail.item.lastUpdated },
            ]}
          />
          <h6 className="fw-bold mb-2">Included Modules ({detail.item.modules.length})</h6>
          <div className="sochiot-table-wrap">
            <table className="table sochiot-table">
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
                    <tr key={m.id}>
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

      {detail.kind === 'NETWORKING_GATEWAY' && (
        <>
          <KeyValueGrid
            rows={[
              {
                label: 'Gateway Name',
                value: (
                  <span className="fw-semibold d-inline-flex align-items-center gap-2">
                    <Radio size={14} className="text-primary" />
                    {detail.item.name}
                  </span>
                ),
              },
              { label: 'Location', value: detail.item.locationPath },
              { label: 'Hardware Type', value: <StatusBadge status="INFO" label={detail.item.hardwareType} /> },
              { label: 'Connection Type', value: detail.item.connectionType },
              { label: 'Network Template', value: <code>{detail.item.templateName}</code> },
              { label: 'Mobility / Icon', value: `${detail.item.mobilityType} · ${detail.item.icon}` },
              { label: 'Child Device Nodes', value: detail.item.numberOfNodes },
              { label: 'Last Updated', value: detail.item.lastUpdated },
            ]}
          />

          <h6 className="fw-bold mb-2">Network Fields ({detail.item.networkFields.length})</h6>
          <div className="sochiot-table-wrap mb-3">
            <table className="table sochiot-table">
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
                    <tr key={f.fieldName}>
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
            <table className="table sochiot-table">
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
                    <tr key={d.id}>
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

      {detail.kind === 'MODULE_GROUP' && (
        <KeyValueGrid
          rows={[
            {
              label: 'Group Name',
              value: (
                <span className="fw-semibold d-inline-flex align-items-center gap-2">
                  <Layers size={14} className="text-info" />
                  {detail.item.name}
                </span>
              ),
            },
            { label: 'Location', value: detail.item.locationPath },
            { label: 'Module Type', value: <code>{detail.item.moduleType}</code> },
            { label: 'Last Updated', value: detail.item.lastUpdated },
          ]}
        />
      )}

      {detail.kind === 'DEVICE_ENTITY' && (
        <>
          <KeyValueGrid
            rows={[
              {
                label: 'Device Name',
                value: (
                  <span className="fw-semibold d-inline-flex align-items-center gap-2">
                    <Cpu size={14} className="text-success" />
                    {detail.item.name}
                  </span>
                ),
              },
              { label: 'Location', value: detail.item.locationPath },
              { label: 'Parent Networking Gateway', value: <span className="fw-semibold text-primary">{detail.item.parentNode}</span> },
              { label: 'Connection Type', value: detail.item.connectionType },
              { label: 'Device Template', value: <code>{detail.item.templateName}</code> },
              { label: 'Hardware Icon / Mobility', value: `${detail.item.icon} · ${detail.item.mobilityType}` },
              {
                label: 'Coordinates',
                value:
                  detail.item.latitude && detail.item.longitude
                    ? <code>{detail.item.latitude}, {detail.item.longitude}</code>
                    : '--',
              },
              { label: 'Last Updated', value: detail.item.lastUpdated },
            ]}
          />
          <h6 className="fw-bold mb-2">Attached Modules ({detail.item.modules.length})</h6>
          <div className="sochiot-table-wrap">
            <table className="table sochiot-table">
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
                    <tr key={`${m.moduleName}-${m.moduleNumber}`}>
                      <td className="fw-semibold d-flex align-items-center gap-2">
                        <Box size={13} className="text-primary" />
                        <span>{m.moduleName}</span>
                      </td>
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
    </Modal>
  );
}
