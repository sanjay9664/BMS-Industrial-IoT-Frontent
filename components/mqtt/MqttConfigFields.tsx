import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Plus, Radio, ShieldCheck, Trash2 } from 'lucide-react';
import {
  DEFAULT_MQTT_PROFILE_ID,
  DEFAULT_MQTT_TOPICS,
  DEFAULT_MQTT_TOPIC_STATUS,
  MqttConfigData,
  MqttConfigProfile,
  MqttTopicConfig,
  MqttTopicStatusConfig,
  TopicStatus,
  useUiStore,
} from '@/stores/uiStore';

export interface ThirdPartyMqttEntry {
  id: string;
  mqttProfileId: string;
  topics: MqttTopicConfig;
  topicStatus: MqttTopicStatusConfig;
}

export function normalizeTopicStatus(raw?: Partial<MqttTopicStatusConfig> | null): MqttTopicStatusConfig {
  return {
    event: raw?.event === 'INACTIVE' ? 'INACTIVE' : 'ACTIVE',
    bulk: raw?.bulk === 'INACTIVE' ? 'INACTIVE' : 'ACTIVE',
    health: raw?.health === 'INACTIVE' ? 'INACTIVE' : 'ACTIVE',
    status: raw?.status === 'INACTIVE' ? 'INACTIVE' : 'ACTIVE',
  };
}

export function resolveMqttProfilePayload(
  profileId: string | undefined,
  profiles: MqttConfigProfile[],
) {
  const selected = profiles.find((p) => p.id === profileId);
  if (selected) {
    return {
      mqttProfileId: selected.id,
      mqttProfileName: selected.name,
      mqttCredentials: selected,
    };
  }
  if (profileId === DEFAULT_MQTT_PROFILE_ID) {
    return {
      mqttProfileId: DEFAULT_MQTT_PROFILE_ID,
      mqttProfileName: 'Default (Platform MQTT)',
      mqttCredentials: null,
    };
  }
  return {
    mqttProfileId: '',
    mqttProfileName: '',
    mqttCredentials: null,
  };
}

export function collectUsedMqttProfileIds(params: {
  primaryProfileId?: string;
  thirdPartyEntries?: ThirdPartyMqttEntry[];
  existingDevices?: any[];
  clusters?: any[];
  excludeClusterUuid?: string;
}): string[] {
  const used = new Set<string>();
  const addIfCustom = (id?: unknown) => {
    if (typeof id === 'string' && id && id !== DEFAULT_MQTT_PROFILE_ID) {
      used.add(id);
    }
  };
  addIfCustom(params.primaryProfileId);
  for (const entry of params.thirdPartyEntries || []) {
    addIfCustom(entry.mqttProfileId);
  }
  for (const dev of params.existingDevices || []) {
    addIfCustom(dev?.protocolBindingJson?.mqttProfileId);
  }
  for (const cluster of params.clusters || []) {
    if (params.excludeClusterUuid && cluster?.gatewayUuid === params.excludeClusterUuid) {
      continue;
    }
    addIfCustom(cluster?.customTopicsJson?.mqttProfileId);
    for (const tp of cluster?.customTopicsJson?.thirdPartyMqttConfigs || []) {
      addIfCustom(tp?.mqttProfileId);
    }
  }
  return Array.from(used);
}

const CREDENTIAL_FIELDS: Array<{
  key: keyof MqttConfigData;
  label: string;
  placeholder: string;
  type?: 'text' | 'number' | 'password';
  colClass: string;
  autoComplete?: string;
}> = [
    { key: 'name', label: 'Config Name *', placeholder: 'e.g., QA Broker / Third-Party EMQX', colClass: 'col-md-12' },
    { key: 'brokerUrl', label: 'Broker URL', placeholder: 'e.g., mqtts://app.sochiot.com', colClass: 'col-md-8' },
    { key: 'port', label: 'Port', placeholder: '1883', type: 'number', colClass: 'col-md-4' },
    { key: 'userId', label: 'User ID', placeholder: 'e.g., isab-qa:isab-qa-admin', colClass: 'col-md-6', autoComplete: 'off' },
    { key: 'password', label: 'Password', placeholder: 'Enter MQTT password', type: 'password', colClass: 'col-md-6', autoComplete: 'new-password' },
    { key: 'subtopic', label: 'Subtopic', placeholder: 'e.g., hashgw_gw', colClass: 'col-md-4' },
    { key: 'clientId', label: 'Client ID', placeholder: 'e.g., 863098072315005', colClass: 'col-md-4' },
    { key: 'cycleDelaySec', label: 'Cycle Delay (seconds)', placeholder: '5', type: 'number', colClass: 'col-md-4' },
  ];

const TOPIC_FIELDS: Array<{
  key: keyof MqttTopicConfig;
  label: string;
  placeholder: string;
}> = [
    { key: 'event', label: 'Event Topic', placeholder: 'event/logging' },
    { key: 'bulk', label: 'Bulk Topic', placeholder: 'event/bulk' },
    { key: 'health', label: 'Health Topic', placeholder: 'device/health' },
    { key: 'status', label: 'Status Topic', placeholder: 'hardware/status' },
  ];

export function MqttCredentialFields({
  value,
  onChange,
}: {
  value: MqttConfigData;
  onChange: (next: MqttConfigData) => void;
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="row g-3 sochiot-mqtt-scope">
      {CREDENTIAL_FIELDS.map((field) => {
        const isPassword = field.type === 'password';
        const inputType = isPassword ? (showPassword ? 'text' : 'password') : field.type || 'text';
        return (
          <div key={field.key} className={field.colClass}>
            <label className="form-label fw-semibold mb-1" style={{ fontSize: 12.5, color: '#334155' }}>
              {field.label}
            </label>
            {isPassword ? (
              <div className="input-group">
                <input
                  type={inputType}
                  autoComplete={field.autoComplete}
                  className="form-control"
                  value={value[field.key]}
                  onChange={(e) => onChange({ ...value, [field.key]: e.target.value })}
                  placeholder={field.placeholder}
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary d-flex align-items-center px-3"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            ) : (
              <input
                type={inputType}
                autoComplete={field.autoComplete}
                className="form-control"
                value={value[field.key]}
                onChange={(e) => onChange({ ...value, [field.key]: e.target.value })}
                placeholder={field.placeholder}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export function MqttCredentialSelect({
  value,
  onChange,
  label = 'MQTT Config (Credential Profile)',
  includeDefault = true,
  lockedDefault = false,
  disabledProfileIds = [],
}: {
  value: string;
  onChange?: (profileId: string) => void;
  label?: string;
  includeDefault?: boolean;
  lockedDefault?: boolean;
  disabledProfileIds?: string[];
}) {
  const mqttProfiles = useUiStore((s) => s.mqttProfiles);
  const effectiveValue = lockedDefault
    ? DEFAULT_MQTT_PROFILE_ID
    : includeDefault
      ? value || DEFAULT_MQTT_PROFILE_ID
      : value === DEFAULT_MQTT_PROFILE_ID
        ? ''
        : value;
  const disabledSet = new Set(
    disabledProfileIds.filter((id) => id && id !== effectiveValue && id !== DEFAULT_MQTT_PROFILE_ID),
  );
  const selectedProfile = lockedDefault ? undefined : mqttProfiles.find((p) => p.id === effectiveValue);

  return (
    <div className="sochiot-mqtt-scope">
      <label className="sochiot-topic-label">{label}</label>
      <select
        className={`form-select sochiot-mqtt-select ${lockedDefault ? 'bg-light text-secondary' : 'bg-white'}`}
        value={effectiveValue}
        disabled={lockedDefault}
        onChange={(e) => {
          if (lockedDefault) return;
          const nextId = e.target.value;
          if (disabledSet.has(nextId)) return;
          onChange?.(nextId);
        }}
      >
        {lockedDefault ? (
          <option value={DEFAULT_MQTT_PROFILE_ID}>Default (Platform MQTT)</option>
        ) : (
          <>
            {includeDefault ? (
              <option value={DEFAULT_MQTT_PROFILE_ID}>Default (Platform MQTT)</option>
            ) : (
              <option value="">
                {mqttProfiles.length === 0 ? 'No MQTT Config available (create in MQTT Config)' : 'Select MQTT Config...'}
              </option>
            )}
            {mqttProfiles.map((p) => {
              const isDisabled = disabledSet.has(p.id);
              return (
                <option key={p.id} value={p.id} disabled={isDisabled}>
                  {p.name}
                  {p.brokerUrl ? ` — ${p.brokerUrl}:${p.port || '1883'}` : ''}
                  {isDisabled ? ' (In Use)' : ''}
                </option>
              );
            })}
          </>
        )}
      </select>

      {lockedDefault ? (
        <div className="sochiot-mqtt-summary-bar">
          <Lock size={14} className="text-success flex-shrink-0" />
          <span>Locked to Platform Default MQTT broker credentials. Use Add Third Party below for custom brokers.</span>
        </div>
      ) : selectedProfile ? (
        <div className="sochiot-mqtt-summary-bar">
          <span className="sochiot-mqtt-chip">
            <span className="sochiot-mqtt-chip-label">User ID</span>
            <span className="sochiot-mqtt-chip-val">{selectedProfile.userId || '—'}</span>
          </span>
          <span className="sochiot-mqtt-chip">
            <span className="sochiot-mqtt-chip-label">Subtopic</span>
            <span className="sochiot-mqtt-chip-val">{selectedProfile.subtopic || '—'}</span>
          </span>
          <span className="sochiot-mqtt-chip">
            <span className="sochiot-mqtt-chip-label">Client ID</span>
            <span className="sochiot-mqtt-chip-val">{selectedProfile.clientId || '—'}</span>
          </span>
          <span className="sochiot-mqtt-chip">
            <span className="sochiot-mqtt-chip-label">Cycle</span>
            <span className="sochiot-mqtt-chip-val">{selectedProfile.cycleDelaySec || '5'}s</span>
          </span>
        </div>
      ) : includeDefault ? (
        <div className="sochiot-mqtt-summary-bar">
          <ShieldCheck size={14} className="text-success flex-shrink-0" />
          <span>Using built-in Platform Default MQTT broker credentials. Select a custom profile to override.</span>
        </div>
      ) : (
        <div className="sochiot-mqtt-summary-bar">
          <Radio size={14} className="text-primary flex-shrink-0" />
          <span>Choose a custom MQTT Config created in the MQTT Config page.</span>
        </div>
      )}
    </div>
  );
}

export function MqttTopicFields({
  value,
  onChange,
  statusValue = DEFAULT_MQTT_TOPIC_STATUS,
  onStatusChange,
  colClass = 'col-md-6',
}: {
  value: MqttTopicConfig;
  onChange: (next: MqttTopicConfig) => void;
  statusValue?: MqttTopicStatusConfig;
  onStatusChange?: (next: MqttTopicStatusConfig) => void;
  colClass?: string;
}) {
  return (
    <div className="row g-3 sochiot-mqtt-scope">
      {TOPIC_FIELDS.map((topic) => {
        const currentStatus: TopicStatus = statusValue?.[topic.key] === 'INACTIVE' ? 'INACTIVE' : 'ACTIVE';
        const isActive = currentStatus === 'ACTIVE';
        return (
          <div key={topic.key} className={colClass}>
            <label className="sochiot-topic-label">{topic.label}</label>
            <div className={`sochiot-topic-field ${!isActive ? 'is-inactive' : ''}`}>
              <input
                type="text"
                className="sochiot-topic-input"
                value={value[topic.key]}
                onChange={(e) => onChange({ ...value, [topic.key]: e.target.value })}
                placeholder={topic.placeholder}
              />
              <select
                aria-label={`${topic.label} status`}
                className={`form-select form-select-sm sochiot-topic-status ${isActive ? 'is-active' : 'is-inactive'}`}
                value={currentStatus}
                onChange={(e) =>
                  onStatusChange?.({
                    ...statusValue,
                    [topic.key]: e.target.value === 'INACTIVE' ? 'INACTIVE' : 'ACTIVE',
                  })
                }
              >
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ThirdPartyMqttSection({
  entries,
  onChange,
  topicColClass = 'col-md-6',
  disabledProfileIds = [],
}: {
  entries: ThirdPartyMqttEntry[];
  onChange: (next: ThirdPartyMqttEntry[]) => void;
  topicColClass?: string;
  disabledProfileIds?: string[];
}) {
  const handleAdd = () => {
    onChange([
      ...entries,
      {
        id: `tp-mqtt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        mqttProfileId: '',
        topics: { ...DEFAULT_MQTT_TOPICS },
        topicStatus: { ...DEFAULT_MQTT_TOPIC_STATUS },
      },
    ]);
  };

  return (
    <div className="mt-3 pt-3 border-top sochiot-mqtt-scope">
      {entries.map((entry, idx) => {
        const entryDisabledIds = [
          ...disabledProfileIds,
          ...entries.filter((other) => other.id !== entry.id).map((other) => other.mqttProfileId),
        ].filter(Boolean);

        return (
          <div key={entry.id} className="sochiot-third-party-card mb-3">
            <div className="d-flex justify-content-between align-items-center mb-3 pb-2 border-bottom">
              <div className="d-flex align-items-center gap-2">
                <span className="sochiot-mqtt-icon-badge" style={{ width: 28, height: 28, borderRadius: 8 }}>
                  <Radio size={14} />
                </span>
                <span className="fw-semibold" style={{ fontSize: 13, color: 'var(--sochiot-navy)' }}>
                  Third-Party MQTT #{idx + 1}
                </span>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-outline-danger d-inline-flex align-items-center gap-1 py-1 px-2"
                style={{ fontSize: 12, borderRadius: 8 }}
                onClick={() => onChange(entries.filter((e) => e.id !== entry.id))}
              >
                <Trash2 size={13} />
                Remove
              </button>
            </div>
            <div className="mb-3">
              <MqttCredentialSelect
                includeDefault={false}
                value={entry.mqttProfileId}
                disabledProfileIds={entryDisabledIds}
                onChange={(mqttProfileId) =>
                  onChange(entries.map((e) => (e.id === entry.id ? { ...e, mqttProfileId } : e)))
                }
              />
            </div>
            <div className="pt-2 border-top">
              <MqttTopicFields
                colClass={topicColClass}
                value={entry.topics}
                onChange={(topics) =>
                  onChange(entries.map((e) => (e.id === entry.id ? { ...e, topics } : e)))
                }
                statusValue={entry.topicStatus}
                onStatusChange={(topicStatus) =>
                  onChange(entries.map((e) => (e.id === entry.id ? { ...e, topicStatus } : e)))
                }
              />
            </div>
          </div>
        );
      })}

      <button
        type="button"
        className="btn btn-sm btn-sochiot-outline d-inline-flex align-items-center gap-1 px-3 py-2"
        onClick={handleAdd}
      >
        <Plus size={14} />
        Add Third Party
      </button>
    </div>
  );
}
