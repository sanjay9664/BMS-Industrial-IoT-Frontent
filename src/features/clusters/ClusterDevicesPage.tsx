import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowRight, Braces, Info, Plus, Radio, X } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import type { ClusterRecord } from '@/types/domain';
import { DEFAULT_MQTT_TOPICS, DEFAULT_MQTT_TOPIC_STATUS, useUiStore } from '@/stores/uiStore';
import { ClusterWorkspaceShell } from '@/components/cluster/ClusterWorkspaceShell';
import {
  MqttCredentialSelect,
  MqttTopicFields,
  collectUsedMqttProfileIds,
  resolveMqttProfilePayload,
} from '@/features/mqtt/MqttConfigFields';
import { DataTable, DataTableColumn } from '@/components/common/DataTable';
import {
  ConfigurationDrawer,
  ConfirmationModal,
  JsonViewer,
  StatusBadge,
} from '@/components/common/Primitives';

export default function ClusterDevicesPage() {
  const { uuid = '' } = useParams<{ uuid: string }>();
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);
  const mqttProfiles = useUiStore((s) => s.mqttProfiles);

  const [showAdd, setShowAdd] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<any | null>(null);
  const [thirdPartyModalDevice, setThirdPartyModalDevice] = useState<any | null>(null);
  const [issuedSecret, setIssuedSecret] = useState<any | null>(null);

  const [form, setForm] = useState({
    onboardingMode: 'NATIVE' as 'NATIVE' | 'LAN_BMS' | 'THIRD_PARTY',
    name: '',
    templateId: '',
    saveIntervalOverrideSec: '',
    slaveId: 1,
    hwId: '',
    tcpTargetId: '',
    tcpIp: '',
    tcpPort: 502,
    tcpUnitId: 1,
    bacnetInstance: 1001,
    bacnetIp: '192.168.10.21',
    opcuaEndpointId: '',
    opcuaNodePrefix: 'ns=2;s=Line1.',
    payloadFormat: 'JSON' as 'JSON' | 'HEX' | 'CSV',
    thirdPartyDeviceId: '',
    mqttProfileId: '',
    mqttTopics: { ...DEFAULT_MQTT_TOPICS },
    mqttTopicStatus: { ...DEFAULT_MQTT_TOPIC_STATUS },
    mappings: [{ incomingPath: '$.telemetry.v_r', templateFieldName: 'avg_voltage_ll', mappingType: 'JSONPATH' }],
  });

  const [testPayload, setTestPayload] = useState('{"telemetry": {"v_r": 231.4}}');
  const [testResult, setTestResult] = useState<any | null>(null);

  const { data: cluster } = useQuery<ClusterRecord>({
    queryKey: ['cluster', uuid],
    queryFn: () => apiFetch<ClusterRecord>(`/clusters/${uuid}`),
  });

  const { data: devices = [], isLoading, error, refetch } = useQuery<any[]>({
    queryKey: ['cluster-devices', uuid],
    queryFn: () => apiFetch<any[]>(`/clusters/${uuid}/devices`),
  });

  const { data: templates = [] } = useQuery<any[]>({
    queryKey: ['templates'],
    queryFn: () => apiFetch<any[]>('/templates'),
  });

  const { data: tcpComms } = useQuery<any>({
    queryKey: ['cluster-modbus-tcp', uuid],
    queryFn: () => apiFetch<any>(`/clusters/${uuid}/comms/modbus-tcp`),
  });

  const { data: opcuaEndpoints = [] } = useQuery<any[]>({
    queryKey: ['opcua-endpoints', uuid],
    queryFn: () => apiFetch<any[]>(`/comms/opcua/endpoints?clusterUuid=${uuid}`),
  });

  const { data: allClustersData } = useQuery<{ items: ClusterRecord[] }>({
    queryKey: ['clusters'],
    queryFn: () => apiFetch<{ items: ClusterRecord[] }>('/clusters?pageSize=200'),
  });
  const allClusters = allClustersData?.items || [];

  const selectedTemplate = templates.find((t: any) => t.id === form.templateId);

  const getTemplatesForMode = (mode: 'NATIVE' | 'LAN_BMS' | 'THIRD_PARTY') => {
    if (mode === 'NATIVE') {
      return templates.filter((t: any) => ['MODBUS_RTU', 'ONBOARD_IO'].includes(t.protocol));
    }
    if (mode === 'LAN_BMS') {
      return templates.filter((t: any) =>
        ['MODBUS_TCP', 'BACNET_IP', 'BACNET_MSTP', 'OPC_UA'].includes(t.protocol)
      );
    }
    const tp = templates.filter((t: any) => t.protocol === 'THIRD_PARTY');
    return tp.length > 0 ? tp : templates;
  };

  const modeTemplates = getTemplatesForMode(form.onboardingMode);

  const handleModeChange = (nextMode: 'NATIVE' | 'LAN_BMS' | 'THIRD_PARTY') => {
    const allowed = getTemplatesForMode(nextMode);
    const keepTemplate = allowed.some((t: any) => t.id === form.templateId);
    setForm((prev) => ({
      ...prev,
      onboardingMode: nextMode,
      templateId: keepTemplate ? prev.templateId : '',
    }));
  };

  const openDrawerForMode = (mode: 'NATIVE' | 'LAN_BMS' | 'THIRD_PARTY') => {
    const allowed = getTemplatesForMode(mode);
    setForm((prev) => ({
      ...prev,
      onboardingMode: mode,
      templateId: allowed.some((t: any) => t.id === prev.templateId) ? prev.templateId : '',
    }));
    setShowAdd(true);
  };

  const createMutation = useMutation({
    mutationFn: () => {
      const proto = selectedTemplate?.protocol || 'MODBUS_RTU';
      let protocolBinding: any = {};
      if (form.onboardingMode === 'NATIVE') {
        if (proto === 'MODBUS_RTU') {
          protocolBinding = { port: 'RS485_1', slaveId: Number(form.slaveId) };
        }
      } else if (form.onboardingMode === 'LAN_BMS') {
        if (proto === 'MODBUS_TCP') {
          protocolBinding = {
            targetId: form.tcpTargetId || undefined,
            hostIp: form.tcpIp,
            port: Number(form.tcpPort),
            unitId: Number(form.tcpUnitId),
          };
        } else if (proto.startsWith('BACNET')) {
          protocolBinding = { deviceInstance: Number(form.bacnetInstance), ip: form.bacnetIp };
        } else if (proto === 'OPC_UA') {
          protocolBinding = { endpointId: form.opcuaEndpointId, nodePrefix: form.opcuaNodePrefix };
        }
      } else if (form.onboardingMode === 'THIRD_PARTY') {
        protocolBinding = {
          ...(form.thirdPartyDeviceId.trim() ? { deviceId: form.thirdPartyDeviceId.trim() } : {}),
          payloadFormat: form.payloadFormat,
          ...resolveMqttProfilePayload(form.mqttProfileId, mqttProfiles),
          mqttTopics: form.mqttTopics,
          mqttTopicStatus: form.mqttTopicStatus,
        };
      }

      return apiFetch(`/clusters/${uuid}/devices`, {
        method: 'POST',
        body: JSON.stringify({
          onboardingMode: form.onboardingMode,
          name: form.name,
          templateId: form.templateId,
          saveIntervalOverrideSec: form.saveIntervalOverrideSec ? Number(form.saveIntervalOverrideSec) : null,
          hwId:
            form.onboardingMode === 'NATIVE'
              ? form.hwId || undefined
              : form.onboardingMode === 'THIRD_PARTY'
                ? form.thirdPartyDeviceId.trim() || undefined
                : undefined,
          protocolBinding,
          payloadFormat: form.payloadFormat,
          mappings: form.mappings,
        }),
      });
    },
    onSuccess: (res: any) => {
      queryClient.invalidateQueries({ queryKey: ['cluster-devices', uuid] });
      queryClient.invalidateQueries({ queryKey: ['cluster', uuid] });
      setShowAdd(false);
      setForm((prev) => ({
        ...prev,
        mqttProfileId: '',
        thirdPartyDeviceId: '',
      }));
      if (res.oneTimePassword) {
        setIssuedSecret({
          deviceName: res.device.name,
          deviceUuid: res.device.deviceUuid,
          ...(res.device.hwId ? { deviceId: res.device.hwId } : {}),
          oneTimePassword: res.oneTimePassword,
        });
      }
      addToast({ type: 'success', title: 'Sub-Device Onboarded' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Onboard Failed', message: err.message }),
  });

  const deleteMutation = useMutation({
    mutationFn: (deviceUuid: string) => apiFetch(`/devices/${deviceUuid}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cluster-devices', uuid] });
      setDeleteTarget(null);
      addToast({ type: 'success', title: 'Device Removed' });
    },
  });

  const regenCredsMutation = useMutation({
    mutationFn: (d: any) =>
      apiFetch(`/devices/${d.deviceUuid}/third-party-creds`, {
        method: 'POST',
        body: JSON.stringify({
          payloadFormat: form.payloadFormat,
          mappings: form.mappings,
        }),
      }),
    onSuccess: (res: any) => {
      queryClient.invalidateQueries({ queryKey: ['cluster-devices', uuid] });
      setIssuedSecret(res);
      addToast({ type: 'success', title: 'Third-Party MQTT Credentials Regenerated' });
    },
  });

  const testPayloadMutation = useMutation({
    mutationFn: (deviceUuid: string) =>
      apiFetch(`/devices/${deviceUuid}/test-third-party-payload`, {
        method: 'POST',
        body: JSON.stringify({
          payload: testPayload,
          format: form.payloadFormat,
          mappings: form.mappings,
        }),
      }),
    onSuccess: (res: any) => setTestResult(res),
  });

  const columns: DataTableColumn<any>[] = [
    {
      key: 'name',
      header: 'Device Name',
      sortable: true,
      render: (d) => <span className="fw-semibold">{d.name}</span>,
    },
    {
      key: 'deviceUuid',
      header: 'Device UUID',
      render: (d) => <code style={{ fontSize: 11 }}>{d.deviceUuid.slice(0, 8)}...</code>,
    },
    { key: 'onboardingMode', header: 'Type' },
    { key: 'template', header: 'Template', render: (d) => d.template?.name || '—' },
    { key: 'protocol', header: 'Protocol', render: (d) => <code>{d.template?.protocol}</code> },
    {
      key: 'protocolBindingJson',
      header: 'Protocol Address',
      render: (d) => <code style={{ fontSize: 11 }}>{JSON.stringify(d.protocolBindingJson || {})}</code>,
    },
    { key: 'status', header: 'Status', render: (d) => <StatusBadge status={d.status} /> },
    {
      key: 'lastSeenAt',
      header: 'Last Seen',
      render: (d) => (d.lastSeenAt ? new Date(d.lastSeenAt).toLocaleString() : 'Never'),
    },
    {
      key: 'resyncRequired',
      header: 'Sync',
      render: (d) => <StatusBadge status={d.resyncRequired ? 'PENDING' : 'SYNCED'} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (d) => (
        <div className="d-flex gap-1">
          <Link to={`/events?clusterUuid=${uuid}&deviceUuid=${d.deviceUuid}`} className="btn btn-sm btn-sochiot-outline">
            Events
          </Link>
          {d.onboardingMode === 'THIRD_PARTY' && (
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline"
              onClick={() => {
                setThirdPartyModalDevice(d);
                setForm((f) => ({
                  ...f,
                  payloadFormat: d.thirdPartyCredentials?.payloadFormat || 'JSON',
                  mappings: d.thirdPartyMappings?.length ? d.thirdPartyMappings : f.mappings,
                }));
              }}
            >
              MQTT
            </button>
          )}
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            onClick={() => setDeleteTarget(d)}
          >
            <i className="bi bi-trash" />
          </button>
        </div>
      ),
    },
  ];

  const tcpTargets = tcpComms?.profile?.configJson?.targets || [];

  return (
    <ClusterWorkspaceShell uuid={uuid}>
      <div className="sochiot-card">
        <DataTable
          data={devices}
          columns={columns}
          loading={isLoading}
          error={(error as Error)?.message}
          onRetry={() => refetch()}
          searchPlaceholder="Search device name, UUID, address..."
          toolbarRight={
            <div className="d-flex flex-wrap gap-2">
              <button
                type="button"
                className="btn btn-sm btn-sochiot-outline"
                onClick={() => openDrawerForMode('THIRD_PARTY')}
              >
                <i className="bi bi-broadcast me-1" />
                Add Third Party
              </button>
              <button
                type="button"
                className="btn btn-sm btn-sochiot-primary"
                onClick={() => openDrawerForMode('NATIVE')}
              >
                <i className="bi bi-plus-lg me-1" />
                Add Device
              </button>
            </div>
          }
        />
      </div>

      {/* Add Sub-Device Drawer */}
      <ConfigurationDrawer
        open={showAdd}
        title="Add Sub-Device / Industrial Endpoint"
        subtitle="Select onboarding mode and bind to a Device Template and Cluster communication pipe"
        onClose={() => setShowAdd(false)}
        footer={
          <>
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setShowAdd(false)}>Cancel</button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary"
              disabled={!form.name || !form.templateId || createMutation.isPending}
              onClick={() => createMutation.mutate()}
            >
              {createMutation.isPending ? 'Adding...' : 'Create Device'}
            </button>
          </>
        }
      >
        {/* 3 Distinct Selection Cards */}
        <label className="form-label fw-bold">1. Onboarding Mode</label>
        <div className="row g-2 mb-3">
          {[
            { key: 'NATIVE', title: 'Native Sub-Device', desc: 'Modbus RTU / On-Board I/O', icon: 'bi-cpu' },
            { key: 'LAN_BMS', title: 'LAN / BMS Protocol', desc: 'Modbus TCP / BACnet / OPC UA', icon: 'bi-ethernet' },
            { key: 'THIRD_PARTY', title: 'Third-Party MQTT', desc: 'Direct JSON / Hex / CSV', icon: 'bi-broadcast' },
          ].map((card) => {
            const active = form.onboardingMode === card.key;
            return (
              <div key={card.key} className="col-4">
                <div
                  role="button"
                  onClick={() => handleModeChange(card.key as any)}
                  className={`p-2 rounded-3 border h-100 ${active ? 'border-primary bg-primary-subtle' : 'bg-white'}`}
                >
                  <i className={`bi ${card.icon} text-primary`} />
                  <div className="fw-semibold mt-1" style={{ fontSize: 12 }}>{card.title}</div>
                  <div className="text-label-xs" style={{ fontSize: 10.5 }}>{card.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mode-Specific Settings (No shared common block across modes) */}
        {form.onboardingMode === 'NATIVE' && (
          <div key="NATIVE" className="border rounded-3 p-3 bg-light">
            <h6 className="fw-bold mb-3">
              <i className="bi bi-cpu me-2 text-primary" />
              2. Native Sub-Device Settings (Modbus RTU / On-Board I/O)
            </h6>

            <div className="mb-3">
              <label className="form-label fw-medium">Device Name *</label>
              <input
                className="form-control bg-white"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Chiller Energy Meter 01"
              />
            </div>

            <div className="row g-2 mb-3">
              <div className="col-8">
                <label className="form-label fw-medium">RS485 / On-Board Template *</label>
                <select
                  className="form-select bg-white"
                  value={form.templateId}
                  onChange={(e) => setForm({ ...form, templateId: e.target.value })}
                >
                  <option value="">Select Native Template...</option>
                  {modeTemplates.map((t: any) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.protocol})
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-4">
                <label className="form-label fw-medium">Save Interval (s)</label>
                <input
                  type="number"
                  className="form-control bg-white"
                  value={form.saveIntervalOverrideSec}
                  onChange={(e) => setForm({ ...form, saveIntervalOverrideSec: e.target.value })}
                  placeholder="Default"
                />
              </div>
            </div>

            {selectedTemplate?.protocol === 'ONBOARD_IO' ? (
              <div className="border rounded-3 p-2 bg-white text-secondary" style={{ fontSize: 12 }}>
                <i className="bi bi-diagram-2 me-1 text-primary" />
                Bound directly to the Cluster&apos;s On-Board GPIO &amp; I2C Expander channels.
              </div>
            ) : (
              <div className="border rounded-3 p-3 bg-white">
                <h6 className="fw-bold mb-2" style={{ fontSize: 13 }}>Modbus RTU Bus Addressing</h6>
                <div className="row g-2">
                  <div className="col-5">
                    <label className="text-label-xs">Slave ID (1–247)</label>
                    <input
                      type="number"
                      min={1}
                      max={247}
                      className="form-control form-control-sm"
                      value={form.slaveId}
                      onChange={(e) => {
                        const sid = Number(e.target.value);
                        setForm({
                          ...form,
                          slaveId: sid,
                          hwId: `${cluster?.hwId || ''}${sid}`,
                        });
                      }}
                    />
                  </div>
                  <div className="col-7">
                    <label className="text-label-xs">Auto-Generated hwId</label>
                    <input
                      className="form-control form-control-sm font-monospace"
                      value={form.hwId || `${cluster?.hwId || ''}${form.slaveId}`}
                      onChange={(e) => setForm({ ...form, hwId: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {form.onboardingMode === 'LAN_BMS' && (
          <div key="LAN_BMS" className="border rounded-3 p-3 bg-light">
            <h6 className="fw-bold mb-3">
              <i className="bi bi-ethernet me-2 text-primary" />
              2. LAN / BMS Protocol Settings (Modbus TCP / BACnet / OPC UA)
            </h6>

            <div className="mb-3">
              <label className="form-label fw-medium">LAN Endpoint Name *</label>
              <input
                className="form-control bg-white"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., AHU-01 BACnet Controller"
              />
            </div>

            <div className="row g-2 mb-3">
              <div className="col-8">
                <label className="form-label fw-medium">LAN / BMS Template *</label>
                <select
                  className="form-select bg-white"
                  value={form.templateId}
                  onChange={(e) => setForm({ ...form, templateId: e.target.value })}
                >
                  <option value="">Select LAN Protocol Template...</option>
                  {modeTemplates.map((t: any) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.protocol})
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-4">
                <label className="form-label fw-medium">Poll Interval (s)</label>
                <input
                  type="number"
                  className="form-control bg-white"
                  value={form.saveIntervalOverrideSec}
                  onChange={(e) => setForm({ ...form, saveIntervalOverrideSec: e.target.value })}
                  placeholder="Default"
                />
              </div>
            </div>

            {!selectedTemplate && (
              <div className="border rounded-3 p-2 bg-white text-secondary" style={{ fontSize: 12 }}>
                Select a Modbus TCP, BACnet, or OPC UA template above to configure network IP, Port, Instance, or Endpoint Node Prefix.
              </div>
            )}

            {selectedTemplate?.protocol === 'MODBUS_TCP' && (
              <div className="border rounded-3 p-3 bg-white">
                <h6 className="fw-bold mb-2" style={{ fontSize: 13 }}>Modbus TCP Target Binding</h6>
                <div className="mb-2">
                  <label className="text-label-xs">Saved TCP Target</label>
                  <select
                    className="form-select form-select-sm"
                    value={form.tcpTargetId}
                    onChange={(e) => {
                      const t = tcpTargets.find((x: any) => x.id === e.target.value);
                      setForm({
                        ...form,
                        tcpTargetId: e.target.value,
                        tcpIp: t?.hostIp || form.tcpIp,
                        tcpPort: t?.tcpPort || 502,
                        tcpUnitId: t?.unitId || 1,
                      });
                    }}
                  >
                    <option value="">Custom IP / Port</option>
                    {tcpTargets.map((t: any) => (
                      <option key={t.id} value={t.id}>{t.targetName} ({t.hostIp}:{t.tcpPort})</option>
                    ))}
                  </select>
                </div>
                <div className="row g-2">
                  <div className="col-6">
                    <label className="text-label-xs">IP Address</label>
                    <input className="form-control form-control-sm" value={form.tcpIp} onChange={(e) => setForm({ ...form, tcpIp: e.target.value })} />
                  </div>
                  <div className="col-3">
                    <label className="text-label-xs">Port</label>
                    <input type="number" className="form-control form-control-sm" value={form.tcpPort} onChange={(e) => setForm({ ...form, tcpPort: Number(e.target.value) })} />
                  </div>
                  <div className="col-3">
                    <label className="text-label-xs">Unit ID</label>
                    <input type="number" className="form-control form-control-sm" value={form.tcpUnitId} onChange={(e) => setForm({ ...form, tcpUnitId: Number(e.target.value) })} />
                  </div>
                </div>
              </div>
            )}

            {selectedTemplate?.protocol?.startsWith('BACNET') && (
              <div className="border rounded-3 p-3 bg-white">
                <h6 className="fw-bold mb-2" style={{ fontSize: 13 }}>BACnet Device Binding</h6>
                <div className="row g-2">
                  <div className="col-6">
                    <label className="text-label-xs">Device Instance</label>
                    <input type="number" className="form-control form-control-sm" value={form.bacnetInstance} onChange={(e) => setForm({ ...form, bacnetInstance: Number(e.target.value) })} />
                  </div>
                  <div className="col-6">
                    <label className="text-label-xs">IP / MAC</label>
                    <input className="form-control form-control-sm" value={form.bacnetIp} onChange={(e) => setForm({ ...form, bacnetIp: e.target.value })} />
                  </div>
                </div>
              </div>
            )}

            {selectedTemplate?.protocol === 'OPC_UA' && (
              <div className="border rounded-3 p-3 bg-white">
                <h6 className="fw-bold mb-2" style={{ fontSize: 13 }}>OPC UA Endpoint Binding</h6>
                <div className="mb-2">
                  <label className="text-label-xs">Server Endpoint</label>
                  <select className="form-select form-select-sm" value={form.opcuaEndpointId} onChange={(e) => setForm({ ...form, opcuaEndpointId: e.target.value })}>
                    <option value="">Select Endpoint...</option>
                    {opcuaEndpoints.map((ep: any) => (
                      <option key={ep.id} value={ep.id}>{ep.profileName} ({ep.endpointUrl})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-label-xs">Node Prefix</label>
                  <input className="form-control form-control-sm font-monospace" value={form.opcuaNodePrefix} onChange={(e) => setForm({ ...form, opcuaNodePrefix: e.target.value })} />
                </div>
              </div>
            )}
          </div>
        )}

        {form.onboardingMode === 'THIRD_PARTY' && (
          <div key="THIRD_PARTY" className="border rounded-3 p-3 bg-light">
            <h6 className="fw-bold mb-3">
              <i className="bi bi-broadcast me-2 text-primary" />
              2. Third-Party MQTT Settings (Direct JSON / Hex / CSV)
            </h6>

            <div className="mb-3">
              <label className="form-label fw-medium">MQTT Publisher Device Name *</label>
              <input
                className="form-control bg-white"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g., Roof Solar Inverter MQTT"
              />
            </div>

            <div className="row g-2 mb-3">
              <div className="col-8">
                <label className="form-label fw-medium">Device Template *</label>
                <select
                  className="form-select bg-white"
                  value={form.templateId}
                  onChange={(e) => setForm({ ...form, templateId: e.target.value })}
                >
                  <option value="">Select Device Template...</option>
                  {modeTemplates.map((t: any) => (
                    <option key={t.id} value={t.id}>
                      {t.name} ({t.protocol})
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-4">
                <label className="form-label fw-medium">Retention Interval (s)</label>
                <input
                  type="number"
                  className="form-control bg-white"
                  value={form.saveIntervalOverrideSec}
                  onChange={(e) => setForm({ ...form, saveIntervalOverrideSec: e.target.value })}
                  placeholder="Default"
                />
              </div>
            </div>

            <div className="sochiot-mqtt-panel mb-3">
              <div className="sochiot-mqtt-panel-header">
                <span className="sochiot-mqtt-icon-badge">
                  <Radio size={15} />
                </span>
                <div>
                  <h6 className="sochiot-mqtt-panel-title">MQTT Credential &amp; Topic Configuration</h6>
                  <div className="sochiot-mqtt-panel-subtitle">
                    Select a credential profile and set each MQTT topic Active or Inactive.
                  </div>
                </div>
              </div>
              <div className="mb-3">
                <MqttCredentialSelect
                  includeDefault={false}
                  value={form.mqttProfileId}
                  disabledProfileIds={collectUsedMqttProfileIds({
                    existingDevices: devices,
                    clusters: allClusters,
                  })}
                  onChange={(mqttProfileId) => setForm({ ...form, mqttProfileId })}
                />
              </div>
              <div className="pt-3 border-top" style={{ borderColor: '#EDF2F7' }}>
                <MqttTopicFields
                  colClass="col-12"
                  value={form.mqttTopics}
                  onChange={(mqttTopics) => setForm({ ...form, mqttTopics })}
                  statusValue={form.mqttTopicStatus}
                  onStatusChange={(mqttTopicStatus) => setForm({ ...form, mqttTopicStatus })}
                />
              </div>
            </div>

            <div className="sochiot-mqtt-panel sochiot-mqtt-scope">
              <div className="sochiot-mqtt-panel-header">
                <span className="sochiot-mqtt-icon-badge is-success">
                  <Braces size={15} />
                </span>
                <div>
                  <h6 className="sochiot-mqtt-panel-title">MQTT Payload Ingestion Mapping</h6>
                  <div className="sochiot-mqtt-panel-subtitle">
                    Map incoming third-party payload keys to Device Template field names.
                  </div>
                </div>
              </div>

              <div className="row g-2 mb-3">
                <div className="col-sm-6">
                  <label className="sochiot-topic-label">Device ID</label>
                  <input
                    className="form-control sochiot-mqtt-select font-monospace bg-white"
                    value={form.thirdPartyDeviceId}
                    onChange={(e) => setForm({ ...form, thirdPartyDeviceId: e.target.value })}
                    placeholder="e.g., INV-ROOF-01"
                  />
                </div>
                <div className="col-sm-6">
                  <label className="sochiot-topic-label">Payload Format</label>
                  <select
                    className="form-select sochiot-mqtt-select bg-white"
                    value={form.payloadFormat}
                    onChange={(e) => setForm({ ...form, payloadFormat: e.target.value as any })}
                  >
                    <option value="JSON">JSON</option>
                    <option value="HEX">Hex / Binary</option>
                    <option value="CSV">CSV</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-top" style={{ borderColor: '#EDF2F7' }}>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <div className="row g-2 flex-grow-1 me-2">
                    <div className="col-6">
                      <span className="sochiot-topic-label mb-0">Incoming Path / Key</span>
                    </div>
                    <div className="col-6">
                      <span className="sochiot-topic-label mb-0">Template Field</span>
                    </div>
                  </div>
                  <span style={{ width: 34 }} />
                </div>

                <div className="d-flex flex-column gap-2">
                  {form.mappings.map((m, idx) => (
                    <div key={idx} className="sochiot-mapping-row">
                      <input
                        className="form-control font-monospace flex-grow-1"
                        style={{ minWidth: 0 }}
                        value={m.incomingPath}
                        onChange={(e) => {
                          const next = [...form.mappings];
                          next[idx] = { ...m, incomingPath: e.target.value };
                          setForm({ ...form, mappings: next });
                        }}
                        placeholder="$.telemetry.v_r"
                      />
                      <ArrowRight size={14} className="text-secondary flex-shrink-0" />
                      <input
                        className="form-control font-monospace flex-grow-1"
                        style={{ minWidth: 0 }}
                        value={m.templateFieldName}
                        onChange={(e) => {
                          const next = [...form.mappings];
                          next[idx] = { ...m, templateFieldName: e.target.value };
                          setForm({ ...form, mappings: next });
                        }}
                        placeholder="avg_voltage_ll"
                      />
                      <button
                        type="button"
                        className="btn sochiot-icon-remove"
                        aria-label={`Remove mapping row ${idx + 1}`}
                        title="Remove mapping row"
                        onClick={() => setForm({ ...form, mappings: form.mappings.filter((_, i) => i !== idx) })}
                      >
                        <X size={14} strokeWidth={2.25} />
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-outline d-inline-flex align-items-center gap-1 mt-3 px-3"
                  onClick={() =>
                    setForm({
                      ...form,
                      mappings: [...form.mappings, { incomingPath: '', templateFieldName: '', mappingType: 'JSONPATH' }],
                    })
                  }
                >
                  <Plus size={14} />
                  Add Mapping Row
                </button>
              </div>

              <div className="sochiot-mqtt-summary-bar mt-3">
                <Info size={14} className="text-primary flex-shrink-0" />
                <span>
                  A dedicated MQTT username (<code>deviceUuid</code>), topic, and one-time broker password will be issued upon creation.
                </span>
              </div>
            </div>
          </div>
        )}
      </ConfigurationDrawer>

      {/* Third-Party MQTT Config & Test Simulator Drawer */}
      <ConfigurationDrawer
        open={Boolean(thirdPartyModalDevice)}
        title="Third-Party Direct MQTT Configuration"
        subtitle={thirdPartyModalDevice?.name}
        onClose={() => {
          setThirdPartyModalDevice(null);
          setTestResult(null);
        }}
      >
        {thirdPartyModalDevice && (
          <div>
            {thirdPartyModalDevice.protocolBindingJson?.mqttProfileName && (
              <div className="mb-3">
                <label className="text-label-xs">MQTT Credential Profile</label>
                <input
                  className="form-control bg-light"
                  readOnly
                  value={thirdPartyModalDevice.protocolBindingJson.mqttProfileName}
                />
              </div>
            )}
            {(thirdPartyModalDevice.hwId || thirdPartyModalDevice.protocolBindingJson?.deviceId) && (
              <div className="mb-3">
                <label className="text-label-xs">Device ID</label>
                <input
                  className="form-control font-monospace bg-light"
                  readOnly
                  value={thirdPartyModalDevice.hwId || thirdPartyModalDevice.protocolBindingJson?.deviceId}
                />
              </div>
            )}
            <div className="mb-3">
              <label className="text-label-xs">Ingestion Topic</label>
              <input
                className="form-control font-monospace bg-light"
                readOnly
                value={thirdPartyModalDevice.thirdPartyCredentials?.ingestionTopic || `ext/${cluster?.tenantId}/${thirdPartyModalDevice.deviceUuid}/up`}
              />
            </div>
            <div className="mb-3">
              <label className="text-label-xs">MQTT Username</label>
              <input
                className="form-control font-monospace bg-light"
                readOnly
                value={thirdPartyModalDevice.thirdPartyCredentials?.mqttUsername || 'Not generated'}
              />
            </div>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary mb-3"
              onClick={() => regenCredsMutation.mutate(thirdPartyModalDevice)}
            >
              Regenerate One-Time Password & Save Mappings
            </button>

            <hr />
            <h6 className="fw-bold">Live Test Payload Simulator</h6>
            <textarea
              className="form-control font-monospace mb-2"
              rows={3}
              value={testPayload}
              onChange={(e) => setTestPayload(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline mb-2"
              onClick={() => testPayloadMutation.mutate(thirdPartyModalDevice.deviceUuid)}
            >
              Run Test Payload
            </button>
            {testResult && <JsonViewer data={testResult} title="Mapped Output" />}
          </div>
        )}
      </ConfigurationDrawer>

      {/* One-Time Password Display Modal */}
      {issuedSecret && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(6,26,51,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0" style={{ borderRadius: 12 }}>
              <div className="modal-header">
                <h6 className="modal-title fw-bold">One-Time MQTT Credentials Issued</h6>
                <button type="button" className="btn-close" onClick={() => setIssuedSecret(null)} />
              </div>
              <div className="modal-body">
                <div className="alert alert-warning py-2" style={{ fontSize: 12 }}>
                  Copy the password now. It is hashed in PostgreSQL and will not be shown again.
                </div>
                <JsonViewer data={issuedSecret} />
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmationModal
        open={Boolean(deleteTarget)}
        title="Remove Sub-Device"
        message={`Delete "${deleteTarget?.name}" and trigger cluster resync?`}
        confirmLabel="Remove"
        danger
        loading={deleteMutation.isPending}
        onConfirm={() => deleteMutation.mutate(deleteTarget.deviceUuid)}
        onCancel={() => setDeleteTarget(null)}
      />
    </ClusterWorkspaceShell>
  );
}
