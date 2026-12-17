import React, { useMemo, useState } from 'react';
import { Cpu, Eye, Layers, PlusCircle, Radio, Search, Trash2 } from 'lucide-react';
import { getStoredToken, isStandaloneMode } from '@/lib/api';
import { useUiStore } from '@/stores/uiStore';
import {
  createDeviceEntityInBackend,
  createModuleGroupInBackend,
  createNetworkingGatewayInBackend,
  deleteDeviceEntityInBackend,
  deleteModuleGroupInBackend,
} from '../ismartApi';
import { useIsmartStore } from '../ismartStore';
import {
  CreateDeviceForm,
  CreateModuleGroupForm,
  CreateNetworkingHardwareForm,
} from './EntityForms';
import { DetailRecord } from './DetailModalViews';
import { ItemDetailPage } from './ItemDetailPage';

export type EntitiesSubTab = 'NETWORKING_GATEWAY' | 'MODULE_GROUPS' | 'DEVICES';

export function EntitiesWorkspace({
  onSyncBackend,
}: {
  onSyncBackend?: () => Promise<void>;
}) {
  const liveBackendEnabled = !isStandaloneMode();
  const locations = useIsmartStore((s) => s.locations);
  const networkTemplates = useIsmartStore((s) => s.networkTemplates);
  const moduleTypes = useIsmartStore((s) => s.moduleTypes);
  const deviceTemplates = useIsmartStore((s) => s.deviceTemplates);
  const moduleTemplates = useIsmartStore((s) => s.moduleTemplates);

  const networkingGateways = useIsmartStore((s) => s.networkingGateways);
  const moduleGroups = useIsmartStore((s) => s.moduleGroups);
  const deviceEntities = useIsmartStore((s) => s.deviceEntities);

  const addNetworkingGateway = useIsmartStore((s) => s.addNetworkingGateway);
  const deleteNetworkingGateway = useIsmartStore((s) => s.deleteNetworkingGateway);
  const addModuleGroup = useIsmartStore((s) => s.addModuleGroup);
  const deleteModuleGroup = useIsmartStore((s) => s.deleteModuleGroup);
  const addDeviceEntity = useIsmartStore((s) => s.addDeviceEntity);
  const deleteDeviceEntity = useIsmartStore((s) => s.deleteDeviceEntity);
  const addToast = useUiStore((s) => s.addToast);

  // User-specified sequence: Networking Gateway opens FIRST -> Module Groups -> Devices
  const [activeTab, setActiveTab] = useState<EntitiesSubTab>('NETWORKING_GATEWAY');
  const [creatingMode, setCreatingMode] = useState<EntitiesSubTab | null>(null);
  const [search, setSearch] = useState('');
  const [detail, setDetail] = useState<DetailRecord | null>(null);

  const q = search.trim().toLowerCase();
  const filteredGateways = useMemo(
    () =>
      networkingGateways.filter(
        (g) => !q || g.name.toLowerCase().includes(q) || g.templateName.toLowerCase().includes(q)
      ),
    [networkingGateways, q]
  );
  const filteredGroups = useMemo(
    () =>
      moduleGroups.filter(
        (m) => !q || m.name.toLowerCase().includes(q) || m.moduleType.toLowerCase().includes(q)
      ),
    [moduleGroups, q]
  );
  const filteredDevices = useMemo(
    () =>
      deviceEntities.filter(
        (d) =>
          !q ||
          d.name.toLowerCase().includes(q) ||
          d.parentNode.toLowerCase().includes(q) ||
          d.templateName.toLowerCase().includes(q)
      ),
    [deviceEntities, q]
  );

  const tabs: Array<{ key: EntitiesSubTab; step: number; label: string; count: number }> = [
    { key: 'NETWORKING_GATEWAY', step: 1, label: 'Networking Gateway', count: networkingGateways.length },
    { key: 'MODULE_GROUPS', step: 2, label: 'Module Groups', count: moduleGroups.length },
    { key: 'DEVICES', step: 3, label: 'Devices', count: deviceEntities.length },
  ];

  if (creatingMode === 'NETWORKING_GATEWAY') {
    return (
      <div className="sochiot-elevated-card">
        <CreateNetworkingHardwareForm
          locations={locations}
          networkTemplates={networkTemplates}
          onBack={() => setCreatingMode(null)}
          onSave={async (payload) => {
            if (liveBackendEnabled) {
              if (!getStoredToken()) {
                addToast({ type: 'error', title: 'Login Required', message: 'Please sign in first.' });
                return;
              }
              try {
                await createNetworkingGatewayInBackend(payload, locations);
                if (onSyncBackend) await onSyncBackend();
                addToast({
                  type: 'success',
                  title: 'Gateway Claim Created',
                  message: `${payload.name} queued in Config Engine.`,
                });
                setCreatingMode(null);
                setActiveTab('MODULE_GROUPS');
              } catch (err) {
                addToast({
                  type: 'error',
                  title: 'Create Failed',
                  message: err instanceof Error ? err.message : 'Unable to create Networking Gateway.',
                });
              }
              return;
            }
            const created = addNetworkingGateway(payload);
            addToast({
              type: 'success',
              title: 'Networking Gateway Created',
              message: `${created.name} created. Next step: Module Groups.`,
            });
            setCreatingMode(null);
            setActiveTab('MODULE_GROUPS');
          }}
        />
      </div>
    );
  }

  if (creatingMode === 'MODULE_GROUPS') {
    return (
      <div className="sochiot-elevated-card">
        <CreateModuleGroupForm
          locations={locations}
          moduleTypes={moduleTypes}
          onBack={() => setCreatingMode(null)}
          onSave={async (payload) => {
            if (liveBackendEnabled) {
              if (!getStoredToken()) {
                addToast({ type: 'error', title: 'Login Required', message: 'Please sign in first.' });
                return;
              }
              try {
                await createModuleGroupInBackend(payload, locations);
                if (onSyncBackend) await onSyncBackend();
                addToast({
                  type: 'success',
                  title: 'Module Group Created',
                  message: `${payload.name} saved to Config Engine.`,
                });
                setCreatingMode(null);
                setActiveTab('DEVICES');
              } catch (err) {
                addToast({
                  type: 'error',
                  title: 'Create Failed',
                  message: err instanceof Error ? err.message : 'Unable to create Module Group.',
                });
              }
              return;
            }
            const created = addModuleGroup(payload);
            addToast({
              type: 'success',
              title: 'Module Group Created',
              message: `${created.name} saved. Next step: Devices.`,
            });
            setCreatingMode(null);
            setActiveTab('DEVICES');
          }}
        />
      </div>
    );
  }

  if (creatingMode === 'DEVICES') {
    return (
      <div className="sochiot-elevated-card">
        <CreateDeviceForm
          locations={locations}
          networkingGateways={networkingGateways}
          deviceTemplates={deviceTemplates}
          moduleTemplates={moduleTemplates}
          onBack={() => setCreatingMode(null)}
          onSave={async (payload) => {
            if (liveBackendEnabled) {
              if (!getStoredToken()) {
                addToast({ type: 'error', title: 'Login Required', message: 'Please sign in first.' });
                return;
              }
              try {
                await createDeviceEntityInBackend(payload, locations);
                if (onSyncBackend) await onSyncBackend();
                addToast({
                  type: 'success',
                  title: 'Device Created',
                  message: `${payload.name} saved to BMS Backend.`,
                });
                setCreatingMode(null);
              } catch (err) {
                addToast({
                  type: 'error',
                  title: 'Create Failed',
                  message: err instanceof Error ? err.message : 'Unable to create Device.',
                });
              }
              return;
            }
            const created = addDeviceEntity(payload);
            addToast({
              type: 'success',
              title: 'Device Created',
              message: `${created.name} attached to ${created.parentNode}.`,
            });
            setCreatingMode(null);
          }}
        />
      </div>
    );
  }

  if (detail && !creatingMode) {
    return <ItemDetailPage detail={detail} onBack={() => setDetail(null)} />;
  }

  const createBtnLabel =
    activeTab === 'NETWORKING_GATEWAY'
      ? 'Create Networking Hardware'
      : activeTab === 'MODULE_GROUPS'
        ? 'Create Module Group'
        : 'Create Device';

  return (
    <div className="sochiot-elevated-card">
      {/* Sleek Unified Segmented Step Tabs + Search + CTA */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
        <div className="ismart-segmented-bar" role="tablist" aria-label="Entity Categories">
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
              placeholder="Search name, template..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <button
            type="button"
            className="btn btn-sm btn-sochiot-primary d-inline-flex align-items-center gap-1 px-3"
            onClick={() => setCreatingMode(activeTab)}
          >
            <PlusCircle size={14} />
            <span>{createBtnLabel}</span>
          </button>
        </div>
      </div>

      {/* Interactive Tables (Clicking any row opens full-page Detail view) */}
      {activeTab === 'NETWORKING_GATEWAY' && (
        <div className="sochiot-table-wrap">
          <table className="table ismart-list-table align-middle mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Type</th>
                <th>Connection Type</th>
                <th>Number of Nodes</th>
                <th>Template</th>
                <th>Status</th>
                <th>Last updated</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredGateways.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center text-muted py-5">
                    No Networking Gateways added yet. Click <strong>Create Networking Hardware</strong> to create one.
                  </td>
                </tr>
              ) : (
                filteredGateways.map((gw, idx) => (
                <tr
                  key={gw.id}
                  title={gw.name}
                  onClick={() =>
                    setDetail({
                      kind: 'NETWORKING_GATEWAY',
                      item: gw,
                      attachedDevices: deviceEntities.filter((d) => d.parentNode === gw.name),
                    })
                  }
                >
                  <td className="text-muted fw-medium">{idx + 1}</td>
                  <td>
                    <span className="fw-semibold text-primary d-inline-flex align-items-center gap-2">
                      <span
                        className="d-inline-flex align-items-center justify-content-center rounded-2"
                        style={{ width: 28, height: 28, backgroundColor: '#EFF6FF', color: '#2563EB' }}
                      >
                        <Radio size={14} />
                      </span>
                      <span>{gw.name}</span>
                    </span>
                  </td>
                  <td><span className="badge rounded-pill" style={{ backgroundColor: '#DCFCE7', color: '#15803D' }}>{gw.hardwareType}</span></td>
                  <td>{gw.connectionType}</td>
                  <td><span className="fw-bold text-primary">{gw.numberOfNodes}</span></td>
                  <td><code>{gw.templateName}</code></td>
                  <td>
                    <span
                      className="d-inline-block rounded-circle"
                      style={{ width: 10, height: 10, backgroundColor: '#16A34A' }}
                      title="Online"
                    />
                  </td>
                  <td className="text-muted small">{gw.lastUpdated}</td>
                  <td className="text-end" onClick={(e) => e.stopPropagation()}>
                    <div className="d-inline-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-primary"
                        title="View Details"
                        onClick={() =>
                          setDetail({
                            kind: 'NETWORKING_GATEWAY',
                            item: gw,
                            attachedDevices: deviceEntities.filter((d) => d.parentNode === gw.name),
                          })
                        }
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-danger"
                        title="Delete"
                        onClick={() => {
                          deleteNetworkingGateway(gw.id);
                          addToast({ type: 'info', title: 'Networking Gateway Deleted' });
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

      {activeTab === 'MODULE_GROUPS' && (
        <div className="sochiot-table-wrap">
          <table className="table ismart-list-table align-middle mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Location</th>
                <th>Module Type</th>
                <th>Status</th>
                <th>Last updated</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredGroups.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center text-muted py-5">
                    No Module Groups added yet. Click <strong>Create Module Group</strong> to create one.
                  </td>
                </tr>
              ) : (
                filteredGroups.map((mg, idx) => (
                <tr
                  key={mg.id}
                  title={mg.name}
                  onClick={() => setDetail({ kind: 'MODULE_GROUP', item: mg })}
                >
                  <td className="text-muted fw-medium">{idx + 1}</td>
                  <td>
                    <span className="fw-semibold text-primary d-inline-flex align-items-center gap-2">
                      <span
                        className="d-inline-flex align-items-center justify-content-center rounded-2"
                        style={{ width: 28, height: 28, backgroundColor: '#ECFEFF', color: '#0891B2' }}
                      >
                        <Layers size={14} />
                      </span>
                      <span>{mg.name}</span>
                    </span>
                  </td>
                  <td className="small text-muted">{mg.locationPath}</td>
                  <td><code>{mg.moduleType}</code></td>
                  <td>
                    <span
                      className="d-inline-block rounded-circle"
                      style={{ width: 10, height: 10, backgroundColor: '#16A34A' }}
                      title="Active"
                    />
                  </td>
                  <td className="text-muted small">{mg.lastUpdated}</td>
                  <td className="text-end" onClick={(e) => e.stopPropagation()}>
                    <div className="d-inline-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-primary"
                        title="View Details"
                        onClick={() => setDetail({ kind: 'MODULE_GROUP', item: mg })}
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-danger"
                        title="Delete"
                        onClick={async () => {
                          if (liveBackendEnabled && getStoredToken()) {
                            try {
                              await deleteModuleGroupInBackend(mg, locations);
                              if (onSyncBackend) await onSyncBackend();
                              addToast({ type: 'info', title: 'Module Group Deleted' });
                            } catch (err) {
                              addToast({ type: 'error', title: 'Delete Failed', message: err instanceof Error ? err.message : 'Unable to delete' });
                            }
                            return;
                          }
                          deleteModuleGroup(mg.id);
                          addToast({ type: 'info', title: 'Module Group Deleted' });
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

      {activeTab === 'DEVICES' && (
        <div className="sochiot-table-wrap">
          <table className="table ismart-list-table align-middle mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Parent Node</th>
                <th>Total Modules</th>
                <th>Template</th>
                <th>Status</th>
                <th>Last updated</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredDevices.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center text-muted py-5">
                    No Devices added yet. Click <strong>Create Device</strong> to create one.
                  </td>
                </tr>
              ) : (
                filteredDevices.map((dev, idx) => (
                <tr
                  key={dev.id}
                  title={dev.name}
                  onClick={() => setDetail({ kind: 'DEVICE_ENTITY', item: dev })}
                >
                  <td className="text-muted fw-medium">{idx + 1}</td>
                  <td>
                    <span className="fw-semibold text-primary d-inline-flex align-items-center gap-2">
                      <span
                        className="d-inline-flex align-items-center justify-content-center rounded-2"
                        style={{ width: 28, height: 28, backgroundColor: '#F0FDF4', color: '#16A36A' }}
                      >
                        <Cpu size={14} />
                      </span>
                      <span>{dev.name}</span>
                    </span>
                  </td>
                  <td>{dev.parentNode}</td>
                  <td><span className="fw-bold text-primary">{dev.modules.length}</span></td>
                  <td><code>{dev.templateName}</code></td>
                  <td>
                    <span
                      className="d-inline-block rounded-circle"
                      style={{ width: 10, height: 10, backgroundColor: '#16A34A' }}
                      title="Connected"
                    />
                  </td>
                  <td className="text-muted small">{dev.lastUpdated}</td>
                  <td className="text-end" onClick={(e) => e.stopPropagation()}>
                    <div className="d-inline-flex gap-1">
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-primary"
                        title="View Details"
                        onClick={() => setDetail({ kind: 'DEVICE_ENTITY', item: dev })}
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-danger"
                        title="Delete"
                        onClick={async () => {
                          if (liveBackendEnabled && getStoredToken()) {
                            try {
                              await deleteDeviceEntityInBackend(dev, locations);
                              if (onSyncBackend) await onSyncBackend();
                              addToast({ type: 'info', title: 'Device Deleted' });
                            } catch (err) {
                              addToast({ type: 'error', title: 'Delete Failed', message: err instanceof Error ? err.message : 'Unable to delete' });
                            }
                            return;
                          }
                          deleteDeviceEntity(dev.id);
                          addToast({ type: 'info', title: 'Device Deleted' });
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
    </div>
  );
}
