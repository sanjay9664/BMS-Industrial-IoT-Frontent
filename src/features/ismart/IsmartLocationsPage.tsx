import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Box,
  Briefcase,
  Building,
  Building2,
  ChevronRight,
  Cpu,
  Crosshair,
  Eye,
  Map as MapIcon,
  MapPin,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { PageHeader, StatusBadge } from '@/components/common/Primitives';
import { getStoredToken, isStandaloneMode } from '@/lib/api';
import { useUiStore } from '@/stores/uiStore';
import { IsmartLocationNode, IsmartLocationType, useIsmartStore } from './ismartStore';
import {
  HIERARCHY_ORDER,
  computeNodeStats,
  formatLocationTypeLabel,
  getBreadcrumbPath,
  getNextChildType,
} from './location/locationHelpers';
import {
  createLocationInBackend,
  deleteLocationInBackend,
  fetchLocationsFromBackend,
  updateLocationInBackend,
} from './location/ismartLocationApi';
import { LocationIllustration } from './location/LocationIllustration';
import { LocationTree } from './location/LocationTree';
import { LocationMapView } from './location/LocationMapView';
import { LocationFormModal, LocationViewModal } from './location/LocationModals';

function CountTile({ label, value }: { label: string; value: number }) {
  return (
    <div
      className="ismart-count-tile px-3 py-2 d-flex flex-column justify-content-between text-start"
      style={{
        minWidth: 114,
        minHeight: 78,
      }}
    >
      <div className="fw-medium" style={{ fontSize: 12, color: '#475569' }}>
        {label}
      </div>
      <div className="fw-bold tabular-nums" style={{ fontSize: 22, color: '#1D4ED8', lineHeight: 1.15 }}>
        {value}
      </div>
    </div>
  );
}

function getChildIcon(type: IsmartLocationType) {
  switch (type) {
    case 'COMPANY':
      return Building2;
    case 'ORGANIZATION':
      return Briefcase;
    case 'ZONE':
      return MapPin;
    case 'AREA':
      return MapIcon;
    case 'SITE_BUILDING':
      return Building;
    case 'ASSET':
      return Box;
    case 'DEVICE':
      return Cpu;
  }
}

export default function IsmartLocationsPage() {
  const locations = useIsmartStore((s) => s.locations);
  const activeScopeId = useIsmartStore((s) => s.activeScopeId);
  const setActiveScopeId = useIsmartStore((s) => s.setActiveScopeId);
  const setLocations = useIsmartStore((s) => s.setLocations);
  const addLocation = useIsmartStore((s) => s.addLocation);
  const updateLocation = useIsmartStore((s) => s.updateLocation);
  const deleteLocation = useIsmartStore((s) => s.deleteLocation);
  const addToast = useUiStore((s) => s.addToast);

  const [selectedId, setSelectedId] = useState<string>('');
  const [showMap, setShowMap] = useState<boolean>(false);
  const [syncing, setSyncing] = useState<boolean>(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const liveBackendEnabled = !isStandaloneMode();

  const syncLocations = useCallback(async (preferredId?: string) => {
    if (!liveBackendEnabled) return;
    if (!getStoredToken()) {
      setSyncError('Not signed in to BMS Backend. Please log in first so Locations sync with the backend database.');
      return;
    }
    setSyncing(true);
    setSyncError(null);
    try {
      const items = await fetchLocationsFromBackend();
      setLocations(items);
      if (preferredId && items.some((n) => n.id === preferredId)) {
        setSelectedId(preferredId);
      } else if (items.length > 0) {
        const defaultSelect =
          items.find((n) => n.type === 'SITE_BUILDING') ||
          items.find((n) => n.type === 'AREA') ||
          items[0];
        setSelectedId((cur) => (cur && items.some((n) => n.id === cur) ? cur : defaultSelect.id));
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to load locations from backend';
      setSyncError(msg);
    } finally {
      setSyncing(false);
    }
  }, [liveBackendEnabled, setLocations]);

  useEffect(() => {
    void syncLocations();
  }, [syncLocations]);

  const [formModal, setFormModal] = useState<{
    open: boolean;
    mode: 'add' | 'edit';
    parentNode: IsmartLocationNode | null;
    editNode: IsmartLocationNode | null;
  }>({
    open: false,
    mode: 'add',
    parentNode: null,
    editNode: null,
  });

  const [viewModalNode, setViewModalNode] = useState<IsmartLocationNode | null>(null);

  const selectedNode = useMemo(
    () => locations.find((l) => l.id === selectedId) || locations[0],
    [locations, selectedId]
  );

  const scopeBreadcrumb = useMemo(
    () => getBreadcrumbPath(locations, activeScopeId || selectedNode?.id || ''),
    [locations, activeScopeId, selectedNode?.id]
  );

  const stats = useMemo(
    () =>
      selectedNode
        ? computeNodeStats(locations, selectedNode.id)
        : {
            organizationCount: 0,
            zoneCount: 0,
            areaCount: 0,
            siteBuildingCount: 0,
            assetCount: 0,
            deviceCount: 0,
            onlineDeviceCount: 0,
            offlineDeviceCount: 0,
          },
    [locations, selectedNode]
  );

  const directChildren = useMemo(
    () => (selectedNode ? locations.filter((l) => l.parentId === selectedNode.id) : []),
    [locations, selectedNode]
  );

  const nextChildType = selectedNode ? getNextChildType(selectedNode.type) : 'COMPANY';

  const openAddChild = (parent: IsmartLocationNode | null) => {
    setFormModal({
      open: true,
      mode: 'add',
      parentNode: parent,
      editNode: null,
    });
  };

  const openEditNode = (node: IsmartLocationNode) => {
    setViewModalNode(null);
    setFormModal({
      open: true,
      mode: 'edit',
      parentNode: locations.find((l) => l.id === node.parentId) || null,
      editNode: node,
    });
  };

  const handleSetScope = (node: IsmartLocationNode) => {
    setActiveScopeId(node.id);
    setSelectedId(node.id);
    addToast({
      type: 'success',
      title: 'Location Scope Updated',
      message: `Scoped hierarchy view to ${node.name}.`,
    });
  };

  const renderStatTiles = (type: IsmartLocationType) => {
    const tiles: Array<{ label: string; value: number }> = [];
    if (type === 'COMPANY') {
      tiles.push({ label: 'Organization', value: stats.organizationCount });
    }
    if (type === 'COMPANY' || type === 'ORGANIZATION') {
      tiles.push({ label: 'Zone', value: stats.zoneCount });
    }
    if (type === 'COMPANY' || type === 'ORGANIZATION' || type === 'ZONE') {
      tiles.push({ label: 'Area', value: stats.areaCount });
    }
    if (type === 'COMPANY' || type === 'ORGANIZATION' || type === 'ZONE' || type === 'AREA') {
      tiles.push({ label: 'Site / Building', value: stats.siteBuildingCount });
    }
    if (type !== 'ASSET' && type !== 'DEVICE') {
      tiles.push({ label: 'Asset', value: stats.assetCount });
    }
    if (type !== 'DEVICE') {
      tiles.push({ label: 'Device', value: stats.deviceCount });
    }
    if (type === 'ASSET') {
      tiles.push({ label: 'Online Devices', value: stats.onlineDeviceCount });
      tiles.push({ label: 'Offline / Unlinked', value: stats.offlineDeviceCount });
    }

    if (tiles.length === 0) return null;

    return (
      <div className="d-flex flex-wrap justify-content-center gap-3 mt-3" style={{ maxWidth: 440 }}>
        {tiles.map((t) => (
          <CountTile key={t.label} label={t.label} value={t.value} />
        ))}
      </div>
    );
  };

  return (
    <div>
      <PageHeader
        title="Locations"
        subtitle="Company → Organization → Zone → Area → Site / Building → Asset → Device"
        breadcrumbs={[{ label: 'iSmartAccess BMS', href: '/ismart/locations' }, { label: 'Locations' }]}
        actions={
          <div className="d-flex flex-wrap align-items-center gap-3">
            <div className="form-check form-switch m-0 d-flex align-items-center gap-2 px-3 py-1 bg-white rounded-3 border">
              <input
                id="ismart-show-map-toggle"
                className="form-check-input m-0"
                type="checkbox"
                role="switch"
                checked={showMap}
                onChange={(e) => setShowMap(e.target.checked)}
                style={{ cursor: 'pointer' }}
              />
              <label
                htmlFor="ismart-show-map-toggle"
                className="form-check-label fw-semibold"
                style={{ fontSize: 13, cursor: 'pointer' }}
              >
                Show Map
              </label>
            </div>

            {liveBackendEnabled && (
              <button
                type="button"
                className="btn btn-sm btn-sochiot-outline"
                disabled={syncing}
                onClick={() => void syncLocations()}
                title="Sync hierarchy from BMS Backend"
              >
                <RefreshCw size={14} className={syncing ? 'spin' : ''} />
                <span>{syncing ? 'Syncing...' : 'Sync Backend'}</span>
              </button>
            )}

            {selectedNode && nextChildType ? (
              <button
                type="button"
                className="btn btn-sm btn-sochiot-primary"
                onClick={() => openAddChild(selectedNode)}
              >
                <Plus size={15} />
                <span>Add {formatLocationTypeLabel(nextChildType)}</span>
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-sm btn-sochiot-primary"
                onClick={() => openAddChild(null)}
              >
                <Plus size={15} />
                <span>Add Company</span>
              </button>
            )}
          </div>
        }
      />

      {syncError && (
        <div className="alert alert-warning py-2 px-3 small mb-3 d-flex justify-content-between align-items-center">
          <span>Backend sync warning: {syncError}</span>
          <button type="button" className="btn btn-sm btn-link p-0" onClick={() => void syncLocations()}>
            Retry
          </button>
        </div>
      )}

      {/* Compact Scope Breadcrumb Bar */}
      <div
        className="d-flex flex-wrap align-items-center gap-1 mb-3 px-3 py-2 bg-white rounded-3 border"
        style={{ borderColor: '#EEF2F7', boxShadow: 'rgba(149, 157, 165, 0.2) 0px 8px 24px' }}
      >
        <nav aria-label="Location scope path" className="d-flex flex-wrap align-items-center gap-1">
          <Crosshair size={14} className="text-primary me-1" />
          <span className="text-muted small me-1">Scope:</span>
          {scopeBreadcrumb.length === 0 ? (
            <span className="text-muted small">No location selected</span>
          ) : (
            scopeBreadcrumb.map((crumb, idx) => (
              <React.Fragment key={crumb.id}>
                {idx > 0 && <ChevronRight size={13} className="text-muted" />}
                <button
                  type="button"
                  className={`btn btn-sm btn-link text-decoration-none p-0 px-1 ${
                    crumb.id === selectedNode?.id ? 'fw-bold text-primary' : 'text-secondary'
                  }`}
                  style={{ fontSize: 12.5 }}
                  onClick={() => setSelectedId(crumb.id)}
                >
                  {crumb.name}
                </button>
              </React.Fragment>
            ))
          )}
        </nav>
      </div>

      {showMap ? (
        <LocationMapView
          locations={locations}
          height={520}
          onSelectNode={(node) => setSelectedId(node.id)}
          onViewNode={(node) => setViewModalNode(node)}
        />
      ) : (
        <div className="row g-3">
          {/* Left 7-Level Location Tree */}
          <div className="col-lg-4 col-xl-3">
            <LocationTree
              locations={locations}
              selectedId={selectedNode?.id || ''}
              activeScopeId={activeScopeId}
              onSelect={(node) => setSelectedId(node.id)}
              onAddCompany={() => openAddChild(null)}
              onAddChild={(parent) => openAddChild(parent)}
              onViewLocation={(node) => setViewModalNode(node)}
              onSetScope={handleSetScope}
            />
          </div>

          {/* Right Dynamic Detail Panel */}
          <div className="col-lg-8 col-xl-9">
            {!selectedNode ? (
              <div className="sochiot-card h-100 d-flex flex-column align-items-center justify-content-center text-center py-5">
                <div className="my-2">
                  <LocationIllustration type="COMPANY" />
                </div>
                <h5 className="fw-bold mt-2 mb-1" style={{ color: '#0F172A' }}>
                  No Locations Added Yet
                </h5>
                <p className="text-muted small mb-3" style={{ maxWidth: 420 }}>
                  Start building your 7-level hierarchy from scratch: Company → Organization → Zone → Area → Site / Building → Asset → Device.
                </p>
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-primary px-4"
                  onClick={() => openAddChild(null)}
                >
                  <Plus size={15} />
                  <span>Add Company</span>
                </button>
              </div>
            ) : (
              <div className="sochiot-card h-100 d-flex flex-column justify-content-between">
                <div>
                  {/* 7-level hierarchy chain indicator */}
                  <div
                    className="d-flex flex-wrap align-items-center justify-content-center gap-1 py-2 px-2 mb-3 rounded-3 border bg-light"
                    style={{ borderColor: 'var(--sochiot-border)' }}
                  >
                    {HIERARCHY_ORDER.map((lvl, idx) => {
                      const active = lvl === selectedNode.type;
                      return (
                        <React.Fragment key={lvl}>
                          {idx > 0 && <ChevronRight size={12} className="text-muted" />}
                          <span
                            className={`badge rounded-pill ${
                              active ? 'bg-primary text-white' : 'bg-white text-secondary border'
                            }`}
                            style={{ fontSize: 10.5 }}
                          >
                            {formatLocationTypeLabel(lvl)}
                          </span>
                        </React.Fragment>
                      );
                    })}
                  </div>

                  {/* Action Toolbar */}
                  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                    <StatusBadge
                      status="INFO"
                      label={`${formatLocationTypeLabel(selectedNode.type)} · ${selectedNode.code}`}
                    />
                    <div className="d-flex flex-wrap gap-2">
                      {nextChildType && (
                        <button
                          type="button"
                          className="btn btn-sm btn-sochiot-outline"
                          onClick={() => openAddChild(selectedNode)}
                        >
                          <Plus size={14} />
                          <span>Add {formatLocationTypeLabel(nextChildType)}</span>
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-sm btn-sochiot-outline"
                        onClick={() => setViewModalNode(selectedNode)}
                      >
                        <Eye size={14} />
                        <span>View Details</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-sochiot-outline"
                        onClick={() => handleSetScope(selectedNode)}
                      >
                        <Crosshair size={14} />
                        <span>Scope</span>
                      </button>
                    </div>
                  </div>

                  {/* Hero Title + Isometric Illustration + Count Tiles */}
                  <div className="d-flex flex-column align-items-center text-center py-3">
                    <h2 className="fw-bold mb-1" style={{ fontSize: 20, color: '#0F172A' }}>
                      {selectedNode.name}
                    </h2>
                    {selectedNode.city && (
                      <div className="text-label-xs mb-2">
                        {[selectedNode.addressLine1, selectedNode.city, selectedNode.state]
                          .filter(Boolean)
                          .join(', ')}
                      </div>
                    )}

                    <div className="my-2">
                      <LocationIllustration type={selectedNode.type} />
                    </div>

                    {renderStatTiles(selectedNode.type)}
                  </div>

                  {/* Embedded single map for Site / Building */}
                  {selectedNode.type === 'SITE_BUILDING' && (
                    <div className="mt-3">
                      <LocationMapView
                        locations={[selectedNode]}
                        singleNode={selectedNode}
                        height={210}
                      />
                    </div>
                  )}

                  {/* Device Spec Card when a Device leaf is selected */}
                  {selectedNode.type === 'DEVICE' && (
                    <div className="mt-3 pt-3 border-top">
                      <h6 className="fw-bold mb-2">Device Provisioning Details</h6>
                      <div className="border rounded-3 overflow-hidden" style={{ borderColor: 'var(--sochiot-border)' }}>
                        <table className="table table-sm mb-0">
                          <tbody>
                            <tr>
                              <th className="bg-light text-secondary" style={{ width: '35%' }}>Template</th>
                              <td className="fw-semibold">{selectedNode.templateName || '--'}</td>
                            </tr>
                            <tr>
                              <th className="bg-light text-secondary">Serial / MAC / Slave ID</th>
                              <td><code>{selectedNode.serialOrMac || '--'}</code></td>
                            </tr>
                            <tr>
                              <th className="bg-light text-secondary">Protocol</th>
                              <td><code>{selectedNode.protocol || '--'}</code></td>
                            </tr>
                            <tr>
                              <th className="bg-light text-secondary">Status</th>
                              <td><StatusBadge status={selectedNode.deviceStatus || 'ONLINE'} /></td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Devices table when Asset is selected */}
                  {selectedNode.type === 'ASSET' && (
                    <div className="mt-3 pt-3 border-top">
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <h6 className="fw-bold mb-0">
                          Devices attached to {selectedNode.name} ({directChildren.length})
                        </h6>
                        <button
                          type="button"
                          className="btn btn-sm btn-sochiot-primary"
                          onClick={() => openAddChild(selectedNode)}
                        >
                          <Plus size={14} />
                          <span>Add Device</span>
                        </button>
                      </div>
                      {directChildren.length === 0 ? (
                        <div className="text-label-xs">No devices linked to this asset yet.</div>
                      ) : (
                        <div className="table-responsive">
                          <table className="table sochiot-table">
                            <thead>
                              <tr>
                                <th>Device Name</th>
                                <th>Template</th>
                                <th>Serial / MAC</th>
                                <th>Protocol</th>
                                <th>Status</th>
                              </tr>
                            </thead>
                            <tbody>
                              {directChildren.map((dev) => (
                                <tr
                                  key={dev.id}
                                  style={{ cursor: 'pointer' }}
                                  onClick={() => setSelectedId(dev.id)}
                                >
                                  <td className="fw-semibold">{dev.name}</td>
                                  <td>{dev.templateName || '--'}</td>
                                  <td><code>{dev.serialOrMac || '--'}</code></td>
                                  <td><code>{dev.protocol || '--'}</code></td>
                                  <td><StatusBadge status={dev.deviceStatus || 'ONLINE'} /></td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Direct Children Grid for Company / Organization / Zone / Area / Site-Building */}
                  {selectedNode.type !== 'ASSET' &&
                    selectedNode.type !== 'DEVICE' &&
                    directChildren.length > 0 && (
                      <div className="mt-3 pt-3 border-top">
                        <h6 className="fw-bold mb-2">
                          {nextChildType ? `${formatLocationTypeLabel(nextChildType)}s` : 'Items'} under{' '}
                          {selectedNode.name} ({directChildren.length})
                        </h6>
                        <div className="row g-2">
                          {directChildren.map((child) => {
                            const ChildIcon = getChildIcon(child.type);
                            return (
                              <div key={child.id} className="col-md-6 col-xl-4">
                                <button
                                  type="button"
                                  className="w-100 text-start p-2 px-3 rounded-3 border bg-light d-flex justify-content-between align-items-center gap-2"
                                  style={{ borderColor: 'var(--sochiot-border)' }}
                                  onClick={() => setSelectedId(child.id)}
                                >
                                  <span className="d-flex align-items-center gap-2 overflow-hidden">
                                    <ChildIcon size={15} className="text-primary flex-shrink-0" />
                                    <span className="fw-semibold text-truncate" style={{ fontSize: 13 }}>
                                      {child.name}
                                    </span>
                                  </span>
                                  <span className="badge bg-white text-dark border" style={{ fontSize: 10 }}>
                                    {formatLocationTypeLabel(child.type)}
                                  </span>
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <LocationFormModal
        open={formModal.open}
        mode={formModal.mode}
        parentNode={formModal.parentNode}
        editNode={formModal.editNode}
        onClose={() => setFormModal((f) => ({ ...f, open: false }))}
        onSubmit={async (payload) => {
          if (liveBackendEnabled) {
            if (!getStoredToken()) {
              addToast({
                type: 'error',
                title: 'Login Required',
                message: 'Please sign in first so changes hit BMS Backend APIs.',
              });
              return;
            }
            try {
              if (formModal.mode === 'edit' && formModal.editNode) {
                await updateLocationInBackend(formModal.editNode.id, payload, locations);
                await syncLocations(formModal.editNode.id);
                addToast({
                  type: 'success',
                  title: `${formatLocationTypeLabel(payload.type)} Updated`,
                  message: `${payload.name} updated in backend.`,
                });
              } else {
                const createdId = await createLocationInBackend(payload, locations);
                await syncLocations(createdId);
                addToast({
                  type: 'success',
                  title: `${formatLocationTypeLabel(createdId ? payload.type : payload.type)} Created`,
                  message: `${payload.name} saved to backend.`,
                });
              }
              setFormModal((f) => ({ ...f, open: false }));
            } catch (err) {
              addToast({
                type: 'error',
                title: 'Backend Save Failed',
                message: err instanceof Error ? err.message : 'Unable to save location to backend.',
              });
            }
            return;
          }

          if (formModal.mode === 'edit' && formModal.editNode) {
            updateLocation(formModal.editNode.id, payload);
            addToast({
              type: 'success',
              title: `${formatLocationTypeLabel(payload.type)} Updated`,
              message: `${payload.name} updated successfully.`,
            });
          } else {
            const created = addLocation(payload);
            setSelectedId(created.id);
            addToast({
              type: 'success',
              title: `${formatLocationTypeLabel(created.type)} Created`,
              message: `${created.name} added successfully.`,
            });
          }
          setFormModal((f) => ({ ...f, open: false }));
        }}
      />

      <LocationViewModal
        open={Boolean(viewModalNode)}
        node={viewModalNode}
        hasChildren={
          viewModalNode ? locations.some((l) => l.parentId === viewModalNode.id) : false
        }
        onClose={() => setViewModalNode(null)}
        onEdit={openEditNode}
        onDelete={async (node) => {
          if (liveBackendEnabled) {
            if (!getStoredToken()) {
              addToast({
                type: 'error',
                title: 'Login Required',
                message: 'Please sign in first so deletions hit BMS Backend APIs.',
              });
              return;
            }
            try {
              await deleteLocationInBackend(node, locations);
              setViewModalNode(null);
              await syncLocations(node.parentId || undefined);
              addToast({
                type: 'info',
                title: `${formatLocationTypeLabel(node.type)} Deleted`,
                message: `${node.name} removed from backend.`,
              });
            } catch (err) {
              addToast({
                type: 'error',
                title: 'Delete Failed',
                message: err instanceof Error ? err.message : 'Unable to delete node.',
              });
            }
            return;
          }
          deleteLocation(node.id);
          setViewModalNode(null);
          setSelectedId(node.parentId || locations[0]?.id || '');
          addToast({
            type: 'info',
            title: `${formatLocationTypeLabel(node.type)} Deleted`,
            message: `${node.name} removed from hierarchy.`,
          });
        }}
      />
    </div>
  );
}
