import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import type { ClusterRecord } from '@/types/domain';
import { useUiStore } from '@/stores/uiStore';
import { ClusterWorkspaceShell } from '@/components/cluster/ClusterWorkspaceShell';
import { FormSection, ProtocolTabs, StatusBadge, isCommsProtocolEnabled } from '@/components/common/Primitives';

function toSnakeCase(raw: string): string {
  return String(raw || 'bacnet_point')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '') || 'bacnet_point';
}

export default function BacnetCommsPage() {
  const { uuid = '' } = useParams<{ uuid: string }>();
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
  const [mapTargetObj, setMapTargetObj] = useState<any | null>(null);
  const [mapForm, setMapForm] = useState({
    templateId: '',
    moduleId: '',
    fieldName: '',
    displayName: '',
    unit: '',
    isIeeeFloat: true,
    isBoolean: false,
    isCommand: false,
  });

  const { data: cluster } = useQuery<ClusterRecord>({
    queryKey: ['cluster', uuid],
    queryFn: () => apiFetch<ClusterRecord>(`/clusters/${uuid}`),
  });

  const { data: templates = [] } = useQuery<any[]>({
    queryKey: ['templates'],
    queryFn: () => apiFetch<any[]>('/templates'),
  });

  const { data: bacnetData } = useQuery<any>({
    queryKey: ['cluster-bacnet', uuid],
    queryFn: () => apiFetch<any>(`/clusters/${uuid}/comms/bacnet`),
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

  const mapPointMutation = useMutation({
    mutationFn: () => {
      if (!mapTargetObj || !mapForm.moduleId) throw new Error('Select a Target Template and Module');
      return apiFetch(`/modules/${mapForm.moduleId}/fields`, {
        method: 'POST',
        body: JSON.stringify({
          addressMode: mapTargetObj.objectType,
          registerOrKey: `${mapTargetObj.objectType}:${mapTargetObj.instance}:Present_Value`,
          fieldName: mapForm.fieldName,
          displayName: mapForm.displayName,
          unit: mapForm.unit,
          isBoolean: mapForm.isBoolean,
          isIeeeFloat: !mapForm.isBoolean && mapForm.isIeeeFloat,
          byteSize: mapForm.isBoolean ? 1 : 4,
          isSigned: false,
          endianness: 'ABCD',
          bitSectionFlag: false,
          multiplier: 1,
          covThreshold: cfg.covIncrement ?? 0,
          isCommand: mapForm.isCommand,
          commandOptions: mapForm.isCommand
            ? {
                inputType: mapForm.isBoolean ? 'TOGGLE' : 'RANGE',
                min: 0,
                max: 100,
                step: 1,
                bacnetPriority: cfg.defaultWritePriority || 8,
                bacnetRelinquish: false,
                requireConfirmation: true,
              }
            : null,
        }),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['templates'] });
      queryClient.invalidateQueries({ queryKey: ['template', mapForm.templateId] });
      addToast({
        type: 'success',
        title: 'BACnet Point Mapped',
        message: `${mapForm.displayName} (${mapTargetObj?.objectType}:${mapTargetObj?.instance}) added to Template.`,
      });
      setMapTargetObj(null);
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Point Mapping Failed', message: err.message }),
  });

  const openPointMapper = (obj: any) => {
    const bacnetTpl =
      (templates as any[]).find((t) => String(t.protocol || '').startsWith('BACNET')) ||
      (templates as any[])[0];
    const firstMod = bacnetTpl?.modules?.[0];
    const isBinary = String(obj.objectType || '').startsWith('B');
    const isWritable = ['AO', 'AV', 'BO', 'BV', 'MSO', 'MSV'].includes(String(obj.objectType || ''));
    setMapTargetObj(obj);
    setMapForm({
      templateId: bacnetTpl?.id || '',
      moduleId: firstMod?.id || '',
      fieldName: toSnakeCase(obj.objectName || `${obj.objectType}_${obj.instance}`),
      displayName: obj.objectName || `${obj.objectType}:${obj.instance}`,
      unit: obj.units || '',
      isIeeeFloat: !isBinary,
      isBoolean: isBinary,
      isCommand: isWritable,
    });
  };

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
                    <th>Mapping</th>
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
                      <td>
                        <button
                          type="button"
                          className="btn btn-sm btn-sochiot-outline py-0 px-2 text-nowrap"
                          onClick={() => openPointMapper(o)}
                        >
                          Map to Template Field
                        </button>
                      </td>
                    </tr>
                  ))}
                  {objects.length === 0 && (
                    <tr><td colSpan={6} className="text-center text-secondary">Select a discovered device and click &quot;Objects&quot;.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
      </fieldset>

      {mapTargetObj && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(6,26,51,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-sm" style={{ borderRadius: 12 }}>
              <div className="modal-header">
                <div>
                  <h6 className="modal-title fw-bold">Map BACnet Point to Template Field</h6>
                  <div className="text-label-xs font-monospace">
                    {mapTargetObj.objectType}:{mapTargetObj.instance}:Present_Value
                  </div>
                </div>
                <button type="button" className="btn-close" onClick={() => setMapTargetObj(null)} />
              </div>
              <div className="modal-body">
                <div className="row g-2 mb-2">
                  <div className="col-6">
                    <label className="text-label-xs">Device Template *</label>
                    <select
                      className="form-select form-select-sm"
                      value={mapForm.templateId}
                      onChange={(e) => {
                        const tpl = (templates as any[]).find((t) => t.id === e.target.value);
                        setMapForm({
                          ...mapForm,
                          templateId: e.target.value,
                          moduleId: tpl?.modules?.[0]?.id || '',
                        });
                      }}
                    >
                      <option value="">Select Template...</option>
                      {(templates as any[]).map((t) => (
                        <option key={t.id} value={t.id}>{t.name} ({t.protocol})</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-6">
                    <label className="text-label-xs">Target Module *</label>
                    <select
                      className="form-select form-select-sm"
                      value={mapForm.moduleId}
                      onChange={(e) => setMapForm({ ...mapForm, moduleId: e.target.value })}
                    >
                      <option value="">Select Module...</option>
                      {((templates as any[]).find((t) => t.id === mapForm.templateId)?.modules || []).map((m: any) => (
                        <option key={m.id} value={m.id}>{m.name} (#{m.modNumber})</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="row g-2 mb-2">
                  <div className="col-6">
                    <label className="text-label-xs">Field Name (snake_case) *</label>
                    <input
                      className="form-control form-control-sm font-monospace"
                      value={mapForm.fieldName}
                      onChange={(e) => setMapForm({ ...mapForm, fieldName: e.target.value })}
                    />
                  </div>
                  <div className="col-6">
                    <label className="text-label-xs">Display Name *</label>
                    <input
                      className="form-control form-control-sm"
                      value={mapForm.displayName}
                      onChange={(e) => setMapForm({ ...mapForm, displayName: e.target.value })}
                    />
                  </div>
                </div>
                <div className="row g-2 align-items-center">
                  <div className="col-4">
                    <label className="text-label-xs">Unit</label>
                    <input
                      className="form-control form-control-sm"
                      value={mapForm.unit}
                      onChange={(e) => setMapForm({ ...mapForm, unit: e.target.value })}
                    />
                  </div>
                  <div className="col-4 pt-3">
                    <div className="form-check form-switch mb-0">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        checked={mapForm.isBoolean}
                        onChange={(e) => setMapForm({ ...mapForm, isBoolean: e.target.checked })}
                      />
                      <label className="form-check-label" style={{ fontSize: 12 }}>Boolean</label>
                    </div>
                  </div>
                  <div className="col-4 pt-3">
                    <div className="form-check form-switch mb-0">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        checked={mapForm.isCommand}
                        onChange={(e) => setMapForm({ ...mapForm, isCommand: e.target.checked })}
                      />
                      <label className="form-check-label" style={{ fontSize: 12 }}>Writable Cmd</label>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setMapTargetObj(null)}>Cancel</button>
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-primary"
                  disabled={!mapForm.moduleId || !mapForm.fieldName || mapPointMutation.isPending}
                  onClick={() => mapPointMutation.mutate()}
                >
                  {mapPointMutation.isPending ? 'Mapping...' : 'Save Event Field'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </ClusterWorkspaceShell>
  );
}
