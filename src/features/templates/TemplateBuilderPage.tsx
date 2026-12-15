import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { X } from 'lucide-react';
import {
  ENDIANNESS_OPTIONS,
  PROTOCOL_TYPES,
  safeEvaluateExpression,
  TEMPLATE_CATEGORIES,
  validateBitSections,
  validateMathExpression,
} from '@sochiot/shared';
import { apiFetch } from '@/lib/api';
import { parseSpreadsheetFileToCsv } from '@/lib/spreadsheet';
import { useUiStore } from '@/stores/uiStore';
import {
  ConfigurationDrawer,
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  PageHeader,
  StatusBadge,
} from '@/components/common/Primitives';

const COMMON_UNITS = ['', 'V', 'A', 'kW', 'kWh', '°C', '%RH', 'Hz', 'bar', 'RPM', 'L/min', '%'];

const COMMAND_ACTIONS = ['ON', 'OFF', 'AUTO', 'MANUAL'] as const;

type CommandProfileKind = 'TEXT' | 'MIXED_TEXT';
type CommandModeCP = 'C' | 'P';

interface CommandProfileRow {
  command: (typeof COMMAND_ACTIONS)[number];
  commandText: string;
  mode: CommandModeCP;
  value: string;
}

interface CommandProfileBlock {
  id: string;
  kind: CommandProfileKind;
  rows: CommandProfileRow[];
}

function createCommandProfileBlock(kind: CommandProfileKind = 'TEXT'): CommandProfileBlock {
  return {
    id: `cmd-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    kind,
    rows: COMMAND_ACTIONS.map((command) => ({
      command,
      commandText: '',
      mode: 'C',
      value: '',
    })),
  };
}

function normalizeCommandProfiles(raw: any): CommandProfileBlock[] {
  if (Array.isArray(raw) && raw.length > 0) {
    return raw.map((blk: any, idx: number) => ({
      id: blk?.id || `cmd-${idx}-${Date.now()}`,
      kind: blk?.kind === 'MIXED_TEXT' ? 'MIXED_TEXT' : 'TEXT',
      rows: COMMAND_ACTIONS.map((command) => {
        const found = Array.isArray(blk?.rows)
          ? blk.rows.find((r: any) => r?.command === command)
          : null;
        return {
          command,
          commandText: typeof found?.commandText === 'string' ? found.commandText : '',
          mode: found?.mode === 'P' ? 'P' : 'C',
          value: typeof found?.value === 'string' ? found.value : String(found?.value ?? ''),
        };
      }),
    }));
  }
  return [createCommandProfileBlock('TEXT')];
}

function getAddressModes(protocol: string) {
  if (protocol === 'ONBOARD_IO') return ['DIRECT_GPIO', 'PCF_CH', 'ADS_CH'];
  if (protocol.startsWith('BACNET')) return ['AI', 'AO', 'AV', 'BI', 'BO', 'BV', 'MSI', 'MSO', 'MSV'];
  if (protocol === 'OPC_UA') return ['NS'];
  return ['FC1', 'FC2', 'FC3', 'FC4', 'FC5', 'FC6', 'FC16'];
}

export default function TemplateBuilderPage() {
  const { id = '' } = useParams<{ id: string }>();
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);

  const [tplMeta, setTplMeta] = useState({
    name: '',
    category: 'Energy Meter',
    protocol: 'MODBUS_RTU',
    resyncLinkedDevices: true,
  });

  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  const [showModuleModal, setShowModuleModal] = useState(false);
  const [modForm, setModForm] = useState({
    name: '',
    modNumber: 1,
    moduleType: 'MODBUS_RTU',
    subType: 'TELEMETRY',
    pollIntervalSec: 5,
    mqttPublishIntervalSec: 30,
  });

  const [showCsvModal, setShowCsvModal] = useState(false);
  const [csvText, setCsvText] = useState('');

  // Screen 5: Event Field Slide-Over Drawer State
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingFieldId, setEditingFieldId] = useState<string | null>(null);
  const [editingCommandRows, setEditingCommandRows] = useState<Record<string, boolean>>({});
  const [testInputVal, setTestInputVal] = useState('800');
  const [fieldForm, setFieldForm] = useState<any>({
    addressMode: 'FC3',
    registerOrKey: '',
    fieldName: '',
    displayName: '',
    unit: 'V',
    isBoolean: false,
    byteSize: 2,
    isIeeeFloat: false,
    isSigned: false,
    endianness: 'ABCD',
    bitSectionFlag: false,
    bitSections: [] as any[],
    multiplier: 1.0,
    customFunction: '',
    covThreshold: 0,
    isCommand: false,
    commandOptions: {
      inputType: 'TOGGLE',
      enumOptions: [{ label: 'Start', value: 1 }, { label: 'Stop', value: 0 }],
      min: 0,
      max: 100,
      step: 1,
      bacnetPriority: 8,
      bacnetRelinquish: false,
      requireConfirmation: false,
      commandProfiles: [createCommandProfileBlock('TEXT')],
    },
  });

  const { data: template, isLoading, error, refetch } = useQuery<any>({
    queryKey: ['template', id],
    queryFn: () => apiFetch<any>(`/templates/${id}`),
  });

  useEffect(() => {
    if (template) {
      setTplMeta((m) => ({
        ...m,
        name: template.name,
        category: template.category,
        protocol: template.protocol,
      }));
      if (!selectedModuleId && template.modules?.length > 0) {
        setSelectedModuleId(template.modules[0].id);
      }
    }
  }, [template, selectedModuleId]);

  const activeModule = useMemo(
    () => template?.modules?.find((m: any) => m.id === selectedModuleId) || null,
    [template, selectedModuleId]
  );

  const saveTemplateMutation = useMutation({
    mutationFn: () => apiFetch(`/templates/${id}`, { method: 'PATCH', body: JSON.stringify(tplMeta) }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['template', id] });
      addToast({ type: 'success', title: 'Template Updated' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Update Failed', message: err.message }),
  });

  const addModuleMutation = useMutation({
    mutationFn: () =>
      apiFetch(`/templates/${id}/modules`, {
        method: 'POST',
        body: JSON.stringify(modForm),
      }),
    onSuccess: (created: any) => {
      queryClient.invalidateQueries({ queryKey: ['template', id] });
      setShowModuleModal(false);
      setSelectedModuleId(created.id);
      addToast({ type: 'success', title: 'Module Added' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Add Module Failed', message: err.message }),
  });

  const saveFieldMutation = useMutation({
    mutationFn: () => {
      if (!selectedModuleId) throw new Error('Select a module first');
      const payload = {
        ...fieldForm,
        byteSize: Number(fieldForm.byteSize),
        multiplier: Number(fieldForm.multiplier),
        covThreshold: Number(fieldForm.covThreshold || 0),
        customFunction: fieldForm.customFunction?.trim() || null,
        commandOptions: fieldForm.isCommand ? fieldForm.commandOptions : null,
      };
      if (editingFieldId) {
        return apiFetch(`/modules/${selectedModuleId}/fields/${editingFieldId}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        });
      }
      return apiFetch(`/modules/${selectedModuleId}/fields`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['template', id] });
      setDrawerOpen(false);
      addToast({ type: 'success', title: editingFieldId ? 'Event Field Updated' : 'Event Field Added' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Save Field Failed', message: err.message }),
  });

  const deleteFieldMutation = useMutation({
    mutationFn: (fieldId: string) =>
      apiFetch(`/modules/${selectedModuleId}/fields/${fieldId}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['template', id] });
      addToast({ type: 'success', title: 'Field Deleted' });
    },
  });

  const importCsvMutation = useMutation({
    mutationFn: () =>
      apiFetch(`/modules/${selectedModuleId}/fields/import-csv`, {
        method: 'POST',
        body: JSON.stringify({ csvText }),
      }),
    onSuccess: (res: any) => {
      queryClient.invalidateQueries({ queryKey: ['template', id] });
      setShowCsvModal(false);
      addToast({ type: 'success', title: `Imported ${res.length} Event Field(s)` });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'CSV Import Failed', message: err.message }),
  });

  const openNewFieldDrawer = () => {
    const addrModes = getAddressModes(template?.protocol || 'MODBUS_RTU');
    const initialBlock = createCommandProfileBlock('TEXT');
    const rowEditInit: Record<string, boolean> = {};
    for (const r of initialBlock.rows) {
      rowEditInit[`${initialBlock.id}:${r.command}`] = true;
    }
    setEditingCommandRows(rowEditInit);
    setEditingFieldId(null);
    setFieldForm({
      addressMode: addrModes[0],
      registerOrKey: '',
      fieldName: '',
      displayName: '',
      unit: 'V',
      isBoolean: false,
      byteSize: 2,
      isIeeeFloat: false,
      isSigned: false,
      endianness: 'ABCD',
      bitSectionFlag: false,
      bitSections: [],
      multiplier: 1.0,
      customFunction: '',
      covThreshold: 0,
      isCommand: false,
      commandOptions: {
        inputType: 'TOGGLE',
        enumOptions: [{ label: 'Start', value: 1 }, { label: 'Stop', value: 0 }],
        min: 0,
        max: 100,
        step: 1,
        bacnetPriority: 8,
        bacnetRelinquish: false,
        requireConfirmation: false,
        commandProfiles: [initialBlock],
      },
    });
    setDrawerOpen(true);
  };

  const openEditFieldDrawer = (f: any) => {
    const profiles = normalizeCommandProfiles(f.commandOptionsJson?.commandProfiles);
    const rowEditInit: Record<string, boolean> = {};
    for (const blk of profiles) {
      for (const r of blk.rows) {
        rowEditInit[`${blk.id}:${r.command}`] = !r.commandText && !r.value;
      }
    }
    setEditingCommandRows(rowEditInit);
    setEditingFieldId(f.id);
    setFieldForm({
      addressMode: f.addressMode,
      registerOrKey: f.registerOrKey,
      fieldName: f.fieldName,
      displayName: f.displayName,
      unit: f.unit || '',
      isBoolean: f.isBoolean,
      byteSize: f.byteSize,
      isIeeeFloat: f.isIeeeFloat,
      isSigned: f.isSigned,
      endianness: f.endianness,
      bitSectionFlag: f.bitSectionFlag,
      bitSections: (f.bitSections || []).map((b: any) => ({
        startBit: b.startBit,
        bitLength: b.bitLength,
        fieldName: b.fieldName,
        displayName: b.displayName,
        stateLabels: b.stateLabelsJson || {},
      })),
      multiplier: f.multiplier,
      customFunction: f.customFunction || '',
      covThreshold: f.covThreshold || 0,
      isCommand: f.isCommand,
      commandOptions: {
        ...(f.commandOptionsJson || {
          inputType: 'TOGGLE',
          enumOptions: [{ label: 'Start', value: 1 }, { label: 'Stop', value: 0 }],
          bacnetPriority: 8,
          requireConfirmation: false,
        }),
        commandProfiles: profiles,
      },
    });
    setDrawerOpen(true);
  };

  // Live Custom Function Validation & Preview
  const mathCheck = useMemo(() => validateMathExpression(fieldForm.customFunction || ''), [fieldForm.customFunction]);
  const mathPreview = useMemo(() => {
    if (!mathCheck.valid) return null;
    try {
      const x = Number(testInputVal) * Number(fieldForm.multiplier || 1);
      return safeEvaluateExpression(fieldForm.customFunction || '', x);
    } catch (e: any) {
      return `Err: ${e.message}`;
    }
  }, [mathCheck, testInputVal, fieldForm.multiplier, fieldForm.customFunction]);

  const bitCheck = useMemo(() => {
    if (!fieldForm.bitSectionFlag) return { valid: true };
    return validateBitSections(fieldForm.bitSections || [], Number(fieldForm.byteSize));
  }, [fieldForm.bitSectionFlag, fieldForm.bitSections, fieldForm.byteSize]);

  if (isLoading) return <LoadingSkeleton rows={6} />;
  if (error) return <ErrorState message={(error as Error).message} onRetry={() => refetch()} />;
  if (!template) return null;

  const addressModes = getAddressModes(template.protocol);

  return (
    <div>
      <PageHeader
        title={template.name}
        subtitle={`Protocol: ${template.protocol} · Linked Devices: ${template._count?.devices ?? 0}`}
        breadcrumbs={[
          { label: 'Device Templates', href: '/templates' },
          { label: template.name },
        ]}
        actions={<StatusBadge status="INFO" label={`Template v${template.version}`} />}
      />

      {/* TOP PANEL: Template Header (compact bar so Modules + Event Fields have generous width) */}
      <div className="sochiot-card mb-3">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <h2 className="section-heading mb-0">Template Header</h2>
          <div className="form-check form-switch mb-0">
            <input
              type="checkbox"
              className="form-check-input"
              id="resyncLinkedCheck"
              checked={tplMeta.resyncLinkedDevices}
              onChange={(e) => setTplMeta({ ...tplMeta, resyncLinkedDevices: e.target.checked })}
            />
            <label className="form-check-label" htmlFor="resyncLinkedCheck" style={{ fontSize: 12.5 }}>
              Save &amp; Mark Linked Devices for Resync
            </label>
          </div>
        </div>
        <div className="row g-2 align-items-end">
          <div className="col-12 col-md-4">
            <label className="text-label-xs">Template Name</label>
            <input
              className="form-control form-control-sm"
              value={tplMeta.name}
              onChange={(e) => setTplMeta({ ...tplMeta, name: e.target.value })}
            />
          </div>
          <div className="col-6 col-md-3">
            <label className="text-label-xs">Category</label>
            <select
              className="form-select form-select-sm"
              value={tplMeta.category}
              onChange={(e) => setTplMeta({ ...tplMeta, category: e.target.value })}
            >
              {TEMPLATE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-6 col-md-3">
            <label className="text-label-xs">Protocol</label>
            <select
              className="form-select form-select-sm"
              value={tplMeta.protocol}
              onChange={(e) => setTplMeta({ ...tplMeta, protocol: e.target.value })}
            >
              {PROTOCOL_TYPES.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div className="col-12 col-md-2">
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary w-100"
              disabled={saveTemplateMutation.isPending}
              onClick={() => saveTemplateMutation.mutate()}
            >
              {saveTemplateMutation.isPending ? 'Saving...' : 'Save Header'}
            </button>
          </div>
        </div>
      </div>

      {/* 2-Column Workspace: Modules + Wide Event Fields Table */}
      <div className="row g-3">
        {/* LEFT PANEL: Modules List */}
        <div className="col-12 col-lg-4 col-xl-3">
          <div className="sochiot-card h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="section-heading">Modules</h2>
              <button
                type="button"
                className="btn btn-sm btn-sochiot-primary"
                onClick={() => {
                  setModForm({
                    name: `M${(template.modules?.length || 0) + 1}`,
                    modNumber: (template.modules?.length || 0) + 1,
                    moduleType: template.protocol.startsWith('BACNET') ? 'BACNET' : template.protocol === 'THIRD_PARTY' ? 'MODBUS_RTU' : template.protocol,
                    subType: 'TELEMETRY',
                    pollIntervalSec: 5,
                    mqttPublishIntervalSec: 30,
                  });
                  setShowModuleModal(true);
                }}
              >
                + Add Module
              </button>
            </div>

            {template.modules?.length === 0 ? (
              <EmptyState title="No Modules" message="Add a module (e.g., M1, BACnet Points) to define Event Fields." />
            ) : (
              <div className="d-flex flex-column gap-2">
                {template.modules.map((m: any) => {
                  const active = m.id === selectedModuleId;
                  return (
                    <div
                      key={m.id}
                      role="button"
                      onClick={() => setSelectedModuleId(m.id)}
                      className={`p-2 rounded-3 border ${active ? 'border-primary bg-primary-subtle' : 'bg-white'}`}
                    >
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="fw-semibold" style={{ fontSize: 13 }}>{m.name}</span>
                        <span className="badge bg-dark-subtle text-dark">#{m.modNumber}</span>
                      </div>
                      <div className="text-label-xs mt-1">
                        {m.moduleType} · Poll {m.pollIntervalSec}s · Pub {m.mqttPublishIntervalSec}s
                      </div>
                      <div className="text-label-xs">{m.fields?.length || 0} Event Field(s)</div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL: Event Fields Table */}
        <div className="col-12 col-lg-8 col-xl-9">
          <div className="sochiot-card h-100">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <div>
                <h2 className="section-heading">
                  Event Fields {activeModule ? `— ${activeModule.name}` : ''}
                </h2>
                <div className="text-label-xs">Configure protocol addressing, parsing precedence, scaling & commands</div>
              </div>
              {activeModule && (
                <div className="d-flex gap-2">
                  <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setShowCsvModal(true)}>
                    <i className="bi bi-file-earmark-spreadsheet me-1" />
                    Bulk Import Excel / CSV
                  </button>
                  <button type="button" className="btn btn-sm btn-sochiot-primary" onClick={openNewFieldDrawer}>
                    + Add Field
                  </button>
                </div>
              )}
            </div>

            {!activeModule ? (
              <EmptyState title="Select a Module" message="Choose or create a Module on the left to manage its Event Fields." />
            ) : activeModule.fields?.length === 0 ? (
              <EmptyState title="No Event Fields" message="Click '+ Add Field' to open the Event Field Configuration Drawer." />
            ) : (
              <div className="table-responsive">
                <table className="table sochiot-table">
                  <thead>
                    <tr>
                      <th>Key</th>
                      <th>Field Name</th>
                      <th>Display Name</th>
                      <th>Mode</th>
                      <th>Size / Endian</th>
                      <th>Mult</th>
                      <th>Unit</th>
                      <th>Cmd</th>
                      <th className="text-end text-nowrap">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeModule.fields.map((f: any) => {
                      const mode = f.isBoolean
                        ? 'Boolean'
                        : f.bitSectionFlag
                          ? 'Bit Split'
                          : f.isIeeeFloat
                            ? 'Float'
                            : f.isSigned
                              ? 'Int (S)'
                              : 'Int (U)';
                      return (
                        <tr key={f.id}>
                          <td><code>{f.registerOrKey}</code></td>
                          <td className="font-monospace">{f.fieldName}</td>
                          <td>{f.displayName}</td>
                          <td><StatusBadge status="INFO" label={mode} /></td>
                          <td className="text-nowrap">{f.byteSize}B / {f.endianness}</td>
                          <td>{f.multiplier}</td>
                          <td>{f.unit || '—'}</td>
                          <td>{f.isCommand ? <StatusBadge status="ACTIVE" label="YES" /> : '—'}</td>
                          <td className="text-end text-nowrap">
                            <div className="d-inline-flex align-items-center justify-content-end gap-1">
                              <button
                                type="button"
                                className="btn btn-sm btn-sochiot-outline sochiot-icon-btn"
                                title="Edit field"
                                aria-label={`Edit ${f.fieldName}`}
                                onClick={() => openEditFieldDrawer(f)}
                              >
                                <i className="bi bi-pencil" />
                              </button>
                              <button
                                type="button"
                                className="btn btn-sm sochiot-icon-remove"
                                title="Delete field"
                                aria-label={`Delete ${f.fieldName}`}
                                onClick={() => deleteFieldMutation.mutate(f.id)}
                              >
                                <i className="bi bi-trash" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Module Modal */}
      {showModuleModal && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(6,26,51,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0" style={{ borderRadius: 12 }}>
              <div className="modal-header">
                <h6 className="modal-title fw-bold">Add Template Module</h6>
                <button type="button" className="btn-close" onClick={() => setShowModuleModal(false)} />
              </div>
              <div className="modal-body">
                <div className="row g-2 mb-2">
                  <div className="col-8">
                    <label className="form-label">Module Name</label>
                    <input className="form-control" value={modForm.name} onChange={(e) => setModForm({ ...modForm, name: e.target.value })} />
                  </div>
                  <div className="col-4">
                    <label className="form-label">Module #</label>
                    <input type="number" className="form-control" value={modForm.modNumber} onChange={(e) => setModForm({ ...modForm, modNumber: Number(e.target.value) })} />
                  </div>
                </div>
                <div className="row g-2 mb-2">
                  <div className="col-6">
                    <label className="form-label">Module Type</label>
                    <select className="form-select" value={modForm.moduleType} onChange={(e) => setModForm({ ...modForm, moduleType: e.target.value })}>
                      {['MODBUS_RTU', 'MODBUS_TCP', 'BACNET', 'OPC_UA', 'ONBOARD_IO'].map((t) => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <div className="col-6">
                    <label className="form-label">Sub-Type</label>
                    <input className="form-control" value={modForm.subType} onChange={(e) => setModForm({ ...modForm, subType: e.target.value })} />
                  </div>
                </div>
                <div className="row g-2">
                  <div className="col-6">
                    <label className="form-label">Poll Interval (s)</label>
                    <input type="number" className="form-control" value={modForm.pollIntervalSec} onChange={(e) => setModForm({ ...modForm, pollIntervalSec: Number(e.target.value) })} />
                  </div>
                  <div className="col-6">
                    <label className="form-label">MQTT Publish Interval (s)</label>
                    <input type="number" className="form-control" value={modForm.mqttPublishIntervalSec} onChange={(e) => setModForm({ ...modForm, mqttPublishIntervalSec: Number(e.target.value) })} />
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setShowModuleModal(false)}>Cancel</button>
                <button type="button" className="btn btn-sm btn-sochiot-primary" onClick={() => addModuleMutation.mutate()}>Add Module</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Excel / CSV Import Modal */}
      {showCsvModal && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(6,26,51,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content border-0" style={{ borderRadius: 12 }}>
              <div className="modal-header">
                <h6 className="modal-title fw-bold">Bulk Import Event Fields (Excel / CSV)</h6>
                <button type="button" className="btn-close" onClick={() => setShowCsvModal(false)} />
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-medium mb-1">Upload Excel (.xlsx / .xls) or CSV File</label>
                  <input
                    type="file"
                    accept=".xlsx,.xls,.csv,.tsv,.txt"
                    className="form-control form-control-sm"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        const parsed = await parseSpreadsheetFileToCsv(file);
                        setCsvText(parsed);
                        addToast({ type: 'info', title: `Loaded ${file.name}` });
                      } catch (err: any) {
                        addToast({ type: 'error', title: 'File Read Failed', message: err.message });
                      }
                    }}
                  />
                </div>
                <p className="text-label-xs">
                  Or paste CSV rows with header: <code>addressMode,registerOrKey,fieldName,displayName,unit,dataMode,byteSize,endianness,multiplier</code>
                </p>
                <textarea
                  className="form-control font-monospace"
                  rows={6}
                  value={csvText}
                  onChange={(e) => setCsvText(e.target.value)}
                  placeholder={`addressMode,registerOrKey,fieldName,displayName,unit,dataMode,byteSize,endianness,multiplier\nFC3,"3,4198",current_r,Phase R Current,A,FLOAT,4,ABCD,1`}
                />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setShowCsvModal(false)}>Cancel</button>
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-primary"
                  disabled={!csvText.trim() || importCsvMutation.isPending}
                  onClick={() => importCsvMutation.mutate()}
                >
                  Import Fields
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCREEN 5: EVENT FIELD CONFIGURATION SLIDE-OVER DRAWER */}
      <ConfigurationDrawer
        open={drawerOpen}
        title={editingFieldId ? 'Edit Event Field' : 'Add Event Field'}
        subtitle={`Module: ${activeModule?.name || ''} · Protocol: ${template.protocol}`}
        onClose={() => setDrawerOpen(false)}
        footer={
          <>
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setDrawerOpen(false)}>Cancel</button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary"
              disabled={!mathCheck.valid || !bitCheck.valid || saveFieldMutation.isPending}
              onClick={() => saveFieldMutation.mutate()}
            >
              {saveFieldMutation.isPending ? 'Saving...' : 'Save Event Field'}
            </button>
          </>
        }
      >
        {/* GROUP 1: ADDRESSING */}
        <h6 className="fw-bold text-primary mb-2">1. Addressing</h6>
        <div className="row g-2 mb-3">
          <div className="col-5">
            <label className="text-label-xs">Address Mode / FC</label>
            <select
              className="form-select form-select-sm"
              value={fieldForm.addressMode}
              onChange={(e) => setFieldForm({ ...fieldForm, addressMode: e.target.value })}
            >
              {addressModes.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
          </div>
          <div className="col-7">
            <label className="text-label-xs">Register / Pin / Object / NodeId *</label>
            <input
              className="form-control form-control-sm font-monospace"
              value={fieldForm.registerOrKey}
              onChange={(e) => {
                let val = e.target.value;
                if (fieldForm.addressMode.startsWith('FC') && /^\d+$/.test(val)) {
                  const fcNum = fieldForm.addressMode.replace('FC', '');
                  val = `${fcNum},${val}`;
                }
                setFieldForm({ ...fieldForm, registerOrKey: val });
              }}
              placeholder="e.g. 3,4196 or DI_1 or AV:101:Present_Value"
            />
          </div>
        </div>

        {/* GROUP 2: NAMING & DISPLAY */}
        <h6 className="fw-bold text-primary mb-2">2. Naming & Display</h6>
        <div className="row g-2 mb-3">
          <div className="col-5">
            <label className="text-label-xs">Field Name (snake_case) *</label>
            <input
              className="form-control form-control-sm font-monospace"
              value={fieldForm.fieldName}
              onChange={(e) => setFieldForm({ ...fieldForm, fieldName: e.target.value })}
              placeholder="avg_voltage_ll"
            />
          </div>
          <div className="col-5">
            <label className="text-label-xs">Display Name *</label>
            <input
              className="form-control form-control-sm"
              value={fieldForm.displayName}
              onChange={(e) => setFieldForm({ ...fieldForm, displayName: e.target.value })}
              placeholder="Line-to-Line Voltage"
            />
          </div>
          <div className="col-2">
            <label className="text-label-xs">Unit</label>
            <select
              className="form-select form-select-sm"
              value={fieldForm.unit}
              onChange={(e) => setFieldForm({ ...fieldForm, unit: e.target.value })}
            >
              {COMMON_UNITS.map((u) => <option key={u} value={u}>{u || 'None'}</option>)}
            </select>
          </div>
        </div>

        {/* GROUP 3: DATA TYPE & PARSING FLAGS */}
        <h6 className="fw-bold text-primary mb-2">3. Data Type & Parsing Flags</h6>
        <div className="border rounded-3 p-2 mb-3 bg-light">
          <div className="form-check form-switch mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              checked={fieldForm.isBoolean}
              onChange={(e) =>
                setFieldForm({
                  ...fieldForm,
                  isBoolean: e.target.checked,
                  isIeeeFloat: e.target.checked ? false : fieldForm.isIeeeFloat,
                  bitSectionFlag: e.target.checked ? false : fieldForm.bitSectionFlag,
                })
              }
            />
            <label className="form-check-label fw-semibold">Boolean Flag (Master Override)</label>
          </div>
          {fieldForm.isBoolean && (
            <div className="alert alert-info py-1 px-2 mb-2" style={{ fontSize: 11.5 }}>
              Boolean mode ignores all parsing flags except Byte Size.
            </div>
          )}

          <div className="row g-2">
            <div className="col-4">
              <label className="text-label-xs">Byte Size</label>
              <select
                className="form-select form-select-sm"
                value={fieldForm.isIeeeFloat ? 4 : fieldForm.byteSize}
                disabled={fieldForm.isIeeeFloat}
                onChange={(e) => setFieldForm({ ...fieldForm, byteSize: Number(e.target.value) })}
              >
                {[1, 2, 4, 8].map((b) => <option key={b} value={b}>{b} Byte(s)</option>)}
              </select>
            </div>
            <div className="col-4">
              <label className="text-label-xs">Endianness</label>
              <select
                className="form-select form-select-sm"
                disabled={fieldForm.isBoolean || Number(fieldForm.byteSize) === 1}
                value={fieldForm.endianness}
                onChange={(e) => setFieldForm({ ...fieldForm, endianness: e.target.value })}
              >
                {ENDIANNESS_OPTIONS.map((en) => <option key={en} value={en}>{en}</option>)}
              </select>
            </div>
            <div className="col-4 d-flex flex-column justify-content-end">
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  disabled={fieldForm.isBoolean}
                  checked={fieldForm.isIeeeFloat}
                  onChange={(e) =>
                    setFieldForm({
                      ...fieldForm,
                      isIeeeFloat: e.target.checked,
                      byteSize: e.target.checked ? 4 : fieldForm.byteSize,
                      bitSectionFlag: e.target.checked ? false : fieldForm.bitSectionFlag,
                      isSigned: e.target.checked ? false : fieldForm.isSigned,
                    })
                  }
                />
                <label className="form-check-label" style={{ fontSize: 12 }}>IEEE-754 Float</label>
              </div>
            </div>
          </div>

          {!fieldForm.isBoolean && !fieldForm.isIeeeFloat && (
            <div className="d-flex gap-3 mt-2">
              <div className="form-check">
                <input
                  type="radio"
                  className="form-check-input"
                  checked={!fieldForm.isSigned}
                  onChange={() => setFieldForm({ ...fieldForm, isSigned: false })}
                />
                <label className="form-check-label" style={{ fontSize: 12 }}>Unsigned</label>
              </div>
              <div className="form-check">
                <input
                  type="radio"
                  className="form-check-input"
                  checked={fieldForm.isSigned}
                  onChange={() => setFieldForm({ ...fieldForm, isSigned: true })}
                />
                <label className="form-check-label" style={{ fontSize: 12 }}>Signed</label>
              </div>
            </div>
          )}
        </div>

        {/* GROUP 4: BIT SECTION SPLIT */}
        {!fieldForm.isBoolean && !fieldForm.isIeeeFloat && (
          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h6 className="fw-bold text-primary mb-0">4. Bit Section Split</h6>
              <div className="form-check form-switch mb-0">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={fieldForm.bitSectionFlag}
                  onChange={(e) => setFieldForm({ ...fieldForm, bitSectionFlag: e.target.checked })}
                />
              </div>
            </div>

            {fieldForm.bitSectionFlag && (
              <div className="border rounded-3 p-2">
                {!bitCheck.valid && (
                  <div className="alert alert-danger py-1 px-2 mb-2" style={{ fontSize: 11.5 }}>{bitCheck.error}</div>
                )}
                {(fieldForm.bitSections || []).map((sec: any, idx: number) => (
                  <div key={idx} className="row g-1 mb-2 align-items-center">
                    <div className="col-2">
                      <input type="number" className="form-control form-control-sm" placeholder="Start" value={sec.startBit} onChange={(e) => {
                        const next = [...fieldForm.bitSections];
                        next[idx] = { ...sec, startBit: Number(e.target.value) };
                        setFieldForm({ ...fieldForm, bitSections: next });
                      }} />
                    </div>
                    <div className="col-2">
                      <input type="number" className="form-control form-control-sm" placeholder="Len" value={sec.bitLength} onChange={(e) => {
                        const next = [...fieldForm.bitSections];
                        next[idx] = { ...sec, bitLength: Number(e.target.value) };
                        setFieldForm({ ...fieldForm, bitSections: next });
                      }} />
                    </div>
                    <div className="col-3">
                      <input className="form-control form-control-sm font-monospace" placeholder="field_key" value={sec.fieldName} onChange={(e) => {
                        const next = [...fieldForm.bitSections];
                        next[idx] = { ...sec, fieldName: e.target.value };
                        setFieldForm({ ...fieldForm, bitSections: next });
                      }} />
                    </div>
                    <div className="col-4">
                      <input className="form-control form-control-sm" placeholder="Display Name" value={sec.displayName} onChange={(e) => {
                        const next = [...fieldForm.bitSections];
                        next[idx] = { ...sec, displayName: e.target.value };
                        setFieldForm({ ...fieldForm, bitSections: next });
                      }} />
                    </div>
                    <div className="col-1 d-flex justify-content-end">
                      <button
                        type="button"
                        className="btn sochiot-icon-remove"
                        aria-label={`Remove bit section ${idx + 1}`}
                        title="Remove bit section"
                        onClick={() => setFieldForm({ ...fieldForm, bitSections: fieldForm.bitSections.filter((_: any, i: number) => i !== idx) })}
                      >
                        <X size={14} strokeWidth={2.25} />
                      </button>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-outline"
                  onClick={() =>
                    setFieldForm({
                      ...fieldForm,
                      bitSections: [
                        ...(fieldForm.bitSections || []),
                        { startBit: 0, bitLength: 1, fieldName: 'bit_0', displayName: 'Status Bit 0', stateLabels: { '0': 'OFF', '1': 'ON' } },
                      ],
                    })
                  }
                >
                  + Add Bit Section
                </button>
              </div>
            )}
          </div>
        )}

        {/* GROUP 5: MATH & SCALING */}
        {!fieldForm.isBoolean && (
          <div className="mb-3">
            <h6 className="fw-bold text-primary mb-2">5. Math & Scaling</h6>
            <div className="row g-2 mb-2">
              <div className="col-4">
                <label className="text-label-xs">Multiplier</label>
                <input
                  type="number"
                  step="any"
                  className="form-control form-control-sm"
                  value={fieldForm.multiplier}
                  onChange={(e) => setFieldForm({ ...fieldForm, multiplier: Number(e.target.value) })}
                />
              </div>
              <div className="col-4">
                <label className="text-label-xs">COV / Deadband</label>
                <input
                  type="number"
                  step="any"
                  className="form-control form-control-sm"
                  value={fieldForm.covThreshold}
                  onChange={(e) => setFieldForm({ ...fieldForm, covThreshold: Number(e.target.value) })}
                />
              </div>
              <div className="col-4">
                <label className="text-label-xs">Test Raw Input</label>
                <input
                  type="number"
                  className="form-control form-control-sm"
                  value={testInputVal}
                  onChange={(e) => setTestInputVal(e.target.value)}
                />
              </div>
            </div>
            <label className="text-label-xs">Safe Custom Function (uses variable x)</label>
            <input
              className="form-control form-control-sm font-monospace"
              value={fieldForm.customFunction}
              onChange={(e) => setFieldForm({ ...fieldForm, customFunction: e.target.value })}
              placeholder="(x - 400) * 0.25"
            />
            {!mathCheck.valid ? (
              <div className="text-danger mt-1" style={{ fontSize: 11.5 }}>{mathCheck.error}</div>
            ) : (
              <div className="text-success mt-1" style={{ fontSize: 11.5 }}>
                Live Calculated Output: <strong>{String(mathPreview)}</strong>
              </div>
            )}
          </div>
        )}

        {/* GROUP 6: COMMAND CONTROL */}
        <div>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h6 className="fw-bold text-primary mb-0">6. Command Control</h6>
            <div className="form-check form-switch mb-0">
              <input
                className="form-check-input"
                type="checkbox"
                checked={fieldForm.isCommand}
                onChange={(e) => {
                  const checked = e.target.checked;
                  setFieldForm({
                    ...fieldForm,
                    isCommand: checked,
                    commandOptions: {
                      ...fieldForm.commandOptions,
                      commandProfiles: normalizeCommandProfiles(fieldForm.commandOptions?.commandProfiles),
                    },
                  });
                }}
              />
            </div>
          </div>

          {fieldForm.isCommand && (
            <div className="border rounded-3 p-3 bg-light">
              <div className="row g-2 mb-2">
                <div className="col-6">
                  <label className="text-label-xs">Command Input Type</label>
                  <select
                    className="form-select form-select-sm"
                    value={fieldForm.commandOptions?.inputType || 'TOGGLE'}
                    onChange={(e) =>
                      setFieldForm({
                        ...fieldForm,
                        commandOptions: { ...fieldForm.commandOptions, inputType: e.target.value },
                      })
                    }
                  >
                    <option value="TOGGLE">Toggle (On/Off)</option>
                    <option value="ENUM">Dropdown Enum</option>
                    <option value="RANGE">Numeric Range (Min/Max/Step)</option>
                  </select>
                </div>
                <div className="col-6">
                  <label className="text-label-xs">BACnet Write Priority (1–16)</label>
                  <input
                    type="number"
                    min={1}
                    max={16}
                    className="form-control form-control-sm"
                    value={fieldForm.commandOptions?.bacnetPriority ?? 8}
                    onChange={(e) =>
                      setFieldForm({
                        ...fieldForm,
                        commandOptions: { ...fieldForm.commandOptions, bacnetPriority: Number(e.target.value) },
                      })
                    }
                  />
                </div>
              </div>
              <div className="form-check form-switch mb-3">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={Boolean(fieldForm.commandOptions?.requireConfirmation)}
                  onChange={(e) =>
                    setFieldForm({
                      ...fieldForm,
                      commandOptions: { ...fieldForm.commandOptions, requireConfirmation: e.target.checked },
                    })
                  }
                />
                <label className="form-check-label" style={{ fontSize: 12 }}>Require Operator Confirmation</label>
              </div>

              {/* Command Matrix (ON / OFF / AUTO / MANUAL with Send Command, C=Continuous / P=Pulse & Pulse Size) */}
              <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                <span className="fw-semibold" style={{ fontSize: 12.5, color: 'var(--sochiot-navy)' }}>
                  Command Payload Configuration
                </span>
                <span
                  className="badge bg-white text-secondary border"
                  style={{ fontSize: 11 }}
                >
                  C = Continuous (No Size) &nbsp;|&nbsp; P = Pulse (Enter Size)
                </span>
              </div>

              {(() => {
                const allBlocks = normalizeCommandProfiles(fieldForm.commandOptions?.commandProfiles);
                const block = allBlocks[0];
                return (
                  <div className="border rounded-3 p-2 bg-white">
                    <div className="table-responsive">
                      <table className="table table-sm align-middle mb-0" style={{ fontSize: 12 }}>
                        <thead>
                          <tr className="text-secondary" style={{ fontSize: 11 }}>
                            <th style={{ width: '13%' }}>Command</th>
                            <th style={{ width: '27%' }}>Send Command</th>
                            <th style={{ width: '22%' }}>C / P</th>
                            <th style={{ width: '26%' }}>Value / Pulse Size</th>
                            <th style={{ width: '12%' }} className="text-end">Action</th>
                          </tr>
                        </thead>
                        <tbody>
                          {block.rows.map((row) => {
                            const rowKey = `${block.id}:${row.command}`;
                            const isRowEditing = editingCommandRows[rowKey] ?? (!row.commandText && !row.value);
                            const isPulse = row.mode === 'P';

                            const updateRow = (patch: Partial<CommandProfileRow>) => {
                              const nextBlocks = allBlocks.map((b, idx) =>
                                idx === 0
                                  ? {
                                      ...b,
                                      rows: b.rows.map((r) =>
                                        r.command === row.command ? { ...r, ...patch } : r
                                      ),
                                    }
                                  : b
                              );
                              setFieldForm({
                                ...fieldForm,
                                commandOptions: { ...fieldForm.commandOptions, commandProfiles: nextBlocks },
                              });
                            };

                            return (
                              <tr key={row.command}>
                                <td>
                                  <span className="badge bg-light text-dark border fw-semibold" style={{ fontSize: 11, minWidth: 62 }}>
                                    {row.command}
                                  </span>
                                </td>
                                <td>
                                  {isRowEditing ? (
                                    <input
                                      type="text"
                                      className="form-control form-control-sm"
                                      placeholder={`Command for ${row.command}`}
                                      value={row.commandText}
                                      onChange={(e) => updateRow({ commandText: e.target.value })}
                                    />
                                  ) : (
                                    <code className="text-dark" style={{ fontSize: 11.5 }}>
                                      {row.commandText || '—'}
                                    </code>
                                  )}
                                </td>
                                <td>
                                  {isRowEditing ? (
                                    <select
                                      className="form-select form-select-sm"
                                      value={row.mode}
                                      onChange={(e) => {
                                        const nextMode = e.target.value as CommandModeCP;
                                        updateRow({
                                          mode: nextMode,
                                          value: nextMode === 'C' ? '' : row.value,
                                        });
                                      }}
                                    >
                                      <option value="C">C — Continuous</option>
                                      <option value="P">P — Pulse</option>
                                    </select>
                                  ) : (
                                    <span className="badge bg-light text-secondary border" style={{ fontSize: 11 }}>
                                      {isPulse ? 'P — Pulse' : 'C — Continuous'}
                                    </span>
                                  )}
                                </td>
                                <td>
                                  {isRowEditing ? (
                                    isPulse ? (
                                      <div className="input-group input-group-sm">
                                        <input
                                          type="number"
                                          min={1}
                                          className="form-control form-control-sm"
                                          placeholder="Pulse size"
                                          value={row.value}
                                          onChange={(e) => updateRow({ value: e.target.value })}
                                        />
                                        <span className="input-group-text bg-light text-secondary" style={{ fontSize: 11 }}>
                                          ms
                                        </span>
                                      </div>
                                    ) : (
                                      <input
                                        type="text"
                                        className="form-control form-control-sm bg-light text-muted"
                                        value=""
                                        placeholder="N/A (Continuous)"
                                        disabled
                                        readOnly
                                      />
                                    )
                                  ) : isPulse ? (
                                    <code className="text-dark" style={{ fontSize: 11.5 }}>
                                      {row.value ? `${row.value} ms` : '—'}
                                    </code>
                                  ) : (
                                    <span className="text-muted" style={{ fontSize: 11.5 }}>
                                      Continuous (N/A)
                                    </span>
                                  )}
                                </td>
                                <td className="text-end">
                                  <button
                                    type="button"
                                    className={`btn btn-sm py-0 px-2 ${isRowEditing ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
                                    style={{ fontSize: 11 }}
                                    onClick={() =>
                                      setEditingCommandRows((prev) => ({
                                        ...prev,
                                        [rowKey]: !isRowEditing,
                                      }))
                                    }
                                    title={isRowEditing ? 'Set command' : 'Edit command'}
                                  >
                                    <i className={`bi ${isRowEditing ? 'bi-check2' : 'bi-pencil'} me-1`} />
                                    {isRowEditing ? 'Set' : 'Edit'}
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      </ConfigurationDrawer>
    </div>
  );
}
