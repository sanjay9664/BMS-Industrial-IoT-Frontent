import React, { useState } from 'react';
import { ArrowLeft, Eye, PlusCircle, Trash2 } from 'lucide-react';
import type {
  DeviceTemplateModuleRef,
  ModuleTemplateField,
  ModuleTemplateItem,
  ModuleTypeItem,
  NetworkTemplateField,
  TemplateDataType,
  TemplateFieldType,
} from '../ismartStore';

const DATA_TYPES: TemplateDataType[] = [
  'Boolean',
  'Binary',
  'Date',
  'Date Time',
  'Integer',
  'Decimal',
  'Text Short',
  'Text Long',
  'Single Select List',
  'Multi Select List',
];

const NETWORK_NODE_TYPES = ['Cluster', 'Gateway', 'Router', 'Controller'];

function makeId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

/* 1. Add Network Node Template Form */
export function AddNetworkTemplateForm({
  onBack,
  onSave,
}: {
  onBack: () => void;
  onSave: (payload: { name: string; nodeType: string; fields: NetworkTemplateField[] }) => void;
}) {
  const [name, setName] = useState('');
  const [nodeType, setNodeType] = useState('Cluster');
  const [fields, setFields] = useState<NetworkTemplateField[]>([
    { id: makeId('nf'), displayName: '', fieldName: '', fieldType: 'Read', dataType: 'Integer' },
  ]);

  const updateField = (id: string, patch: Partial<NetworkTemplateField>) =>
    setFields((rows) => rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-3">
        <button type="button" className="btn btn-sm btn-sochiot-outline p-1 px-2" onClick={onBack}>
          <ArrowLeft size={15} />
        </button>
        <h5 className="fw-bold mb-0">Add Network Node Template</h5>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <label className="form-label fw-medium">Name *</label>
          <input
            className="form-control"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-medium">Node Type *</label>
          <select
            className="form-select"
            value={nodeType}
            onChange={(e) => setNodeType(e.target.value)}
          >
            {NETWORK_NODE_TYPES.map((nt) => (
              <option key={nt} value={nt}>
                {nt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="border-bottom pb-2 mb-3 fw-semibold">Fields</div>

      {fields.map((f) => (
        <div key={f.id} className="row g-2 align-items-end mb-3">
          <div className="col-md-3">
            <label className="form-label small fw-medium">
              Display Name <span className="text-danger">*</span>
            </label>
            <input
              className="form-control"
              placeholder="Display Name"
              value={f.displayName}
              onChange={(e) => updateField(f.id, { displayName: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label small fw-medium">
              Field Name <span className="text-danger">*</span>
            </label>
            <input
              className="form-control"
              placeholder="Name"
              value={f.fieldName}
              onChange={(e) => updateField(f.id, { fieldName: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-medium">
              Field Type <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              value={f.fieldType}
              onChange={(e) => updateField(f.id, { fieldType: e.target.value as TemplateFieldType })}
            >
              <option value="Read">Read</option>
              <option value="Write">Write</option>
            </select>
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-medium">
              Data Type <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              value={f.dataType}
              onChange={(e) => {
                const nextDt = e.target.value as TemplateDataType;
                const supportsValues = nextDt === 'Integer' || nextDt === 'Decimal';
                updateField(f.id, {
                  dataType: nextDt,
                  ...(supportsValues ? {} : { supportedValues: '' }),
                });
              }}
            >
              {DATA_TYPES.map((dt) => (
                <option key={dt} value={dt}>
                  {dt}
                </option>
              ))}
            </select>
          </div>
          {(f.dataType === 'Integer' || f.dataType === 'Decimal') && (
            <div className="col-md-2">
              <label className="form-label small fw-medium">Supported Values</label>
              <input
                className="form-control"
                placeholder="e.g. 9600|19200"
                value={f.supportedValues || ''}
                onChange={(e) => updateField(f.id, { supportedValues: e.target.value })}
              />
            </div>
          )}
          <div className="col-md-12 col-lg-1">
            {fields.length > 1 && (
              <button
                type="button"
                className="btn btn-sm btn-outline-danger"
                onClick={() => setFields((rows) => rows.filter((r) => r.id !== f.id))}
                title="Remove field"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        </div>
      ))}

      <button
        type="button"
        className="btn btn-link text-decoration-none p-0 d-inline-flex align-items-center gap-1 fw-medium mb-4"
        onClick={() =>
          setFields((rows) => [
            ...rows,
            { id: makeId('nf'), displayName: '', fieldName: '', fieldType: 'Read', dataType: 'Integer' },
          ])
        }
      >
        <PlusCircle size={15} />
        <span>Add New Field</span>
      </button>

      <div className="d-flex gap-2">
        <button
          type="button"
          className="btn btn-sochiot-primary px-4"
          disabled={!name.trim()}
          onClick={() =>
            onSave({
              name: name.trim(),
              nodeType,
              fields: fields.filter((f) => f.displayName.trim() || f.fieldName.trim()),
            })
          }
        >
          Add
        </button>
        <button type="button" className="btn btn-sochiot-outline px-4" onClick={onBack}>
          Cancel
        </button>
      </div>
    </div>
  );
}

/* 2. Add Module Type Form */
export function AddModuleTypeForm({
  onBack,
  onSave,
}: {
  onBack: () => void;
  onSave: (payload: Omit<ModuleTypeItem, 'id'>) => void;
}) {
  const [displayName, setDisplayName] = useState('');
  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [description, setDescription] = useState('');

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-3">
        <button type="button" className="btn btn-sm btn-sochiot-outline p-1 px-2" onClick={onBack}>
          <ArrowLeft size={15} />
        </button>
        <h5 className="fw-bold mb-0">Add Module Type</h5>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <label className="form-label fw-medium">
            Display Name <span className="text-danger">*</span>
          </label>
          <input
            className="form-control"
            placeholder="Display Name"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-medium">
            Name <span className="text-danger">*</span>
          </label>
          <input
            className="form-control"
            placeholder="Field Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-medium">
            Identifier <span className="text-danger">*</span>
          </label>
          <input
            className="form-control"
            placeholder="Identifier"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-medium">
            Description <span className="text-danger">*</span>
          </label>
          <textarea
            className="form-control"
            rows={2}
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </div>

      <div className="d-flex gap-2">
        <button
          type="button"
          className="btn btn-sochiot-primary px-4"
          disabled={!displayName.trim() || !name.trim() || !identifier.trim()}
          onClick={() =>
            onSave({
              displayName: displayName.trim(),
              name: name.trim(),
              identifier: identifier.trim(),
              description: description.trim() || displayName.trim(),
            })
          }
        >
          Add
        </button>
        <button type="button" className="btn btn-sochiot-outline px-4" onClick={onBack}>
          Cancel
        </button>
      </div>
    </div>
  );
}

/* 3. Add Module Template Form */
export function AddModuleTemplateForm({
  moduleTypes,
  onBack,
  onSave,
}: {
  moduleTypes: ModuleTypeItem[];
  onBack: () => void;
  onSave: (payload: Omit<ModuleTemplateItem, 'id' | 'lastUpdated'>) => void;
}) {
  const [name, setName] = useState('');
  const [moduleType, setModuleType] = useState(moduleTypes[0]?.name || '');
  const [moduleSubType, setModuleSubType] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldTab, setFieldTab] = useState<'SETTING' | 'EVENT'>('SETTING');
  const resolvedModuleType = moduleType || moduleTypes[0]?.name || 'GENERIC';
  const [settingFields, setSettingFields] = useState<ModuleTemplateField[]>([
    {
      id: makeId('sf'),
      fieldName: '',
      displayName: '',
      dataType: 'Integer',
      unit: '',
      defaultValue: '',
      useAsCommand: false,
    },
  ]);
  const [eventFields, setEventFields] = useState<ModuleTemplateField[]>([
    {
      id: makeId('ef'),
      fieldName: '',
      displayName: '',
      dataType: 'Decimal',
      unit: '',
      defaultValue: '',
      useAsCommand: false,
    },
  ]);

  const activeRows = fieldTab === 'SETTING' ? settingFields : eventFields;
  const setActiveRows = fieldTab === 'SETTING' ? setSettingFields : setEventFields;

  const updateRow = (id: string, patch: Partial<ModuleTemplateField>) =>
    setActiveRows((rows) => rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-3">
        <button type="button" className="btn btn-sm btn-sochiot-outline p-1 px-2" onClick={onBack}>
          <ArrowLeft size={15} />
        </button>
        <h5 className="fw-bold mb-0">Add Module Template</h5>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <label className="form-label fw-medium">
            Name <span className="text-danger">*</span>
          </label>
          <input
            className="form-control"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <label className="form-label fw-medium">
            Module Type <span className="text-danger">*</span>
          </label>
          <select
            className="form-select"
            value={resolvedModuleType}
            onChange={(e) => setModuleType(e.target.value)}
          >
            {moduleTypes.length > 0 ? (
              moduleTypes.map((mt) => (
                <option key={mt.id} value={mt.name}>
                  {mt.displayName} ({mt.name})
                </option>
              ))
            ) : (
              <>
                <option value="GENERIC">Generic (GENERIC)</option>
                <option value="ELECTRICAL">Electrical (ELECTRICAL)</option>
                <option value="HVAC">HVAC (HVAC)</option>
                <option value="WATER_SUPPLY">Water Supply (WATER_SUPPLY)</option>
                <option value="FIRE_SAFETY">Fire Safety (FIRE_SAFETY)</option>
                <option value="DG_POWER">DG Power (DG_POWER)</option>
              </>
            )}
          </select>
        </div>
        <div className="col-md-4">
          <label className="form-label fw-medium">
            Module SubType <span className="text-danger">*</span>
          </label>
          <input
            className="form-control"
            placeholder="Module SubType"
            value={moduleSubType}
            onChange={(e) => setModuleSubType(e.target.value)}
          />
        </div>
      </div>

      <div className="sochiot-tabs mb-3">
        <button
          type="button"
          className={`btn btn-link text-decoration-none sochiot-tab-link ${fieldTab === 'SETTING' ? 'active' : ''}`}
          onClick={() => setFieldTab('SETTING')}
        >
          Setting fields ({settingFields.length})
        </button>
        <button
          type="button"
          className={`btn btn-link text-decoration-none sochiot-tab-link ${fieldTab === 'EVENT' ? 'active' : ''}`}
          onClick={() => setFieldTab('EVENT')}
        >
          Event Fields ({eventFields.length})
        </button>
      </div>

      {activeRows.map((row) => (
        <div key={row.id} className="row g-2 align-items-end mb-3">
          <div className="col-md-2">
            <label className="form-label small fw-medium">
              Field Name <span className="text-danger">*</span>
            </label>
            <input
              className="form-control"
              placeholder="Name"
              value={row.fieldName}
              onChange={(e) => updateRow(row.id, { fieldName: e.target.value })}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label small fw-medium">
              Display Name <span className="text-danger">*</span>
            </label>
            <input
              className="form-control"
              placeholder="Display Name"
              value={row.displayName}
              onChange={(e) => updateRow(row.id, { displayName: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-medium">
              Data type <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              value={row.dataType}
              onChange={(e) => updateRow(row.id, { dataType: e.target.value as TemplateDataType })}
            >
              {DATA_TYPES.map((dt) => (
                <option key={dt} value={dt}>
                  {dt}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-1">
            <label className="form-label small fw-medium">Unit</label>
            <input
              className="form-control"
              placeholder="Unit"
              value={row.unit}
              onChange={(e) => updateRow(row.id, { unit: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-medium">
              Default value <span className="text-danger">*</span>
            </label>
            <input
              className="form-control"
              placeholder="Default"
              value={row.defaultValue}
              onChange={(e) => updateRow(row.id, { defaultValue: e.target.value })}
            />
          </div>
          <div className="col-md-2 d-flex align-items-center justify-content-between gap-2 pb-1">
            <div className="form-check m-0">
              <input
                id={`cmd-${row.id}`}
                type="checkbox"
                className="form-check-input"
                checked={row.useAsCommand}
                onChange={(e) => updateRow(row.id, { useAsCommand: e.target.checked })}
              />
              <label htmlFor={`cmd-${row.id}`} className="form-check-label small">
                Use as Command
              </label>
            </div>
            {activeRows.length > 1 && (
              <button
                type="button"
                className="btn btn-sm btn-outline-danger p-1"
                onClick={() => setActiveRows((rows) => rows.filter((r) => r.id !== row.id))}
              >
                <Trash2 size={13} />
              </button>
            )}
          </div>
        </div>
      ))}

      <button
        type="button"
        className="btn btn-link text-decoration-none p-0 d-inline-flex align-items-center gap-1 fw-medium mb-4"
        onClick={() =>
          setActiveRows((rows) => [
            ...rows,
            {
              id: makeId('mf'),
              fieldName: '',
              displayName: '',
              dataType: 'Integer',
              unit: '',
              defaultValue: '',
              useAsCommand: false,
            },
          ])
        }
      >
        <PlusCircle size={15} />
        <span>Add New Field</span>
      </button>

      {formError && (
        <div className="alert alert-danger py-2 px-3 small mb-3" role="alert">
          {formError}
        </div>
      )}

      <div className="d-flex gap-2">
        <button
          type="button"
          className="btn btn-sochiot-primary px-4"
          onClick={() => {
            const missing: string[] = [];
            if (!name.trim()) missing.push('Name');
            if (!moduleSubType.trim()) missing.push('Module SubType');
            if (missing.length > 0) {
              setFormError(`Please fill required field(s): ${missing.join(', ')}`);
              return;
            }
            setFormError(null);
            onSave({
              name: name.trim(),
              moduleType: resolvedModuleType,
              moduleSubType: moduleSubType.trim(),
              settingFields: settingFields.filter((f) => f.fieldName.trim() || f.displayName.trim()),
              eventFields: eventFields.filter((f) => f.fieldName.trim() || f.displayName.trim()),
            });
          }}
        >
          Add
        </button>
        <button type="button" className="btn btn-sochiot-outline px-4" onClick={onBack}>
          Cancel
        </button>
      </div>
    </div>
  );
}

/* 4. Add Device Template Form */
export function AddDeviceTemplateForm({
  moduleTypes,
  moduleTemplates,
  onBack,
  onPreviewModuleTemplate,
  onSave,
}: {
  moduleTypes: ModuleTypeItem[];
  moduleTemplates: ModuleTemplateItem[];
  onBack: () => void;
  onPreviewModuleTemplate: (modTplName: string) => void;
  onSave: (payload: { name: string; description: string; modules: DeviceTemplateModuleRef[] }) => void;
}) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [modules, setModules] = useState<DeviceTemplateModuleRef[]>([
    {
      id: makeId('dm'),
      moduleType: moduleTypes[0]?.name || '',
      moduleTemplate: moduleTemplates[0]?.name || '',
      moduleName: '',
      moduleNumber: '1',
    },
  ]);

  const updateMod = (id: string, patch: Partial<DeviceTemplateModuleRef>) =>
    setModules((rows) => rows.map((r) => (r.id === id ? { ...r, ...patch } : r)));

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-3">
        <button type="button" className="btn btn-sm btn-sochiot-outline p-1 px-2" onClick={onBack}>
          <ArrowLeft size={15} />
        </button>
        <h5 className="fw-bold mb-0">Add Device template</h5>
      </div>

      <div className="row g-3 mb-4">
        <div className="col-md-6">
          <label className="form-label fw-medium">
            Name <span className="text-danger">*</span>
          </label>
          <input
            className="form-control"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-medium">Description</label>
          <textarea
            className="form-control"
            rows={2}
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </div>

      <div className="border-bottom pb-2 mb-3 fw-semibold">Add Modules</div>

      {modules.map((m) => (
        <div key={m.id} className="row g-2 align-items-end mb-3">
          <div className="col-md-3">
            <label className="form-label small fw-medium">
              Module Type <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              value={m.moduleType}
              onChange={(e) => updateMod(m.id, { moduleType: e.target.value })}
            >
              {moduleTypes.map((mt) => (
                <option key={mt.id} value={mt.name}>
                  {mt.displayName} ({mt.name})
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-3">
            <label className="form-label small fw-medium">
              Module Template <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              value={m.moduleTemplate}
              onChange={(e) => updateMod(m.id, { moduleTemplate: e.target.value })}
            >
              <option value="">Please select</option>
              {moduleTemplates.map((mt) => (
                <option key={mt.id} value={mt.name}>
                  {mt.name} ({mt.moduleType})
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-3">
            <label className="form-label small fw-medium">
              Module Name <span className="text-danger">*</span>
            </label>
            <input
              className="form-control"
              placeholder="Module Name"
              value={m.moduleName}
              onChange={(e) => updateMod(m.id, { moduleName: e.target.value })}
            />
          </div>
          <div className="col-md-2">
            <label className="form-label small fw-medium">
              Module Number <span className="text-danger">*</span>
            </label>
            <input
              className="form-control"
              placeholder="Module Number"
              value={m.moduleNumber}
              onChange={(e) => updateMod(m.id, { moduleNumber: e.target.value })}
            />
          </div>
          <div className="col-md-1 d-flex align-items-center gap-1 pb-1">
            {m.moduleTemplate && (
              <button
                type="button"
                className="btn btn-sm btn-sochiot-outline p-1"
                title="Preview Module Template"
                onClick={() => onPreviewModuleTemplate(m.moduleTemplate)}
              >
                <Eye size={14} />
              </button>
            )}
            {modules.length > 1 && (
              <button
                type="button"
                className="btn btn-sm btn-outline-danger p-1"
                onClick={() => setModules((rows) => rows.filter((r) => r.id !== m.id))}
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
        </div>
      ))}

      <button
        type="button"
        className="btn btn-link text-decoration-none p-0 d-inline-flex align-items-center gap-1 fw-medium mb-4"
        onClick={() =>
          setModules((rows) => [
            ...rows,
            {
              id: makeId('dm'),
              moduleType: moduleTypes[0]?.name || 'general',
              moduleTemplate: moduleTemplates[0]?.name || '',
              moduleName: '',
              moduleNumber: String(rows.length + 1),
            },
          ])
        }
      >
        <PlusCircle size={15} />
        <span>Add New</span>
      </button>

      <div className="d-flex gap-2">
        <button
          type="button"
          className="btn btn-sochiot-primary px-4"
          disabled={!name.trim()}
          onClick={() =>
            onSave({
              name: name.trim(),
              description: description.trim(),
              modules: modules.filter((m) => m.moduleTemplate || m.moduleName.trim()),
            })
          }
        >
          Add
        </button>
        <button type="button" className="btn btn-sochiot-outline px-4" onClick={onBack}>
          Cancel
        </button>
      </div>
    </div>
  );
}
