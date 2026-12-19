import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import type { ClusterRecord } from '@/types/domain';
import { useUiStore } from '@/stores/uiStore';
import { ClusterWorkspaceShell } from '@/components/cluster/ClusterWorkspaceShell';
import {
  ConfigurationDrawer,
  FormSection,
  ProtocolTabs,
  StatusBadge,
  isCommsProtocolEnabled,
} from '@/components/common/Primitives';

const BAUD_RATES = [1200, 2400, 4800, 9600, 19200, 38400, 57600, 115200];

export default function ModbusRtuPage() {
  const { uuid = '' } = useParams<{ uuid: string }>();
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);

  const [cfg, setCfg] = useState<any>({
    hwUartRef: 'RS485_1',
    operatingMode: 'MASTER',
    localSlaveId: 1,
    baudRate: 9600,
    dataBits: 8,
    parity: 'NONE',
    stopBits: 1,
    responseTimeoutMs: 1000,
    interFrameDelayMs: 50,
    retries: 2,
    coalescingEnabled: true,
    maxRegisters: 60,
  });

  const [scanRange, setScanRange] = useState({ startId: 1, endId: 16 });
  const [scanDrawerOpen, setScanDrawerOpen] = useState(false);
  const [scanResult, setScanResult] = useState<any | null>(null);

  const { data: cluster } = useQuery<ClusterRecord>({
    queryKey: ['cluster', uuid],
    queryFn: () => apiFetch<ClusterRecord>(`/clusters/${uuid}`),
  });

  const { data: rtuData } = useQuery<any>({
    queryKey: ['cluster-modbus-rtu', uuid],
    queryFn: () => apiFetch<any>(`/clusters/${uuid}/comms/modbus-rtu`),
  });

  useEffect(() => {
    if (rtuData?.profile?.configJson) {
      setCfg({
        ...rtuData.profile.configJson,
        hwUartRef: rtuData.profile.hwUartRef || rtuData?.hardwareUartPorts?.[0]?.alias || 'rs485_1',
      });
    } else if (Array.isArray(rtuData?.hardwareUartPorts) && rtuData.hardwareUartPorts.length > 0) {
      setCfg((prev: any) => ({ ...prev, hwUartRef: rtuData.hardwareUartPorts[0].alias }));
    }
  }, [rtuData]);

  const saveMutation = useMutation({
    mutationFn: () =>
      apiFetch(`/clusters/${uuid}/comms/modbus-rtu`, {
        method: 'PUT',
        body: JSON.stringify({
          enabled: true,
          hwUartRef: cfg.hwUartRef,
          configJson: cfg,
        }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cluster-modbus-rtu', uuid] });
      queryClient.invalidateQueries({ queryKey: ['cluster', uuid] });
      addToast({ type: 'success', title: 'Modbus RTU Settings Saved' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Save Failed', message: err.message }),
  });

  const scanMutation = useMutation({
    mutationFn: () =>
      apiFetch(`/clusters/${uuid}/comms/modbus-rtu/scan`, {
        method: 'POST',
        body: JSON.stringify(scanRange),
      }),
    onSuccess: (res: any) => {
      setScanResult(res);
      setScanDrawerOpen(true);
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Scan Failed', message: err.message }),
  });

  const uartPorts = rtuData?.hardwareUartPorts || [];
  const activePort = uartPorts.find((p: any) => p.alias === cfg.hwUartRef) || uartPorts[0];
  const isProtocolEnabled = isCommsProtocolEnabled(cluster?.enabledProtocols, 'MODBUS_RTU');

  return (
    <ClusterWorkspaceShell uuid={uuid}>
      <ProtocolTabs
        clusterUuid={uuid}
        enabledProtocols={cluster?.enabledProtocols || []}
        activeProtocol="MODBUS_RTU"
      />

      <fieldset disabled={Boolean(cluster) && !isProtocolEnabled} style={{ opacity: cluster && !isProtocolEnabled ? 0.55 : 1 }}>
      <FormSection
        title="RS485 Serial Port & Framing Configuration"
        description="GPIO RX/TX/DE-RE pins are dynamically inherited from the Cluster's Hardware Model"
      >
        <div className="row g-3 mb-3">
          <div className="col-md-4">
            <label className="form-label fw-medium">Hardware RS485 Port</label>
            <select
              className="form-select"
              value={cfg.hwUartRef}
              onChange={(e) => setCfg({ ...cfg, hwUartRef: e.target.value })}
            >
              {uartPorts.map((p: any) => (
                <option key={p.alias} value={p.alias}>
                  {p.alias} ({p.uart}: RX {p.rxGpio ?? '?'}, TX {p.txGpio ?? '?'}, DE {p.deReGpio ?? 'Auto'})
                </option>
              ))}
            </select>
            {activePort && (
              <div className="text-label-xs mt-1">
                RX GPIO: <code>{activePort.rxGpio ?? '—'}</code> · TX GPIO: <code>{activePort.txGpio ?? '—'}</code> · DE/RE: <code>{activePort.deReGpio ?? 'Auto'}</code>
              </div>
            )}
          </div>

          <div className="col-md-4">
            <label className="form-label fw-medium">Operating Mode</label>
            <div className="btn-group w-100">
              {['MASTER', 'SLAVE'].map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`btn btn-sm ${cfg.operatingMode === m ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
                  onClick={() => setCfg({ ...cfg, operatingMode: m })}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {cfg.operatingMode === 'SLAVE' && (
            <div className="col-md-4">
              <label className="form-label fw-medium">Local Slave ID (1–247)</label>
              <input
                type="number"
                min={1}
                max={247}
                className="form-control"
                value={cfg.localSlaveId}
                onChange={(e) => setCfg({ ...cfg, localSlaveId: Number(e.target.value) })}
              />
            </div>
          )}
        </div>

        <div className="row g-3 mb-3">
          <div className="col-6 col-md-3">
            <label className="form-label fw-medium">Baud Rate</label>
            <select className="form-select" value={cfg.baudRate} onChange={(e) => setCfg({ ...cfg, baudRate: Number(e.target.value) })}>
              {BAUD_RATES.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </div>
          <div className="col-6 col-md-3">
            <label className="form-label fw-medium">Data Bits</label>
            <select className="form-select" value={cfg.dataBits} onChange={(e) => setCfg({ ...cfg, dataBits: Number(e.target.value) })}>
              <option value={8}>8</option>
              <option value={7}>7</option>
            </select>
          </div>
          <div className="col-6 col-md-3">
            <label className="form-label fw-medium">Parity</label>
            <select className="form-select" value={cfg.parity} onChange={(e) => setCfg({ ...cfg, parity: e.target.value })}>
              <option value="NONE">NONE</option>
              <option value="EVEN">EVEN</option>
              <option value="ODD">ODD</option>
            </select>
          </div>
          <div className="col-6 col-md-3">
            <label className="form-label fw-medium">Stop Bits</label>
            <select className="form-select" value={cfg.stopBits} onChange={(e) => setCfg({ ...cfg, stopBits: Number(e.target.value) })}>
              <option value={1}>1</option>
              <option value={2}>2</option>
            </select>
          </div>
        </div>

        <div className="row g-3 mb-3">
          <div className="col-6 col-md-3">
            <label className="form-label fw-medium">Response Timeout (ms)</label>
            <input type="number" min={100} max={10000} className="form-control" value={cfg.responseTimeoutMs} onChange={(e) => setCfg({ ...cfg, responseTimeoutMs: Number(e.target.value) })} />
          </div>
          <div className="col-6 col-md-3">
            <label className="form-label fw-medium">Inter-Frame Delay (ms)</label>
            <input type="number" min={0} max={5000} className="form-control" value={cfg.interFrameDelayMs} onChange={(e) => setCfg({ ...cfg, interFrameDelayMs: Number(e.target.value) })} />
          </div>
          <div className="col-6 col-md-2">
            <label className="form-label fw-medium">Retries (0–5)</label>
            <input type="number" min={0} max={5} className="form-control" value={cfg.retries} onChange={(e) => setCfg({ ...cfg, retries: Number(e.target.value) })} />
          </div>
          <div className="col-6 col-md-4">
            <label className="form-label fw-medium">Register Block Coalescing (Max 1–125)</label>
            <div className="input-group">
              <div className="input-group-text">
                <input type="checkbox" className="form-check-input mt-0" checked={cfg.coalescingEnabled} onChange={(e) => setCfg({ ...cfg, coalescingEnabled: e.target.checked })} />
              </div>
              <input type="number" min={1} max={125} className="form-control" disabled={!cfg.coalescingEnabled} value={cfg.maxRegisters} onChange={(e) => setCfg({ ...cfg, maxRegisters: Number(e.target.value) })} />
            </div>
          </div>
        </div>

        <button type="button" className="btn btn-sm btn-sochiot-primary" disabled={saveMutation.isPending} onClick={() => saveMutation.mutate()}>
          {saveMutation.isPending ? 'Saving...' : 'Save Modbus RTU Profile'}
        </button>
      </FormSection>

      {/* Slave Registry & Live Bus Scanner */}
      <div className="row g-3">
        <div className="col-12 col-lg-8">
          <div className="sochiot-card h-100">
            <h2 className="section-heading mb-3">RS485 Slave Registry</h2>
            <div className="table-responsive">
              <table className="table sochiot-table">
                <thead>
                  <tr>
                    <th>Slave ID</th>
                    <th>Device Name</th>
                    <th>Template</th>
                    <th>Latency</th>
                    <th>CRC Errors</th>
                    <th>Timeout %</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {(rtuData?.slaves || []).map((s: any) => (
                    <tr key={s.deviceUuid}>
                      <td className="fw-bold">{s.slaveId ?? '—'}</td>
                      <td>{s.name}</td>
                      <td>{s.templateName}</td>
                      <td>{s.lastPollLatencyMs} ms</td>
                      <td>{s.crcErrorCount}</td>
                      <td>{s.timeoutPct}%</td>
                      <td><StatusBadge status={s.status} /></td>
                    </tr>
                  ))}
                  {(!rtuData?.slaves || rtuData.slaves.length === 0) && (
                    <tr><td colSpan={7} className="text-center text-secondary">No Modbus RTU sub-devices attached yet.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="sochiot-card h-100">
            <h2 className="section-heading mb-2">Live Bus Scanner</h2>
            <p className="text-label-xs mb-3">Scan RS485 Slave IDs (1–247) and inspect TX/RX hex frames</p>
            <div className="row g-2 mb-3">
              <div className="col-6">
                <label className="text-label-xs">Start Slave ID</label>
                <input type="number" min={1} max={247} className="form-control form-control-sm" value={scanRange.startId} onChange={(e) => setScanRange({ ...scanRange, startId: Number(e.target.value) })} />
              </div>
              <div className="col-6">
                <label className="text-label-xs">End Slave ID</label>
                <input type="number" min={1} max={247} className="form-control form-control-sm" value={scanRange.endId} onChange={(e) => setScanRange({ ...scanRange, endId: Number(e.target.value) })} />
              </div>
            </div>
            <div className="d-flex gap-2">
              <button type="button" className="btn btn-sm btn-sochiot-primary flex-grow-1" disabled={scanMutation.isPending} onClick={() => scanMutation.mutate()}>
                <i className="bi bi-radar me-1" />
                {scanMutation.isPending ? 'Scanning...' : 'Start Bus Scan'}
              </button>
              {scanResult && (
                <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setScanDrawerOpen(true)}>
                  Frame Monitor
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Live Frame Monitor Drawer */}
      <ConfigurationDrawer
        open={scanDrawerOpen}
        title="Modbus RTU Live Frame Monitor"
        subtitle={scanResult?.simulatedResults ? 'Gateway Command Dispatched + Simulator Frames' : 'Live Gateway Frames'}
        onClose={() => setScanDrawerOpen(false)}
      >
        {scanResult && (
          <div>
            <div className="alert alert-info py-2" style={{ fontSize: 12 }}>
              Discovered <strong>{scanResult.discoveredSlaves?.length || 0}</strong> responding slave(s).
            </div>
            <div className="table-responsive">
              <table className="table sochiot-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>TX Hex</th>
                    <th>RX Hex</th>
                    <th>Latency / Exception</th>
                  </tr>
                </thead>
                <tbody>
                  {(scanResult.frames || []).map((f: any) => (
                    <tr key={f.slaveId}>
                      <td className="fw-bold">{f.slaveId}</td>
                      <td><code>{f.txHex}</code></td>
                      <td><code>{f.rxHex || 'TIMEOUT'}</code></td>
                      <td>
                        {f.exceptionCode ? (
                          <StatusBadge status="WARNING" label={`0x0${f.exceptionCode}: ${f.exceptionText}`} />
                        ) : f.responded ? (
                          <StatusBadge status="ONLINE" label={`${f.latencyMs} ms`} />
                        ) : (
                          <span className="text-secondary">No Reply</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </ConfigurationDrawer>
      </fieldset>
    </ClusterWorkspaceShell>
  );
}
