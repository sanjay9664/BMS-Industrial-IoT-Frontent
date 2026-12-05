'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import { useUiStore } from '@/stores/uiStore';
import { DataTable, DataTableColumn } from '@/components/ui/DataTable';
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
} from '@/components/ui/Primitives';

export default function ClustersPage() {
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);

  const [showCreate, setShowCreate] = useState(false);
  const [showWifiPwd, setShowWifiPwd] = useState(false);
  const [showTopics, setShowTopics] = useState(false);
  const [previewModelId, setPreviewModelId] = useState<string | null>(null);
  const [restartCluster, setRestartCluster] = useState<any | null>(null);
  const [revealedWifiMap, setRevealedWifiMap] = useState<Record<string, boolean>>({});

  const [form, setForm] = useState({
    name: '',
    hwId: '',
    hardwareModelId: '',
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
    customTopics: {
      event: 'event/logging',
      bulk: 'event/bulk',
      health: 'device/health',
      status: 'hardware/status',
    },
  });

  const { data: clustersData, isLoading, error, refetch } = useQuery({
    queryKey: ['clusters'],
    queryFn: () => apiFetch('/clusters?pageSize=100'),
  });

  const { data: hwModels = [] } = useQuery({
    queryKey: ['hardware-models'],
    queryFn: () => apiFetch('/hardware-models'),
  });

  const { data: locations = [] } = useQuery({
    queryKey: ['locations'],
    queryFn: () => apiFetch('/locations'),
  });

  const { data: previewModel } = useQuery({
    queryKey: ['hardware-model', previewModelId],
    queryFn: () => apiFetch(`/hardware-models/${previewModelId}`),
    enabled: Boolean(previewModelId),
  });

  const createMutation = useMutation({
    mutationFn: () =>
      apiFetch('/clusters', {
        method: 'POST',
        body: JSON.stringify({
          ...form,
          scheduledRestartTime: form.scheduledRestartTime || null,
        }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clusters'] });
      setShowCreate(false);
      addToast({ type: 'success', title: 'Cluster Created' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Create Failed', message: err.message }),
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
      header: 'Cluster Name',
      sortable: true,
      render: (c) => (
        <Link href={`/clusters/${c.gatewayUuid}/settings`} className="fw-semibold text-decoration-none" style={{ color: 'var(--sochiot-navy)' }}>
          {c.name}
        </Link>
      ),
    },
    { key: 'hwId', header: 'Hardware ID', render: (c) => <code>{c.hwId}</code> },
    {
      key: 'gatewayUuid',
      header: 'Gateway UUID',
      render: (c) => <code style={{ fontSize: 11 }}>{c.gatewayUuid.slice(0, 8)}...</code>,
    },
    { key: 'location', header: 'Location', render: (c) => c.location?.name || '—' },
    { key: 'hardwareModel', header: 'Hardware Model', render: (c) => <code>{c.hardwareModel?.modelCode}</code> },
    {
      key: 'networkMode',
      header: 'Network',
      render: (c) => {
        const mode = c.networkMode || 'ETHERNET';
        const isWifiRevealed = Boolean(revealedWifiMap[c.gatewayUuid]);

        if (mode === 'WIFI') {
          return (
            <div className="d-flex flex-column gap-1" style={{ minWidth: 165 }}>
              <div>
                <span className="badge bg-info-subtle text-info-emphasis border border-info-subtle" style={{ fontSize: 11 }}>
                  <i className="bi bi-wifi me-1" />
                  WIFI
                </span>
              </div>
              <div style={{ fontSize: 12 }}>
                <span className="text-secondary">SSID: </span>
                <span className="fw-semibold text-dark">{c.wifiSsid || 'Not set'}</span>
              </div>
              <div className="d-flex align-items-center gap-1" style={{ fontSize: 12 }}>
                <span className="text-secondary">Pass: </span>
                {c.wifiPassword ? (
                  <>
                    <code className="text-dark" style={{ fontSize: 11.5 }}>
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
                      <i className={`bi ${isWifiRevealed ? 'bi-eye-slash' : 'bi-eye'}`} style={{ fontSize: 13 }} />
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
            <div className="d-flex flex-column gap-1" style={{ minWidth: 145 }}>
              <div>
                <span className="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle" style={{ fontSize: 11 }}>
                  <i className="bi bi-reception-4 me-1" />
                  4G LTE
                </span>
              </div>
              <div style={{ fontSize: 12 }}>
                <span className="text-secondary">APN: </span>
                <code className="text-dark" style={{ fontSize: 11.5 }}>{c.cellularApn || 'Not set'}</code>
              </div>
            </div>
          );
        }

        return (
          <div className="d-flex flex-column gap-1">
            <div>
              <span className="badge bg-light text-dark border" style={{ fontSize: 11 }}>
                <i className="bi bi-ethernet me-1 text-primary" />
                ETHERNET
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
        <div className="d-flex flex-wrap gap-1">
          {(c.enabledProtocols || []).map((p: string) => (
            <span key={p} className="badge bg-light text-dark border" style={{ fontSize: 10.5 }}>
              {p}
            </span>
          ))}
        </div>
      ),
    },
    { key: 'status', header: 'Status', render: (c) => <StatusBadge status={c.status} /> },
    {
      key: 'configSync',
      header: 'Config Sync',
      render: (c) => (
        <SyncStatusIndicator
          label="Cfg"
          inSync={!c.resyncRequired && c.appliedSettingsVersion >= c.settingsVersion}
          version={c.settingsVersion}
        />
      ),
    },
    {
      key: 'pinMapSync',
      header: 'Pin Map Sync',
      render: (c) => (
        <SyncStatusIndicator
          label="Pin"
          inSync={!c.pinmapResyncRequired && c.appliedPinMapVersion >= c.pinMapVersion}
          version={c.pinMapVersion}
        />
      ),
    },
    {
      key: 'lastSeenAt',
      header: 'Last Seen',
      render: (c) => (c.lastSeenAt ? new Date(c.lastSeenAt).toLocaleString() : 'Never'),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (c) => (
        <div className="d-flex gap-1">
          <Link href={`/clusters/${c.gatewayUuid}/settings`} className="btn btn-sm btn-sochiot-primary">
            Open
          </Link>
          <button
            type="button"
            className="btn btn-sm btn-sochiot-outline"
            title="Force Resync"
            onClick={() => resyncMutation.mutate(c.gatewayUuid)}
          >
            <i className="bi bi-arrow-repeat" />
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            title="Restart Gateway"
            onClick={() => setRestartCluster(c)}
          >
            <i className="bi bi-power" />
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
        actions={
          <button type="button" className="btn btn-sm btn-sochiot-primary" onClick={() => setShowCreate(true)}>
            <i className="bi bi-plus-lg me-1" />
            New Cluster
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
            <div className="row g-2 mt-1">
              {(['event', 'bulk', 'health', 'status'] as const).map((k) => (
                <div key={k} className="col-6">
                  <label className="text-label-xs text-uppercase">{k} Topic</label>
                  <input
                    className="form-control form-control-sm font-monospace"
                    value={form.customTopics[k]}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        customTopics: { ...form.customTopics, [k]: e.target.value },
                      })
                    }
                  />
                </div>
              ))}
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
