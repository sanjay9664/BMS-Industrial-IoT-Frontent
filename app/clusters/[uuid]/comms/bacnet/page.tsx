'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import { useUiStore } from '@/stores/uiStore';
import { ClusterWorkspaceShell } from '@/components/cluster/ClusterWorkspaceShell';
import { FormSection, ProtocolTabs, StatusBadge, isCommsProtocolEnabled } from '@/components/ui/Primitives';

export default function BacnetCommsPage() {
  const { uuid } = useParams<{ uuid: string }>();
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);

  const [cfg, setCfg] = useState<any>({
    transportMode: 'BACNET_IP',
    localDeviceInstance: 260001,
    udpPort: 47808,
    networkInterface: 'ETHERNET_LAN',
    localIp: '0.0.0.0',
    broadcastAddress: '255.255.255.255',
    bbmdEnabled: false,
    bbmdIp: '',
    bbmdPort: 47808,
    bbmdTtlSec: 600,
    apduTimeoutMs: 3000,
    apduRetries: 3,
    maxApduLength: 1476,
    segmentationSupported: true,
    hwUartRef: 'RS485_1',
    mstpBaudRate: 38400,
    stationMac: 1,
    maxMaster: 127,
    maxInfoFrames: 1,
    acquisitionStrategy: 'CYCLIC_POLL',
    covLifetimeSec: 300,
    covIncrement: 0.5,
    defaultWritePriority: 8,
  });

  const [whoIsRange, setWhoIsRange] = useState({ lowInstance: '', highInstance: '' });
  const [discovered, setDiscovered] = useState<any[]>([]);
  const [selectedDeviceInst, setSelectedDeviceInst] = useState<number | null>(null);
  const [objects, setObjects] = useState<any[]>([]);

  const { data: cluster } = useQuery({
    queryKey: ['cluster', uuid],
    queryFn: () => apiFetch(`/clusters/${uuid}`),
  });

  const { data: bacnetData } = useQuery({
    queryKey: ['cluster-bacnet', uuid],
    queryFn: () => apiFetch(`/clusters/${uuid}/comms/bacnet`),
  });

  useEffect(() => {
    if (bacnetData?.configJson) {
      setCfg((prev: any) => ({ ...prev, ...bacnetData.configJson }));
    }
  }, [bacnetData]);

  const saveMutation = useMutation({
    mutationFn: () =>
      apiFetch(`/clusters/${uuid}/comms/bacnet`, {
        method: 'PUT',
        body: JSON.stringify(cfg),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cluster-bacnet', uuid] });
      addToast({ type: 'success', title: 'BACnet Configuration Saved' });
    },
  });

  const discoverMutation = useMutation({
    mutationFn: () =>
      apiFetch(`/clusters/${uuid}/comms/bacnet/discover`, {
        method: 'POST',
        body: JSON.stringify({
          lowInstance: whoIsRange.lowInstance ? Number(whoIsRange.lowInstance) : undefined,
          highInstance: whoIsRange.highInstance ? Number(whoIsRange.highInstance) : undefined,
          broadcastAddress: cfg.broadcastAddress,
          udpPort: cfg.udpPort,
        }),
      }),
    onSuccess: (res: any) => {
      setDiscovered(res.devices || []);
      addToast({
        type: 'info',
        title: `Who-Is Discovery Complete`,
        message: `Found ${res.devices?.length || 0} BACnet device(s)${res.simulated ? ' (Simulator)' : ''}.`,
      });
    },
  });

  const readObjectsMutation = useMutation({
    mutationFn: (deviceInstance: number) =>
      apiFetch(`/clusters/${uuid}/comms/bacnet/objects`, {
        method: 'POST',
        body: JSON.stringify({ deviceInstance }),
      }),
    onSuccess: (res: any) => {
      setSelectedDeviceInst(res.deviceInstance);
      setObjects(res.objects || []);
    },
  });

  const isProtocolEnabled = isCommsProtocolEnabled(cluster?.enabledProtocols, 'BACNET');

  return (
    <ClusterWorkspaceShell uuid={uuid}>
      <ProtocolTabs
        clusterUuid={uuid}
        enabledProtocols={cluster?.enabledProtocols || []}
        activeProtocol="BACNET"
      />

      <fieldset disabled={Boolean(cluster) && !isProtocolEnabled} style={{ opacity: cluster && !isProtocolEnabled ? 0.55 : 1 }}>
      <FormSection title="Transport Layer & Local BACnet Device">
        <div className="row g-3 mb-3">
          <div className="col-md-5">
            <label className="form-label fw-medium">BACnet Transport Mode</label>
            <div className="btn-group w-100">
              {['BACNET_IP', 'BACNET_MSTP'].map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`btn btn-sm ${cfg.transportMode === m ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
                  onClick={() => setCfg({ ...cfg, transportMode: m })}
                >
                  {m === 'BACNET_IP' ? 'BACnet/IP (UDP)' : 'BACnet MS/TP (RS485)'}
                </button>
              ))}
            </div>
          </div>
          <div className="col-md-4">
            <label className="form-label fw-medium">Local Device Instance ID (0–4194302)</label>
            <input
              type="number"
              min={0}
              max={4194302}
              className="form-control"
              value={cfg.localDeviceInstance}
              onChange={(e) => setCfg({ ...cfg, localDeviceInstance: Number(e.target.value) })}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label fw-medium">Default Write Priority (1–16)</label>
            <input
              type="number"
              min={1}
              max={16}
              className="form-control"
              value={cfg.defaultWritePriority}
              onChange={(e) => setCfg({ ...cfg, defaultWritePriority: Number(e.target.value) })}
            />
          </div>
        </div>

        {cfg.transportMode === 'BACNET_IP' ? (
          <>
            <div className="row g-3 mb-3">
              <div className="col-6 col-md-3">
                <label className="text-label-xs">UDP Port (0xBAC0)</label>
                <input type="number" className="form-control form-control-sm" value={cfg.udpPort} onChange={(e) => setCfg({ ...cfg, udpPort: Number(e.target.value) })} />
              </div>
              <div className="col-6 col-md-3">
                <label className="text-label-xs">Network Interface</label>
                <select className="form-select form-select-sm" value={cfg.networkInterface} onChange={(e) => setCfg({ ...cfg, networkInterface: e.target.value })}>
                  <option value="ETHERNET_LAN">ETHERNET_LAN</option>
                  <option value="WIFI_LAN">WIFI_LAN</option>
                  <option value="SERVER_NIC">SERVER_NIC</option>
                </select>
              </div>
              <div className="col-6 col-md-3">
                <label className="text-label-xs">Local IP</label>
                <input className="form-control form-control-sm font-monospace" value={cfg.localIp} onChange={(e) => setCfg({ ...cfg, localIp: e.target.value })} />
              </div>
              <div className="col-6 col-md-3">
                <label className="text-label-xs">Subnet Broadcast</label>
                <input className="form-control form-control-sm font-monospace" value={cfg.broadcastAddress} onChange={(e) => setCfg({ ...cfg, broadcastAddress: e.target.value })} />
              </div>
            </div>

            <div className="form-check form-switch mb-2">
              <input type="checkbox" className="form-check-input" checked={cfg.bbmdEnabled} onChange={(e) => setCfg({ ...cfg, bbmdEnabled: e.target.checked })} />
              <label className="form-check-label fw-medium">BBMD / Foreign Device Registration (Routed VLANs)</label>
            </div>
            {cfg.bbmdEnabled && (
              <div className="row g-2 mb-3 p-2 bg-light border rounded-3">
                <div className="col-md-4"><label className="text-label-xs">BBMD IP</label><input className="form-control form-control-sm" value={cfg.bbmdIp} onChange={(e) => setCfg({ ...cfg, bbmdIp: e.target.value })} /></div>
                <div className="col-md-4"><label className="text-label-xs">BBMD Port</label><input type="number" className="form-control form-control-sm" value={cfg.bbmdPort} onChange={(e) => setCfg({ ...cfg, bbmdPort: Number(e.target.value) })} /></div>
                <div className="col-md-4"><label className="text-label-xs">Registration TTL (s)</label><input type="number" className="form-control form-control-sm" value={cfg.bbmdTtlSec} onChange={(e) => setCfg({ ...cfg, bbmdTtlSec: Number(e.target.value) })} /></div>
              </div>
            )}
          </>
        ) : (
          <div className="row g-3 mb-3 p-3 bg-light border rounded-3">
            <div className="col-md-3"><label className="text-label-xs">RS485 Hardware Port</label><input className="form-control form-control-sm bg-white" value={cfg.hwUartRef} readOnly /></div>
            <div className="col-md-2">
              <label className="text-label-xs">Baud Rate</label>
              <select className="form-select form-select-sm" value={cfg.mstpBaudRate} onChange={(e) => setCfg({ ...cfg, mstpBaudRate: Number(e.target.value) })}>
                {[9600, 19200, 38400, 76800].map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            <div className="col-md-2"><label className="text-label-xs">Station MAC (0–127)</label><input type="number" min={0} max={127} className="form-control form-control-sm" value={cfg.stationMac} onChange={(e) => setCfg({ ...cfg, stationMac: Number(e.target.value) })} /></div>
            <div className="col-md-2"><label className="text-label-xs">Max Master</label><input type="number" min={1} max={127} className="form-control form-control-sm" value={cfg.maxMaster} onChange={(e) => setCfg({ ...cfg, maxMaster: Number(e.target.value) })} /></div>
            <div className="col-md-3"><label className="text-label-xs">Max Info Frames</label><input type="number" min={1} className="form-control form-control-sm" value={cfg.maxInfoFrames} onChange={(e) => setCfg({ ...cfg, maxInfoFrames: Number(e.target.value) })} /></div>
          </div>
        )}

        {/* APDU & Acquisition Strategy */}
        <div className="row g-3 mb-3">
          <div className="col-6 col-md-2"><label className="text-label-xs">APDU Timeout (ms)</label><input type="number" className="form-control form-control-sm" value={cfg.apduTimeoutMs} onChange={(e) => setCfg({ ...cfg, apduTimeoutMs: Number(e.target.value) })} /></div>
          <div className="col-6 col-md-2"><label className="text-label-xs">APDU Retries</label><input type="number" className="form-control form-control-sm" value={cfg.apduRetries} onChange={(e) => setCfg({ ...cfg, apduRetries: Number(e.target.value) })} /></div>
          <div className="col-6 col-md-2">
            <label className="text-label-xs">Max APDU Len</label>
            <select className="form-select form-select-sm" value={cfg.maxApduLength} onChange={(e) => setCfg({ ...cfg, maxApduLength: Number(e.target.value) })}>
              <option value={480}>480 bytes</option>
              <option value={1476}>1476 bytes</option>
            </select>
          </div>
          <div className="col-6 col-md-3">
            <label className="text-label-xs">Read Strategy</label>
            <select className="form-select form-select-sm" value={cfg.acquisitionStrategy} onChange={(e) => setCfg({ ...cfg, acquisitionStrategy: e.target.value })}>
              <option value="CYCLIC_POLL">Cyclic Poll (ReadPropertyMultiple)</option>
              <option value="COV">COV Subscription (Change of Value)</option>
            </select>
          </div>
          {cfg.acquisitionStrategy === 'COV' && (
            <div className="col-md-3">
              <label className="text-label-xs">COV Lifetime (s) / Increment</label>
              <div className="input-group input-group-sm">
                <input type="number" className="form-control" value={cfg.covLifetimeSec} onChange={(e) => setCfg({ ...cfg, covLifetimeSec: Number(e.target.value) })} />
                <input type="number" step="any" className="form-control" value={cfg.covIncrement} onChange={(e) => setCfg({ ...cfg, covIncrement: Number(e.target.value) })} />
              </div>
            </div>
          )}
        </div>

        <button type="button" className="btn btn-sm btn-sochiot-primary" onClick={() => saveMutation.mutate()}>
          Save BACnet Profile
        </button>
      </FormSection>

      {/* Who-Is Discovery & Object Browser */}
      <div className="row g-3">
        <div className="col-12 col-lg-5">
          <div className="sochiot-card h-100">
            <h2 className="section-heading mb-2">Who-Is / I-Am Network Discovery</h2>
            <div className="row g-2 mb-3 align-items-end">
              <div className="col-4"><label className="text-label-xs">Low Instance</label><input type="number" className="form-control form-control-sm" value={whoIsRange.lowInstance} onChange={(e) => setWhoIsRange({ ...whoIsRange, lowInstance: e.target.value })} placeholder="0" /></div>
              <div className="col-4"><label className="text-label-xs">High Instance</label><input type="number" className="form-control form-control-sm" value={whoIsRange.highInstance} onChange={(e) => setWhoIsRange({ ...whoIsRange, highInstance: e.target.value })} placeholder="4194302" /></div>
              <div className="col-4">
                <button type="button" className="btn btn-sm btn-sochiot-primary w-100" onClick={() => discoverMutation.mutate()}>
                  Who-Is Scan
                </button>
              </div>
            </div>

            <table className="table sochiot-table">
              <thead>
                <tr>
                  <th>Dev ID</th>
                  <th>Vendor / Model</th>
                  <th>IP / MAC</th>
                  <th>Browse</th>
                </tr>
              </thead>
              <tbody>
                {discovered.map((d) => (
                  <tr key={d.deviceId}>
                    <td className="fw-bold">{d.deviceId}</td>
                    <td>
                      <div>{d.modelName}</div>
                      <div className="text-label-xs">{d.vendor}</div>
                    </td>
                    <td><code>{d.ipOrMac}</code></td>
                    <td>
                      <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => readObjectsMutation.mutate(d.deviceId)}>
                        Objects
                      </button>
                    </td>
                  </tr>
                ))}
                {discovered.length === 0 && (
                  <tr><td colSpan={4} className="text-center text-secondary">Run Who-Is Scan to discover BACnet controllers.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-12 col-lg-7">
          <div className="sochiot-card h-100">
            <h2 className="section-heading mb-2">
              BACnet Object Browser {selectedDeviceInst ? `(Device ${selectedDeviceInst})` : ''}
            </h2>
            <div className="table-responsive">
              <table className="table sochiot-table">
                <thead>
                  <tr>
                    <th>Object</th>
                    <th>Object Name</th>
                    <th>Present_Value</th>
                    <th>Units</th>
                    <th>Status_Flags</th>
                  </tr>
                </thead>
                <tbody>
                  {objects.map((o, i) => (
                    <tr key={i}>
                      <td><code>{o.objectType}:{o.instance}</code></td>
                      <td className="fw-semibold">{o.objectName}</td>
                      <td className="fw-bold">{String(o.presentValue)}</td>
                      <td>{o.units}</td>
                      <td><StatusBadge status={o.statusFlags === 'NORMAL' ? 'ONLINE' : 'WARNING'} label={o.statusFlags} /></td>
                    </tr>
                  ))}
                  {objects.length === 0 && (
                    <tr><td colSpan={5} className="text-center text-secondary">Select a discovered device and click &quot;Objects&quot;.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      </fieldset>
    </ClusterWorkspaceShell>
  );
}
