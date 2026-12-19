import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Battery,
  Bluetooth,
  Car,
  Cctv,
  ChevronDown,
  Cpu,
  Droplet,
  Fingerprint,
  Gauge,
  Inbox,
  Lock,
  Nfc,
  Radar,
  Radio,
  Siren,
  Thermometer,
  Trash2,
} from 'lucide-react';
import { CLUSTER_TEMPLATE_OPTIONS, CLUSTER_TEMPLATES, ClusterTemplate } from '@sochiot/shared';
import type {
  DeviceEntityModuleRow,
  DeviceTemplateItem,
  IsmartLocationNode,
  ModuleTemplateItem,
  ModuleTypeItem,
  NetworkFieldValueItem,
  NetworkTemplateItem,
  NetworkingGatewayEntity,
} from '../ismartStore';
import { getBreadcrumbPath } from '../location/locationHelpers';

interface HardwareIconOption {
  value: string;
  label: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
}

const HARDWARE_ICON_OPTIONS: HardwareIconOption[] = [
  { value: 'Battery', label: 'Battery', Icon: Battery },
  { value: 'Camera', label: 'Camera', Icon: Cctv },
  { value: 'Access Lock', label: 'Access Lock', Icon: Lock },
  { value: 'Water Sensor', label: 'Water Sensor', Icon: Droplet },
  { value: 'Siren', label: 'Siren', Icon: Siren },
  { value: 'Alert', label: 'Alert', Icon: AlertTriangle },
  { value: 'Smoke Sensor', label: 'Smoke Sensor', Icon: Radar },
  { value: 'Energy Meter', label: 'Energy Meter', Icon: Gauge },
  { value: 'Thermostat', label: 'Thermostat', Icon: Thermometer },
  { value: 'Vehicle', label: 'Vehicle', Icon: Car },
  { value: 'Card Reader', label: 'Card Reader', Icon: Nfc },
  { value: 'Device', label: 'Device', Icon: Cpu },
  { value: 'Fingerprint', label: 'Fingerprint', Icon: Fingerprint },
  { value: 'Bluetooth', label: 'Bluetooth', Icon: Bluetooth },
  { value: 'AccessPoint', label: 'AccessPoint', Icon: Radio },
];

function HardwareIconPicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (next: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  const current =
    HARDWARE_ICON_OPTIONS.find(
      (opt) => opt.value.toLowerCase() === value.toLowerCase() || opt.label.toLowerCase() === value.toLowerCase()
    ) || HARDWARE_ICON_OPTIONS[11];
  const SelectedIcon = current.Icon;

  return (
    <div ref={wrapRef} className="position-relative">
      <button
        type="button"
        className="form-control d-flex align-items-center justify-content-between text-start bg-white"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="d-inline-flex align-items-center gap-2">
          <SelectedIcon size={16} className="text-dark" />
          <span>{value || current.label}</span>
        </span>
        <ChevronDown size={15} className="text-secondary" />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Select Hardware Icon"
          className="position-absolute start-0 mt-1 bg-white border rounded-3 p-3"
          style={{
            zIndex: 1060,
            width: 264,
            boxShadow: 'rgba(149, 157, 165, 0.28) 0px 8px 24px',
            borderColor: '#E2E8F0',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: 10,
            }}
          >
            {HARDWARE_ICON_OPTIONS.map((opt) => {
              const IconComp = opt.Icon;
              const isSelected = current.value === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  title={opt.label}
                  aria-label={opt.label}
                  className="btn d-flex align-items-center justify-content-center p-2 rounded-2"
                  style={{
                    height: 48,
                    backgroundColor: isSelected ? '#EFF6FF' : '#FFFFFF',
                    border: isSelected ? '1.5px solid #2563EB' : '1px solid transparent',
                    color: isSelected ? '#1D4ED8' : '#0F172A',
                  }}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                >
                  <IconComp size={24} />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

function useLocationPathOptions(locations: IsmartLocationNode[]) {
  return useMemo(() => {
    return locations
      .filter((l) => l.type !== 'DEVICE')
      .map((l) => ({
        id: l.id,
        label: getBreadcrumbPath(locations, l.id)
          .map((n) => n.name)
          .join(' > '),
      }));
  }, [locations]);
}

/* 1. Create Networking Hardware Form */
export function CreateNetworkingHardwareForm({
  locations,
  networkTemplates,
  onBack,
  onSave,
}: {
  locations: IsmartLocationNode[];
  networkTemplates: NetworkTemplateItem[];
  onBack: () => void;
  onSave: (
    payload: Omit<NetworkingGatewayEntity, 'id' | 'lastUpdated' | 'numberOfNodes' | 'hardwareId' | 'hardwareMode'> & {
      hardwareId?: string;
      hardwareMode?: 'Online' | 'Offline';
    }
  ) => void;
}) {
  const locationOptions = useLocationPathOptions(locations);
  const [locationPath, setLocationPath] = useState(locationOptions[0]?.label || '');
  const [name, setName] = useState('');
  const [hardwareType, setHardwareType] = useState('Cluster');
  const [connectionType, setConnectionType] = useState('Have Device Nodes');
  const templateOptions = useMemo<NetworkTemplateItem[]>(() => {
    const existing = new Set(networkTemplates.map((t) => t.name.toLowerCase()));
    const defaults: NetworkTemplateItem[] = CLUSTER_TEMPLATE_OPTIONS.filter(
      (key) => !existing.has(key.toLowerCase())
    ).map((key) => {
      const tpl = CLUSTER_TEMPLATES[key];
      return {
        id: String(tpl.id),
        name: tpl.name,
        nodeType: tpl.gatewayType.displayName,
        lastUpdated: new Date(tpl.lastUpdatedInMillis).toISOString(),
        fields: tpl.networkFieldVOS.map((f) => ({
          id: String(f.id),
          displayName: f.displayName,
          fieldName: f.fieldName,
          fieldType: f.fieldType.displayName as 'Read' | 'Write',
          dataType: f.dataType.displayName as NetworkTemplateItem['fields'][number]['dataType'],
          supportedValues: f.supportedValues.filter(Boolean).join(', '),
        })),
      };
    });
    return [...networkTemplates, ...defaults];
  }, [networkTemplates]);
  const [templateName, setTemplateName] = useState(
    networkTemplates[0]?.name || ClusterTemplate.CLUSTER_VER_2_0
  );
  const [icon, setIcon] = useState('AccessPoint');
  const [mobilityType, setMobilityType] = useState<'Static' | 'Moving'>('Static');

  const initialFields = useMemo(() => {
    const tpl = templateOptions.find((t) => t.name === templateName);
    if (!tpl) return [];
    return tpl.fields.map<NetworkFieldValueItem>((f) => ({
      fieldName: f.fieldName || f.displayName,
      dataType: f.dataType,
      fieldType: f.fieldType,
      value: '',
      supportedValue:
        f.supportedValues || (f.dataType === 'Boolean' ? 'true / false' : 'any'),
    }));
  }, [templateOptions, templateName]);

  const [fieldValues, setFieldValues] = useState<Record<string, string>>({});

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-3">
        <button type="button" className="btn btn-sm btn-sochiot-outline p-1 px-2" onClick={onBack}>
          <ArrowLeft size={15} />
        </button>
        <h5 className="fw-bold mb-0">Create Networking Hardware</h5>
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="mb-3">
            <label className="form-label fw-medium">
              Location <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              value={locationPath}
              onChange={(e) => setLocationPath(e.target.value)}
            >
              {locationOptions.length === 0 && (
                <option value="">-- Create a Location first --</option>
              )}
              {locationOptions.map((opt) => (
                <option key={opt.id} value={opt.label}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label fw-medium">
              Name <span className="text-danger">*</span>
            </label>
            <input
              className="form-control"
              placeholder="Network Hardware"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="row g-2 mb-3">
            <div className="col-md-6">
              <label className="form-label fw-medium">
                Hardware Type <span className="text-danger">*</span>
              </label>
              <select
                className="form-select"
                value={hardwareType}
                onChange={(e) => setHardwareType(e.target.value)}
              >
                <option value="Cluster">Cluster</option>
                <option value="Gateway">Gateway</option>
                <option value="Router">Router</option>
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label fw-medium">
                Connection Type <span className="text-danger">*</span>
              </label>
              <select
                className="form-select"
                value={connectionType}
                onChange={(e) => setConnectionType(e.target.value)}
              >
                <option value="Have Device Nodes">Have Device Nodes</option>
                <option value="Direct MQTT">Direct MQTT</option>
                <option value="Edge Standalone">Edge Standalone</option>
              </select>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label fw-medium">
              Network Template <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
            >
              {templateOptions.map((nt) => (
                <option key={nt.id} value={nt.name}>
                  {nt.name} ({nt.nodeType})
                </option>
              ))}
            </select>
          </div>

          <div className="border-top pt-3 mt-3">
            <div className="fw-semibold mb-2">Hardware</div>
            <div className="row g-3 align-items-end">
              <div className="col-md-7">
                <label className="form-label fw-medium">
                  Icon <span className="text-danger">*</span>
                </label>
                <HardwareIconPicker value={icon} onChange={setIcon} />
              </div>
              <div className="col-md-5">
                <label className="form-label fw-medium d-block">
                  Type <span className="text-danger">*</span>
                </label>
                <div className="d-flex gap-3 pb-1">
                  {(['Static', 'Moving'] as const).map((m) => (
                    <div key={m} className="form-check">
                      <input
                        id={`gw-mob-${m}`}
                        className="form-check-input"
                        type="radio"
                        name="gwMobility"
                        checked={mobilityType === m}
                        onChange={() => setMobilityType(m)}
                      />
                      <label htmlFor={`gw-mob-${m}`} className="form-check-label small">
                        {m}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Network Fields */}
        <div className="col-lg-6">
          <h6 className="fw-bold mb-2">Network Fields</h6>
          <div className="border-bottom mb-2 pb-1">
            <span className="fw-semibold small text-primary border-bottom border-2 border-primary pb-1">
              Network Fields
            </span>
          </div>
          <div className="table-responsive">
            <table className="table sochiot-table table-sm">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Data Type</th>
                  <th>Field Type</th>
                  <th>Value</th>
                  <th>Supported value</th>
                </tr>
              </thead>
              <tbody>
                {initialFields.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center text-muted py-4">
                      <Inbox size={20} className="d-block mx-auto mb-1 opacity-50" />
                      No Data
                    </td>
                  </tr>
                ) : (
                  initialFields.map((f) => (
                    <tr key={f.fieldName}>
                      <td className="fw-medium">{f.fieldName}</td>
                      <td>{f.dataType}</td>
                      <td>{f.fieldType}</td>
                      <td>
                        <input
                          className="form-control form-control-sm"
                          placeholder="Value"
                          value={fieldValues[f.fieldName] ?? ''}
                          onChange={(e) =>
                            setFieldValues((v) => ({ ...v, [f.fieldName]: e.target.value }))
                          }
                        />
                      </td>
                      <td className="text-muted small">{f.supportedValue}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="d-flex gap-2 mt-4">
        <button
          type="button"
          className="btn btn-sochiot-primary px-4"
          disabled={!name.trim() || !locationPath}
          onClick={() =>
            onSave({
              name: name.trim(),
              locationPath,
              hardwareType,
              connectionType,
              templateName,
              icon,
              mobilityType,
              networkFields: initialFields.map((f) => ({
                ...f,
                value: fieldValues[f.fieldName] ?? f.value,
              })),
            })
          }
        >
          Create
        </button>
        <button type="button" className="btn btn-sochiot-outline px-4" onClick={onBack}>
          Cancel
        </button>
      </div>
    </div>
  );
}

/* 2. Create Module Group Form */
export function CreateModuleGroupForm({
  locations,
  moduleTypes,
  onBack,
  onSave,
}: {
  locations: IsmartLocationNode[];
  moduleTypes: ModuleTypeItem[];
  onBack: () => void;
  onSave: (payload: { name: string; locationPath: string; moduleType: string }) => void;
}) {
  const locationOptions = useLocationPathOptions(locations);
  const [locationPath, setLocationPath] = useState(locationOptions[0]?.label || '');
  const [name, setName] = useState('');
  const [moduleType, setModuleType] = useState(moduleTypes[0]?.name || '');

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-3">
        <button type="button" className="btn btn-sm btn-sochiot-outline p-1 px-2" onClick={onBack}>
          <ArrowLeft size={15} />
        </button>
        <h5 className="fw-bold mb-0">Create Module Group</h5>
      </div>

      <div className="row g-3 mb-4" style={{ maxWidth: 680 }}>
        <div className="col-12">
          <label className="form-label fw-medium">
            Location <span className="text-danger">*</span>
          </label>
          <select
            className="form-select"
            value={locationPath}
            onChange={(e) => setLocationPath(e.target.value)}
          >
            {locationOptions.length === 0 && (
              <option value="">-- Create a Location first --</option>
            )}
            {locationOptions.map((opt) => (
              <option key={opt.id} value={opt.label}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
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
          <label className="form-label fw-medium">
            Module Type <span className="text-danger">*</span>
          </label>
          <select
            className="form-select"
            value={moduleType}
            onChange={(e) => setModuleType(e.target.value)}
          >
            {moduleTypes.length === 0 && (
              <option value="">-- Create a Module Type first --</option>
            )}
            {moduleTypes.map((mt) => (
              <option key={mt.id} value={mt.name}>
                {mt.displayName} ({mt.name})
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="d-flex gap-2">
        <button
          type="button"
          className="btn btn-sochiot-primary px-4"
          disabled={!name.trim() || !locationPath}
          onClick={() => onSave({ name: name.trim(), locationPath, moduleType })}
        >
          Save
        </button>
        <button type="button" className="btn btn-sochiot-outline px-4" onClick={onBack}>
          Cancel
        </button>
      </div>
    </div>
  );
}

/* 3. Create Device Form */
export function CreateDeviceForm({
  locations,
  networkingGateways,
  deviceTemplates,
  moduleTemplates,
  onBack,
  onSave,
}: {
  locations: IsmartLocationNode[];
  networkingGateways: NetworkingGatewayEntity[];
  deviceTemplates: DeviceTemplateItem[];
  moduleTemplates: ModuleTemplateItem[];
  onBack: () => void;
  onSave: (payload: {
    name: string;
    locationPath: string;
    latitude?: string;
    longitude?: string;
    parentNode: string;
    connectionType: string;
    templateName: string;
    icon: string;
    mobilityType: 'Static' | 'Moving';
    modules: DeviceEntityModuleRow[];
  }) => void;
}) {
  const locationOptions = useLocationPathOptions(locations);
  const [locationPath, setLocationPath] = useState(locationOptions[0]?.label || '');
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [name, setName] = useState('');
  const [connectionType, setConnectionType] = useState('Through Network Hardware');
  const [parentNode, setParentNode] = useState(networkingGateways[0]?.name || '');
  const [templateName, setTemplateName] = useState(deviceTemplates[0]?.name || '');
  const [icon, setIcon] = useState('Thermostat');
  const [mobilityType, setMobilityType] = useState<'Static' | 'Moving'>('Static');

  const resolvedModules = useMemo<DeviceEntityModuleRow[]>(() => {
    const dt = deviceTemplates.find((d) => d.name === templateName);
    if (!dt) return [];
    return dt.modules.map((m) => {
      const mt = moduleTemplates.find((tpl) => tpl.name === m.moduleTemplate);
      return {
        moduleName: m.moduleName || m.moduleTemplate,
        moduleNumber: m.moduleNumber,
        moduleType: m.moduleType,
        moduleSubType: mt?.moduleSubType || 'General',
      };
    });
  }, [deviceTemplates, moduleTemplates, templateName]);

  return (
    <div>
      <div className="d-flex align-items-center gap-2 mb-3">
        <button type="button" className="btn btn-sm btn-sochiot-outline p-1 px-2" onClick={onBack}>
          <ArrowLeft size={15} />
        </button>
        <h5 className="fw-bold mb-0">Create Device</h5>
      </div>

      <div className="row g-4">
        <div className="col-lg-6">
          <div className="mb-3">
            <label className="form-label fw-medium">
              Location <span className="text-danger">*</span>
            </label>
            <select
              className="form-select"
              value={locationPath}
              onChange={(e) => setLocationPath(e.target.value)}
            >
              {locationOptions.length === 0 && (
                <option value="">-- Create a Location first --</option>
              )}
              {locationOptions.map((opt) => (
                <option key={opt.id} value={opt.label}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="row g-2 mb-3">
            <div className="col-md-6">
              <label className="form-label fw-medium">Latitude</label>
              <input
                className="form-control"
                placeholder="Latitude"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-medium">Longitude</label>
              <input
                className="form-control"
                placeholder="Longitude"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
              />
            </div>
          </div>

          <div className="row g-2 mb-3">
            <div className="col-md-6">
              <label className="form-label fw-medium">
                Name <span className="text-danger">*</span>
              </label>
              <input
                className="form-control"
                placeholder="Device Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-medium">
                Connection Type <span className="text-danger">*</span>
              </label>
              <select
                className="form-select"
                value={connectionType}
                onChange={(e) => setConnectionType(e.target.value)}
              >
                <option value="Via Network Gateway">Via Network Gateway</option>
                <option value="Direct Cloud MQTT">Direct Cloud MQTT</option>
                <option value="Modbus RTU / TCP">Modbus RTU / TCP</option>
              </select>
            </div>
          </div>

          <div className="row g-2 mb-3">
            <div className="col-md-6">
              <label className="form-label fw-medium">
                Parent Node (Networking Gateway) <span className="text-danger">*</span>
              </label>
              <select
                className="form-select"
                value={parentNode}
                onChange={(e) => setParentNode(e.target.value)}
              >
                {networkingGateways.map((gw) => (
                  <option key={gw.id} value={gw.name}>
                    {gw.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label fw-medium">
                Device Template <span className="text-danger">*</span>
              </label>
              <select
                className="form-select"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
              >
                {deviceTemplates.map((dt) => (
                  <option key={dt.id} value={dt.name}>
                    {dt.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="border-top pt-3 mt-3">
            <div className="fw-semibold mb-2">Hardware</div>
            <div className="row g-3 align-items-end">
              <div className="col-md-7">
                <label className="form-label fw-medium">
                  Icon <span className="text-danger">*</span>
                </label>
                <HardwareIconPicker value={icon} onChange={setIcon} />
              </div>
              <div className="col-md-5">
                <label className="form-label fw-medium d-block">
                  Type <span className="text-danger">*</span>
                </label>
                <div className="d-flex gap-3 pb-1">
                  {(['Static', 'Moving'] as const).map((m) => (
                    <div key={m} className="form-check">
                      <input
                        id={`dev-mob-${m}`}
                        className="form-check-input"
                        type="radio"
                        name="devMobility"
                        checked={mobilityType === m}
                        onChange={() => setMobilityType(m)}
                      />
                      <label htmlFor={`dev-mob-${m}`} className="form-check-label small">
                        {m}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Modules */}
        <div className="col-lg-6">
          <h6 className="fw-bold mb-2">Modules</h6>
          <div className="table-responsive">
            <table className="table sochiot-table table-sm">
              <thead>
                <tr>
                  <th>Module Name</th>
                  <th>Module Number</th>
                  <th>Module Type</th>
                  <th>Module SubType</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {resolvedModules.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center text-muted py-4">
                      <Inbox size={20} className="d-block mx-auto mb-1 opacity-50" />
                      No Data
                    </td>
                  </tr>
                ) : (
                  resolvedModules.map((m) => (
                    <tr key={`${m.moduleName}-${m.moduleNumber}`}>
                      <td className="fw-medium">{m.moduleName}</td>
                      <td>{m.moduleNumber}</td>
                      <td><code>{m.moduleType}</code></td>
                      <td>{m.moduleSubType}</td>
                      <td>
                        <Trash2 size={14} className="text-muted" />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div className="d-flex gap-2 mt-4">
        <button
          type="button"
          className="btn btn-sochiot-primary px-4"
          disabled={!name.trim() || !locationPath}
          onClick={() =>
            onSave({
              name: name.trim(),
              locationPath,
              latitude: latitude.trim() || undefined,
              longitude: longitude.trim() || undefined,
              parentNode,
              connectionType,
              templateName,
              icon,
              mobilityType,
              modules: resolvedModules,
            })
          }
        >
          Create
        </button>
        <button type="button" className="btn btn-sochiot-outline px-4" onClick={onBack}>
          Cancel
        </button>
      </div>
    </div>
  );
}
