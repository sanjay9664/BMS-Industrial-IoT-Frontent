import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import type { ClusterRecord } from '@/types/domain';
import { useUiStore } from '@/stores/uiStore';
import { ClusterWorkspaceShell } from '@/components/cluster/ClusterWorkspaceShell';
import { FormSection, JsonViewer, ProtocolTabs, StatusBadge, isCommsProtocolEnabled } from '@/components/common/Primitives';

export default function ModbusTcpPage() {
  const { uuid = '' } = useParams<{ uuid: string }>();
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);

  const [cfg, setCfg] = useState<any>({
    executionEngine: 'GATEWAY_EDGE',
    networkInterface: 'ETHERNET_LAN',
    bridgeEnabled: false,
    bridgePort: 502,
    bridgeAllowedCidrs: [],
    targets: [],
  });
  const [cidrInput, setCidrInput] = useState('');

  const [newTarget, setNewTarget] = useState({
    targetName: '',
    hostIp: '',
    tcpPort: 502,
    unitId: 1,
    keepAlive: true,
    requestTimeoutMs: 2000,
    reconnectBackoffSec: 5,
    maxConcurrentSockets: 4,
    maxRegistersPerRequest: 60,
  });

  const [testRead, setTestRead] = useState({
    hostIp: '127.0.0.1',
    port: 502,
    unitId: 1,
    functionCode: 3,
    startAddress: 0,
    quantity: 4,
    simulateFallback: true,
  });
  const [testResult, setTestResult] = useState<any | null>(null);

  const { data: cluster } = useQuery<ClusterRecord>({
    queryKey: ['cluster', uuid],
    queryFn: () => apiFetch<ClusterRecord>(`/clusters/${uuid}`),
  });

  const { data: tcpData } = useQuery<any>({
    queryKey: ['cluster-modbus-tcp', uuid],
    queryFn: () => apiFetch<any>(`/clusters/${uuid}/comms/modbus-tcp`),
  });

  useEffect(() => {
    if (tcpData?.profile?.configJson) {
      setCfg(tcpData.profile.configJson);
      setCidrInput((tcpData.profile.configJson.bridgeAllowedCidrs || []).join(', '));
    }
  }, [tcpData]);

  const saveConfigMutation = useMutation({
    mutationFn: () =>
      apiFetch(`/clusters/${uuid}/comms/modbus-tcp`, {
        method: 'PATCH',
        body: JSON.stringify({
          ...cfg,
          bridgeAllowedCidrs: cidrInput.split(',').map((s) => s.trim()).filter(Boolean),
        }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cluster-modbus-tcp', uuid] });
      addToast({ type: 'success', title: 'Modbus TCP Configuration Saved' });
    },
  });

  const addTargetMutation = useMutation({
    mutationFn: () =>
      apiFetch(`/clusters/${uuid}/comms/modbus-tcp`, {
        method: 'POST',
        body: JSON.stringify(newTarget),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cluster-modbus-tcp', uuid] });
      setNewTarget({ ...newTarget, targetName: '', hostIp: '' });
      addToast({ type: 'success', title: 'TCP Target Added' });
    },
  });

  const deleteTargetMutation = useMutation({
    mutationFn: (targetId: string) =>
      apiFetch(`/clusters/${uuid}/comms/modbus-tcp/${targetId}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cluster-modbus-tcp', uuid] });
      addToast({ type: 'success', title: 'TCP Target Deleted' });
    },
  });

  const testReadMutation = useMutation({
    mutationFn: () =>
      apiFetch('/comms/modbus-tcp/test-read', {
        method: 'POST',
        body: JSON.stringify(testRead),
      }),
    onSuccess: (res: any) => setTestResult(res),
    onError: (err: any) => addToast({ type: 'error', title: 'Test Read Error', message: err.message }),
  });

  const isProtocolEnabled = isCommsProtocolEnabled(cluster?.enabledProtocols, 'MODBUS_TCP');

  return (
    <ClusterWorkspaceShell uuid={uuid}>
      <ProtocolTabs
        clusterUuid={uuid}
        enabledProtocols={cluster?.enabledProtocols || []}
        activeProtocol="MODBUS_TCP"
      />

      <fieldset disabled={Boolean(cluster) && !isProtocolEnabled} style={{ opacity: cluster && !isProtocolEnabled ? 0.55 : 1 }}>
      <FormSection title="Collector Engine, Interface & Optional TCP-to-RTU Bridge">
        <div className="row g-3 mb-3">
          <div className="col-md-4">
            <label className="form-label fw-medium">Execution Engine</label>
            <select
              className="form-select"
              value={cfg.executionEngine}
              onChange={(e) => setCfg({ ...cfg, executionEngine: e.target.value })}
            >
              <option value="GATEWAY_EDGE">Gateway Edge (ESP32 W5500 / WiFi)</option>
              <option value="LOCAL_SERVER">Local On-Premise Server Collector</option>
            </select>
          </div>
          <div className="col-md-4">
            <label className="form-label fw-medium">Network Interface</label>
            <select
              className="form-select"
              value={cfg.networkInterface}
              onChange={(e) => setCfg({ ...cfg, networkInterface: e.target.value })}
            >
              <option value="ETHERNET_LAN">ETHERNET_LAN</option>
              <option value="WIFI_LAN">WIFI_LAN</option>
              <option value="SERVER_NIC">SERVER_NIC</option>
            </select>
            {tcpData?.w5500Status && (
              <div className="text-label-xs mt-1">
                W5500 SPI CS Pin: <code>{tcpData.w5500Status.configured ? `GPIO ${tcpData.w5500Status.csGpio}` : 'Not Mapped'}</code>
              </div>
            )}
          </div>
          <div className="col-md-4 d-flex align-items-end">
            <div className="form-check form-switch">
              <input
                className="form-check-input"
                type="checkbox"
                checked={Boolean(cfg.bridgeEnabled)}
                onChange={(e) => setCfg({ ...cfg, bridgeEnabled: e.target.checked })}
              />
              <label className="form-check-label fw-medium">Enable Modbus TCP-to-RTU Bridge</label>
            </div>
          </div>
        </div>

        {cfg.bridgeEnabled && (
          <div className="row g-3 mb-3 p-3 rounded-3 bg-light border">
            <div className="col-md-3">
              <label className="text-label-xs">Bridge TCP Port</label>
              <input type="number" className="form-control form-control-sm" value={cfg.bridgePort || 502} onChange={(e) => setCfg({ ...cfg, bridgePort: Number(e.target.value) })} />
            </div>
            <div className="col-md-9">
              <label className="text-label-xs">Allowed Client IP Whitelist (CIDR, comma-separated)</label>
              <input className="form-control form-control-sm font-monospace" value={cidrInput} onChange={(e) => setCidrInput(e.target.value)} placeholder="192.168.10.0/24, 10.0.0.0/8" />
            </div>
          </div>
        )}

        <button type="button" className="btn btn-sm btn-sochiot-primary" onClick={() => saveConfigMutation.mutate()}>
          Save Collector & Bridge Settings
        </button>
      </FormSection>

      {/* TCP Target Endpoints */}
      <FormSection title="Modbus TCP Target Endpoints">
        <div className="row g-2 mb-3 align-items-end">
          <div className="col-md-3">
            <label className="text-label-xs">Target Name</label>
            <input className="form-control form-control-sm" value={newTarget.targetName} onChange={(e) => setNewTarget({ ...newTarget, targetName: e.target.value })} placeholder="Chiller_Plant_PLC" />
          </div>
          <div className="col-md-3">
            <label className="text-label-xs">Host IP / Hostname</label>
            <input className="form-control form-control-sm font-monospace" value={newTarget.hostIp} onChange={(e) => setNewTarget({ ...newTarget, hostIp: e.target.value })} placeholder="192.168.10.50" />
          </div>
          <div className="col-4 col-md-1">
            <label className="text-label-xs">Port</label>
            <input type="number" className="form-control form-control-sm" value={newTarget.tcpPort} onChange={(e) => setNewTarget({ ...newTarget, tcpPort: Number(e.target.value) })} />
          </div>
          <div className="col-4 col-md-1">
            <label className="text-label-xs">Unit</label>
            <input type="number" className="form-control form-control-sm" value={newTarget.unitId} onChange={(e) => setNewTarget({ ...newTarget, unitId: Number(e.target.value) })} />
          </div>
          <div className="col-4 col-md-2">
            <label className="text-label-xs">Max Regs (1–125)</label>
            <input type="number" min={1} max={125} className="form-control form-control-sm" value={newTarget.maxRegistersPerRequest} onChange={(e) => setNewTarget({ ...newTarget, maxRegistersPerRequest: Number(e.target.value) })} />
          </div>
          <div className="col-md-2">
            <button type="button" className="btn btn-sm btn-sochiot-primary w-100" disabled={!newTarget.targetName || !newTarget.hostIp} onClick={() => addTargetMutation.mutate()}>
              + Add Target
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table sochiot-table">
            <thead>
              <tr>
                <th>Target Name</th>
                <th>Host : Port</th>
                <th>Unit ID</th>
                <th>Keep-Alive</th>
                <th>Timeout</th>
                <th>Max Regs</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {(cfg.targets || []).map((t: any) => (
                <tr key={t.id}>
                  <td className="fw-semibold">{t.targetName}</td>
                  <td><code>{t.hostIp}:{t.tcpPort}</code></td>
                  <td>{t.unitId}</td>
                  <td><StatusBadge status={t.keepAlive ? 'ACTIVE' : 'OFFLINE'} label={t.keepAlive ? 'ON' : 'OFF'} /></td>
                  <td>{t.requestTimeoutMs} ms</td>
                  <td>{t.maxRegistersPerRequest}</td>
                  <td>
                    <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteTargetMutation.mutate(t.id)}>
                      <i className="bi bi-trash" />
                    </button>
                  </td>
                </tr>
              ))}
              {(!cfg.targets || cfg.targets.length === 0) && (
                <tr><td colSpan={7} className="text-center text-secondary">No TCP targets configured.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </FormSection>

      {/* Inline Test Register Read + Socket Health */}
      <div className="row g-3">
        <div className="col-12 col-lg-6">
          <div className="sochiot-card h-100">
            <h2 className="section-heading mb-3">Test Register Read</h2>
            <div className="row g-2 mb-2">
              <div className="col-5">
                <label className="text-label-xs">Target IP</label>
                <input className="form-control form-control-sm font-monospace" value={testRead.hostIp} onChange={(e) => setTestRead({ ...testRead, hostIp: e.target.value })} />
              </div>
              <div className="col-3">
                <label className="text-label-xs">Port</label>
                <input type="number" className="form-control form-control-sm" value={testRead.port} onChange={(e) => setTestRead({ ...testRead, port: Number(e.target.value) })} />
              </div>
              <div className="col-2">
                <label className="text-label-xs">Unit ID</label>
                <input type="number" className="form-control form-control-sm" value={testRead.unitId} onChange={(e) => setTestRead({ ...testRead, unitId: Number(e.target.value) })} />
              </div>
              <div className="col-2">
                <label className="text-label-xs">FC (1–4)</label>
                <select className="form-select form-select-sm" value={testRead.functionCode} onChange={(e) => setTestRead({ ...testRead, functionCode: Number(e.target.value) })}>
                  {[1, 2, 3, 4].map((fc) => <option key={fc} value={fc}>FC{fc}</option>)}
                </select>
              </div>
              <div className="col-4">
                <label className="text-label-xs">Start Address</label>
                <input type="number" className="form-control form-control-sm" value={testRead.startAddress} onChange={(e) => setTestRead({ ...testRead, startAddress: Number(e.target.value) })} />
              </div>
              <div className="col-4">
                <label className="text-label-xs">Quantity</label>
                <input type="number" className="form-control form-control-sm" value={testRead.quantity} onChange={(e) => setTestRead({ ...testRead, quantity: Number(e.target.value) })} />
              </div>
              <div className="col-4 d-flex align-items-end">
                <button type="button" className="btn btn-sm btn-sochiot-primary w-100" onClick={() => testReadMutation.mutate()}>
                  Test Read
                </button>
              </div>
            </div>
            {testResult && <JsonViewer data={testResult} title="Modbus TCP Read Result" />}
          </div>
        </div>

        <div className="col-12 col-lg-6">
          <div className="sochiot-card h-100">
            <h2 className="section-heading mb-3">Socket Health & RTT</h2>
            <table className="table sochiot-table">
              <thead>
                <tr>
                  <th>Target</th>
                  <th>State</th>
                  <th>Avg RTT</th>
                  <th>Req/min</th>
                  <th>Last Error</th>
                </tr>
              </thead>
              <tbody>
                {(tcpData?.socketHealth || []).map((h: any) => (
                  <tr key={h.id}>
                    <td><code>{h.targetKey}</code></td>
                    <td><StatusBadge status={h.socketState} /></td>
                    <td>{h.avgRttMs} ms</td>
                    <td>{h.requestsPerMin}</td>
                    <td>{h.lastError || '—'}</td>
                  </tr>
                ))}
                {(!tcpData?.socketHealth || tcpData.socketHealth.length === 0) && (
                  <tr><td colSpan={5} className="text-center text-secondary">No socket diagnostics recorded yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      </fieldset>
    </ClusterWorkspaceShell>
  );
}
