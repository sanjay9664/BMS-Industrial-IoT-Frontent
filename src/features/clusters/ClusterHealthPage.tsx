import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import type { ClusterRecord, CommandAuditRecord } from '@/types/domain';
import { DEFAULT_MQTT_TOPICS, DEFAULT_MQTT_TOPIC_STATUS, useUiStore } from '@/stores/uiStore';
import { ClusterWorkspaceShell } from '@/components/cluster/ClusterWorkspaceShell';
import { MqttTopicFields, normalizeTopicStatus } from '@/features/mqtt/MqttConfigFields';
import {
  CommandHistoryTable,
  ConfigurationDrawer,
  ConfirmationModal,
  EmptyState,
  StatusBadge,
  TelemetryChart,
} from '@/components/common/Primitives';

export default function ClusterHealthPage() {
  const { uuid = '' } = useParams<{ uuid: string }>();
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);

  const [restartConfirm, setRestartConfirm] = useState(false);
  const [showRestartScheduleModal, setShowRestartScheduleModal] = useState(false);
  const [restartTimeInput, setRestartTimeInput] = useState('');
  const [showMqttTopicsDrawer, setShowMqttTopicsDrawer] = useState(false);
  const [topicForm, setTopicForm] = useState(DEFAULT_MQTT_TOPICS);
  const [topicStatusForm, setTopicStatusForm] = useState(DEFAULT_MQTT_TOPIC_STATUS);
  const [pendingCmdConfirm, setPendingCmdConfirm] = useState<any | null>(null);
  const [cmdValues, setCmdValues] = useState<Record<string, any>>({});

  const { data: cluster } = useQuery<ClusterRecord>({
    queryKey: ['cluster', uuid],
    queryFn: () => apiFetch<ClusterRecord>(`/clusters/${uuid}`),
  });

  const { data: healthBundle } = useQuery<any>({
    queryKey: ['cluster-health', uuid],
    queryFn: () => apiFetch<any>(`/clusters/${uuid}/health`),
    refetchInterval: 10000,
  });

  const { data: history = [] } = useQuery<Array<Record<string, unknown>>>({
    queryKey: ['cluster-health-history', uuid],
    queryFn: () => apiFetch<Array<Record<string, unknown>>>(`/clusters/${uuid}/health/history`),
  });

  const { data: commands = [] } = useQuery<CommandAuditRecord[]>({
    queryKey: ['commands', uuid],
    queryFn: () => apiFetch<CommandAuditRecord[]>(`/commands?clusterUuid=${uuid}`),
    refetchInterval: 5000,
  });

  const restartMutation = useMutation({
    mutationFn: () => apiFetch(`/clusters/${uuid}/restart`, { method: 'POST' }),
    onSuccess: () => {
      setRestartConfirm(false);
      queryClient.invalidateQueries({ queryKey: ['commands', uuid] });
      addToast({ type: 'info', title: 'Restart Dispatched', message: 'Status is SENT until gateway acknowledges.' });
    },
  });

  const bulkSyncMutation = useMutation({
    mutationFn: () => apiFetch(`/clusters/${uuid}/health/trigger-bulk-sync`, { method: 'POST' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['commands', uuid] });
      addToast({ type: 'info', title: 'SD Bulk Sync Triggered' });
    },
  });

  const resyncMutation = useMutation({
    mutationFn: () =>
      apiFetch(`/clusters/${uuid}/resync`, { method: 'POST', body: JSON.stringify({ pushNow: true }) }),
    onSuccess: () => addToast({ type: 'info', title: 'Pin Map & Module Resync Pushed' }),
  });

  const updateRestartTimeMutation = useMutation({
    mutationFn: (scheduledRestartTime: string | null) =>
      apiFetch(`/clusters/${uuid}`, {
        method: 'PATCH',
        body: JSON.stringify({ scheduledRestartTime }),
      }),
    onSuccess: () => {
      setShowRestartScheduleModal(false);
      queryClient.invalidateQueries({ queryKey: ['cluster', uuid] });
      queryClient.invalidateQueries({ queryKey: ['cluster-health', uuid] });
      addToast({ type: 'success', title: 'Scheduled Restart Time Updated' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Update Failed', message: err.message }),
  });

  const updateTopicsMutation = useMutation({
    mutationFn: () => {
      const existing = cluster?.customTopicsJson || {};
      return apiFetch(`/clusters/${uuid}`, {
        method: 'PATCH',
        body: JSON.stringify({
          customTopics: {
            ...existing,
            ...topicForm,
            topicStatus: topicStatusForm,
          },
        }),
      });
    },
    onSuccess: () => {
      setShowMqttTopicsDrawer(false);
      queryClient.invalidateQueries({ queryKey: ['cluster', uuid] });
      queryClient.invalidateQueries({ queryKey: ['cluster-health', uuid] });
      addToast({ type: 'success', title: 'MQTT Topics Updated & Marked for Resync' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'MQTT Topic Update Failed', message: err.message }),
  });

  const sendCommandMutation = useMutation({
    mutationFn: (payload: { deviceUuid: string; fieldName: string; registerOrKey: string; value: any; bacnetPriority?: number }) =>
      apiFetch(`/devices/${payload.deviceUuid}/commands`, {
        method: 'POST',
        body: JSON.stringify({
          action: 'WRITE_FIELD',
          ...payload,
        }),
      }),
    onSuccess: (cmd: any) => {
      setPendingCmdConfirm(null);
      queryClient.invalidateQueries({ queryKey: ['commands', uuid] });
      addToast({
        type: 'info',
        title: `Command ${cmd.status}`,
        message: `ID ${cmd.id.slice(0, 8)} awaiting device/ack`,
      });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Command Dispatch Failed', message: err.message }),
  });

  const h = healthBundle?.health;
  const dramLow = h && h.internalDramFreeKb > 0 && h.internalDramFreeKb < 35;

  return (
    <ClusterWorkspaceShell uuid={uuid}>
      {/* Remote Action Toolbar */}
      <div className="sochiot-card-compact mb-3 d-flex flex-wrap justify-content-between align-items-center gap-2">
        <span className="fw-semibold">Remote Gateway Actions</span>
        <div className="d-flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-sm btn-sochiot-outline"
            onClick={() => {
              setRestartTimeInput(cluster?.scheduledRestartTime || '');
              setShowRestartScheduleModal(true);
            }}
          >
            Update Scheduled Restart Time
          </button>
          <button
            type="button"
            className="btn btn-sm btn-sochiot-outline"
            onClick={() => {
              const stored = cluster?.customTopicsJson || {};
              setTopicForm({
                event: stored.event || DEFAULT_MQTT_TOPICS.event,
                bulk: stored.bulk || DEFAULT_MQTT_TOPICS.bulk,
                health: stored.health || DEFAULT_MQTT_TOPICS.health,
                status: stored.status || DEFAULT_MQTT_TOPICS.status,
              });
              setTopicStatusForm(normalizeTopicStatus(stored.topicStatus));
              setShowMqttTopicsDrawer(true);
            }}
          >
            Update MQTT Topics
          </button>
          <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => resyncMutation.mutate()}>
            Force Pin Map & Module Resync
          </button>
          <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => bulkSyncMutation.mutate()}>
            Trigger SD Bulk Sync
          </button>
          <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => setRestartConfirm(true)}>
            <i className="bi bi-power me-1" />
            Restart Gateway Now
          </button>
        </div>
      </div>

      {/* 4 Health Cards */}
      <div className="row g-3 mb-3">
        <div className="col-md-6 col-xl-3">
          <div className={`sochiot-card h-100 ${dramLow ? 'border-danger' : ''}`}>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h6 className="fw-bold mb-0">Memory</h6>
              {dramLow && <StatusBadge status="CRITICAL" label="DRAM < 35 KB" />}
            </div>
            <div className="d-flex flex-column gap-1" style={{ fontSize: 13 }}>
              <div className="d-flex justify-content-between"><span>Total Free RAM:</span><strong>{h?.totalFreeRamKb ?? 0} KB</strong></div>
              <div className="d-flex justify-content-between"><span>PSRAM Free:</span><strong>{h?.psramFreeKb ?? 0} KB</strong></div>
              <div className="d-flex justify-content-between">
                <span>Internal DRAM Free:</span>
                <strong className={dramLow ? 'text-danger' : ''}>{h?.internalDramFreeKb ?? 0} KB</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-xl-3">
          <div className="sochiot-card h-100">
            <h6 className="fw-bold mb-2">SD Storage</h6>
            <div className="d-flex flex-column gap-1" style={{ fontSize: 13 }}>
              <div className="d-flex justify-content-between">
                <span>SD Mounted:</span>
                <StatusBadge status={h?.sdCardMounted ? 'ONLINE' : 'OFFLINE'} label={h?.sdCardMounted ? 'MOUNTED' : 'MISSING'} />
              </div>
              <div className="d-flex justify-content-between"><span>Free Space:</span><strong>{h?.sdFreeSpaceMb ?? 0} MB ({h?.sdFreeSpacePct ?? 0}%)</strong></div>
              <div className="d-flex justify-content-between"><span>Pending Offline Events:</span><strong>{h?.pendingOfflineEvents ?? 0}</strong></div>
              <div className="d-flex justify-content-between"><span>/sdcard/events.db:</span><code>{h?.eventsDbStatus || 'UNKNOWN'}</code></div>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-xl-3">
          <div className="sochiot-card h-100">
            <h6 className="fw-bold mb-2">Power & Connectivity</h6>
            <div className="d-flex flex-column gap-1" style={{ fontSize: 13 }}>
              <div className="d-flex justify-content-between"><span>Battery:</span><strong>{h?.batteryVoltageMv ?? 0} mV ({h?.batteryPct ?? 0}%)</strong></div>
              <div className="d-flex justify-content-between"><span>Network Mode:</span><strong>{h?.networkMode || '—'}</strong></div>
              <div className="d-flex justify-content-between"><span>Signal RSSI:</span><strong>{h?.signalRssiDbm ?? 0} dBm</strong></div>
              <div className="d-flex justify-content-between"><span>IP / APN:</span><code>{h?.ipAddress || h?.apn || '—'}</code></div>
            </div>
          </div>
        </div>

        <div className="col-md-6 col-xl-3">
          <div className="sochiot-card h-100">
            <h6 className="fw-bold mb-2">Firmware & Hardware</h6>
            <div className="d-flex flex-column gap-1" style={{ fontSize: 13 }}>
              <div className="d-flex justify-content-between"><span>FW Version:</span><code>{h?.firmwareVersion || '—'}</code></div>
              <div className="d-flex justify-content-between"><span>Model / PinMap:</span><code>{h?.hardwareModelCode || '—'} v{h?.appliedPinMapVersion ?? 0}</code></div>
              <div className="d-flex justify-content-between"><span>I2C Detected:</span><code>{JSON.stringify(h?.i2cDetectedAddressesJson || [])}</code></div>
              <div className="d-flex justify-content-between"><span>Uptime / Restarts:</span><strong>{Math.floor((h?.uptimeSec ?? 0) / 3600)}h / #{h?.restartCounter ?? 0}</strong></div>
            </div>
          </div>
        </div>
      </div>

      {/* Live DRAM Trend & Live Command Panel */}
      <div className="row g-3 mb-3">
        <div className="col-12 col-lg-6">
          <div className="sochiot-card h-100">
            <h2 className="section-heading mb-3">Internal DRAM Free Trend (KB)</h2>
            <TelemetryChart
              data={history.map((pt: any) => ({
                time: new Date(pt.recordedAt).toLocaleTimeString(),
                dram: pt.internalDramFreeKb,
              }))}
              xKey="time"
              yKey="dram"
              label="Internal DRAM (KB)"
            />
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="sochiot-card h-100">
            <h2 className="section-heading mb-3">Live Command Controls</h2>
            {!healthBundle?.commandControls?.length ? (
              <EmptyState title="No Writable Command Fields" message="Mark fields with isCommand = true in Device Templates to render controls here." />
            ) : (
              <div className="d-flex flex-column gap-2">
                {healthBundle.commandControls.map((ctrl: any) => {
                  const key = `${ctrl.deviceUuid}:${ctrl.fieldName}`;
                  const opts = ctrl.commandOptions || { inputType: 'TOGGLE' };
                  const val = cmdValues[key] ?? (opts.inputType === 'TOGGLE' ? 1 : opts.min ?? 0);

                  const dispatch = (
                    v: any,
                    extra?: { commandMode?: string; commandAction?: string; commandText?: string }
                  ) => {
                    const req = {
                      deviceUuid: ctrl.deviceUuid,
                      fieldName: ctrl.fieldName,
                      registerOrKey: ctrl.registerOrKey,
                      value: v,
                      commandMode: extra?.commandMode,
                      commandAction: extra?.commandAction,
                      commandText: extra?.commandText,
                      bacnetPriority: opts.bacnetPriority,
                    };
                    if (opts.requireConfirmation) {
                      setPendingCmdConfirm({
                        ...req,
                        label: `${ctrl.deviceName} → ${ctrl.displayName} (${extra?.commandAction ? `${extra.commandAction}${extra.commandText ? ` [${extra.commandText}]` : ''}: ` : ''}${v})`,
                      });
                    } else {
                      sendCommandMutation.mutate(req);
                    }
                  };

                  const configuredProfileRows = (opts.commandProfiles || []).flatMap((blk: any, bIdx: number) =>
                    (blk.rows || [])
                      .filter(
                        (r: any) =>
                          String(r?.value ?? '').trim() !== '' ||
                          String(r?.commandText ?? '').trim() !== ''
                      )
                      .map((r: any) => ({ ...r, blockIndex: bIdx + 1, kind: blk.kind }))
                  );

                  return (
                    <div key={key} className="border rounded-3 p-2 d-flex flex-wrap justify-content-between align-items-center gap-2">
                      <div>
                        <div className="fw-semibold" style={{ fontSize: 13 }}>{ctrl.displayName}</div>
                        <div className="text-label-xs">{ctrl.deviceName} · <code>{ctrl.registerOrKey}</code></div>
                      </div>
                      <div className="d-flex align-items-center gap-2">
                        {opts.inputType === 'TOGGLE' && (
                          <>
                            <button type="button" className="btn btn-sm btn-sochiot-primary" onClick={() => dispatch(1)}>ON (1)</button>
                            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => dispatch(0)}>OFF (0)</button>
                          </>
                        )}
                        {opts.inputType === 'ENUM' && (
                          <>
                            <select className="form-select form-select-sm" value={val} onChange={(e) => setCmdValues({ ...cmdValues, [key]: Number(e.target.value) })}>
                              {(opts.enumOptions || []).map((o: any) => (
                                <option key={o.value} value={o.value}>{o.label} ({o.value})</option>
                              ))}
                            </select>
                            <button type="button" className="btn btn-sm btn-sochiot-primary" onClick={() => dispatch(val)}>Send</button>
                          </>
                        )}
                        {opts.inputType === 'RANGE' && (
                          <>
                            <input
                              type="number"
                              min={opts.min ?? 0}
                              max={opts.max ?? 100}
                              step={opts.step ?? 1}
                              className="form-control form-control-sm"
                              style={{ width: 90 }}
                              value={val}
                              onChange={(e) => setCmdValues({ ...cmdValues, [key]: Number(e.target.value) })}
                            />
                            <button type="button" className="btn btn-sm btn-sochiot-primary" onClick={() => dispatch(val)}>Write</button>
                          </>
                        )}
                      </div>
                      {configuredProfileRows.length > 0 && (
                        <div className="w-100 d-flex flex-wrap gap-1 pt-2 border-top" style={{ borderColor: 'var(--sochiot-border)' }}>
                          {configuredProfileRows.map((row: any, rIdx: number) => (
                            <button
                              key={`${row.blockIndex}-${row.command}-${rIdx}`}
                              type="button"
                              className="btn btn-sm btn-sochiot-outline py-0 px-2"
                              style={{ fontSize: 11.5 }}
                              title={`${row.mode === 'P' ? 'Pulse (P)' : 'Continuous (C)'} • Cmd: ${row.commandText || row.command}${row.mode === 'P' && row.value ? ` • Pulse Size: ${row.value} ms` : ''}`}
                              onClick={() =>
                                dispatch(row.mode === 'P' ? row.value || row.commandText : row.commandText || row.command, {
                                  commandMode: row.mode,
                                  commandAction: row.command,
                                  commandText: row.commandText,
                                })
                              }
                            >
                              {row.command}
                              {row.commandText ? ` [${row.commandText}]` : ''} ({row.mode})
                              {row.mode === 'P' && row.value ? <>: <code>{row.value} ms</code></> : null}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Command Audit Table */}
      <div className="sochiot-card">
        <h2 className="section-heading mb-3">Command Audit Log (Strict ACK Verification)</h2>
        <CommandHistoryTable commands={commands} />
      </div>

      <ConfirmationModal
        open={restartConfirm}
        title="Restart Gateway Now"
        message="Send RESTART command over MQTT? Command status will remain SENT until acknowledged."
        confirmLabel="Restart Now"
        danger
        onConfirm={() => restartMutation.mutate()}
        onCancel={() => setRestartConfirm(false)}
      />

      <ConfirmationModal
        open={Boolean(pendingCmdConfirm)}
        title="Confirm Remote Control Command"
        message={`Execute command: ${pendingCmdConfirm?.label}?`}
        confirmLabel="Dispatch Command"
        danger
        onConfirm={() => sendCommandMutation.mutate(pendingCmdConfirm)}
        onCancel={() => setPendingCmdConfirm(null)}
      />

      {showRestartScheduleModal && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(6,26,51,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-sm" style={{ borderRadius: 12 }}>
              <div className="modal-header">
                <h6 className="modal-title fw-bold">Update Scheduled Restart Time</h6>
                <button type="button" className="btn-close" onClick={() => setShowRestartScheduleModal(false)} />
              </div>
              <div className="modal-body">
                <label className="form-label fw-medium">Daily Scheduled Restart (HH:MM)</label>
                <input
                  type="time"
                  className="form-control"
                  value={restartTimeInput}
                  onChange={(e) => setRestartTimeInput(e.target.value)}
                />
                <div className="text-label-xs mt-2">
                  Leave empty and save to disable scheduled daily restart.
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-outline"
                  onClick={() => updateRestartTimeMutation.mutate(null)}
                  disabled={updateRestartTimeMutation.isPending}
                >
                  Clear Schedule
                </button>
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-primary"
                  onClick={() => updateRestartTimeMutation.mutate(restartTimeInput || null)}
                  disabled={updateRestartTimeMutation.isPending}
                >
                  Save &amp; Push Schedule
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfigurationDrawer
        open={showMqttTopicsDrawer}
        title="Update MQTT Topics"
        subtitle="Quickly update event, bulk, health, and status topic overrides for this gateway"
        onClose={() => setShowMqttTopicsDrawer(false)}
        footer={
          <>
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setShowMqttTopicsDrawer(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary"
              disabled={updateTopicsMutation.isPending}
              onClick={() => updateTopicsMutation.mutate()}
            >
              {updateTopicsMutation.isPending ? 'Saving...' : 'Save & Push Topics'}
            </button>
          </>
        }
      >
        <div className="sochiot-mqtt-panel">
          <MqttTopicFields
            colClass="col-12"
            value={topicForm}
            onChange={setTopicForm}
            statusValue={topicStatusForm}
            onStatusChange={setTopicStatusForm}
          />
        </div>
      </ConfigurationDrawer>
    </ClusterWorkspaceShell>
  );
}
