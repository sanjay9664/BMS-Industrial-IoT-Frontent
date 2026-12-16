import React, { useEffect, useState } from 'react';
import { AlertTriangle, Edit3, Trash2 } from 'lucide-react';
import { Modal, StatusBadge } from '@/components/common/Primitives';
import type { IsmartLocationNode, IsmartLocationType } from '../ismartStore';
import { formatLocationTypeLabel, getNextChildType } from './locationHelpers';
import { LocationMapView } from './LocationMapView';

interface LocationFormModalProps {
  open: boolean;
  mode: 'add' | 'edit';
  parentNode: IsmartLocationNode | null;
  editNode: IsmartLocationNode | null;
  onClose: () => void;
  onSubmit: (payload: Omit<IsmartLocationNode, 'id'>) => void;
}

const TIMEZONES = [
  'Asia/Kolkata (IST +05:30)',
  'UTC (Coordinated Universal Time)',
  'Asia/Dubai (GST +04:00)',
  'Asia/Singapore (SGT +08:00)',
];

const ASSET_CATEGORIES = ['HVAC', 'Electrical', 'Access Control', 'Fire & Safety', 'Water & Utility', 'IT / BMS'];
const DEVICE_PROTOCOLS = ['MODBUS_RTU', 'MODBUS_TCP', 'MQTT', 'BACNET_IP', 'OPC_UA'];

export function LocationFormModal({
  open,
  mode,
  parentNode,
  editNode,
  onClose,
  onSubmit,
}: LocationFormModalProps) {
  const targetType: IsmartLocationType =
    mode === 'edit' && editNode
      ? editNode.type
      : getNextChildType(parentNode?.type || null) || 'COMPANY';

  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [city, setCity] = useState('Noida');
  const [stateName, setStateName] = useState('Uttar Pradesh');
  const [country, setCountry] = useState('India');
  const [zipCode, setZipCode] = useState('');
  const [timeZone, setTimeZone] = useState(TIMEZONES[0]);
  const [latitude, setLatitude] = useState('28.5921');
  const [longitude, setLongitude] = useState('77.3175');

  // Asset fields
  const [assetCategory, setAssetCategory] = useState('Electrical');

  // Device fields
  const [templateName, setTemplateName] = useState('Schneider EM6400 Meter');
  const [serialOrMac, setSerialOrMac] = useState('');
  const [protocol, setProtocol] = useState('MODBUS_RTU');
  const [deviceStatus, setDeviceStatus] = useState<'ONLINE' | 'OFFLINE' | 'UNLINKED'>('ONLINE');

  useEffect(() => {
    if (!open) return;
    if (mode === 'edit' && editNode) {
      setName(editNode.name);
      setCode(editNode.code);
      setAddressLine1(editNode.addressLine1 || '');
      setAddressLine2(editNode.addressLine2 || '');
      setCity(editNode.city || '');
      setStateName(editNode.state || '');
      setCountry(editNode.country || 'India');
      setZipCode(editNode.zipCode || '');
      setTimeZone(editNode.timeZone || TIMEZONES[0]);
      setLatitude(typeof editNode.latitude === 'number' ? String(editNode.latitude) : '28.5921');
      setLongitude(typeof editNode.longitude === 'number' ? String(editNode.longitude) : '77.3175');
      setAssetCategory(editNode.assetCategory || 'Electrical');
      setTemplateName(editNode.templateName || 'Schneider EM6400 Meter');
      setSerialOrMac(editNode.serialOrMac || '');
      setProtocol(editNode.protocol || 'MODBUS_RTU');
      setDeviceStatus(editNode.deviceStatus || 'ONLINE');
    } else {
      setName('');
      setCode('');
      setAddressLine1(parentNode?.addressLine1 || '');
      setAddressLine2('');
      setCity(parentNode?.city || 'Noida');
      setStateName(parentNode?.state || 'Uttar Pradesh');
      setCountry(parentNode?.country || 'India');
      setZipCode(parentNode?.zipCode || '');
      setTimeZone(parentNode?.timeZone || TIMEZONES[0]);
      setLatitude('28.5921');
      setLongitude('77.3175');
      setAssetCategory('Electrical');
      setTemplateName('Schneider EM6400 Meter');
      setSerialOrMac('');
      setProtocol('MODBUS_RTU');
      setDeviceStatus('ONLINE');
    }
  }, [open, mode, editNode, parentNode]);

  const isGeoSite = targetType === 'SITE_BUILDING';
  const isAsset = targetType === 'ASSET';
  const isDevice = targetType === 'DEVICE';
  const showAddress = !isAsset && !isDevice;

  const handleSave = () => {
    const cleanName = name.trim();
    if (!cleanName) return;
    const autoCode =
      code.trim() ||
      `${targetType.slice(0, 4)}-${cleanName.toUpperCase().replace(/[^A-Z0-9]+/g, '-').slice(0, 10)}`;

    const latNum = parseFloat(latitude);
    const lngNum = parseFloat(longitude);

    onSubmit({
      name: cleanName,
      type: targetType,
      parentId: mode === 'edit' && editNode ? editNode.parentId : parentNode?.id || null,
      code: autoCode,
      addressLine1: showAddress ? addressLine1.trim() || undefined : undefined,
      addressLine2: showAddress ? addressLine2.trim() || undefined : undefined,
      city: city.trim() || undefined,
      state: stateName.trim() || undefined,
      country: country.trim() || undefined,
      zipCode: showAddress ? zipCode.trim() || undefined : undefined,
      timeZone,
      latitude: isGeoSite && Number.isFinite(latNum) ? latNum : undefined,
      longitude: isGeoSite && Number.isFinite(lngNum) ? lngNum : undefined,
      assetCategory: isAsset ? assetCategory : undefined,
      templateName: isDevice ? templateName.trim() || undefined : undefined,
      serialOrMac: isDevice ? serialOrMac.trim() || `SN-${Date.now().toString().slice(-6)}` : undefined,
      protocol: isDevice ? protocol : undefined,
      deviceStatus: isDevice ? deviceStatus : undefined,
      inUse: mode === 'edit' ? editNode?.inUse : false,
    });
  };

  return (
    <Modal
      open={open}
      size="lg"
      title={
        mode === 'edit'
          ? `Edit ${formatLocationTypeLabel(targetType)} — ${editNode?.name}`
          : `Add ${formatLocationTypeLabel(targetType)}${parentNode ? ` under ${parentNode.name}` : ''}`
      }
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-sm btn-sochiot-primary"
            disabled={!name.trim()}
            onClick={handleSave}
          >
            {mode === 'edit' ? 'Save Changes' : `Create ${formatLocationTypeLabel(targetType)}`}
          </button>
        </>
      }
    >
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label fw-medium">Hierarchy Level</label>
          <input className="form-control" value={formatLocationTypeLabel(targetType)} disabled />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-medium">Code / Tag</label>
          <input
            className="form-control font-monospace"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Auto-generated if blank"
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-medium">
            {formatLocationTypeLabel(targetType)} Name *
          </label>
          <input
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={`Enter ${formatLocationTypeLabel(targetType)} name`}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label fw-medium">Time Zone</label>
          <select
            className="form-select"
            value={timeZone}
            onChange={(e) => setTimeZone(e.target.value)}
          >
            {TIMEZONES.map((tz) => (
              <option key={tz} value={tz}>
                {tz}
              </option>
            ))}
          </select>
        </div>

        {showAddress && (
          <>
            <div className="col-md-6">
              <label className="form-label fw-medium">Address Line 1</label>
              <input
                className="form-control"
                value={addressLine1}
                onChange={(e) => setAddressLine1(e.target.value)}
                placeholder="Plot / Street / Sector"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-medium">Address Line 2</label>
              <input
                className="form-control"
                value={addressLine2}
                onChange={(e) => setAddressLine2(e.target.value)}
                placeholder="Landmark / Campus"
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-medium">City</label>
              <input className="form-control" value={city} onChange={(e) => setCity(e.target.value)} />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-medium">State</label>
              <input
                className="form-control"
                value={stateName}
                onChange={(e) => setStateName(e.target.value)}
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-medium">Country</label>
              <input
                className="form-control"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
              />
            </div>

            <div className="col-md-3">
              <label className="form-label fw-medium">Zip Code</label>
              <input
                className="form-control"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
              />
            </div>
          </>
        )}

        {isGeoSite && (
          <>
            <div className="col-md-6">
              <label className="form-label fw-medium">Latitude</label>
              <input
                className="form-control font-monospace"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-medium">Longitude</label>
              <input
                className="form-control font-monospace"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
              />
            </div>
          </>
        )}

        {isAsset && (
          <div className="col-md-6">
            <label className="form-label fw-medium">Asset Category</label>
            <select
              className="form-select"
              value={assetCategory}
              onChange={(e) => setAssetCategory(e.target.value)}
            >
              {ASSET_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        )}

        {isDevice && (
          <>
            <div className="col-md-6">
              <label className="form-label fw-medium">Device Template</label>
              <input
                className="form-control"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-medium">Serial / MAC / Slave ID</label>
              <input
                className="form-control font-monospace"
                value={serialOrMac}
                onChange={(e) => setSerialOrMac(e.target.value)}
                placeholder="e.g., 20e7c8e7df3c or MODBUS-SLAVE-02"
              />
            </div>
            <div className="col-md-6">
              <label className="form-label fw-medium">Protocol</label>
              <select
                className="form-select"
                value={protocol}
                onChange={(e) => setProtocol(e.target.value)}
              >
                {DEVICE_PROTOCOLS.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label fw-medium">Status</label>
              <select
                className="form-select"
                value={deviceStatus}
                onChange={(e) => setDeviceStatus(e.target.value as 'ONLINE' | 'OFFLINE' | 'UNLINKED')}
              >
                <option value="ONLINE">ONLINE</option>
                <option value="OFFLINE">OFFLINE</option>
                <option value="UNLINKED">UNLINKED</option>
              </select>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}

interface LocationViewModalProps {
  open: boolean;
  node: IsmartLocationNode | null;
  hasChildren: boolean;
  onClose: () => void;
  onEdit: (node: IsmartLocationNode) => void;
  onDelete: (node: IsmartLocationNode) => void;
}

export function LocationViewModal({
  open,
  node,
  hasChildren,
  onClose,
  onEdit,
  onDelete,
}: LocationViewModalProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setConfirmDelete(false);
  }, [open, node?.id]);

  if (!node) return null;

  const isProtected = Boolean(node.inUse) || hasChildren;

  return (
    <Modal
      open={open}
      size="lg"
      title={`View ${formatLocationTypeLabel(node.type)} — ${node.name}`}
      onClose={onClose}
      footer={
        <div className="w-100 d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div>
            {!confirmDelete ? (
              <button
                type="button"
                className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1"
                disabled={isProtected}
                onClick={() => setConfirmDelete(true)}
              >
                <Trash2 size={14} />
                <span>Delete</span>
              </button>
            ) : (
              <div className="d-inline-flex align-items-center gap-2">
                <span className="text-danger small fw-semibold">Confirm delete?</span>
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  onClick={() => onDelete(node)}
                >
                  Yes, Delete
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-outline"
                  onClick={() => setConfirmDelete(false)}
                >
                  No
                </button>
              </div>
            )}
          </div>

          <div className="d-flex gap-2">
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={onClose}>
              Close
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary d-inline-flex align-items-center gap-1"
              onClick={() => onEdit(node)}
            >
              <Edit3 size={14} />
              <span>Edit</span>
            </button>
          </div>
        </div>
      }
    >
      <div className="row g-3">
        <div className={node.type === 'SITE_BUILDING' ? 'col-md-6' : 'col-12'}>
          <div className="border rounded-3 overflow-hidden" style={{ borderColor: 'var(--sochiot-border)' }}>
            <table className="table table-sm mb-0">
              <tbody>
                <tr>
                  <th className="bg-light text-secondary" style={{ width: '38%' }}>Name</th>
                  <td className="fw-semibold">{node.name}</td>
                </tr>
                <tr>
                  <th className="bg-light text-secondary">Hierarchy Level</th>
                  <td><StatusBadge status="INFO" label={formatLocationTypeLabel(node.type)} /></td>
                </tr>
                <tr>
                  <th className="bg-light text-secondary">Code</th>
                  <td><code>{node.code}</code></td>
                </tr>
                {node.type === 'ASSET' && (
                  <tr>
                    <th className="bg-light text-secondary">Asset Category</th>
                    <td>{node.assetCategory || '--'}</td>
                  </tr>
                )}
                {node.type === 'DEVICE' && (
                  <>
                    <tr>
                      <th className="bg-light text-secondary">Template</th>
                      <td>{node.templateName || '--'}</td>
                    </tr>
                    <tr>
                      <th className="bg-light text-secondary">Serial / MAC</th>
                      <td><code>{node.serialOrMac || '--'}</code></td>
                    </tr>
                    <tr>
                      <th className="bg-light text-secondary">Protocol</th>
                      <td><code>{node.protocol || '--'}</code></td>
                    </tr>
                    <tr>
                      <th className="bg-light text-secondary">Status</th>
                      <td><StatusBadge status={node.deviceStatus || 'ONLINE'} /></td>
                    </tr>
                  </>
                )}
                {node.type !== 'ASSET' && node.type !== 'DEVICE' && (
                  <>
                    <tr>
                      <th className="bg-light text-secondary">Address Line 1</th>
                      <td>{node.addressLine1 || '--'}</td>
                    </tr>
                    <tr>
                      <th className="bg-light text-secondary">City / State</th>
                      <td>{[node.city, node.state].filter(Boolean).join(', ') || '--'}</td>
                    </tr>
                    <tr>
                      <th className="bg-light text-secondary">Country / Zip</th>
                      <td>{[node.country, node.zipCode].filter(Boolean).join(' · ') || '--'}</td>
                    </tr>
                  </>
                )}
                <tr>
                  <th className="bg-light text-secondary">Time Zone</th>
                  <td>{node.timeZone || '--'}</td>
                </tr>
                {node.type === 'SITE_BUILDING' && (
                  <tr>
                    <th className="bg-light text-secondary">Coordinates</th>
                    <td>
                      <code>
                        {typeof node.latitude === 'number' && typeof node.longitude === 'number'
                          ? `${node.latitude}, ${node.longitude}`
                          : 'N/A'}
                      </code>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {node.type === 'SITE_BUILDING' && (
          <div className="col-md-6">
            <LocationMapView locations={[node]} singleNode={node} height={290} />
          </div>
        )}
      </div>

      {isProtected && (
        <div className="alert alert-warning d-flex align-items-center gap-2 mt-3 mb-0 py-2 small">
          <AlertTriangle size={16} className="flex-shrink-0" />
          <span>
            Note: This item cannot be deleted while it still has child locations, assets, or devices under it.
          </span>
        </div>
      )}
    </Modal>
  );
}
