import React, { useMemo, useState } from 'react';
import { Copy, Download, Eye, FileSpreadsheet, PlusCircle, Search, Trash2, Upload } from 'lucide-react';
import { Modal } from '@/components/common/Primitives';
import { getStoredToken, isStandaloneMode } from '@/lib/api';
import { downloadXlsxWorkbook, parseSpreadsheetFileToCsv } from '@/lib/spreadsheet';
import { useUiStore } from '@/stores/uiStore';
import {
  createDeviceTemplateInBackend,
  createModuleTemplateInBackend,
  createModuleTypeInBackend,
  createNetworkTemplateInBackend,
  deleteModuleTemplateInBackend,
  retireDeviceTemplateInBackend,
  retireModuleTypeInBackend,
  retireNetworkTemplateInBackend,
} from '../ismartApi';
import { useIsmartStore } from '../ismartStore';
import {
  AddDeviceTemplateForm,
  AddModuleTemplateForm,
  AddModuleTypeForm,
  AddNetworkTemplateForm,
} from './TemplateForms';
import { DetailRecord, ItemDetailModal } from './DetailModalViews';
import { ItemDetailPage } from './ItemDetailPage';

export type TemplateSubTab = 'NETWORK_TEMPLATE' | 'MODULE_TYPE' | 'MODULE_TEMPLATE' | 'DEVICE_TEMPLATE';

export function TemplatesWorkspace({
  onSyncBackend,
}: {
  onSyncBackend?: () => Promise<void>;
}) {
  const liveBackendEnabled = !isStandaloneMode();
  const networkTemplates = useIsmartStore((s) => s.networkTemplates);
  const moduleTypes = useIsmartStore((s) => s.moduleTypes);
  const moduleTemplates = useIsmartStore((s) => s.moduleTemplates);
  const deviceTemplates = useIsmartStore((s) => s.deviceTemplates);

  const addNetworkTemplate = useIsmartStore((s) => s.addNetworkTemplate);
  const saveNetworkTemplateMeta = useIsmartStore((s) => s.saveNetworkTemplateMeta);
  const deleteNetworkTemplate = useIsmartStore((s) => s.deleteNetworkTemplate);
  const cloneNetworkTemplate = useIsmartStore((s) => s.cloneNetworkTemplate);
  const addModuleType = useIsmartStore((s) => s.addModuleType);
  const saveModuleTypeMeta = useIsmartStore((s) => s.saveModuleTypeMeta);
  const deleteModuleType = useIsmartStore((s) => s.deleteModuleType);
  const cloneModuleType = useIsmartStore((s) => s.cloneModuleType);
  const addModuleTemplate = useIsmartStore((s) => s.addModuleTemplate);
  const deleteModuleTemplate = useIsmartStore((s) => s.deleteModuleTemplate);
  const cloneModuleTemplate = useIsmartStore((s) => s.cloneModuleTemplate);
  const addDeviceTemplate = useIsmartStore((s) => s.addDeviceTemplate);
  const deleteDeviceTemplate = useIsmartStore((s) => s.deleteDeviceTemplate);
  const cloneDeviceTemplate = useIsmartStore((s) => s.cloneDeviceTemplate);
  const addToast = useUiStore((s) => s.addToast);

  // User-specified sequence: Network Template opens FIRST -> Module Type -> Module Template -> Device Template
  const [activeTab, setActiveTab] = useState<TemplateSubTab>('NETWORK_TEMPLATE');
  const [addingMode, setAddingMode] = useState<TemplateSubTab | null>(null);
  const [search, setSearch] = useState('');
  const [detail, setDetail] = useState<DetailRecord | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [importName, setImportName] = useState('');
  const [importSubType, setImportSubType] = useState('Cluster');
  const [importFileName, setImportFileName] = useState('');
  const [importRowCount, setImportRowCount] = useState(0);
  const [importCsvRows, setImportCsvRows] = useState<string[][]>([]);

  const q = search.trim().toLowerCase();
  const filteredNetwork = useMemo(
    () => networkTemplates.filter((n) => !q || n.name.toLowerCase().includes(q) || n.nodeType.toLowerCase().includes(q)),
    [networkTemplates, q]
  );
  const filteredModuleTypes = useMemo(
    () => moduleTypes.filter((m) => !q || m.displayName.toLowerCase().includes(q) || m.name.toLowerCase().includes(q)),
    [moduleTypes, q]
  );
  const filteredModuleTemplates = useMemo(
    () => moduleTemplates.filter((m) => !q || m.name.toLowerCase().includes(q) || m.moduleType.toLowerCase().includes(q)),
    [moduleTemplates, q]
  );
  const filteredDeviceTemplates = useMemo(
    () => deviceTemplates.filter((d) => !q || d.name.toLowerCase().includes(q)),
    [deviceTemplates, q]
  );

  const tabs: Array<{ key: TemplateSubTab; step: number; label: string; count: number }> = [
    { key: 'NETWORK_TEMPLATE', step: 1, label: 'Network Template', count: networkTemplates.length },
    { key: 'MODULE_TYPE', step: 2, label: 'Module Type', count: moduleTypes.length },
    { key: 'MODULE_TEMPLATE', step: 3, label: 'Module Template', count: moduleTemplates.length },
    { key: 'DEVICE_TEMPLATE', step: 4, label: 'Device Template', count: deviceTemplates.length },
  ];

  if (addingMode === 'NETWORK_TEMPLATE') {
    return (
      <div className="sochiot-elevated-card">
        <AddNetworkTemplateForm
          onBack={() => setAddingMode(null)}
          onSave={async (payload) => {
            if (liveBackendEnabled) {
              if (!getStoredToken()) {
                addToast({ type: 'error', title: 'Login Required', message: 'Please sign in first.' });
                return;
              }
              try {
                const created = await createNetworkTemplateInBackend(payload);
                const meta = { nodeType: payload.nodeType, fields: payload.fields };
                if (created?.id) saveNetworkTemplateMeta(String(created.id), meta);
                saveNetworkTemplateMeta(payload.name.toLowerCase(), meta);
                if (onSyncBackend) await onSyncBackend();
                addToast({
                  type: 'success',
                  title: 'Network Node Template Added',
                  message: `${payload.name} saved to Config Engine.`,
                });
                setAddingMode(null);
                setActiveTab('MODULE_TYPE');
              } catch (err) {
                addToast({
                  type: 'error',
                  title: 'Save Failed',
                  message: err instanceof Error ? err.message : 'Unable to create Network Template.',
                });
              }
              return;
            }
            const created = addNetworkTemplate(payload);
            addToast({
              type: 'success',
              title: 'Network Node Template Added',
              message: `${created.name} created. Next step: Module Type.`,
            });
            setAddingMode(null);
            setActiveTab('MODULE_TYPE');
          }}
        />
      </div>
    );
  }

  if (addingMode === 'MODULE_TYPE') {
    return (
      <div className="sochiot-elevated-card">
        <AddModuleTypeForm
          onBack={() => setAddingMode(null)}
          onSave={async (payload) => {
            if (liveBackendEnabled) {
              if (!getStoredToken()) {
                addToast({ type: 'error', title: 'Login Required', message: 'Please sign in first.' });
                return;
              }
              try {
                const created = await createModuleTypeInBackend(payload);
                const meta = {
                  name: payload.name.trim(),
                  identifier: payload.identifier.trim(),
                  description: payload.description.trim(),
                };
                if (created?.id) saveModuleTypeMeta(String(created.id), meta);
                saveModuleTypeMeta(payload.name.trim().toLowerCase(), meta);
                saveModuleTypeMeta(payload.displayName.trim().toLowerCase(), meta);
                if (onSyncBackend) await onSyncBackend();
                addToast({
                  type: 'success',
                  title: 'Module Type Added',
                  message: `${payload.displayName} saved to Config Engine.`,
                });
                setAddingMode(null);
                setActiveTab('MODULE_TEMPLATE');
              } catch (err) {
                addToast({
                  type: 'error',
                  title: 'Save Failed',
                  message: err instanceof Error ? err.message : 'Unable to create Module Type.',
                });
              }
              return;
            }
            const created = addModuleType(payload);
            addToast({
              type: 'success',
              title: 'Module Type Added',
              message: `${created.displayName} created. Next step: Module Template.`,
            });
            setAddingMode(null);
            setActiveTab('MODULE_TEMPLATE');
          }}
        />
      </div>
    );
  }

  if (addingMode === 'MODULE_TEMPLATE') {
    return (
      <div className="sochiot-elevated-card">
        <AddModuleTemplateForm
          moduleTypes={moduleTypes}
          onBack={() => setAddingMode(null)}
          onSave={async (payload) => {
            if (liveBackendEnabled) {
              if (!getStoredToken()) {
                addToast({ type: 'error', title: 'Login Required', message: 'Please sign in first.' });
                return;
              }
              try {
                await createModuleTemplateInBackend(payload);
                if (onSyncBackend) await onSyncBackend();
                addToast({
                  type: 'success',
                  title: 'Module Template Added',
                  message: `${payload.name} saved to BMS Profiles.`,
                });
                setAddingMode(null);
                setActiveTab('DEVICE_TEMPLATE');
              } catch (err) {
                addToast({
                  type: 'error',
                  title: 'Save Failed',
                  message: err instanceof Error ? err.message : 'Unable to create Module Template.',
                });
              }
              return;
            }
            const created = addModuleTemplate(payload);
            addToast({
              type: 'success',
              title: 'Module Template Added',
              message: `${created.name} created. Next step: Device Template.`,
            });
            setAddingMode(null);
            setActiveTab('DEVICE_TEMPLATE');
          }}
        />
      </div>
    );
  }

  if (addingMode === 'DEVICE_TEMPLATE') {
    return (
      <div className="sochiot-elevated-card">
        <AddDeviceTemplateForm
          moduleTypes={moduleTypes}
          moduleTemplates={moduleTemplates}
          onBack={() => setAddingMode(null)}
          onPreviewModuleTemplate={(modName) => {
            const found = moduleTemplates.find((m) => m.name === modName);
            if (found) setDetail({ kind: 'MODULE_TEMPLATE', item: found });
          }}
          onSave={async (payload) => {
            if (liveBackendEnabled) {
              if (!getStoredToken()) {
                addToast({ type: 'error', title: 'Login Required', message: 'Please sign in first.' });
                return;
              }
              try {
                await createDeviceTemplateInBackend(payload);
                if (onSyncBackend) await onSyncBackend();
                addToast({
                  type: 'success',
                  title: 'Device Template Added',
                  message: `${payload.name} saved to Config Engine.`,
                });
                setAddingMode(null);
              } catch (err) {
                addToast({
                  type: 'error',
                  title: 'Save Failed',
                  message: err instanceof Error ? err.message : 'Unable to create Device Template.',
                });
              }
              return;
            }
            const created = addDeviceTemplate(payload);
            addToast({
              type: 'success',
              title: 'Device Template Added',
              message: `${created.name} saved cleanly.`,
            });
            setAddingMode(null);
          }}
        />
        <ItemDetailModal detail={detail} onClose={() => setDetail(null)} />
      </div>
    );
  }

  if (detail && !addingMode) {
    return (
      <ItemDetailPage
        detail={detail}
        onBack={() => setDetail(null)}
        onSelectDetail={(next) => setDetail(next)}
      />
    );
  }

  const addButtonLabel =
    activeTab === 'NETWORK_TEMPLATE'
      ? 'Add Network Node Template'
      : activeTab === 'MODULE_TYPE'
        ? 'Add Module Type'
        : activeTab === 'MODULE_TEMPLATE'
          ? 'Add Module Template'
          : 'Add Device Template';

  return (
    <div className="sochiot-elevated-card">
      {/* Sleek Unified Segmented Step Tabs + Search + CTA */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div className="ismart-segmented-bar" role="tablist" aria-label="Template Categories">
          {tabs.map((t) => {
            const active = activeTab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={active}
                className={`ismart-seg-tab ${active ? 'active' : ''}`}
                onClick={() => setActiveTab(t.key)}
              >
                <span className="ismart-seg-step">{t.step}</span>
                <span>{t.label}</span>
                <span className="ismart-seg-count">{t.count}</span>
              </button>
            );
          })}
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2">
          <div className="input-group input-group-sm sochiot-search-group" style={{ width: 205 }}>
            <span className="input-group-text">
              <Search size={13} className="text-muted" />
            </span>
            <input
              type="text"
              className="form-control"
              placeholder="Search template..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {activeTab !== 'MODULE_TYPE' && (
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline d-inline-flex align-items-center gap-1"
              onClick={() => setImportOpen(true)}
            >
              <Upload size={13} />
              <span>Import Template</span>
            </button>
          )}
          <button
            type="button"
            className="btn btn-sm btn-sochiot-primary d-inline-flex align-items-center gap-1 px-3"
            onClick={() => setAddingMode(activeTab)}
          >
            <PlusCircle size={14} />
            <span>{addButtonLabel}</span>
          </button>
        </div>
      </div>

      {/* Interactive Tables (Clicking any row opens full-page Detail view) */}
      {activeTab === 'NETWORK_TEMPLATE' && (
        <div className="sochiot-table-wrap">
          <table className="table ismart-list-table align-middle mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Type</th>
                <th>Fields</th>
                <th>Last Updated</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredNetwork.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center text-muted py-5">
                    No Network Templates added yet. Click <strong>Add Network Node Template</strong> to create one.
                  </td>
                </tr>
              ) : (
                filteredNetwork.map((nt, idx) => (
                <tr
                  key={nt.id}
                  title={nt.name}
                  onClick={() => setDetail({ kind: 'NETWORK_TEMPLATE', item: nt })}
                >
                  <td className="text-muted fw-medium">{idx + 1}</td>
                  <td className="fw-semibold text-primary">{nt.name}</td>
                  <td><span className="badge rounded-pill" style={{ backgroundColor: '#DCFCE7', color: '#15803D' }}>{nt.nodeType}</span></td>
                  <td className="fw-semibold">{nt.fields.length}</td>
                  <td className="text-muted small">{nt.lastUpdated}</td>
                  <td className="text-end" onClick={(e) => e.stopPropagation()}>
                    <div className="d-inline-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-primary fw-medium"
                        title="View Details"
                        onClick={() => setDetail({ kind: 'NETWORK_TEMPLATE', item: nt })}
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-secondary"
                        title="Clone"
                        onClick={() => {
                          cloneNetworkTemplate(nt.id);
                          addToast({ type: 'success', title: 'Network Template Cloned' });
                        }}
                      >
                        <Copy size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-danger"
                        title="Delete"
                        onClick={async () => {
                          if (liveBackendEnabled && getStoredToken()) {
                            try {
                              await retireNetworkTemplateInBackend(nt.id);
                              if (onSyncBackend) await onSyncBackend();
                              addToast({ type: 'info', title: 'Network Template Retired' });
                            } catch (err) {
                              addToast({ type: 'error', title: 'Delete Failed', message: err instanceof Error ? err.message : 'Unable to retire' });
                            }
                            return;
                          }
                          deleteNetworkTemplate(nt.id);
                          addToast({ type: 'info', title: 'Network Template Deleted' });
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'MODULE_TYPE' && (
        <div className="sochiot-table-wrap">
          <table className="table ismart-list-table align-middle mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Display Name</th>
                <th>Name</th>
                <th>Identifier</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredModuleTypes.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center text-muted py-5">
                    No Module Types added yet. Click <strong>Add Module Type</strong> to create one.
                  </td>
                </tr>
              ) : (
                filteredModuleTypes.map((mt, idx) => (
                <tr
                  key={mt.id}
                  title={mt.displayName}
                  onClick={() => setDetail({ kind: 'MODULE_TYPE', item: mt })}
                >
                  <td className="text-muted fw-medium">{idx + 1}</td>
                  <td className="fw-semibold text-primary">{mt.displayName}</td>
                  <td><code>{mt.name}</code></td>
                  <td><span className="badge rounded-pill" style={{ backgroundColor: '#EFF6FF', color: '#1D4ED8' }}>{mt.identifier}</span></td>
                  <td className="text-end" onClick={(e) => e.stopPropagation()}>
                    <div className="d-inline-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-primary"
                        title="View Details"
                        onClick={() => setDetail({ kind: 'MODULE_TYPE', item: mt })}
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-secondary"
                        title="Clone"
                        onClick={() => {
                          cloneModuleType(mt.id);
                          addToast({ type: 'success', title: 'Module Type Cloned' });
                        }}
                      >
                        <Copy size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-danger"
                        title="Delete"
                        onClick={async () => {
                          if (liveBackendEnabled && getStoredToken()) {
                            try {
                              await retireModuleTypeInBackend(mt.id);
                              if (onSyncBackend) await onSyncBackend();
                              addToast({ type: 'info', title: 'Module Type Retired' });
                            } catch (err) {
                              addToast({ type: 'error', title: 'Delete Failed', message: err instanceof Error ? err.message : 'Unable to retire' });
                            }
                            return;
                          }
                          deleteModuleType(mt.id);
                          addToast({ type: 'info', title: 'Module Type Deleted' });
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'MODULE_TEMPLATE' && (
        <div className="sochiot-table-wrap">
          <table className="table ismart-list-table align-middle mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Module Type</th>
                <th>Setting / Event Fields</th>
                <th>Last Updated</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredModuleTemplates.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center text-muted py-5">
                    No Module Templates added yet. Click <strong>Add Module Template</strong> to create one.
                  </td>
                </tr>
              ) : (
                filteredModuleTemplates.map((mod, idx) => (
                <tr
                  key={mod.id}
                  title={mod.name}
                  onClick={() => setDetail({ kind: 'MODULE_TEMPLATE', item: mod })}
                >
                  <td className="text-muted fw-medium">{idx + 1}</td>
                  <td className="fw-semibold text-primary">{mod.name}</td>
                  <td><span className="badge rounded-pill" style={{ backgroundColor: '#DCFCE7', color: '#15803D' }}>{mod.moduleType}</span></td>
                  <td className="text-muted small">
                    {mod.settingFields.length} setting · {mod.eventFields.length} event
                  </td>
                  <td className="text-muted small">{mod.lastUpdated}</td>
                  <td className="text-end" onClick={(e) => e.stopPropagation()}>
                    <div className="d-inline-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-primary"
                        title="View Details"
                        onClick={() => setDetail({ kind: 'MODULE_TEMPLATE', item: mod })}
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-secondary"
                        title="Clone"
                        onClick={() => {
                          cloneModuleTemplate(mod.id);
                          addToast({ type: 'success', title: 'Module Template Cloned' });
                        }}
                      >
                        <Copy size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-danger"
                        title="Delete"
                        onClick={async () => {
                          if (liveBackendEnabled && getStoredToken()) {
                            try {
                              await deleteModuleTemplateInBackend(mod.id);
                              if (onSyncBackend) await onSyncBackend();
                              addToast({ type: 'info', title: 'Module Template Deleted' });
                            } catch (err) {
                              addToast({ type: 'error', title: 'Delete Failed', message: err instanceof Error ? err.message : 'Unable to delete' });
                            }
                            return;
                          }
                          deleteModuleTemplate(mod.id);
                          addToast({ type: 'info', title: 'Module Template Deleted' });
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'DEVICE_TEMPLATE' && (
        <div className="sochiot-table-wrap">
          <table className="table ismart-list-table align-middle mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Modules</th>
                <th>In Use Entities</th>
                <th>Last Updated</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredDeviceTemplates.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center text-muted py-5">
                    No Device Templates added yet. Click <strong>Add Device Template</strong> to create one.
                  </td>
                </tr>
              ) : (
                filteredDeviceTemplates.map((dt, idx) => (
                <tr
                  key={dt.id}
                  title={dt.name}
                  onClick={() => setDetail({ kind: 'DEVICE_TEMPLATE', item: dt })}
                >
                  <td className="text-muted fw-medium">{idx + 1}</td>
                  <td className="fw-semibold text-primary">{dt.name}</td>
                  <td><span className="badge rounded-pill" style={{ backgroundColor: '#EFF6FF', color: '#1D4ED8' }}>{dt.modules.length}</span></td>
                  <td><span className="badge rounded-pill" style={{ backgroundColor: dt.inUseEntities > 0 ? '#DCFCE7' : '#F1F5F9', color: dt.inUseEntities > 0 ? '#15803D' : '#64748B' }}>{dt.inUseEntities}</span></td>
                  <td className="text-muted small">{dt.lastUpdated}</td>
                  <td className="text-end" onClick={(e) => e.stopPropagation()}>
                    <div className="d-inline-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-primary"
                        title="View Details"
                        onClick={() => setDetail({ kind: 'DEVICE_TEMPLATE', item: dt })}
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-secondary"
                        title="Clone"
                        onClick={() => {
                          cloneDeviceTemplate(dt.id);
                          addToast({ type: 'success', title: 'Device Template Cloned' });
                        }}
                      >
                        <Copy size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-danger"
                        title="Delete"
                        disabled={dt.inUseEntities > 0}
                        onClick={async () => {
                          if (liveBackendEnabled && getStoredToken()) {
                            try {
                              await retireDeviceTemplateInBackend(dt.id);
                              if (onSyncBackend) await onSyncBackend();
                              addToast({ type: 'info', title: 'Device Template Retired' });
                            } catch (err) {
                              addToast({ type: 'error', title: 'Delete Failed', message: err instanceof Error ? err.message : 'Unable to retire' });
                            }
                            return;
                          }
                          deleteDeviceTemplate(dt.id);
                          addToast({ type: 'info', title: 'Device Template Deleted' });
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        open={importOpen}
        title={`Import ${addButtonLabel.replace('Add ', '')}`}
        onClose={() => {
          setImportOpen(false);
          setImportFileName('');
          setImportRowCount(0);
        }}
        footer={
          <>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline"
              onClick={() => setImportOpen(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary"
              disabled={!importName.trim() && !importFileName}
              onClick={async () => {
                const resolvedName =
                  importName.trim() ||
                  importFileName.replace(/\.(xlsx|csv|json)$/i, '') ||
                  'Imported_Template';
                if (activeTab === 'NETWORK_TEMPLATE') {
                  const parsedFields =
                    importCsvRows.length > 0
                      ? importCsvRows.map((cols, idx) => ({
                          id: `imp-nf-${Date.now()}-${idx}`,
                          fieldName: (cols[0] || `field_${idx + 1}`).trim(),
                          displayName: (cols[1] || cols[0] || `Imported Field ${idx + 1}`).trim(),
                          fieldType: (cols[2]?.trim().toLowerCase() === 'write' ? 'Write' : 'Read') as
                            | 'Read'
                            | 'Write',
                          dataType: (cols[3]?.trim() || 'Integer') as any,
                          supportedValues: cols[4]?.trim() || '',
                        }))
                      : Array.from({ length: Math.max(1, importRowCount) }, (_, idx) => ({
                          id: `imp-nf-${Date.now()}-${idx}`,
                          displayName: `Imported Field ${idx + 1}`,
                          fieldName: `field_${idx + 1}`,
                          fieldType: 'Read' as const,
                          dataType: 'Integer' as const,
                        }));

                  if (liveBackendEnabled && getStoredToken()) {
                    try {
                      const created = await createNetworkTemplateInBackend({
                        name: resolvedName,
                        nodeType: importSubType || 'Cluster',
                        fields: parsedFields,
                      });
                      const meta = { nodeType: importSubType || 'Cluster', fields: parsedFields };
                      if (created?.id) saveNetworkTemplateMeta(String(created.id), meta);
                      saveNetworkTemplateMeta(resolvedName.toLowerCase(), meta);
                      if (onSyncBackend) await onSyncBackend();
                    } catch (err) {
                      addToast({
                        type: 'error',
                        title: 'Import Failed',
                        message: err instanceof Error ? err.message : 'Unable to save imported template.',
                      });
                      return;
                    }
                  } else {
                    addNetworkTemplate({
                      name: resolvedName,
                      nodeType: importSubType || 'Cluster',
                      fields: parsedFields,
                    });
                  }
                } else if (activeTab === 'MODULE_TEMPLATE') {
                  addModuleTemplate({
                    name: resolvedName,
                    moduleType: moduleTypes[0]?.name || 'general',
                    moduleSubType: importSubType || 'General',
                    settingFields: [
                      {
                        id: `imp-sf-${Date.now()}`,
                        fieldName: 'poll_interval',
                        displayName: 'Poll Interval',
                        dataType: 'Integer',
                        unit: 'sec',
                        defaultValue: '5',
                        useAsCommand: false,
                      },
                    ],
                    eventFields: [],
                  });
                } else if (activeTab === 'DEVICE_TEMPLATE') {
                  addDeviceTemplate({
                    name: resolvedName,
                    description: `Imported from ${importFileName || 'spreadsheet'}`,
                    modules: [],
                  });
                }
                addToast({
                  type: 'success',
                  title: 'Template Imported',
                  message: `${resolvedName} imported successfully.`,
                });
                setImportName('');
                setImportFileName('');
                setImportRowCount(0);
                setImportOpen(false);
              }}
            >
              Import Template
            </button>
          </>
        }
      >
        <div className="d-flex flex-column gap-3">
          <div className="d-flex justify-content-between align-items-center p-2 px-3 rounded-3 bg-light border">
            <div className="small text-secondary">
              Upload an <strong>.xlsx</strong> or <strong>.csv</strong> template workbook or download a sample file.
            </div>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline d-inline-flex align-items-center gap-1 flex-shrink-0"
              onClick={() => {
                downloadXlsxWorkbook(
                  'template-sample.xlsx',
                  ['Field Name', 'Display Name', 'Field Type', 'Data Type', 'Unit'],
                  [['kw_total', 'Total Active Power', 'Read', 'Decimal', 'kW']],
                  'TemplateFields'
                );
                addToast({ type: 'info', title: 'Sample Excel Downloaded' });
              }}
            >
              <Download size={13} />
              <span>Sample .xlsx</span>
            </button>
          </div>

          <div className="row g-2">
            <div className="col-md-7">
              <label className="form-label fw-medium">Template Name *</label>
              <input
                className="form-control"
                placeholder="e.g., SUNSTAR_EM6400_V2"
                value={importName}
                onChange={(e) => setImportName(e.target.value)}
              />
            </div>
            <div className="col-md-5">
              <label className="form-label fw-medium">
                {activeTab === 'NETWORK_TEMPLATE' ? 'Node Type' : 'Category / SubType'}
              </label>
              <input
                className="form-control"
                value={importSubType}
                onChange={(e) => setImportSubType(e.target.value)}
                placeholder="Cluster / Energy Meter"
              />
            </div>
          </div>

          <div>
            <label className="form-label fw-medium">Upload Excel / CSV Template File</label>
            <label
              className="w-100 p-4 rounded-3 text-center d-flex flex-column align-items-center justify-content-center gap-2"
              style={{
                border: '1.5px dashed #94A3B8',
                backgroundColor: '#F8FAFC',
                cursor: 'pointer',
              }}
            >
              <FileSpreadsheet size={28} className="text-primary" />
              <div className="fw-semibold" style={{ fontSize: 13 }}>
                {importFileName ? `Selected: ${importFileName} (${importRowCount} rows)` : 'Click to choose .xlsx or .csv file'}
              </div>
              <div className="text-label-xs">Supports Excel (.xlsx) and CSV spreadsheets</div>
              <input
                type="file"
                accept=".xlsx,.csv"
                className="d-none"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  setImportFileName(file.name);
                  if (!importName.trim()) {
                    setImportName(file.name.replace(/\.(xlsx|csv)$/i, ''));
                  }
                  try {
                    const csv = await parseSpreadsheetFileToCsv(file);
                    const lines = csv.split(/\r?\n/).filter((l) => l.trim().length > 0);
                    const dataLines = lines.slice(1).map((l) => l.split(','));
                    setImportCsvRows(dataLines);
                    setImportRowCount(Math.max(1, dataLines.length));
                  } catch {
                    setImportCsvRows([]);
                    setImportRowCount(1);
                  }
                }}
              />
            </label>
          </div>
        </div>
      </Modal>
    </div>
  );
}
