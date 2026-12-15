import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import type { ClusterRecord } from '@/types/domain';
import { useUiStore } from '@/stores/uiStore';
import { ClusterWorkspaceShell } from '@/components/cluster/ClusterWorkspaceShell';
import { FormSection, ProtocolTabs, StatCard, StatusBadge, isCommsProtocolEnabled } from '@/components/common/Primitives';

export default function OpcUaCommsPage() {
  const { uuid = '' } = useParams<{ uuid: string }>();
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);

  const [form, setForm] = useState({
    profileName: '',
    endpointUrl: 'opc.tcp://192.168.10.20:4840',
    collectorTarget: 'LOCAL_SERVER',
    securityPolicy: 'Basic256Sha256',
    messageSecurityMode: 'SignAndEncrypt',
    authType: 'ANONYMOUS',
    username: '',
    password: '',
    clientCertPem: '',
    clientKeyPem: '',
    generateSelfSignedCert: true,
    sessionTimeoutMs: 60000,
    keepAliveIntervalMs: 10000,
    reconnectBackoffSec: 5,
    maxNodesPerRead: 64,
  });

  const [browsedTree, setBrowsedTree] = useState<any[] | null>(null);
  const [selectedEndpointId, setSelectedEndpointId] = useState<string | null>(null);
  const [monitoredItems, setMonitoredItems] = useState<any[]>([]);

  const { data: cluster } = useQuery<ClusterRecord>({
    queryKey: ['cluster', uuid],
    queryFn: () => apiFetch<ClusterRecord>(`/clusters/${uuid}`),
  });

  const { data: endpoints = [] } = useQuery<any[]>({
    queryKey: ['opcua-endpoints', uuid],
    queryFn: () => apiFetch<any[]>(`/comms/opcua/endpoints?clusterUuid=${uuid}`),
  });

  const { data: devices = [] } = useQuery<any[]>({
    queryKey: ['cluster-devices', uuid],
    queryFn: () => apiFetch<any[]>(`/clusters/${uuid}/devices`),
  });

  const createMutation = useMutation({
    mutationFn: () =>
      apiFetch('/comms/opcua/endpoints', {
        method: 'POST',
        body: JSON.stringify({ ...form, clusterUuid: uuid }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['opcua-endpoints', uuid] });
      setForm({ ...form, profileName: '', username: '', password: '' });
      addToast({
        type: 'info',
        title: 'OPC UA Endpoint Added',
        message: 'Server certificate is untrusted by default; inspect thumbprint and click Trust Server Cert.',
      });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Create Failed', message: err.message }),
  });

  const trustCertMutation = useMutation({
    mutationFn: (id: string) => apiFetch(`/comms/opcua/${id}/trust-cert`, { method: 'POST' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['opcua-endpoints', uuid] });
      addToast({ type: 'success', title: 'Server Certificate Trusted' });
    },
  });

  const browseMutation = useMutation({
    mutationFn: (id: string) => apiFetch(`/comms/opcua/${id}/browse`, { method: 'POST' }),
    onSuccess: (res: any) => {
      setSelectedEndpointId(res.endpointId);
      setBrowsedTree(res.tree || []);
      queryClient.invalidateQueries({ queryKey: ['opcua-endpoints', uuid] });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Browse Blocked', message: err.message }),
  });

  const saveSubsMutation = useMutation({
    mutationFn: () => {
      if (!selectedEndpointId) throw new Error('Select an endpoint');
      return apiFetch(`/comms/opcua/${selectedEndpointId}/subscriptions`, {
        method: 'POST',
        body: JSON.stringify({ items: monitoredItems }),
      });
    },
    onSuccess: () => {
      setMonitoredItems([]);
      addToast({ type: 'success', title: 'Monitored Items Saved' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Save Failed', message: err.message }),
  });

  const activeEp = endpoints.find((e: any) => e.id === selectedEndpointId) || endpoints[0];

  const renderTreeNodes = (nodes: any[], depth = 0) =>
    nodes.map((n) => (
      <div key={n.nodeId} style={{ paddingLeft: depth * 16 }} className="py-1 border-bottom">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div>
            <i className={`bi ${n.children ? 'bi-folder2-open text-warning' : 'bi-tag text-primary'} me-2`} />
            <strong style={{ fontSize: 12.5 }}>{n.displayName}</strong>{' '}
            <code style={{ fontSize: 11 }}>{n.nodeId}</code>
            {n.dataType && <span className="badge bg-light text-dark border ms-2">{n.dataType} · {n.accessLevel}</span>}
          </div>
          {!n.children && (
            <div className="d-flex align-items-center gap-2">
              <span className="fw-bold">{String(n.liveValue)}</span>
              <StatusBadge status={n.quality || 'GOOD'} label={n.quality || 'Good'} />
              {devices.length > 0 && (
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-outline py-0"
                  onClick={() =>
                    setMonitoredItems((prev) => [
                      ...prev,
                      {
                        nodeId: n.nodeId,
                        deviceUuid: devices[0].deviceUuid,
                        eventFieldId: devices[0]?.template?.modules?.[0]?.fields?.[0]?.id || '',
                        acquisitionMode: 'SUBSCRIPTION',
                        samplingMs: 500,
                        publishingMs: 1000,
                        queueSize: 10,
                        deadbandType: 'NONE',
                        isWriteCommand: n.accessLevel === 'R+W',
                      },
                    ])
                  }
                >
                  + Monitor
                </button>
              )}
            </div>
          )}
        </div>
        {n.children && renderTreeNodes(n.children, depth + 1)}
      </div>
    ));

  const isProtocolEnabled = isCommsProtocolEnabled(cluster?.enabledProtocols, 'OPC_UA');

  return (
    <ClusterWorkspaceShell uuid={uuid}>
      <ProtocolTabs
        clusterUuid={uuid}
        enabledProtocols={cluster?.enabledProtocols || []}
        activeProtocol="OPC_UA"
      />

      <fieldset disabled={Boolean(cluster) && !isProtocolEnabled} style={{ opacity: cluster && !isProtocolEnabled ? 0.55 : 1 }}>

      {/* Live Diagnostics Cards & Quality Status Monitor */}
      <div className="row g-3 mb-3">
        <div className="col-6 col-md-3"><StatCard label="Session State" value={activeEp?.sessionState || 'DISCONNECTED'} icon="bi-plug" tone={activeEp?.sessionState === 'ACTIVE' ? 'success' : 'warning'} /></div>
        <div className="col-6 col-md-3"><StatCard label="Active Monitors" value={(activeEp?.subscriptions?.length || 0) + monitoredItems.length} icon="bi-activity" tone="info" /></div>
        <div className="col-6 col-md-3"><StatCard label="Notifications / sec" value={activeEp?.notificationsPerSec ?? ((activeEp?.subscriptions?.length || 0) + monitoredItems.length) * 2} icon="bi-speedometer2" tone="navy" /></div>
        <div className="col-6 col-md-3"><StatCard label="Cert Trust" value={activeEp?.serverCertTrusted ? 'TRUSTED' : 'UNTRUSTED'} icon="bi-shield-lock" tone={activeEp?.serverCertTrusted ? 'success' : 'danger'} /></div>
      </div>

      <div className="sochiot-card-compact mb-3">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
          <span className="fw-semibold" style={{ fontSize: 13 }}>
            <i className="bi bi-shield-check me-2 text-primary" />
            OPC UA Quality Status Code Alerts
          </span>
          <span className="text-label-xs">Live diagnostics stream across active monitored nodes</span>
        </div>
        {(() => {
          const alerts: Array<{ code: string; badge: string; node: string; message: string }> = [];
          if (!activeEp) {
            alerts.push({
              code: 'BadCommunicationError',
              badge: 'CRITICAL',
              node: 'Endpoint',
              message: 'No OPC UA endpoint configured for this Cluster yet.',
            });
          } else {
            if (!activeEp.serverCertTrusted) {
              alerts.push({
                code: 'BadCommunicationError',
                badge: 'CRITICAL',
                node: activeEp.profileName || activeEp.endpointUrl,
                message: 'Server certificate is untrusted; inspect thumbprint and click Trust Server Cert.',
              });
            } else if (activeEp.sessionState === 'ACTIVE') {
              alerts.push({
                code: 'Good',
                badge: 'ONLINE',
                node: activeEp.profileName || activeEp.endpointUrl,
                message: 'SecureChannel & Session active (0x00000000 Good).',
              });
            } else {
              alerts.push({
                code: 'Uncertain',
                badge: 'WARNING',
                node: activeEp.profileName || activeEp.endpointUrl,
                message: `Session state ${activeEp.sessionState || 'DISCONNECTED'} — run Test & Browse Nodes to verify subscription stream.`,
              });
            }
            for (const qAlert of activeEp.qualityAlerts || []) {
              alerts.push(qAlert);
            }
          }
          return (
            <div className="d-flex flex-column gap-2">
              {alerts.map((al, idx) => (
                <div key={idx} className="d-flex flex-wrap justify-content-between align-items-center gap-2 p-2 rounded-3 border bg-light" style={{ fontSize: 12.5 }}>
                  <div className="d-flex align-items-center gap-2">
                    <StatusBadge status={al.badge} label={al.code} />
                    <code style={{ fontSize: 11 }}>{al.node}</code>
                  </div>
                  <span className="text-secondary">{al.message}</span>
                </div>
              ))}
            </div>
          );
        })()}
      </div>

      {/* Endpoint & Security Form */}
      <FormSection title="Add OPC UA Industrial Server Endpoint">
        <div className="row g-3 mb-3">
          <div className="col-md-4"><label className="text-label-xs">Profile Name *</label><input className="form-control form-control-sm" value={form.profileName} onChange={(e) => setForm({ ...form, profileName: e.target.value })} placeholder="Plant_Chiller_OPCUA" /></div>
          <div className="col-md-5"><label className="text-label-xs">OPC UA Endpoint URL *</label><input className="form-control form-control-sm font-monospace" value={form.endpointUrl} onChange={(e) => setForm({ ...form, endpointUrl: e.target.value })} /></div>
          <div className="col-md-3">
            <label className="text-label-xs">Collector Target</label>
            <select className="form-select form-select-sm" value={form.collectorTarget} onChange={(e) => setForm({ ...form, collectorTarget: e.target.value })}>
              <option value="LOCAL_SERVER">Local On-Premise Server</option>
              <option value="CLOUD_TUNNEL">Cloud Tunnel Connector</option>
            </select>
          </div>
        </div>

        <div className="row g-3 mb-3">
          <div className="col-md-4">
            <label className="text-label-xs">Security Policy</label>
            <select className="form-select form-select-sm" value={form.securityPolicy} onChange={(e) => setForm({ ...form, securityPolicy: e.target.value })}>
              <option value="None">None</option>
              <option value="Basic256Sha256">Basic256Sha256 (Recommended)</option>
              <option value="Aes128_Sha256_RsaOaep">Aes128_Sha256_RsaOaep</option>
              <option value="Aes256_Sha256_RsaPss">Aes256_Sha256_RsaPss</option>
            </select>
          </div>
          <div className="col-md-4">
            <label className="text-label-xs">Message Security Mode</label>
            <select className="form-select form-select-sm" value={form.messageSecurityMode} onChange={(e) => setForm({ ...form, messageSecurityMode: e.target.value })}>
              <option value="None">None</option>
              <option value="Sign">Sign</option>
              <option value="SignAndEncrypt">Sign & Encrypt</option>
            </select>
          </div>
          <div className="col-md-4">
            <label className="text-label-xs">Authentication Type</label>
            <select className="form-select form-select-sm" value={form.authType} onChange={(e) => setForm({ ...form, authType: e.target.value })}>
              <option value="ANONYMOUS">Anonymous</option>
              <option value="USERNAME">Username & Password (AES-256 Encrypted)</option>
              <option value="X509">X.509 Client Certificate</option>
            </select>
          </div>
        </div>

        {form.authType === 'USERNAME' && (
          <div className="row g-2 mb-3">
            <div className="col-md-6"><label className="text-label-xs">Username</label><input className="form-control form-control-sm" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} /></div>
            <div className="col-md-6"><label className="text-label-xs">Password</label><input type="password" className="form-control form-control-sm" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
          </div>
        )}

        {form.authType === 'X509' && (
          <div className="p-2 border rounded-3 bg-light mb-3">
            <div className="form-check form-switch mb-2">
              <input type="checkbox" className="form-check-input" checked={form.generateSelfSignedCert} onChange={(e) => setForm({ ...form, generateSelfSignedCert: e.target.checked })} />
              <label className="form-check-label" style={{ fontSize: 12 }}>Auto-Generate 2048-bit RSA Client Certificate</label>
            </div>
            {!form.generateSelfSignedCert && (
              <div className="row g-2">
                <div className="col-6"><textarea className="form-control form-control-sm font-monospace" rows={2} placeholder="Client Cert (.pem/.der)" value={form.clientCertPem} onChange={(e) => setForm({ ...form, clientCertPem: e.target.value })} /></div>
                <div className="col-6"><textarea className="form-control form-control-sm font-monospace" rows={2} placeholder="Private Key (.pem)" value={form.clientKeyPem} onChange={(e) => setForm({ ...form, clientKeyPem: e.target.value })} /></div>
              </div>
            )}
          </div>
        )}

        <button type="button" className="btn btn-sm btn-sochiot-primary" disabled={!form.profileName || createMutation.isPending} onClick={() => createMutation.mutate()}>
          Create OPC UA Endpoint
        </button>
      </FormSection>

      {/* Certificate Trust Store & Endpoints Table */}
      <FormSection title="Certificate Trust Store & Endpoints">
        <div className="table-responsive">
          <table className="table sochiot-table">
            <thead>
              <tr>
                <th>Profile</th>
                <th>Endpoint URL</th>
                <th>Security</th>
                <th>Server Cert Thumbprint</th>
                <th>Trust Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {endpoints.map((ep: any) => (
                <tr key={ep.id}>
                  <td className="fw-semibold">{ep.profileName}</td>
                  <td><code>{ep.endpointUrl}</code></td>
                  <td>{ep.securityPolicy} / {ep.messageSecurityMode}</td>
                  <td><code style={{ fontSize: 11 }}>{ep.serverCertThumbprint}</code></td>
                  <td>
                    <StatusBadge status={ep.serverCertTrusted ? 'ONLINE' : 'WARNING'} label={ep.serverCertTrusted ? 'TRUSTED' : 'UNTRUSTED'} />
                  </td>
                  <td>
                    <div className="d-flex gap-1">
                      {!ep.serverCertTrusted && (
                        <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => trustCertMutation.mutate(ep.id)}>
                          Trust Server Cert
                        </button>
                      )}
                      <button type="button" className="btn btn-sm btn-sochiot-primary" onClick={() => browseMutation.mutate(ep.id)}>
                        Test & Browse Nodes
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {endpoints.length === 0 && (
                <tr><td colSpan={6} className="text-center text-secondary">No OPC UA endpoints configured.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </FormSection>

      {/* Address Space Browser & Monitored Items */}
      {browsedTree && (
        <FormSection title="Address Space Browser & Monitored Items">
          <div className="border rounded-3 p-3 mb-3 bg-white">
            {renderTreeNodes(browsedTree)}
          </div>

          {monitoredItems.length > 0 && (
            <div>
              <h6 className="fw-bold mb-2">Pending Monitored Item Subscriptions</h6>
              <table className="table sochiot-table mb-2">
                <thead>
                  <tr>
                    <th>NodeId</th>
                    <th>Acquisition Mode</th>
                    <th>Sampling (ms)</th>
                    <th>Publishing (ms)</th>
                    <th>Deadband</th>
                    <th>Write</th>
                  </tr>
                </thead>
                <tbody>
                  {monitoredItems.map((m, i) => (
                    <tr key={i}>
                      <td><code>{m.nodeId}</code></td>
                      <td>{m.acquisitionMode}</td>
                      <td>{m.samplingMs}</td>
                      <td>{m.publishingMs}</td>
                      <td>{m.deadbandType}</td>
                      <td>{m.isWriteCommand ? 'YES' : 'NO'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button type="button" className="btn btn-sm btn-sochiot-primary" onClick={() => saveSubsMutation.mutate()}>
                Save Monitored Items
              </button>
            </div>
          )}
        </FormSection>
      )}
      </fieldset>
    </ClusterWorkspaceShell>
  );
}
