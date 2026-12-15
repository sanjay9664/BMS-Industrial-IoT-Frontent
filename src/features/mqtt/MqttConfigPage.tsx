import React, { useState } from 'react';
import { Pencil, Plus, Radio, RotateCcw, Save, Server, ShieldCheck, Trash2 } from 'lucide-react';
import {
  DEFAULT_MQTT_CONFIG,
  MqttConfigData,
  MqttConfigProfile,
  useUiStore,
} from '@/stores/uiStore';
import { ConfirmationModal, PageHeader, StatusBadge } from '@/components/common/Primitives';
import { MqttCredentialFields } from '@/features/mqtt/MqttConfigFields';

export default function MqttConfigPage() {
  const mqttProfiles = useUiStore((s) => s.mqttProfiles);
  const addMqttProfile = useUiStore((s) => s.addMqttProfile);
  const updateMqttProfile = useUiStore((s) => s.updateMqttProfile);
  const deleteMqttProfile = useUiStore((s) => s.deleteMqttProfile);
  const addToast = useUiStore((s) => s.addToast);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<MqttConfigProfile | null>(null);
  const [form, setForm] = useState<MqttConfigData>({ ...DEFAULT_MQTT_CONFIG });

  const resetForm = () => {
    setEditingId(null);
    setForm({ ...DEFAULT_MQTT_CONFIG });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned: MqttConfigData = {
      name: form.name.trim(),
      brokerUrl: form.brokerUrl.trim(),
      port: String(form.port || '1883').trim(),
      userId: form.userId.trim(),
      password: form.password,
      subtopic: form.subtopic.trim(),
      clientId: form.clientId.trim(),
      cycleDelaySec: String(form.cycleDelaySec || '5').trim(),
    };

    if (!cleaned.name) {
      addToast({ type: 'error', title: 'Config Name Required', message: 'Please give this MQTT Config a name.' });
      return;
    }

    if (editingId) {
      updateMqttProfile(editingId, cleaned);
      addToast({ type: 'success', title: 'MQTT Config Updated', message: `"${cleaned.name}" updated.` });
    } else {
      addMqttProfile(cleaned);
      addToast({
        type: 'success',
        title: 'MQTT Config Created',
        message: `"${cleaned.name}" is now selectable in Cluster & Third-Party dropdowns.`,
      });
    }
    resetForm();
  };

  const handleEdit = (profile: MqttConfigProfile) => {
    setEditingId(profile.id);
    setForm({
      name: profile.name,
      brokerUrl: profile.brokerUrl,
      port: profile.port,
      userId: profile.userId,
      password: profile.password,
      subtopic: profile.subtopic,
      clientId: profile.clientId,
      cycleDelaySec: profile.cycleDelaySec,
    });
  };

  return (
    <div className="sochiot-mqtt-scope">
      <PageHeader
        title="MQTT Config"
        subtitle="Create named MQTT credential profiles here and select them by name in Cluster Topic Configuration or Third-Party MQTT onboarding."
        breadcrumbs={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'MQTT Config' }]}
        actions={<StatusBadge status={mqttProfiles.length > 0 ? 'ACTIVE' : 'PENDING'} />}
      />

      <div className="row g-4">
        <div className="col-lg-6">
          <form onSubmit={handleSubmit} className="sochiot-card p-4" autoComplete="off">
            <div className="d-flex align-items-center gap-3 mb-3 pb-3 border-bottom">
              <span className="sochiot-mqtt-icon-badge">
                <Radio size={18} />
              </span>
              <div>
                <h5 className="fw-bold mb-0" style={{ color: 'var(--sochiot-navy)', fontSize: 16 }}>
                  {editingId ? 'Edit MQTT Config' : 'Create MQTT Config'}
                </h5>
                <div className="text-secondary mt-1" style={{ fontSize: 12.5 }}>
                  Credentials entered here appear by Config Name in Cluster and Add Third Party dropdowns.
                </div>
              </div>
            </div>

            <MqttCredentialFields value={form} onChange={setForm} />

            <div className="d-flex flex-wrap justify-content-end gap-2 mt-4 pt-3 border-top">
              <button
                type="button"
                className="btn btn-sm btn-sochiot-outline d-inline-flex align-items-center gap-1 px-3 py-2"
                onClick={resetForm}
              >
                <RotateCcw size={14} />
                {editingId ? 'Cancel Edit' : 'Clear'}
              </button>
              <button
                type="submit"
                className="btn btn-sm btn-sochiot-primary d-inline-flex align-items-center gap-1 px-3 py-2"
              >
                {editingId ? <Save size={14} /> : <Plus size={14} />}
                {editingId ? 'Update Config' : 'Create MQTT Config'}
              </button>
            </div>
          </form>
        </div>

        <div className="col-lg-6">
          <div className="sochiot-card p-4">
            <div className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
              <div className="d-flex align-items-center gap-2">
                <h5 className="fw-bold mb-0" style={{ color: 'var(--sochiot-navy)', fontSize: 16 }}>
                  Available MQTT Configs
                </h5>
                <span
                  className="badge rounded-pill"
                  style={{
                    backgroundColor: 'rgba(6, 159, 240, 0.12)',
                    color: '#0284C7',
                    fontSize: 11.5,
                    fontWeight: 600,
                    padding: '4px 10px',
                  }}
                >
                  {mqttProfiles.length + 1}
                </span>
              </div>
            </div>

            <div className="sochiot-mqtt-profile-card is-default mb-3">
              <div className="d-flex justify-content-between align-items-center gap-2">
                <div className="d-flex align-items-center gap-3">
                  <span className="sochiot-mqtt-icon-badge is-success">
                    <ShieldCheck size={17} />
                  </span>
                  <div>
                    <div className="fw-semibold" style={{ fontSize: 14, color: 'var(--sochiot-navy)' }}>
                      Default (Platform MQTT)
                    </div>
                    <div className="text-secondary mt-1" style={{ fontSize: 12 }}>
                      Built-in default broker credentials used when no custom MQTT Config is selected.
                    </div>
                  </div>
                </div>
                <StatusBadge status="ACTIVE" />
              </div>
            </div>

            {mqttProfiles.length === 0 ? (
              <div className="border rounded-3 p-4 text-center text-secondary bg-light" style={{ fontSize: 13 }}>
                No custom MQTT Configs created yet. Fill the form on the left to add one for Clusters or Third-Party devices.
              </div>
            ) : (
              <div className="d-flex flex-column gap-3">
                {mqttProfiles.map((p) => (
                  <div key={p.id} className="sochiot-mqtt-profile-card">
                    <div className="d-flex justify-content-between align-items-start gap-3">
                      <div className="d-flex align-items-start gap-3 flex-grow-1" style={{ minWidth: 0 }}>
                        <span className="sochiot-mqtt-icon-badge mt-1">
                          <Server size={16} />
                        </span>
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div className="d-flex align-items-center flex-wrap gap-2">
                            <span className="fw-semibold" style={{ fontSize: 14, color: 'var(--sochiot-navy)' }}>
                              {p.name}
                            </span>
                            <span
                              className="badge"
                              style={{
                                backgroundColor: '#F1F5F9',
                                color: '#334155',
                                fontWeight: 500,
                                fontSize: 11.5,
                                border: '1px solid #E2E8F0',
                              }}
                            >
                              {p.brokerUrl || 'No Broker'}:{p.port || '1883'}
                            </span>
                          </div>
                          <div className="d-flex flex-wrap gap-2 mt-2">
                            <span className="sochiot-mqtt-chip">
                              <span className="sochiot-mqtt-chip-label">User ID</span>
                              <span className="sochiot-mqtt-chip-val">{p.userId || '—'}</span>
                            </span>
                            <span className="sochiot-mqtt-chip">
                              <span className="sochiot-mqtt-chip-label">Subtopic</span>
                              <span className="sochiot-mqtt-chip-val">{p.subtopic || '—'}</span>
                            </span>
                            <span className="sochiot-mqtt-chip">
                              <span className="sochiot-mqtt-chip-label">Client ID</span>
                              <span className="sochiot-mqtt-chip-val">{p.clientId || '—'}</span>
                            </span>
                            <span className="sochiot-mqtt-chip">
                              <span className="sochiot-mqtt-chip-label">Cycle</span>
                              <span className="sochiot-mqtt-chip-val">{p.cycleDelaySec || '5'}s</span>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="d-flex gap-1 flex-shrink-0">
                        <button
                          type="button"
                          className="btn btn-sm btn-sochiot-outline sochiot-icon-btn"
                          title="Edit MQTT Config"
                          aria-label={`Edit ${p.name}`}
                          onClick={() => handleEdit(p)}
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger sochiot-icon-btn"
                          title="Delete MQTT Config"
                          aria-label={`Delete ${p.name}`}
                          onClick={() => setDeleteTarget(p)}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <ConfirmationModal
        open={Boolean(deleteTarget)}
        title="Delete MQTT Config"
        message={`Delete "${deleteTarget?.name}"? Any cluster or third-party device referencing this profile will retain its last pushed snapshot until reassigned.`}
        confirmLabel="Delete"
        danger
        onConfirm={() => {
          if (!deleteTarget) return;
          deleteMqttProfile(deleteTarget.id);
          if (editingId === deleteTarget.id) resetForm();
          addToast({ type: 'info', title: 'MQTT Config Deleted', message: `"${deleteTarget.name}" removed.` });
          setDeleteTarget(null);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
