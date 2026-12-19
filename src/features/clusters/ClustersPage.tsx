import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  ArrowUpRight,
  Cable,
  Eye,
  EyeOff,
  MapPin,
  Plus,
  Power,
  RefreshCw,
  Signal,
  Wifi,
} from 'lucide-react';
import {
  CLUSTER_TEMPLATE_OPTIONS,
  CLUSTER_TEMPLATES,
  ClusterTemplate,
  createClusterSchema,
} from '@sochiot/shared';
import { apiFetch } from '@/lib/api';
import type { ClusterRecord, HardwareModelSummary, LocationSummary } from '@/types/domain';
import { DEFAULT_MQTT_PROFILE_ID, DEFAULT_MQTT_TOPICS, DEFAULT_MQTT_TOPIC_STATUS, useUiStore } from '@/stores/uiStore';
import { DataTable, DataTableColumn } from '@/components/common/DataTable';
import {
  MqttCredentialSelect,
  MqttTopicFields,
  ThirdPartyMqttEntry,
  ThirdPartyMqttSection,
  collectUsedMqttProfileIds,
  resolveMqttProfilePayload,
} from '@/features/mqtt/MqttConfigFields';
import {
  CLUSTER_PROTOCOL_DROPDOWN_OPTIONS,
  ConfigurationDrawer,
  ConfirmationModal,
  PageHeader,
  PinMapPreview,
  StatusBadge,
  SyncStatusIndicator,
  buildEnabledProtocolsList,
  getSelectedCommsProtocol,
} from '@/components/common/Primitives';

export default function ClustersPage() {
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);
  const mqttProfiles = useUiStore((s) => s.mqttProfiles);

  const [showCreate, setShowCreate] = useState(false);
  const [showWifiPwd, setShowWifiPwd] = useState(false);
  const [showTopics, setShowTopics] = useState(false);
  const [previewModelId, setPreviewModelId] = useState<string | null>(null);
  const [restartCluster, setRestartCluster] = useState<any | null>(null);
  const [revealedWifiMap, setRevealedWifiMap] = useState<Record<string, boolean>>({});
  const [createError, setCreateError] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    hwId: '',
    hardwareModelId: '',
    clusterTemplate: ClusterTemplate.CLUSTER_VER_2_0,
    locationId: '',
    networkMode: 'ETHERNET',
    wifiSsid: '',
    wifiPassword: '',
    cellularApn: 'airteliot.com',
    enabledProtocols: ['MODBUS_RTU', 'ONBOARD_IO'],
    maxSubDevices: 32,
    mqttSaveIntervalSec: 30,
    healthReportIntervalSec: 300,
    enableOnboardIo: true,
    enableLocalRuleEngine: true,
    scheduledRestartTime: '',
    isVirtualLocalServer: false,
    mqttProfileId: DEFAULT_MQTT_PROFILE_ID,
    customTopics: { ...DEFAULT_MQTT_TOPICS },
    topicStatus: { ...DEFAULT_MQTT_TOPIC_STATUS },
    thirdPartyMqttConfigs: [] as ThirdPartyMqttEntry[],
  });

  const { data: clustersData, isLoading, error, refetch } = useQuery<{ items: ClusterRecord[] }>({
    queryKey: ['clusters'],
    queryFn: () => apiFetch<{ items: ClusterRecord[] }>('/clusters?pageSize=100'),
  });

  const { data: hwModels = [] } = useQuery<HardwareModelSummary[]>({
    queryKey: ['hardware-models'],
    queryFn: () => apiFetch<HardwareModelSummary[]>('/hardware-models'),
  });

  const { data: locations = [] } = useQuery<LocationSummary[]>({
    queryKey: ['locations'],
    queryFn: () => apiFetch<LocationSummary[]>('/locations'),
  });

  const { data: previewModel } = useQuery<HardwareModelSummary>({
    queryKey: ['hardware-model', previewModelId],
    queryFn: () => apiFetch<HardwareModelSummary>(`/hardware-models/${previewModelId}`),
    enabled: Boolean(previewModelId),
  });

  const createMutation = useMutation({
    mutationFn: () => {
      const parsed = createClusterSchema.safeParse({
        name: form.name.trim(),
        hwId: form.hwId.trim(),
        hardwareModelId: form.hardwareModelId,
        locationId: form.locationId,
        networkMode: form.networkMode,
        wifiSsid: form.wifiSsid || null,
        wifiPassword: form.wifiPassword || null,
        cellularApn: form.cellularApn || null,
        enabledProtocols: form.enabledProtocols,
        maxSubDevices: Number(form.maxSubDevices),
        mqttSaveIntervalSec: Number(form.mqttSaveIntervalSec),
        healthReportIntervalSec: Number(form.healthReportIntervalSec),
        enableOnboardIo: form.enableOnboardIo,
        enableLocalRuleEngine: form.enableLocalRuleEngine,
        scheduledRestartTime: form.scheduledRestartTime || null,
        isVirtualLocalServer: form.isVirtualLocalServer,
      });
      if (!parsed.success) {
        throw new Error(parsed.error.issues.map((i) => i.message).join(' · '));
      }
      const primaryMeta = resolveMqttProfilePayload(DEFAULT_MQTT_PROFILE_ID, mqttProfiles);
      const thirdPartyPayload = form.thirdPartyMqttConfigs.map((entry) => ({
        id: entry.id,
        ...resolveMqttProfilePayload(entry.mqttProfileId, mqttProfiles),
        topics: entry.topics,
        topicStatus: entry.topicStatus,
      }));
      return apiFetch('/clusters', {
        method: 'POST',
        body: JSON.stringify({
          ...form,
          customTopics: {
            ...form.customTopics,
            topicStatus: form.topicStatus,
            ...primaryMeta,
            thirdPartyMqttConfigs: thirdPartyPayload,
          },
          scheduledRestartTime: form.scheduledRestartTime || null,
        }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clusters'] });
      setShowCreate(false);
      setCreateError(null);
      addToast({ type: 'success', title: 'Cluster Created' });
    },
    onError: (err: any) => {
      setCreateError(err.message);
      addToast({ type: 'error', title: 'Create Failed', message: err.message });
    },
  });

  const resyncMutation = useMutation({
    mutationFn: (uuid: string) =>
      apiFetch(`/clusters/${uuid}/resync`, {
        method: 'POST',
        body: JSON.stringify({ pushNow: true }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clusters'] });
      addToast({ type: 'success', title: 'Force Resync Dispatched' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Resync Failed', message: err.message }),
  });

  const restartMutation = useMutation({
    mutationFn: (uuid: string) => apiFetch(`/clusters/${uuid}/restart`, { method: 'POST' }),
    onSuccess: () => {
      setRestartCluster(null);
      addToast({ type: 'info', title: 'Restart Command Sent', message: 'Awaiting gateway acknowledgement.' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Restart Failed', message: err.message }),
  });

  const selectProtocol = (proto: string) => {
    setForm((prev) => ({
      ...prev,
      enabledProtocols: buildEnabledProtocolsList(proto, prev.enableOnboardIo),
    }));
  };

  const clusters = clustersData?.items || [];

  const columns: DataTableColumn<any>[] = [
    {
      key: 'name',
      header: 'Cluster',
      sortable: true,
      render: (c) => (
        <div style={{ minWidth: 155 }}>
          <Link
            to={`/clusters/${c.gatewayUuid}/settings`}
            className="fw-semibold text-decoration-none d-inline-block"
            style={{ color: 'var(--sochiot-navy)', fontSize: 13 }}
          >
            {c.name}
          </Link>
          <div className="d-flex flex-wrap align-items-center gap-1 mt-1">
            <code style={{ fontSize: 10.5 }} title="Hardware ID">{c.hwId}</code>
            <code style={{ fontSize: 10.5 }} title={`Gateway UUID: ${c.gatewayUuid}`}>
              {c.gatewayUuid.slice(0, 8)}...
            </code>
          </div>
        </div>
      ),
    },
    {
      key: 'location',
      header: 'Model & Site',
      sortable: true,
      sortValue: (c) => c.location?.name || '',
      render: (c) => (
        <div style={{ minWidth: 145, maxWidth: 195 }}>
          <div>
            <code style={{ fontSize: 10.5 }}>{c.hardwareModel?.modelCode}</code>
          </div>
          <div className="d-flex align-items-start gap-1 mt-1 text-secondary" style={{ fontSize: 11.5, lineHeight: 1.3 }}>
            <MapPin size={12} color="#64748B" className="mt-1 flex-shrink-0" />
            <span className="text-dark fw-medium">{c.location?.name || '—'}</span>
          </div>
        </div>
      ),
    },
    {
      key: 'networkMode',
      header: 'Network',
      render: (c) => {
        const mode = c.networkMode || 'ETHERNET';
        const isWifiRevealed = Boolean(revealedWifiMap[c.gatewayUuid]);

        if (mode === 'WIFI') {
          return (
            <div className="d-flex flex-column gap-1" style={{ minWidth: 145 }}>
              <div>
                <span
                  className="badge rounded-pill d-inline-flex align-items-center gap-1 fw-semibold"
                  style={{ fontSize: 10.5, backgroundColor: '#F0F9FF', color: '#0369A1', border: '1px solid #BAE6FD' }}
                >
                  <Wifi size={10.5} />
                  <span>WIFI</span>
                </span>
              </div>
              <div style={{ fontSize: 11.5 }}>
                <span className="text-secondary">SSID: </span>
                <span className="fw-semibold text-dark">{c.wifiSsid || 'Not set'}</span>
              </div>
              <div className="d-flex align-items-center gap-1" style={{ fontSize: 11.5 }}>
                <span className="text-secondary">Pass: </span>
                {c.wifiPassword ? (
                  <>
                    <code style={{ fontSize: 10.5 }}>
                      {isWifiRevealed ? c.wifiPassword : '••••••••'}
                    </code>
                    <button
                      type="button"
                      className="btn btn-link btn-sm p-0 ms-1 text-secondary"
                      style={{ lineHeight: 1 }}
                      title={isWifiRevealed ? 'Hide WiFi password' : 'Show WiFi password'}
                      aria-label={isWifiRevealed ? 'Hide WiFi password' : 'Show WiFi password'}
                      onClick={() =>
                        setRevealedWifiMap((prev) => ({
                          ...prev,
                          [c.gatewayUuid]: !prev[c.gatewayUuid],
                        }))
                      }
                    >
                      {isWifiRevealed ? <EyeOff size={12.5} /> : <Eye size={12.5} />}
                    </button>
                  </>
                ) : (
                  <span className="text-muted">
                    {c.hasWifiPassword ? 'Configured' : 'Not set'}
                  </span>
                )}
              </div>
            </div>
          );
        }

        if (mode === '4G_LTE') {
          return (
            <div className="d-flex flex-column gap-1">
              <div>
                <span
                  className="badge rounded-pill d-inline-flex align-items-center gap-1 fw-semibold"
                  style={{ fontSize: 10.5, backgroundColor: '#FFFBEB', color: '#B45309', border: '1px solid #FDE68A' }}
                >
                  <Signal size={10.5} />
                  <span>4G LTE</span>
                </span>
              </div>
              <div style={{ fontSize: 11.5 }}>
                <span className="text-secondary">APN: </span>
                <code style={{ fontSize: 10.5 }}>{c.cellularApn || 'Not set'}</code>
              </div>
            </div>
          );
        }

        return (
          <div className="d-flex flex-column gap-1">
            <div>
              <span
                className="badge rounded-pill d-inline-flex align-items-center gap-1 fw-semibold"
                style={{ fontSize: 10.5, backgroundColor: '#F8FAFC', color: '#334155', border: '1px solid #CBD5E1' }}
              >
                <Cable size={10.5} color="#069FF0" />
                <span>ETHERNET</span>
              </span>
            </div>
            <span className="text-secondary" style={{ fontSize: 11.5 }}>
              Wired LAN
            </span>
          </div>
        );
      },
    },
    {
      key: 'enabledProtocols',
      header: 'Protocols',
      render: (c) => (
        <div className="d-flex flex-column align-items-start gap-1">
          {(c.enabledProtocols || []).map((p: string) => (
            <span
              key={p}
              className="badge fw-medium"
              style={{
                fontSize: 10,
                backgroundColor: '#F8FAFC',
                color: '#1E293B',
                border: '1px solid #E2E8F0',
                borderRadius: 6,
                padding: '3px 7px',
              }}
            >
              {p}
            </span>
          ))}
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (c) => (
        <div>
          <StatusBadge status={c.status} />
          <div className="tabular-nums text-secondary mt-1" style={{ fontSize: 11, lineHeight: 1.25 }}>
            {c.lastSeenAt ? new Date(c.lastSeenAt).toLocaleString() : 'Never'}
          </div>
        </div>
      ),
    },
    {
      key: 'configSync',
      header: 'Sync State',
      render: (c) => (
        <div className="d-flex flex-column align-items-start gap-1">
          <SyncStatusIndicator
            label="Cfg"
            inSync={!c.resyncRequired && c.appliedSettingsVersion >= c.settingsVersion}
            version={c.settingsVersion}
          />
          <SyncStatusIndicator
            label="Pin"
            inSync={!c.pinmapResyncRequired && c.appliedPinMapVersion >= c.pinMapVersion}
            version={c.pinMapVersion}
          />
        </div>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (c) => (
        <div className="d-flex align-items-center gap-1">
          <Link to={`/clusters/${c.gatewayUuid}/settings`} className="btn btn-sm btn-sochiot-primary">
            <span>Open</span>
            <ArrowUpRight size={13} />
          </Link>
          <button
            type="button"
            className="btn btn-sm btn-sochiot-outline sochiot-icon-btn"
            title="Force Resync"
            aria-label={`Force Resync ${c.name}`}
            onClick={() => resyncMutation.mutate(c.gatewayUuid)}
          >
            <RefreshCw size={14} />
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger sochiot-icon-btn"
            title="Restart Gateway"
            aria-label={`Restart ${c.name}`}
            onClick={() => setRestartCluster(c)}
          >
            <Power size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Cluster Management"
        subtitle="Manage physical ESP32 CDI gateways and Virtual Local Server protocol collectors"
        breadcrumbs={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Clusters' }]}
        actions={
          <button
            type="button"
            className="btn btn-sm btn-sochiot-primary"
            onClick={() => {
              setCreateError(null);
              setShowCreate(true);
            }}
          >
            <Plus size={15} />
            <span>New Cluster</span>
          </button>
        }
      />

      <div className="sochiot-card">
        <DataTable
          data={clusters}
          columns={columns}
          loading={isLoading}
          error={(error as Error)?.message}
          onRetry={() => refetch()}
          searchPlaceholder="Search cluster name, HW ID, UUID..."
        />
      </div>

      {/* New Cluster Drawer / Wizard */}
      <ConfigurationDrawer
        open={showCreate}
        title="Onboard New Cluster (CDI / Virtual Local Server)"
        subtitle="Creates gatewayUuid v4, binds Hardware Model pinout, and initializes active protocol stacks"
        onClose={() => setShowCreate(false)}
        footer={
          <>
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setShowCreate(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary"
              disabled={createMutation.isPending}
              onClick={() => createMutation.mutate()}
            >
              {createMutation.isPending ? 'Creating...' : 'Create Cluster'}
            </button>
          </>
        }
      >
        {createError && (
          <div className="alert alert-danger py-2 px-3 mb-3" style={{ fontSize: 12.5 }}>
            {createError}
          </div>
        )}
        <div className="mb-3">
          <h6 className="fw-bold mb-2">A. Identity & Hierarchy</h6>
          <div className="mb-2">
            <label className="form-label fw-medium">Cluster Name *</label>
            <input
              className="form-control"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., MN309-Chiller-Plant"
            />
          </div>
          <div className="mb-2">
            <label className="form-label fw-medium">Hardware ID (12-char signature) *</label>
            <input
              className="form-control font-monospace"
              value={form.hwId}
              onChange={(e) => setForm({ ...form, hwId: e.target.value })}
              placeholder="20e7c8e7df3c"
            />
          </div>
          <div className="mb-2">
            <label className="form-label fw-medium">Hardware Model / PCB Revision *</label>
            <div className="d-flex gap-2">
              <select
                className="form-select"
                value={form.hardwareModelId}
                onChange={(e) => setForm({ ...form, hardwareModelId: e.target.value })}
              >
                <option value="">Select Hardware Model...</option>
                {hwModels.map((m: any) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.modelCode})
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="btn btn-sm btn-sochiot-outline text-nowrap"
                disabled={!form.hardwareModelId}
                onClick={() => setPreviewModelId(form.hardwareModelId)}
              >
                Preview Pin Map
              </button>
            </div>
          </div>
          <div className="mb-2">
            <label className="form-label fw-medium">Cluster Template</label>
            <select
              className="form-select"
              value={form.clusterTemplate}
              onChange={(e) =>
                setForm({ ...form, clusterTemplate: e.target.value as ClusterTemplate })
              }
            >
              {CLUSTER_TEMPLATE_OPTIONS.map((tplKey) => {
                const tpl = CLUSTER_TEMPLATES[tplKey];
                return (
                  <option key={tplKey} value={tplKey}>
                    {tpl.name} (v{tpl.version} · {tpl.networkFieldVOS.length} fields)
                  </option>
                );
              })}
            </select>
          </div>
          <div className="mb-2">
            <label className="form-label fw-medium">Location *</label>
            <select
              className="form-select"
              value={form.locationId}
              onChange={(e) => setForm({ ...form, locationId: e.target.value })}
            >
              <option value="">Select Location...</option>
              {locations.map((l: any) => (
                <option key={l.id} value={l.id}>{l.name} ({l.code})</option>
              ))}
            </select>
          </div>
          <div className="form-check form-switch mt-2">
            <input
              className="form-check-input"
              type="checkbox"
              id="virtualSwitch"
              checked={form.isVirtualLocalServer}
              onChange={(e) => setForm({ ...form, isVirtualLocalServer: e.target.checked })}
            />
            <label className="form-check-label" htmlFor="virtualSwitch">
              Virtual / Local On-Premise Server Cluster (LAN-only BMS without physical ESP32)
            </label>
          </div>
        </div>

        <hr />
        <div className="mb-3">
          <h6 className="fw-bold mb-2">B. Hardware & Network</h6>
          <div className="btn-group btn-group-sm mb-2 w-100">
            {['ETHERNET', 'WIFI', '4G_LTE'].map((mode) => (
              <button
                key={mode}
                type="button"
                className={`btn ${form.networkMode === mode ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
                onClick={() => setForm({ ...form, networkMode: mode })}
              >
                {mode}
              </button>
            ))}
          </div>

          {form.networkMode === 'WIFI' && (
            <div className="row g-2">
              <div className="col-6">
                <label className="form-label">WiFi SSID</label>
                <input
                  className="form-control"
                  value={form.wifiSsid}
                  onChange={(e) => setForm({ ...form, wifiSsid: e.target.value })}
                />
              </div>
              <div className="col-6">
                <label className="form-label">WiFi Password</label>
                <div className="input-group input-group-sm">
                  <input
                    type={showWifiPwd ? 'text' : 'password'}
                    className="form-control"
                    value={form.wifiPassword}
                    onChange={(e) => setForm({ ...form, wifiPassword: e.target.value })}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setShowWifiPwd((v) => !v)}
                  >
                    <i className={`bi ${showWifiPwd ? 'bi-eye-slash' : 'bi-eye'}`} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {form.networkMode === '4G_LTE' && (
            <div>
              <label className="form-label">Cellular APN</label>
              <input
                className="form-control"
                value={form.cellularApn}
                onChange={(e) => setForm({ ...form, cellularApn: e.target.value })}
                placeholder="airteliot.com"
              />
            </div>
          )}
        </div>

        <hr />
        <div className="mb-3">
          <h6 className="fw-bold mb-2">C. Enabled Communication Protocols</h6>
          <select
            className="form-select"
            value={getSelectedCommsProtocol(form.enabledProtocols)}
            onChange={(e) => selectProtocol(e.target.value)}
          >
            {CLUSTER_PROTOCOL_DROPDOWN_OPTIONS.map((opt) => (
              <option key={opt.key} value={opt.key}>
                {opt.label}
              </option>
            ))}
          </select>
          <div className="form-text" style={{ fontSize: 12 }}>
            Only the selected protocol will be open in the Cluster&apos;s Communications tab.
          </div>
        </div>

        <hr />
        <div className="row g-2 mb-3">
          <div className="col-4">
            <label className="form-label">Max Sub-Devices</label>
            <input
              type="number"
              className="form-control"
              value={form.maxSubDevices}
              onChange={(e) => setForm({ ...form, maxSubDevices: Number(e.target.value) })}
            />
          </div>
          <div className="col-4">
            <label className="form-label">Save Interval (s)</label>
            <input
              type="number"
              className="form-control"
              value={form.mqttSaveIntervalSec}
              onChange={(e) => setForm({ ...form, mqttSaveIntervalSec: Number(e.target.value) })}
            />
          </div>
          <div className="col-4">
            <label className="form-label">Health Interval (s)</label>
            <input
              type="number"
              className="form-control"
              value={form.healthReportIntervalSec}
              onChange={(e) => setForm({ ...form, healthReportIntervalSec: Number(e.target.value) })}
            />
          </div>
        </div>

        <div className="d-flex flex-wrap gap-3 mb-3">
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              checked={form.enableOnboardIo}
              onChange={(e) => setForm({ ...form, enableOnboardIo: e.target.checked })}
            />
            <label className="form-check-label">Enable On-Board I/O</label>
          </div>
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              checked={form.enableLocalRuleEngine}
              onChange={(e) => setForm({ ...form, enableLocalRuleEngine: e.target.checked })}
            />
            <label className="form-check-label">Enable Local Rule Engine</label>
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Scheduled Daily Restart (HH:MM)</label>
          <input
            type="time"
            className="form-control"
            value={form.scheduledRestartTime}
            onChange={(e) => setForm({ ...form, scheduledRestartTime: e.target.value })}
          />
        </div>

        <div>
          <button
            type="button"
            className="btn btn-sm btn-link px-0 text-decoration-none"
            onClick={() => setShowTopics((v) => !v)}
          >
            <i className={`bi bi-chevron-${showTopics ? 'down' : 'right'} me-1`} />
            MQTT Topic Overrides (Advanced)
          </button>
          {showTopics && (
            <div className="sochiot-mqtt-panel mt-2">
              <div className="mb-3">
                <MqttCredentialSelect
                  lockedDefault
                  value={DEFAULT_MQTT_PROFILE_ID}
                />
              </div>
              <div className="pt-2 border-top">
                <MqttTopicFields
                  colClass="col-12"
                  value={form.customTopics}
                  onChange={(customTopics) => setForm({ ...form, customTopics })}
                  statusValue={form.topicStatus}
                  onStatusChange={(topicStatus) => setForm({ ...form, topicStatus })}
                />
              </div>
              <ThirdPartyMqttSection
                topicColClass="col-12"
                entries={form.thirdPartyMqttConfigs}
                disabledProfileIds={collectUsedMqttProfileIds({
                  primaryProfileId: form.mqttProfileId,
                  clusters,
                })}
                onChange={(thirdPartyMqttConfigs) => setForm({ ...form, thirdPartyMqttConfigs })}
              />
            </div>
          )}
        </div>
      </ConfigurationDrawer>

      {/* Pin Map Preview Modal for New Cluster Wizard */}
      <ConfigurationDrawer
        open={Boolean(previewModelId)}
        title="Pin Map Preview"
        subtitle={previewModel ? `${previewModel.name} (${previewModel.modelCode})` : 'Loading...'}
        onClose={() => setPreviewModelId(null)}
      >
        {previewModel?.pinMappings && <PinMapPreview pins={previewModel.pinMappings} />}
      </ConfigurationDrawer>

      <ConfirmationModal
        open={Boolean(restartCluster)}
        title="Restart Gateway Cluster"
        message={`Send immediate RESTART command to "${restartCluster?.name}" (${restartCluster?.hwId})? Active Modbus/BACnet polling will pause briefly during reboot.`}
        confirmLabel="Restart Gateway"
        danger
        loading={restartMutation.isPending}
        onConfirm={() => restartMutation.mutate(restartCluster.gatewayUuid)}
        onCancel={() => setRestartCluster(null)}
      />
    </div>
  );
}
