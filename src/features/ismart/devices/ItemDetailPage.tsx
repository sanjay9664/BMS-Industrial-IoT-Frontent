import React, { useState } from 'react';
import { AlertTriangle, ArrowLeft, Cpu, Eye, Pencil, Radio } from 'lucide-react';
import { Modal } from '@/components/common/Primitives';
import { getStoredToken, isStandaloneMode } from '@/lib/api';
import type { DetailRecord } from './DetailModalViews';
import {
  deleteDeviceEntityInBackend,
  updateDeviceEntityInBackend,
} from '../ismartApi';
import { useIsmartStore, type ModuleTemplateField, type TemplateDataType } from '../ismartStore';
import { useUiStore } from '@/stores/uiStore';

const DATA_TYPES: TemplateDataType[] = [
  'Boolean',
  'Binary',
  'Date',
  'Date Time',
  'Integer',
  'Decimal',
  'Text Short',
  'Text Long',
];

export function ItemDetailPage({
  detail,
  onBack,
  onSelectDetail,
}: {
  detail: DetailRecord;
  onBack: () => void;
  onSelectDetail?: (next: DetailRecord) => void;
}) {
  const locations = useIsmartStore((s) => s.locations);
  const deviceTemplates = useIsmartStore((s) => s.deviceTemplates);
  const moduleTemplates = useIsmartStore((s) => s.moduleTemplates);
  const networkingGateways = useIsmartStore((s) => s.networkingGateways);
  const deviceEntities = useIsmartStore((s) => s.deviceEntities);
  const addModuleTemplateField = useIsmartStore((s) => s.addModuleTemplateField);
  const updateDeviceTemplate = useIsmartStore((s) => s.updateDeviceTemplate);
  const deleteDeviceTemplate = useIsmartStore((s) => s.deleteDeviceTemplate);
  const updateNetworkingGateway = useIsmartStore((s) => s.updateNetworkingGateway);
  const deleteNetworkingGateway = useIsmartStore((s) => s.deleteNetworkingGateway);
  const updateDeviceEntity = useIsmartStore((s) => s.updateDeviceEntity);
  const deleteDeviceEntity = useIsmartStore((s) => s.deleteDeviceEntity);
  const addToast = useUiStore((s) => s.addToast);
  const liveBackendEnabled = !isStandaloneMode();

  const [modFieldTab, setModFieldTab] = useState<'SETTING' | 'EVENT'>('SETTING');
  const [addFieldOpen, setAddFieldOpen] = useState(false);
  const [newField, setNewField] = useState({
    fieldName: '',
    displayName: '',
    dataType: 'Integer' as TemplateDataType,
    unit: '',
    multiplier: '1',
    defaultValue: '0',
    commandAlias: '',
    supportedValues: '',
    useAsCommand: false,
  });

  const [editDtOpen, setEditDtOpen] = useState(false);
  const [editDtName, setEditDtName] = useState('');
  const [editDtDesc, setEditDtDesc] = useState('');

  const [editGwOpen, setEditGwOpen] = useState(false);
  const [editGwForm, setEditGwForm] = useState({
    name: '',
    hardwareId: '',
    hardwareMode: 'Online' as 'Online' | 'Offline',
    hardwareType: 'Cluster',
    connectionType: 'Have Device Nodes',
    mobilityType: 'Static' as 'Static' | 'Moving',
    icon: 'AccessPoint',
    locationPath: '',
  });

  const [editDevOpen, setEditDevOpen] = useState(false);
  const [editDevForm, setEditDevForm] = useState({
    name: '',
    hardwareId: '',
    hardwareMode: 'Online' as 'Online' | 'Offline',
    connectionType: 'Through Network Hardware',
    mobilityType: 'Static' as 'Static' | 'Moving',
    icon: 'Device',
    locationPath: '',
    latitude: '',
    longitude: '',
  });

  const [editModIdx, setEditModIdx] = useState<number | null>(null);
  const [editModForm, setEditModForm] = useState({
    moduleName: '',
    moduleNumber: '1',
    moduleType: 'general',
    moduleSubType: '',
  });

  let viewHeading = '';
  if (detail.kind === 'NETWORK_TEMPLATE') viewHeading = 'View Network Template';
  else if (detail.kind === 'MODULE_TYPE') viewHeading = 'View Module Type';
  else if (detail.kind === 'MODULE_TEMPLATE') viewHeading = 'View Module Template';
  else if (detail.kind === 'DEVICE_TEMPLATE') viewHeading = 'View Device Template';
  else if (detail.kind === 'NETWORKING_GATEWAY') viewHeading = 'View Networking Hardware';
  else if (detail.kind === 'MODULE_GROUP') viewHeading = `Module Group — ${detail.item.name}`;
  else if (detail.kind === 'DEVICE_ENTITY') viewHeading = 'View Device';

  // Live store lookup so edits / added fields reflect immediately
  const liveModTpl =
    detail.kind === 'MODULE_TEMPLATE'
      ? moduleTemplates.find((m) => m.id === detail.item.id) || detail.item
      : null;

  const liveDevTpl =
    detail.kind === 'DEVICE_TEMPLATE'
      ? deviceTemplates.find((d) => d.id === detail.item.id) || detail.item
      : null;

  const liveGw =
    detail.kind === 'NETWORKING_GATEWAY'
      ? networkingGateways.find((g) => g.id === detail.item.id) || detail.item
      : null;

  const liveDev =
    detail.kind === 'DEVICE_ENTITY'
      ? deviceEntities.find((d) => d.id === detail.item.id) || detail.item
      : null;

  const modAssociatedWithDevice = liveModTpl
    ? deviceTemplates.some((dt) => dt.modules.some((m) => m.moduleTemplate === liveModTpl.name))
    : false;

  return (
    <div className="sochiot-elevated-card">
      {/* Top Page Header matching reference screenshots */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 pb-3 mb-3 border-bottom">
        <button
          type="button"
          className="btn btn-link text-decoration-none p-0 d-inline-flex align-items-center gap-2 text-dark fw-semibold"
          style={{ fontSize: 16 }}
          onClick={onBack}
        >
          <ArrowLeft size={17} />
          <span>{viewHeading}</span>
        </button>

        <button
          type="button"
          className="btn btn-sm btn-sochiot-outline px-3"
          onClick={onBack}
        >
          Back to List
        </button>
      </div>

      {/* 1. View Network Template */}
      {detail.kind === 'NETWORK_TEMPLATE' && (
        <>
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <div className="text-muted small mb-1">Name:</div>
              <div className="fw-medium" style={{ fontSize: 14, color: '#0F172A' }}>
                {detail.item.name}
              </div>
            </div>
            <div className="col-md-6">
              <div className="text-muted small mb-1">Network Template Type:</div>
              <div className="fw-medium" style={{ fontSize: 14, color: '#0F172A' }}>
                {detail.item.nodeType}
              </div>
            </div>
          </div>

          <h6 className="fw-bold mb-2">Network Fields</h6>
          <div className="sochiot-table-wrap">
            <table className="table ismart-list-table">
              <thead>
                <tr>
                  <th>Field Name</th>
                  <th>Display Name</th>
                  <th>Field Type</th>
                  <th>Data Type</th>
                  <th>Supported Values</th>
                </tr>
              </thead>
              <tbody>
                {detail.item.fields.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center text-muted py-4">
                      No network fields configured
                    </td>
                  </tr>
                ) : (
                  detail.item.fields.map((f) => (
                    <tr key={f.id} title={f.displayName}>
                      <td className="fw-medium">{f.fieldName}</td>
                      <td>{f.displayName}</td>
                      <td>{f.fieldType}</td>
                      <td>{f.dataType}</td>
                      <td className="text-muted small font-monospace">{f.supportedValues || ''}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* 2. View Module Type */}
      {detail.kind === 'MODULE_TYPE' && (
        <div className="row g-4 py-2">
          <div className="col-md-6">
            <div className="text-muted small mb-1">Name:</div>
            <div className="fw-medium" style={{ fontSize: 14 }}>{detail.item.name}</div>
          </div>
          <div className="col-md-6">
            <div className="text-muted small mb-1">Display Name:</div>
            <div className="fw-medium" style={{ fontSize: 14 }}>{detail.item.displayName}</div>
          </div>
          <div className="col-md-6">
            <div className="text-muted small mb-1">Identifier:</div>
            <div className="fw-medium" style={{ fontSize: 14 }}>{detail.item.identifier}</div>
          </div>
          <div className="col-md-6">
            <div className="text-muted small mb-1">Description:</div>
            <div className="fw-medium" style={{ fontSize: 14 }}>{detail.item.description || '--'}</div>
          </div>
        </div>
      )}

      {/* 3. View Module Template */}
      {detail.kind === 'MODULE_TEMPLATE' && liveModTpl && (
        <>
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <div className="text-muted small mb-1">Name:</div>
              <div className="fw-medium" style={{ fontSize: 14 }}>{liveModTpl.name}</div>
            </div>
            <div className="col-md-4">
              <div className="text-muted small mb-1">Module Type:</div>
              <div className="fw-medium" style={{ fontSize: 14 }}>{liveModTpl.moduleType}</div>
            </div>
            <div className="col-md-4">
              <div className="text-muted small mb-1">Module SubType:</div>
              <div className="fw-medium" style={{ fontSize: 14 }}>{liveModTpl.moduleSubType}</div>
            </div>
          </div>

          <div className="sochiot-tabs mb-3">
            <button
              type="button"
              className={`btn btn-link text-decoration-none sochiot-tab-link ${modFieldTab === 'SETTING' ? 'active' : ''}`}
              onClick={() => setModFieldTab('SETTING')}
            >
              Setting Fields
            </button>
            <button
              type="button"
              className={`btn btn-link text-decoration-none sochiot-tab-link ${modFieldTab === 'EVENT' ? 'active' : ''}`}
              onClick={() => setModFieldTab('EVENT')}
            >
              Event Fields
            </button>
          </div>

          <div className="sochiot-table-wrap mb-3">
            <table className="table ismart-list-table">
              <thead>
                <tr>
                  <th>Field Name</th>
                  <th>Display Name</th>
                  <th>Data Type</th>
                  <th>Default value</th>
                  <th>Unit</th>
                  <th>Multiplier</th>
                  <th>Command Alias</th>
                  <th>Supported Value</th>
                </tr>
              </thead>
              <tbody>
                {(modFieldTab === 'SETTING' ? liveModTpl.settingFields : liveModTpl.eventFields).length === 0 ? (
                  <tr>
                    <td colSpan={8} className="text-center text-muted py-4">
                      No fields configured
                    </td>
                  </tr>
                ) : (
                  (modFieldTab === 'SETTING' ? liveModTpl.settingFields : liveModTpl.eventFields).map((f) => (
                    <tr key={f.id} title={f.displayName}>
                      <td className="fw-medium">{f.fieldName}</td>
                      <td>{f.displayName}</td>
                      <td>{f.dataType}</td>
                      <td>{f.defaultValue || '0'}</td>
                      <td>{f.unit || '--'}</td>
                      <td>{f.multiplier || '--'}</td>
                      <td>{f.commandAlias || '--'}</td>
                      <td>{f.supportedValues || ''}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-3">
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary px-3"
              onClick={() => setAddFieldOpen(true)}
            >
              {modFieldTab === 'SETTING' ? 'Add Setting Field' : 'Add Event Field'}
            </button>

            {modAssociatedWithDevice && (
              <div className="alert alert-warning d-inline-flex align-items-center gap-2 py-1 px-3 mb-0 small">
                <AlertTriangle size={14} className="flex-shrink-0" />
                <span>
                  Note: Module Template can not be updated or deleted, as it is associated with device Template(s)
                </span>
              </div>
            )}
          </div>

          <Modal
            open={addFieldOpen}
            title={modFieldTab === 'SETTING' ? 'Add Setting Field' : 'Add Event Field'}
            onClose={() => setAddFieldOpen(false)}
            footer={
              <>
                <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setAddFieldOpen(false)}>
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-primary px-4"
                  disabled={!newField.fieldName.trim() || !newField.displayName.trim()}
                  onClick={() => {
                    const fieldObj: ModuleTemplateField = {
                      id: `fld-${Date.now()}`,
                      fieldName: newField.fieldName.trim(),
                      displayName: newField.displayName.trim(),
                      dataType: newField.dataType,
                      unit: newField.unit.trim(),
                      multiplier: newField.multiplier.trim() || '1',
                      commandAlias: newField.commandAlias.trim() || '--',
                      supportedValues: newField.supportedValues.trim() || undefined,
                      defaultValue: newField.defaultValue.trim() || '0',
                      useAsCommand: newField.useAsCommand,
                    };
                    addModuleTemplateField(liveModTpl.id, modFieldTab, fieldObj);
                    addToast({ type: 'success', title: 'Field Added' });
                    setNewField({
                      fieldName: '',
                      displayName: '',
                      dataType: 'Integer',
                      unit: '',
                      multiplier: '1',
                      defaultValue: '0',
                      commandAlias: '',
                      supportedValues: '',
                      useAsCommand: false,
                    });
                    setAddFieldOpen(false);
                  }}
                >
                  Save Field
                </button>
              </>
            }
          >
            <div className="row g-2">
              <div className="col-md-6">
                <label className="form-label fw-medium">Field Name *</label>
                <input
                  className="form-control"
                  value={newField.fieldName}
                  onChange={(e) => setNewField({ ...newField, fieldName: e.target.value })}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Display Name *</label>
                <input
                  className="form-control"
                  value={newField.displayName}
                  onChange={(e) => setNewField({ ...newField, displayName: e.target.value })}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label fw-medium">Data Type</label>
                <select
                  className="form-select"
                  value={newField.dataType}
                  onChange={(e) => setNewField({ ...newField, dataType: e.target.value as TemplateDataType })}
                >
                  {DATA_TYPES.map((dt) => (
                    <option key={dt} value={dt}>{dt}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-4">
                <label className="form-label fw-medium">Default value</label>
                <input
                  className="form-control"
                  value={newField.defaultValue}
                  onChange={(e) => setNewField({ ...newField, defaultValue: e.target.value })}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label fw-medium">Unit</label>
                <input
                  className="form-control"
                  value={newField.unit}
                  onChange={(e) => setNewField({ ...newField, unit: e.target.value })}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label fw-medium">Multiplier</label>
                <input
                  className="form-control"
                  value={newField.multiplier}
                  onChange={(e) => setNewField({ ...newField, multiplier: e.target.value })}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label fw-medium">Command Alias</label>
                <input
                  className="form-control"
                  value={newField.commandAlias}
                  onChange={(e) => setNewField({ ...newField, commandAlias: e.target.value })}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label fw-medium">Supported Value</label>
                <input
                  className="form-control"
                  value={newField.supportedValues}
                  onChange={(e) => setNewField({ ...newField, supportedValues: e.target.value })}
                />
              </div>
            </div>
          </Modal>
        </>
      )}

      {/* 4. View Device Template */}
      {detail.kind === 'DEVICE_TEMPLATE' && liveDevTpl && (
        <>
          <div className="mb-4">
            <div className="text-muted small mb-1">Name:</div>
            <div className="fw-medium" style={{ fontSize: 15 }}>{liveDevTpl.name}</div>
          </div>

          <h6 className="fw-bold mb-2">Module Templates :</h6>
          <div className="sochiot-table-wrap mb-4">
            <table className="table ismart-list-table">
              <thead>
                <tr>
                  <th>Module Name</th>
                  <th>Module Number</th>
                  <th>Module Template</th>
                  <th>Module Type</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {liveDevTpl.modules.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center text-muted py-4">
                      No module templates attached
                    </td>
                  </tr>
                ) : (
                  liveDevTpl.modules.map((m) => (
                    <tr key={m.id} title={m.moduleName}>
                      <td className="fw-medium">{m.moduleName}</td>
                      <td>{m.moduleNumber}</td>
                      <td>{m.moduleTemplate}</td>
                      <td>{m.moduleType}</td>
                      <td>
                        <button
                          type="button"
                          className="btn btn-sm btn-light border p-1 px-2 text-primary"
                          title={`View ${m.moduleTemplate}`}
                          onClick={() => {
                            const found = moduleTemplates.find((mt) => mt.name === m.moduleTemplate);
                            if (found && onSelectDetail) {
                              onSelectDetail({ kind: 'MODULE_TEMPLATE', item: found });
                            }
                          }}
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

          <div className="d-flex flex-wrap align-items-center gap-2">
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary px-3"
              onClick={() => {
                setEditDtName(liveDevTpl.name);
                setEditDtDesc(liveDevTpl.description);
                setEditDtOpen(true);
              }}
            >
              Edit
            </button>
            <button
              type="button"
              className="btn btn-sm btn-danger px-3"
              disabled={liveDevTpl.inUseEntities > 0}
              onClick={() => {
                deleteDeviceTemplate(liveDevTpl.id);
                addToast({ type: 'info', title: 'Device Template Deleted' });
                onBack();
              }}
            >
              Delete
            </button>
            {liveDevTpl.inUseEntities > 0 && (
              <span className="text-muted small ms-2">
                In use by {liveDevTpl.inUseEntities} entities (cannot delete)
              </span>
            )}
          </div>

          <Modal
            open={editDtOpen}
            title={`Edit Device Template — ${liveDevTpl.name}`}
            onClose={() => setEditDtOpen(false)}
            footer={
              <>
                <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setEditDtOpen(false)}>
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-primary px-4"
                  disabled={!editDtName.trim()}
                  onClick={() => {
                    updateDeviceTemplate(liveDevTpl.id, {
                      name: editDtName.trim(),
                      description: editDtDesc.trim(),
                    });
                    addToast({ type: 'success', title: 'Device Template Updated' });
                    setEditDtOpen(false);
                  }}
                >
                  Save
                </button>
              </>
            }
          >
            <div className="mb-3">
              <label className="form-label fw-medium">Name *</label>
              <input
                className="form-control"
                value={editDtName}
                onChange={(e) => setEditDtName(e.target.value)}
              />
            </div>
            <div>
              <label className="form-label fw-medium">Description</label>
              <textarea
                className="form-control"
                rows={3}
                value={editDtDesc}
                onChange={(e) => setEditDtDesc(e.target.value)}
              />
            </div>
          </Modal>
        </>
      )}

      {/* 5. View Networking Hardware Full Page */}
      {detail.kind === 'NETWORKING_GATEWAY' && liveGw && (
        <>
          <div className="row g-4">
            {/* Left Column: Gateway Metadata */}
            <div className="col-lg-6">
              <div className="mb-3">
                <div className="text-muted small mb-1">Location</div>
                <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                  {liveGw.locationPath}
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Name</div>
                  <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    {liveGw.name}
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Hardware ID</div>
                  <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    {liveGw.hardwareId || '--'}
                  </div>
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Hardware Mode</div>
                  <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    {liveGw.hardwareMode}
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Hardware Type</div>
                  <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    {liveGw.hardwareType}
                  </div>
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Network Template</div>
                  <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    {liveGw.templateName}
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Connection Type</div>
                  <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    {liveGw.connectionType}
                  </div>
                </div>
              </div>

              <div className="row g-3 mb-4">
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Mobile type</div>
                  <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    {liveGw.mobilityType}
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Icon</div>
                  <div className="d-inline-flex align-items-center gap-2 fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    <Radio size={15} className="text-secondary" />
                    <span>{liveGw.icon}</span>
                  </div>
                </div>
              </div>

              <div className="d-flex flex-wrap align-items-center gap-2 pt-2">
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-primary px-4"
                  onClick={() => {
                    setEditGwForm({
                      name: liveGw.name,
                      hardwareId: liveGw.hardwareId,
                      hardwareMode: liveGw.hardwareMode,
                      hardwareType: liveGw.hardwareType,
                      connectionType: liveGw.connectionType,
                      mobilityType: liveGw.mobilityType,
                      icon: liveGw.icon,
                      locationPath: liveGw.locationPath,
                    });
                    setEditGwOpen(true);
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-danger px-4"
                  onClick={() => {
                    deleteNetworkingGateway(liveGw.id);
                    addToast({ type: 'info', title: 'Networking Hardware Deleted' });
                    onBack();
                  }}
                >
                  Delete
                </button>
              </div>
            </div>

            {/* Right Column: Network Fields */}
            <div className="col-lg-6">
              <h6 className="fw-bold mb-3" style={{ fontSize: 15, color: '#0F172A' }}>
                Network Fields
              </h6>
              <div className="sochiot-table-wrap">
                <table className="table ismart-list-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Data Type</th>
                      <th>Field Type</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {liveGw.networkFields.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="text-center text-muted py-3">
                          No network fields configured
                        </td>
                      </tr>
                    ) : (
                      liveGw.networkFields.map((f) => (
                        <tr key={f.fieldName} title={f.fieldName}>
                          <td className="fw-medium">{f.fieldName}</td>
                          <td>{f.dataType}</td>
                          <td>{f.fieldType.toUpperCase()}</td>
                          <td>{f.value || 'N/A'}</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <Modal
            open={editGwOpen}
            title={`Edit Networking Hardware — ${liveGw.name}`}
            onClose={() => setEditGwOpen(false)}
            footer={
              <>
                <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setEditGwOpen(false)}>
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-primary px-4"
                  disabled={!editGwForm.name.trim()}
                  onClick={() => {
                    updateNetworkingGateway(liveGw.id, {
                      name: editGwForm.name.trim(),
                      hardwareId: editGwForm.hardwareId.trim(),
                      hardwareMode: editGwForm.hardwareMode,
                      hardwareType: editGwForm.hardwareType,
                      connectionType: editGwForm.connectionType.trim(),
                      mobilityType: editGwForm.mobilityType,
                      icon: editGwForm.icon.trim() || 'AccessPoint',
                      locationPath: editGwForm.locationPath.trim(),
                    });
                    addToast({ type: 'success', title: 'Networking Hardware Updated' });
                    setEditGwOpen(false);
                  }}
                >
                  Save
                </button>
              </>
            }
          >
            <div className="row g-3">
              <div className="col-12">
                <label className="form-label fw-medium">Location</label>
                <input
                  className="form-control"
                  value={editGwForm.locationPath}
                  onChange={(e) => setEditGwForm((f) => ({ ...f, locationPath: e.target.value }))}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Name *</label>
                <input
                  className="form-control"
                  value={editGwForm.name}
                  onChange={(e) => setEditGwForm((f) => ({ ...f, name: e.target.value }))}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Hardware ID</label>
                <input
                  className="form-control"
                  value={editGwForm.hardwareId}
                  onChange={(e) => setEditGwForm((f) => ({ ...f, hardwareId: e.target.value }))}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Hardware Mode</label>
                <select
                  className="form-select"
                  value={editGwForm.hardwareMode}
                  onChange={(e) =>
                    setEditGwForm((f) => ({ ...f, hardwareMode: e.target.value as 'Online' | 'Offline' }))
                  }
                >
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Hardware Type</label>
                <select
                  className="form-select"
                  value={editGwForm.hardwareType}
                  onChange={(e) =>
                    setEditGwForm((f) => ({
                      ...f,
                      hardwareType: e.target.value,
                    }))
                  }
                >
                  <option value="Cluster">Cluster</option>
                  <option value="Gateway">Gateway</option>
                  <option value="Router">Router</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Mobile type</label>
                <select
                  className="form-select"
                  value={editGwForm.mobilityType}
                  onChange={(e) =>
                    setEditGwForm((f) => ({ ...f, mobilityType: e.target.value as 'Static' | 'Moving' }))
                  }
                >
                  <option value="Static">Static</option>
                  <option value="Moving">Moving</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Icon</label>
                <input
                  className="form-control"
                  value={editGwForm.icon}
                  onChange={(e) => setEditGwForm((f) => ({ ...f, icon: e.target.value }))}
                />
              </div>
            </div>
          </Modal>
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

      {/* 7. View Device Full Page */}
      {detail.kind === 'DEVICE_ENTITY' && liveDev && (
        <>
          <div className="row g-4">
            {/* Left Column: Device Metadata */}
            <div className="col-lg-6">
              <div className="mb-3">
                <div className="text-muted small mb-1">Location</div>
                <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                  {liveDev.locationPath}
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Latitude</div>
                  <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    {liveDev.latitude || '--'}
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Longitude</div>
                  <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    {liveDev.longitude || '--'}
                  </div>
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Name</div>
                  <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    {liveDev.name}
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Hardware ID</div>
                  <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    {liveDev.hardwareId || '--'}
                  </div>
                </div>
              </div>

              <div className="row g-3 mb-3">
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Hardware Mode</div>
                  <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    {liveDev.hardwareMode}
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Connection Type</div>
                  <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    {liveDev.connectionType}
                  </div>
                </div>
              </div>

              <div className="mb-3">
                <div className="text-muted small mb-1">Device Template</div>
                <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                  {liveDev.templateName}
                </div>
              </div>

              <div className="d-flex align-items-center gap-2 my-3">
                <div style={{ width: 22, height: 1, backgroundColor: '#E2E8F0' }} />
                <span className="fw-semibold" style={{ fontSize: 13.5, color: '#0F172A' }}>
                  Device
                </span>
                <div className="flex-grow-1" style={{ height: 1, backgroundColor: '#E2E8F0' }} />
              </div>

              <div className="row g-3 mb-4">
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Icon</div>
                  <div className="d-inline-flex align-items-center gap-2 fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    <Cpu size={15} className="text-secondary" />
                    <span>{liveDev.icon}</span>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="text-muted small mb-1">Mobile type</div>
                  <div className="fw-normal" style={{ fontSize: 13.5, color: '#0F172A' }}>
                    {liveDev.mobilityType}
                  </div>
                </div>
              </div>

              <div className="d-flex flex-wrap align-items-center gap-2 pt-1">
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-primary px-4"
                  onClick={() => {
                    setEditDevForm({
                      name: liveDev.name,
                      hardwareId: liveDev.hardwareId,
                      hardwareMode: liveDev.hardwareMode,
                      connectionType: liveDev.connectionType,
                      mobilityType: liveDev.mobilityType,
                      icon: liveDev.icon,
                      locationPath: liveDev.locationPath,
                      latitude: liveDev.latitude || '',
                      longitude: liveDev.longitude || '',
                    });
                    setEditDevOpen(true);
                  }}
                >
                  Edit
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-danger px-4"
                  onClick={async () => {
                    if (liveBackendEnabled && getStoredToken()) {
                      try {
                        await deleteDeviceEntityInBackend(liveDev, locations);
                      } catch (err) {
                        addToast({
                          type: 'error',
                          title: 'Delete Failed',
                          message: err instanceof Error ? err.message : 'Unable to delete device.',
                        });
                        return;
                      }
                    }
                    deleteDeviceEntity(liveDev.id);
                    addToast({ type: 'info', title: 'Device Deleted' });
                    onBack();
                  }}
                >
                  Delete
                </button>
              </div>
            </div>

            {/* Right Column: Module templates */}
            <div className="col-lg-6">
              <h6 className="fw-bold mb-3" style={{ fontSize: 15, color: '#0F172A' }}>
                Module templates
              </h6>
              <div className="sochiot-table-wrap">
                <table className="table ismart-list-table">
                  <thead>
                    <tr>
                      <th>Module Name</th>
                      <th>Module Number</th>
                      <th>Module Type</th>
                      <th>Module Subtype</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {liveDev.modules.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center text-muted py-3">
                          No modules configured
                        </td>
                      </tr>
                    ) : (
                      liveDev.modules.map((m, idx) => (
                        <tr key={`${m.moduleName}-${m.moduleNumber}-${idx}`} title={m.moduleName}>
                          <td className="fw-medium">{m.moduleName}</td>
                          <td>{m.moduleNumber}</td>
                          <td>{m.moduleType}</td>
                          <td>{m.moduleSubType}</td>
                          <td>
                            <button
                              type="button"
                              className="btn btn-link p-1 text-primary"
                              title={`Edit ${m.moduleName}`}
                              onClick={() => {
                                setEditModIdx(idx);
                                setEditModForm({
                                  moduleName: m.moduleName,
                                  moduleNumber: m.moduleNumber,
                                  moduleType: m.moduleType,
                                  moduleSubType: m.moduleSubType,
                                });
                              }}
                            >
                              <Pencil size={14} />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Edit Device Modal */}
          <Modal
            open={editDevOpen}
            title={`Edit Device — ${liveDev.name}`}
            onClose={() => setEditDevOpen(false)}
            footer={
              <>
                <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setEditDevOpen(false)}>
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-primary px-4"
                  disabled={!editDevForm.name.trim()}
                  onClick={async () => {
                    const patch = {
                      name: editDevForm.name.trim(),
                      hardwareId: editDevForm.hardwareId.trim(),
                      hardwareMode: editDevForm.hardwareMode,
                      connectionType: editDevForm.connectionType.trim(),
                      mobilityType: editDevForm.mobilityType,
                      icon: editDevForm.icon.trim() || 'Device',
                      locationPath: editDevForm.locationPath.trim(),
                      latitude: editDevForm.latitude.trim(),
                      longitude: editDevForm.longitude.trim(),
                    };
                    if (liveBackendEnabled && getStoredToken()) {
                      try {
                        await updateDeviceEntityInBackend(liveDev, patch, locations);
                      } catch (err) {
                        addToast({
                          type: 'error',
                          title: 'Update Failed',
                          message: err instanceof Error ? err.message : 'Unable to update device.',
                        });
                        return;
                      }
                    }
                    updateDeviceEntity(liveDev.id, patch);
                    addToast({ type: 'success', title: 'Device Updated' });
                    setEditDevOpen(false);
                  }}
                >
                  Save
                </button>
              </>
            }
          >
            <div className="row g-3">
              <div className="col-12">
                <label className="form-label fw-medium">Location</label>
                <input
                  className="form-control"
                  value={editDevForm.locationPath}
                  onChange={(e) => setEditDevForm((f) => ({ ...f, locationPath: e.target.value }))}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Name *</label>
                <input
                  className="form-control"
                  value={editDevForm.name}
                  onChange={(e) => setEditDevForm((f) => ({ ...f, name: e.target.value }))}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Hardware ID</label>
                <input
                  className="form-control"
                  value={editDevForm.hardwareId}
                  onChange={(e) => setEditDevForm((f) => ({ ...f, hardwareId: e.target.value }))}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Hardware Mode</label>
                <select
                  className="form-select"
                  value={editDevForm.hardwareMode}
                  onChange={(e) =>
                    setEditDevForm((f) => ({ ...f, hardwareMode: e.target.value as 'Online' | 'Offline' }))
                  }
                >
                  <option value="Online">Online</option>
                  <option value="Offline">Offline</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Connection Type</label>
                <input
                  className="form-control"
                  value={editDevForm.connectionType}
                  onChange={(e) => setEditDevForm((f) => ({ ...f, connectionType: e.target.value }))}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Latitude</label>
                <input
                  className="form-control"
                  value={editDevForm.latitude}
                  onChange={(e) => setEditDevForm((f) => ({ ...f, latitude: e.target.value }))}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Longitude</label>
                <input
                  className="form-control"
                  value={editDevForm.longitude}
                  onChange={(e) => setEditDevForm((f) => ({ ...f, longitude: e.target.value }))}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Mobile type</label>
                <select
                  className="form-select"
                  value={editDevForm.mobilityType}
                  onChange={(e) =>
                    setEditDevForm((f) => ({ ...f, mobilityType: e.target.value as 'Static' | 'Moving' }))
                  }
                >
                  <option value="Static">Static</option>
                  <option value="Moving">Moving</option>
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Icon</label>
                <input
                  className="form-control"
                  value={editDevForm.icon}
                  onChange={(e) => setEditDevForm((f) => ({ ...f, icon: e.target.value }))}
                />
              </div>
            </div>
          </Modal>

          {/* Edit Device Module Row Modal */}
          <Modal
            open={editModIdx !== null}
            title="Edit Module Instance"
            onClose={() => setEditModIdx(null)}
            footer={
              <>
                <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setEditModIdx(null)}>
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-primary px-4"
                  disabled={!editModForm.moduleName.trim()}
                  onClick={() => {
                    if (editModIdx === null) return;
                    const updatedModules = liveDev.modules.map((m, i) =>
                      i === editModIdx ? { ...editModForm, moduleName: editModForm.moduleName.trim() } : m
                    );
                    updateDeviceEntity(liveDev.id, { modules: updatedModules });
                    addToast({ type: 'success', title: 'Module Updated' });
                    setEditModIdx(null);
                  }}
                >
                  Save
                </button>
              </>
            }
          >
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-medium">Module Name *</label>
                <input
                  className="form-control"
                  value={editModForm.moduleName}
                  onChange={(e) => setEditModForm((f) => ({ ...f, moduleName: e.target.value }))}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Module Number *</label>
                <input
                  className="form-control"
                  value={editModForm.moduleNumber}
                  onChange={(e) => setEditModForm((f) => ({ ...f, moduleNumber: e.target.value }))}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Module Type</label>
                <input
                  className="form-control"
                  value={editModForm.moduleType}
                  onChange={(e) => setEditModForm((f) => ({ ...f, moduleType: e.target.value }))}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-medium">Module Subtype</label>
                <input
                  className="form-control"
                  value={editModForm.moduleSubType}
                  onChange={(e) => setEditModForm((f) => ({ ...f, moduleSubType: e.target.value }))}
                />
              </div>
            </div>
          </Modal>
        </>
      )}
    </div>
  );
}
