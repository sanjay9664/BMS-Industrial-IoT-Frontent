import React, { useMemo, useState } from 'react';
import { CheckCircle2, Clock, Cpu, Eye, Layers, PauseCircle, PlusCircle, Radio, Search, Trash2, XCircle } from 'lucide-react';
import { getStoredToken, isStandaloneMode } from '@/lib/api';
import { useUiStore } from '@/stores/uiStore';
import {
  approveGatewayClaimInBackend,
  createDeviceEntityInBackend,
  createModuleGroupInBackend,
  createNetworkingGatewayInBackend,
  deleteDeviceEntityInBackend,
  deleteModuleGroupInBackend,
  fetchHardwareRevisionsForClaims,
  rejectGatewayClaimInBackend,
  suspendGatewayInBackend,
  type HardwareRevisionOption,
} from '../ismartApi';
import { type GatewayClaimItem, useIsmartStore } from '../ismartStore';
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
  const gatewayClaims = useIsmartStore((s) => s.gatewayClaims);
  const setGatewayClaims = useIsmartStore((s) => s.setGatewayClaims);
  const updateNetworkingGateway = useIsmartStore((s) => s.updateNetworkingGateway);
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
  const [approveClaimModal, setApproveClaimModal] = useState<GatewayClaimItem | null>(null);
  const [rejectClaimModal, setRejectClaimModal] = useState<GatewayClaimItem | null>(null);
  const [hardwareRevisions, setHardwareRevisions] = useState<HardwareRevisionOption[]>([]);
  const [loadingRevisions, setLoadingRevisions] = useState(false);
  const [approveRevisionId, setApproveRevisionId] = useState('');
  const [rejectReason, setRejectReason] = useState('');
  const [claimSubmitting, setClaimSubmitting] = useState(false);
  const [suspendGwTarget, setSuspendGwTarget] = useState<(typeof networkingGateways)[number] | null>(null);
  const [suspendReason, setSuspendReason] = useState('');
  const [suspending, setSuspending] = useState(false);

  const q = search.trim().toLowerCase();
  const pendingClaims = useMemo(
    () =>
      gatewayClaims.filter(
        (c) =>
          c.claimStatus.toUpperCase() === 'PENDING' &&
          (!q ||
            c.hardwareId.toLowerCase().includes(q) ||
            c.locationPath.toLowerCase().includes(q) ||
            c.id.toLowerCase().includes(q))
      ),
    [gatewayClaims, q]
  );

  const openApproveModal = async (claim: GatewayClaimItem) => {
    setApproveClaimModal(claim);
    setApproveRevisionId(claim.hardwareRevisionId || '');
    if (liveBackendEnabled && getStoredToken()) {
      setLoadingRevisions(true);
      try {
        const revs = await fetchHardwareRevisionsForClaims();
        setHardwareRevisions(revs);
        if (revs.length > 0 && !claim.hardwareRevisionId) {
          setApproveRevisionId(revs[0].id);
        }
      } catch {
        setHardwareRevisions([]);
      } finally {
        setLoadingRevisions(false);
      }
    }
  };

  const handleConfirmApproveClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!approveClaimModal) return;
    const revId = approveRevisionId.trim();
    const uuidRe = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!revId) {
      addToast({ type: 'error', title: 'Validation Error', message: 'Hardware Revision ID (UUID) is required.' });
      return;
    }
    if (liveBackendEnabled && getStoredToken() && !uuidRe.test(revId)) {
      addToast({ type: 'error', title: 'Invalid UUID', message: 'Hardware Revision ID must be a valid UUID.' });
      return;
    }

    setClaimSubmitting(true);
    try {
      if (liveBackendEnabled && getStoredToken()) {
        await approveGatewayClaimInBackend(approveClaimModal.siteId, approveClaimModal.id, revId);
        if (onSyncBackend) await onSyncBackend();
      } else {
        setGatewayClaims(
          gatewayClaims.map((c) =>
            c.id === approveClaimModal.id
              ? { ...c, claimStatus: 'APPROVED', hardwareRevisionId: revId }
              : c
          )
        );
        updateNetworkingGateway(approveClaimModal.id, {
          isPendingClaim: false,
          claimStatus: 'APPROVED',
          gatewayStatus: 'ONLINE',
          hardwareMode: 'Online',
          hardwareType: 'Cluster',
          hardwareRevisionId: revId,
          templateName: revId,
        });
      }
      addToast({
        type: 'success',
        title: 'Gateway Claim Approved',
        message: `Hardware "${approveClaimModal.hardwareId}" approved successfully.`,
      });
      setApproveClaimModal(null);
      setApproveRevisionId('');
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Claim Approval Failed',
        message: err instanceof Error ? err.message : 'Unable to approve gateway claim.',
      });
    } finally {
      setClaimSubmitting(false);
    }
  };

  const handleConfirmRejectClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectClaimModal) return;
    const reason = rejectReason.trim();
    if (!reason || reason.length > 240) {
      addToast({
        type: 'error',
        title: 'Validation Error',
        message: 'Rejection reason must be between 1 and 240 characters.',
      });
      return;
    }

    setClaimSubmitting(true);
    try {
      if (liveBackendEnabled && getStoredToken()) {
        await rejectGatewayClaimInBackend(rejectClaimModal.siteId, rejectClaimModal.id, reason);
        if (onSyncBackend) await onSyncBackend();
      } else {
        setGatewayClaims(
          gatewayClaims.map((c) =>
            c.id === rejectClaimModal.id ? { ...c, claimStatus: 'REJECTED' } : c
          )
        );
      }
      addToast({
        type: 'info',
        title: 'Gateway Claim Rejected',
        message: `Claim "${rejectClaimModal.hardwareId}" has been rejected.`,
      });
      setRejectClaimModal(null);
      setRejectReason('');
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Claim Rejection Failed',
        message: err instanceof Error ? err.message : 'Unable to reject gateway claim.',
      });
    } finally {
      setClaimSubmitting(false);
    }
  };

  const handleConfirmSuspendGateway = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!suspendGwTarget) return;
    const reason = suspendReason.trim();
    if (!reason || reason.length > 240) {
      addToast({
        type: 'error',
        title: 'Validation Error',
        message: 'Suspend reason must be between 1 and 240 characters.',
      });
      return;
    }
    setSuspending(true);
    try {
      if (liveBackendEnabled && getStoredToken()) {
        const siteId = suspendGwTarget.siteId || 1;
        await suspendGatewayInBackend(siteId, suspendGwTarget.id, reason);
        if (onSyncBackend) await onSyncBackend();
      } else {
        updateNetworkingGateway(suspendGwTarget.id, {
          gatewayStatus: 'SUSPENDED',
          hardwareMode: 'Offline',
          hardwareType: 'Cluster (Suspended)',
        });
      }
      addToast({
        type: 'success',
        title: 'Gateway Suspended',
        message: `"${suspendGwTarget.name}" has been suspended.`,
      });
      setSuspendGwTarget(null);
      setSuspendReason('');
    } catch (err) {
      addToast({
        type: 'error',
        title: 'Suspend Failed',
        message: err instanceof Error ? err.message : 'Unable to suspend gateway.',
      });
    } finally {
      setSuspending(false);
    }
  };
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
    return (
      <ItemDetailPage
        detail={detail}
        onBack={() => setDetail(null)}
        onSyncBackend={onSyncBackend}
      />
    );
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
        <div className="d-flex flex-column gap-3">
          {/* Task 3: Pending Gateway Claims Section */}
          <div className="sochiot-elevated-card p-3">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
              <div className="d-flex align-items-center gap-2">
                <Clock size={16} className="text-warning" />
                <h6 className="mb-0 fw-bold" style={{ fontSize: 13.5, color: '#0F172A' }}>
                  Pending Gateway Claims
                </h6>
                <span
                  className="badge rounded-pill"
                  style={{ backgroundColor: '#FEF3C7', color: '#B45309', fontSize: 11 }}
                >
                  {pendingClaims.length}
                </span>
              </div>
              <span className="text-muted" style={{ fontSize: 11.5 }}>
                Approve or reject physical hardware claiming requests for mTLS onboarding
              </span>
            </div>

            {pendingClaims.length === 0 ? (
              <div
                className="text-muted small py-2 px-3 rounded-2"
                style={{ backgroundColor: '#F8FAFC', border: '1px dashed #CBD5E1' }}
              >
                No pending gateway claims right now.
              </div>
            ) : (
              <div className="sochiot-table-wrap">
                <table className="table align-middle mb-0" style={{ fontSize: 12.5 }}>
                  <thead>
                    <tr>
                      <th>Hardware Identity</th>
                      <th>Site / Location</th>
                      <th>Status</th>
                      <th>Expires At</th>
                      <th className="text-end">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pendingClaims.map((cl) => (
                      <tr key={cl.id}>
                        <td className="fw-semibold text-primary">
                          <code>{cl.hardwareId}</code>
                          {cl.hardwareSerial && (
                            <span className="text-muted ms-2 small">({cl.hardwareSerial})</span>
                          )}
                        </td>
                        <td className="text-muted">{cl.locationPath}</td>
                        <td>
                          <span
                            className="badge rounded-pill"
                            style={{ backgroundColor: '#FEF3C7', color: '#B45309' }}
                          >
                            {cl.claimStatus}
                          </span>
                        </td>
                        <td className="text-muted small">
                          {cl.expiresAt ? new Date(cl.expiresAt).toLocaleString() : '--'}
                        </td>
                        <td className="text-end">
                          <div className="d-inline-flex gap-2">
                            <button
                              type="button"
                              className="btn btn-sm btn-success d-inline-flex align-items-center gap-1"
                              onClick={() => void openApproveModal(cl)}
                            >
                              <CheckCircle2 size={13} /> Approve
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1"
                              onClick={() => {
                                setRejectClaimModal(cl);
                                setRejectReason('');
                              }}
                            >
                              <XCircle size={13} /> Reject
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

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
                  filteredGateways.map((gw, idx) => {
                    const isSuspended = gw.gatewayStatus === 'SUSPENDED';
                    const isPending = Boolean(gw.isPendingClaim);
                    const dotColor = isSuspended
                      ? '#DC2626'
                      : isPending
                        ? '#F59E0B'
                        : gw.hardwareMode === 'Online'
                          ? '#16A34A'
                          : '#64748B';
                    const dotLabel = isSuspended
                      ? 'Suspended'
                      : isPending
                        ? 'Pending Claim'
                        : gw.hardwareMode;
                    return (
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
                        <td>
                          <span
                            className="badge rounded-pill"
                            style={{
                              backgroundColor: isSuspended
                                ? '#FEE2E2'
                                : isPending
                                  ? '#FEF3C7'
                                  : '#DCFCE7',
                              color: isSuspended
                                ? '#B91C1C'
                                : isPending
                                  ? '#B45309'
                                  : '#15803D',
                            }}
                          >
                            {gw.hardwareType}
                          </span>
                        </td>
                        <td>{gw.connectionType}</td>
                        <td><span className="fw-bold text-primary">{gw.numberOfNodes}</span></td>
                        <td><code>{gw.templateName}</code></td>
                        <td>
                          <span className="d-inline-flex align-items-center gap-1 small">
                            <span
                              className="d-inline-block rounded-circle"
                              style={{ width: 10, height: 10, backgroundColor: dotColor }}
                              title={dotLabel}
                            />
                            <span className="text-muted" style={{ fontSize: 11.5 }}>{dotLabel}</span>
                          </span>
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
                            {!isPending && !isSuspended && (
                              <button
                                type="button"
                                className="btn btn-sm btn-light border p-1 px-2 text-warning"
                                title="Suspend Gateway"
                                onClick={() => {
                                  setSuspendGwTarget(gw);
                                  setSuspendReason('');
                                }}
                              >
                                <PauseCircle size={14} />
                              </button>
                            )}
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
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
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

      {/* Approve Gateway Claim Confirmation Popup */}
      {approveClaimModal && (
        <div
          className="modal d-block"
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.5)' }}
          onClick={() => setApproveClaimModal(null)}
        >
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <form className="modal-content" onSubmit={handleConfirmApproveClaim}>
              <div className="modal-header">
                <h5 className="modal-title fs-6 fw-bold">Approve Gateway Claim</h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => setApproveClaimModal(null)}
                />
              </div>
              <div className="modal-body d-flex flex-column gap-3">
                <div className="small text-muted">
                  Confirm mTLS onboarding approval for hardware{' '}
                  <code className="fw-semibold text-primary">{approveClaimModal.hardwareId}</code>.
                </div>

                {loadingRevisions ? (
                  <div className="small text-muted">Loading hardware revisions...</div>
                ) : hardwareRevisions.length > 0 ? (
                  <div>
                    <label className="form-label small fw-semibold">Select Hardware Revision</label>
                    <select
                      className="form-select form-select-sm"
                      value={approveRevisionId}
                      onChange={(e) => setApproveRevisionId(e.target.value)}
                    >
                      {hardwareRevisions.map((rev) => (
                        <option key={rev.id} value={rev.id}>
                          {rev.modelName} — {rev.revisionName} ({rev.id.slice(0, 8)}...)
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}

                <div>
                  <label className="form-label small fw-semibold">Hardware Revision ID (UUID) *</label>
                  <input
                    type="text"
                    className="form-control form-control-sm font-monospace"
                    placeholder="e.g. ec24d719-c74d-4b2c-bf5f-4787fbfb2537"
                    value={approveRevisionId}
                    onChange={(e) => setApproveRevisionId(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => setApproveClaimModal(null)}
                  disabled={claimSubmitting}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-sm btn-success" disabled={claimSubmitting}>
                  {claimSubmitting ? 'Approving...' : 'Confirm Approve'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reject Gateway Claim Confirmation Popup */}
      {rejectClaimModal && (
        <div
          className="modal d-block"
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.5)' }}
          onClick={() => setRejectClaimModal(null)}
        >
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <form className="modal-content" onSubmit={handleConfirmRejectClaim}>
              <div className="modal-header">
                <h5 className="modal-title fs-6 fw-bold text-danger">Reject Gateway Claim</h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => setRejectClaimModal(null)}
                />
              </div>
              <div className="modal-body d-flex flex-column gap-3">
                <div className="small text-muted">
                  Are you sure you want to reject claim{' '}
                  <code className="fw-semibold">{rejectClaimModal.hardwareId}</code>?
                </div>
                <div>
                  <label className="form-label small fw-semibold">Rejection Reason *</label>
                  <textarea
                    className="form-control form-control-sm"
                    rows={3}
                    maxLength={240}
                    placeholder="Explain why this hardware claim is rejected (1-240 chars)"
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => setRejectClaimModal(null)}
                  disabled={claimSubmitting}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-sm btn-danger" disabled={claimSubmitting}>
                  {claimSubmitting ? 'Rejecting...' : 'Confirm Reject'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Suspend Gateway Confirmation Popup */}
      {suspendGwTarget && (
        <div
          className="modal d-block"
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          style={{ backgroundColor: 'rgba(15, 23, 42, 0.5)' }}
          onClick={() => setSuspendGwTarget(null)}
        >
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <form className="modal-content" onSubmit={handleConfirmSuspendGateway}>
              <div className="modal-header">
                <h5 className="modal-title fs-6 fw-bold text-warning">Suspend Gateway</h5>
                <button
                  type="button"
                  className="btn-close"
                  aria-label="Close"
                  onClick={() => setSuspendGwTarget(null)}
                />
              </div>
              <div className="modal-body d-flex flex-column gap-3">
                <div className="small text-muted">
                  Confirm suspension for gateway <strong>{suspendGwTarget.name}</strong>. Telemetry
                  ingestion will pause until resumed.
                </div>
                <div>
                  <label className="form-label small fw-semibold">Suspension Reason *</label>
                  <textarea
                    className="form-control form-control-sm"
                    rows={3}
                    maxLength={240}
                    placeholder="Reason for suspending gateway (e.g. Scheduled hardware maintenance)"
                    value={suspendReason}
                    onChange={(e) => setSuspendReason(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => setSuspendGwTarget(null)}
                  disabled={suspending}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-sm btn-warning" disabled={suspending}>
                  {suspending ? 'Suspending...' : 'Confirm Suspend'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
