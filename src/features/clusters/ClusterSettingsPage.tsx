import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import type { ClusterRecord, HardwareModelSummary, LocationSummary, SubDeviceRecord } from '@/types/domain';
import { DEFAULT_MQTT_PROFILE_ID, DEFAULT_MQTT_TOPICS, DEFAULT_MQTT_TOPIC_STATUS, useUiStore } from '@/stores/uiStore';
import { ClusterWorkspaceShell } from '@/components/cluster/ClusterWorkspaceShell';
import {
  MqttCredentialSelect,
  MqttTopicFields,
  ThirdPartyMqttEntry,
  ThirdPartyMqttSection,
  collectUsedMqttProfileIds,
  normalizeTopicStatus,
  resolveMqttProfilePayload,
} from '@/features/mqtt/MqttConfigFields';
import {
  CLUSTER_PROTOCOL_DROPDOWN_OPTIONS,
  ConfirmationModal,
  FormSection,
  SyncStatusIndicator,
  buildEnabledProtocolsList,
  getSelectedCommsProtocol,
} from '@/components/common/Primitives';

export default function ClusterSettingsPage() {
  const { uuid = '' } = useParams<{ uuid: string }>();
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);
  const openPinMapDrawer = useUiStore((s) => s.openPinMapDrawer);
  const mqttProfiles = useUiStore((s) => s.mqttProfiles);

  const [form, setForm] = useState<any>(null);
  const [showPwd, setShowPwd] = useState(false);
  const [showTopics, setShowTopics] = useState(false);
  const [showRestartConfirm, setShowRestartConfirm] = useState(false);
  const [hwChangeWarning, setHwChangeWarning] = useState<string | null>(null);

  const { data: cluster } = useQuery<ClusterRecord>({
    queryKey: ['cluster', uuid],
    queryFn: () => apiFetch<ClusterRecord>(`/clusters/${uuid}`),
  });
  const { data: hwModels = [] } = useQuery<HardwareModelSummary[]>({
    queryKey: ['hardware-models'],
    queryFn: () => apiFetch<HardwareModelSummary[]>('/hardware-models'),
  });
  const { data: locations = [] } = useQuery<LocationSummary[]>({
    queryKey: ['locations'],
    queryFn: () => apiFetch<LocationSummary[]>('/locations'),
  });
  const { data: allClustersData } = useQuery<{ items: ClusterRecord[] }>({
    queryKey: ['clusters'],
    queryFn: () => apiFetch<{ items: ClusterRecord[] }>('/clusters?pageSize=200'),
  });
  const { data: clusterDevices = [] } = useQuery<SubDeviceRecord[]>({
    queryKey: ['cluster-devices', uuid],
    queryFn: () => apiFetch<SubDeviceRecord[]>(`/clusters/${uuid}/devices`),
    enabled: Boolean(uuid),
  });
  const allClusters = allClustersData?.items || [];

  useEffect(() => {
    if (cluster) {
      const storedTopics = cluster.customTopicsJson || {};
      setForm({
        name: cluster.name,
        hardwareModelId: cluster.hardwareModelId,
        locationId: cluster.locationId,
        networkMode: cluster.networkMode,
        wifiSsid: cluster.wifiSsid || '',
        wifiPassword: '',
        cellularApn: cluster.cellularApn || '',
        ethernetStaticIp: cluster.ethernetStaticIp || '',
        enabledProtocols: cluster.enabledProtocols || [],
        maxSubDevices: cluster.maxSubDevices,
        mqttSaveIntervalSec: cluster.mqttSaveIntervalSec,
        healthReportIntervalSec: cluster.healthReportIntervalSec,
        enableOnboardIo: cluster.enableOnboardIo,
        enableLocalRuleEngine: cluster.enableLocalRuleEngine,
        ioPollIntervalMs: cluster.ioPollIntervalMs ?? 1000,
        scheduledRestartTime: cluster.scheduledRestartTime || '',
        mqttProfileId: DEFAULT_MQTT_PROFILE_ID,
        customTopics: {
          event: storedTopics.event || DEFAULT_MQTT_TOPICS.event,
          bulk: storedTopics.bulk || DEFAULT_MQTT_TOPICS.bulk,
          health: storedTopics.health || DEFAULT_MQTT_TOPICS.health,
          status: storedTopics.status || DEFAULT_MQTT_TOPICS.status,
        },
        topicStatus: normalizeTopicStatus(storedTopics.topicStatus),
        thirdPartyMqttConfigs: Array.isArray(storedTopics.thirdPartyMqttConfigs)
          ? storedTopics.thirdPartyMqttConfigs.map((item: any, idx: number) => ({
            id: String(item?.id || `tp-mqtt-${idx}`),
            mqttProfileId:
              item?.mqttProfileId && item.mqttProfileId !== DEFAULT_MQTT_PROFILE_ID
                ? String(item.mqttProfileId)
                : '',
            topics: {
              event: item?.topics?.event || item?.event || DEFAULT_MQTT_TOPICS.event,
              bulk: item?.topics?.bulk || item?.bulk || DEFAULT_MQTT_TOPICS.bulk,
              health: item?.topics?.health || item?.health || DEFAULT_MQTT_TOPICS.health,
              status: item?.topics?.status || item?.status || DEFAULT_MQTT_TOPICS.status,
            },
            topicStatus: normalizeTopicStatus(item?.topicStatus),
          }))
          : ([] as ThirdPartyMqttEntry[]),
      });
    }
  }, [cluster]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const trimmedStaticIp = String(form.ethernetStaticIp || '').trim();
      if (form.networkMode === 'ETHERNET' && trimmedStaticIp) {
        const ipv4Re =
          /^((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/;
        if (!ipv4Re.test(trimmedStaticIp)) {
          throw new Error(
            'Invalid Static IPv4 address (e.g. 192.168.1.50). Leave blank for Dynamic DHCP.'
          );
        }
      }
      const primaryMeta = resolveMqttProfilePayload(DEFAULT_MQTT_PROFILE_ID, mqttProfiles);
      const thirdPartyPayload = (form.thirdPartyMqttConfigs || []).map((entry: ThirdPartyMqttEntry) => ({
        id: entry.id,
        ...resolveMqttProfilePayload(entry.mqttProfileId, mqttProfiles),
        topics: entry.topics,
        topicStatus: entry.topicStatus,
      }));
      return apiFetch(`/clusters/${uuid}`, {
        method: 'PATCH',
        body: JSON.stringify({
          ...form,
          ethernetStaticIp:
            form.networkMode === 'ETHERNET' && trimmedStaticIp ? trimmedStaticIp : null,
          customTopics: {
            ...form.customTopics,
            topicStatus: form.topicStatus,
            ...primaryMeta,
            thirdPartyMqttConfigs: thirdPartyPayload,
          },
          wifiPassword: form.wifiPassword || undefined,
          scheduledRestartTime: form.scheduledRestartTime || null,
          approve: cluster?.status === 'PENDING_APPROVAL',
        }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cluster', uuid] });
      queryClient.invalidateQueries({ queryKey: ['clusters'] });
      addToast({ type: 'success', title: 'Cluster Settings Saved', message: 'Marked cluster for configuration resync.' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Save Failed', message: err.message }),
  });

  const markResyncMutation = useMutation({
    mutationFn: () =>
      apiFetch(`/clusters/${uuid}/resync`, {
        method: 'POST',
        body: JSON.stringify({ pushNow: false, markOnly: true }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cluster', uuid] });
      addToast({ type: 'info', title: 'Marked for Full Resync' });
    },
  });

  const restartMutation = useMutation({
    mutationFn: () => apiFetch(`/clusters/${uuid}/restart`, { method: 'POST' }),
    onSuccess: () => {
      setShowRestartConfirm(false);
      addToast({ type: 'info', title: 'Restart Dispatched' });
    },
  });

  const protocolMutation = useMutation({
    mutationFn: (enabledProtocols: string[]) =>
      apiFetch(`/clusters/${uuid}`, {
        method: 'PATCH',
        body: JSON.stringify({ enabledProtocols }),
      }),
    onSuccess: (_res, enabledProtocols) => {
      queryClient.invalidateQueries({ queryKey: ['cluster', uuid] });
      queryClient.invalidateQueries({ queryKey: ['clusters'] });
      const activeOpt = CLUSTER_PROTOCOL_DROPDOWN_OPTIONS.find(
        (o) => o.key === getSelectedCommsProtocol(enabledProtocols)
      );
      addToast({
        type: 'success',
        title: 'Communication Protocol Updated',
        message: `${activeOpt?.label || 'Protocol'} is now active in Communications.`,
      });
    },
    onError: (err: any) =>
      addToast({ type: 'error', title: 'Protocol Update Failed', message: err.message }),
  });

  const handleProtocolSelect = (nextProtocol: string) => {
    setForm((prev: any) => {
      const nextProtocols = buildEnabledProtocolsList(nextProtocol, Boolean(prev.enableOnboardIo));
      if (cluster?.status !== 'PENDING_APPROVAL') {
        protocolMutation.mutate(nextProtocols);
      }
      return { ...prev, enabledProtocols: nextProtocols };
    });
  };

  if (!form || !cluster) return <ClusterWorkspaceShell uuid={uuid}><div /></ClusterWorkspaceShell>;

  return (
    <ClusterWorkspaceShell uuid={uuid}>
      <FormSection title="A. Identity & Hardware Model Binding">
        <div className="row g-3">
          <div className="col-md-4">
            <label className="form-label fw-medium">Cluster Name</label>
            <input
              className="form-control"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="col-md-4">
            <label className="form-label fw-medium">Hardware ID (hwId)</label>
            <input className="form-control font-monospace bg-light" value={cluster.hwId} readOnly />
          </div>
          <div className="col-md-4">
            <label className="form-label fw-medium">Gateway UUID (Parent UID)</label>
            <input className="form-control font-monospace bg-light" value={cluster.gatewayUuid} readOnly />
          </div>

          <div className="col-md-6">
            <label className="form-label fw-medium">Hardware Model / PCB Revision</label>
            <div className="d-flex gap-2">
              <select
                className="form-select"
                value={form.hardwareModelId}
                onChange={(e) => {
                  if (e.target.value !== cluster.hardwareModelId) {
                    setHwChangeWarning(e.target.value);
                  } else {
                    setForm({ ...form, hardwareModelId: e.target.value });
                  }
                }}
              >
                {hwModels.map((m: any) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.modelCode})
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="btn btn-sm btn-sochiot-outline text-nowrap"
                onClick={() => openPinMapDrawer(uuid)}
              >
                Preview Pin Map
              </button>
            </div>
          </div>

          <div className="col-md-6">
            <label className="form-label fw-medium">Location</label>
            <select
              className="form-select"
              value={form.locationId}
              onChange={(e) => setForm({ ...form, locationId: e.target.value })}
            >
              {locations.map((l: any) => (
                <option key={l.id} value={l.id}>{l.name} ({l.code})</option>
              ))}
            </select>
          </div>
        </div>
      </FormSection>

      <FormSection title="B. Hardware, Network & Enabled Communication Protocols">
        <div className="row g-3 mb-3">
          <div className="col-md-4">
            <label className="form-label fw-medium">Network Mode</label>
            <select
              className="form-select"
              value={form.networkMode}
              onChange={(e) => setForm({ ...form, networkMode: e.target.value })}
            >
              <option value="ETHERNET">ETHERNET</option>
              <option value="WIFI">WIFI</option>
              <option value="4G_LTE">4G_LTE</option>
            </select>
          </div>
          {form.networkMode === 'ETHERNET' && (
            <div className="col-md-5">
              <label className="form-label fw-medium">Static IP Address (Optional)</label>
              <input
                className="form-control font-monospace"
                value={form.ethernetStaticIp || ''}
                onChange={(e) => setForm({ ...form, ethernetStaticIp: e.target.value })}
                placeholder="e.g. 192.168.1.50 (blank = Dynamic DHCP)"
              />
              <div className="form-text">
                Leave empty for Dynamic IP (DHCP), or enter a static IPv4 to assign a fixed IP.
              </div>
            </div>
          )}
          {form.networkMode === 'WIFI' && (
            <>
              <div className="col-md-4">
                <label className="form-label fw-medium">WiFi SSID</label>
                <input
                  className="form-control"
                  value={form.wifiSsid}
                  onChange={(e) => setForm({ ...form, wifiSsid: e.target.value })}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label fw-medium">WiFi Password (leave blank to keep)</label>
                <div className="input-group">
                  <input
                    type={showPwd ? 'text' : 'password'}
                    className="form-control"
                    value={form.wifiPassword}
                    onChange={(e) => setForm({ ...form, wifiPassword: e.target.value })}
                  />
                  <button type="button" className="btn btn-outline-secondary" onClick={() => setShowPwd(!showPwd)}>
                    <i className={`bi ${showPwd ? 'bi-eye-slash' : 'bi-eye'}`} />
                  </button>
                </div>
              </div>
            </>
          )}
          {form.networkMode === '4G_LTE' && (
            <div className="col-md-4">
              <label className="form-label fw-medium">Cellular APN</label>
              <input
                className="form-control"
                value={form.cellularApn}
                onChange={(e) => setForm({ ...form, cellularApn: e.target.value })}
                placeholder="airteliot.com"
              />
            </div>
          )}
        </div>

        <div className="row g-3 align-items-end">
          <div className="col-md-6">
            <label htmlFor="enabled-protocol-select" className="form-label fw-medium">
              Enabled Communication Protocols
            </label>
            <select
              id="enabled-protocol-select"
              className="form-select"
              value={getSelectedCommsProtocol(form.enabledProtocols)}
              disabled={protocolMutation.isPending}
              onChange={(e) => handleProtocolSelect(e.target.value)}
            >
              {CLUSTER_PROTOCOL_DROPDOWN_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.label}
                </option>
              ))}
            </select>
            <div className="form-text" style={{ fontSize: 12 }}>
              Only the protocol selected here will stay open in Communications; all others will be disabled.
            </div>
          </div>
          <div className="col-md-6 pb-md-4">
            {(() => {
              const selectedKey = getSelectedCommsProtocol(form.enabledProtocols);
              const selectedOpt = CLUSTER_PROTOCOL_DROPDOWN_OPTIONS.find((o) => o.key === selectedKey);
              if (!selectedOpt?.route) return null;
              return (
                <Link
                  to={`/clusters/${uuid}/comms/${selectedOpt.route}`}
                  className="btn btn-sm btn-sochiot-outline"
                >
                  <i className="bi bi-sliders me-1" />
                  Configure {selectedOpt.label.split(' (')[0]} →
                </Link>
              );
            })()}
          </div>
        </div>
      </FormSection>

      <FormSection title="C. Device Limits, Intervals, Features & MQTT Topics">
        <div className="row g-3 mb-3">
          <div className="col-6 col-md-3">
            <label className="form-label fw-medium">Max Sub-Devices</label>
            <input
              type="number"
              className="form-control"
              value={form.maxSubDevices}
              onChange={(e) => setForm({ ...form, maxSubDevices: Number(e.target.value) })}
            />
          </div>
          <div className="col-6 col-md-3">
            <label className="form-label fw-medium">MQTT Save Interval (s)</label>
            <input
              type="number"
              className="form-control"
              value={form.mqttSaveIntervalSec}
              onChange={(e) => setForm({ ...form, mqttSaveIntervalSec: Number(e.target.value) })}
            />
            <div className="d-flex flex-wrap gap-1 mt-1">
              {[5, 15, 30, 60, 300].map((sec) => (
                <button
                  key={sec}
                  type="button"
                  className="btn btn-xs btn-light border py-0 px-1"
                  style={{ fontSize: 11 }}
                  onClick={() => setForm({ ...form, mqttSaveIntervalSec: sec })}
                >
                  {sec}s
                </button>
              ))}
            </div>
          </div>
          <div className="col-6 col-md-3">
            <label className="form-label fw-medium">Health Report Interval (s)</label>
            <input
              type="number"
              className="form-control"
              value={form.healthReportIntervalSec}
              onChange={(e) => setForm({ ...form, healthReportIntervalSec: Number(e.target.value) })}
            />
          </div>
          <div className="col-6 col-md-3">
            <label className="form-label fw-medium">Scheduled Daily Restart</label>
            <input
              type="time"
              className="form-control"
              value={form.scheduledRestartTime}
              onChange={(e) => setForm({ ...form, scheduledRestartTime: e.target.value })}
            />
          </div>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-4 mb-3">
          <div className="form-check form-switch">
            <input
              className="form-check-input"
              type="checkbox"
              checked={form.enableOnboardIo}
              onChange={(e) => {
                const checked = e.target.checked;
                const currentProto = getSelectedCommsProtocol(form.enabledProtocols);
                setForm({
                  ...form,
                  enableOnboardIo: checked,
                  enabledProtocols: buildEnabledProtocolsList(currentProto, checked),
                });
              }}
            />
            <label className="form-check-label">Enable On-Board & Expander I/O</label>
          </div>
          {form.enableOnboardIo && (
            <div className="d-flex align-items-center gap-2">
              <label className="form-label mb-0 text-label-xs">IO Poll (ms)</label>
              <input
                type="number"
                min={100}
                max={60000}
                className="form-control form-control-sm"
                style={{ width: 100 }}
                value={form.ioPollIntervalMs ?? 1000}
                onChange={(e) => setForm({ ...form, ioPollIntervalMs: Number(e.target.value) })}
              />
            </div>
          )}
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
        {Array.isArray(cluster?.virtualDevices) && cluster.virtualDevices.length > 0 && (
          <div className="d-flex flex-wrap gap-2 mb-3">
            {cluster.virtualDevices.map((vd) => (
              <span
                key={vd.id}
                className={`badge ${vd.enabled ? 'bg-success-subtle text-success border border-success-subtle' : 'bg-secondary-subtle text-secondary border'}`}
              >
                {vd.name} · moduleId: {vd.moduleId} · slot {vd.legacyVirtualId} ({vd.enabled ? 'ACTIVE' : 'DISABLED'})
              </span>
            ))}
          </div>
        )}

        <button
          type="button"
          className="btn btn-sm btn-link px-0 text-decoration-none"
          onClick={() => setShowTopics(!showTopics)}
        >
          <i className={`bi bi-chevron-${showTopics ? 'down' : 'right'} me-1`} />
          MQTT Topic Configuration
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
                value={form.customTopics}
                onChange={(customTopics) => setForm({ ...form, customTopics })}
                statusValue={form.topicStatus || DEFAULT_MQTT_TOPIC_STATUS}
                onStatusChange={(topicStatus) => setForm({ ...form, topicStatus })}
              />
            </div>
            <ThirdPartyMqttSection
              entries={form.thirdPartyMqttConfigs || []}
              disabledProfileIds={collectUsedMqttProfileIds({
                primaryProfileId: form.mqttProfileId,
                existingDevices: clusterDevices,
                clusters: allClusters,
                excludeClusterUuid: uuid,
              })}
              onChange={(thirdPartyMqttConfigs) => setForm({ ...form, thirdPartyMqttConfigs })}
            />
          </div>
        )}
      </FormSection>

      <FormSection title="D. Synchronization & Gateway Actions">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div className="d-flex flex-wrap gap-2">
            <SyncStatusIndicator
              label="Config"
              inSync={!cluster.resyncRequired && cluster.appliedSettingsVersion >= cluster.settingsVersion}
              version={cluster.settingsVersion}
            />
            <SyncStatusIndicator
              label="Pin Map"
              inSync={!cluster.pinmapResyncRequired && cluster.appliedPinMapVersion >= cluster.pinMapVersion}
              version={cluster.pinMapVersion}
            />
          </div>

          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline"
              onClick={() => markResyncMutation.mutate()}
            >
              Mark for Full Resync
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-danger"
              onClick={() => setShowRestartConfirm(true)}
            >
              <i className="bi bi-power me-1" />
              Restart Device
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary"
              disabled={saveMutation.isPending}
              onClick={() => saveMutation.mutate()}
            >
              {saveMutation.isPending ? 'Saving...' : 'Save Settings'}
            </button>
          </div>
        </div>
      </FormSection>

      <ConfirmationModal
        open={Boolean(hwChangeWarning)}
        title="Confirm Hardware Model Change"
        message="Changing the Hardware Model replaces the gateway's entire GPIO/I2C/RS485/SPI pinout and forces a pin-map resync (msgType: hw_pinmap). Continue?"
        confirmLabel="Switch Hardware Model"
        danger
        onConfirm={() => {
          setForm({ ...form, hardwareModelId: hwChangeWarning });
          setHwChangeWarning(null);
        }}
        onCancel={() => setHwChangeWarning(null)}
      />

      <ConfirmationModal
        open={showRestartConfirm}
        title="Confirm Gateway Restart"
        message={`Restart "${cluster.name}" now?`}
        confirmLabel="Restart Now"
        danger
        loading={restartMutation.isPending}
        onConfirm={() => restartMutation.mutate()}
        onCancel={() => setShowRestartConfirm(false)}
      />
    </ClusterWorkspaceShell>
  );
}
