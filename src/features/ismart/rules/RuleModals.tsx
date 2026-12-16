import React, { useMemo, useState } from 'react';
import { Plus, Send, X } from 'lucide-react';
import { Modal } from '@/components/common/Primitives';
import type {
  DeviceEntity,
  EmailGroupItem,
  IsmartLocationNode,
  ModuleGroupEntity,
  ModuleTemplateItem,
  RuleConditionItem,
  RuleConsequenceItem,
  RuleNotificationItem,
} from '../ismartStore';
import { getBreadcrumbPath } from '../location/locationHelpers';

const SYSTEM_USERS = ['Super Admin', 'Plant Facility Manager', 'Field Commissioning Tech', 'Security Operations Desk'];
const NOTIFICATION_ICONS = ['Alert Triangle', 'Bell', 'Flame', 'Zap', 'Shield Alert'];
const NOTIFICATION_TYPES = ['Push Notification', 'Email + Push', 'SMS + Push', 'Critical Alarm'];
const CONDITION_OPERATORS: Array<RuleConditionItem['operator']> = ['>', '>=', '<', '<=', '==', '!='];

/* 1. Notification Settings Modal */
export function NotificationSettingsModal({
  open,
  emailGroups,
  initialEmailGroup,
  initialNotifications,
  onClose,
  onTest,
  onSave,
}: {
  open: boolean;
  emailGroups: EmailGroupItem[];
  initialEmailGroup: string;
  initialNotifications: RuleNotificationItem[];
  onClose: () => void;
  onTest: (msg: string) => void;
  onSave: (emailGroup: string, notifications: RuleNotificationItem[]) => void;
}) {
  const [emailGroup, setEmailGroup] = useState(initialEmailGroup || emailGroups[0]?.name || '');
  const [tabs, setTabs] = useState<RuleNotificationItem[]>(
    initialNotifications.length > 0
      ? initialNotifications
      : [
          {
            id: `not-${Date.now()}`,
            tabLabel: 'Notification: 1',
            users: ['Super Admin'],
            icon: 'Alert Triangle',
            snoozeMins: '15',
            notificationType: 'Push Notification',
            message: '',
          },
        ]
  );
  const [activeIdx, setActiveIdx] = useState(0);

  const current = tabs[activeIdx] || tabs[0];
  const updateCurrent = (patch: Partial<RuleNotificationItem>) =>
    setTabs((prev) => prev.map((t, idx) => (idx === activeIdx ? { ...t, ...patch } : t)));

  return (
    <Modal
      open={open}
      size="lg"
      title="Notification Settings"
      onClose={onClose}
      footer={
        <div className="w-100 d-flex justify-content-between align-items-center">
          <button
            type="button"
            className="btn btn-sm btn-sochiot-primary d-inline-flex align-items-center gap-2"
            onClick={() => onTest(current.message || 'Test BMS push alert triggered.')}
          >
            <Send size={13} />
            <span>Test Notification</span>
          </button>

          <div className="d-flex gap-2">
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={onClose}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary px-4"
              onClick={() => onSave(emailGroup, tabs)}
            >
              Save
            </button>
          </div>
        </div>
      }
    >
      <div className="mb-3">
        <label className="form-label fw-medium">Select Email Group</label>
        <select
          className="form-select"
          value={emailGroup}
          onChange={(e) => setEmailGroup(e.target.value)}
        >
          <option value="">Select Email Group</option>
          {emailGroups.map((eg) => (
            <option key={eg.id} value={eg.name}>
              {eg.name} ({eg.emails})
            </option>
          ))}
        </select>
      </div>

      {/* Notification Tabs */}
      <div className="d-flex align-items-center gap-1 border-bottom mb-3">
        {tabs.map((t, idx) => (
          <div
            key={t.id}
            className={`d-inline-flex align-items-center gap-2 px-3 py-2 border border-bottom-0 rounded-top ${
              idx === activeIdx ? 'bg-white fw-semibold text-primary' : 'bg-light text-muted'
            }`}
            style={{ cursor: 'pointer', fontSize: 13 }}
            onClick={() => setActiveIdx(idx)}
          >
            <span>Notification: {idx + 1}</span>
            {tabs.length > 1 && (
              <button
                type="button"
                className="btn btn-sm p-0 border-0 text-muted"
                onClick={(e) => {
                  e.stopPropagation();
                  const next = tabs.filter((_, i) => i !== idx);
                  setTabs(next);
                  setActiveIdx(Math.max(0, Math.min(activeIdx, next.length - 1)));
                }}
              >
                <X size={12} />
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          className="btn btn-sm btn-light border ms-1 px-2"
          title="Add Notification Tab"
          onClick={() => {
            const nextIdx = tabs.length + 1;
            setTabs((prev) => [
              ...prev,
              {
                id: `not-${Date.now()}`,
                tabLabel: `Notification: ${nextIdx}`,
                users: ['Super Admin'],
                icon: 'Bell',
                snoozeMins: '15',
                notificationType: 'Push Notification',
                message: '',
              },
            ]);
            setActiveIdx(tabs.length);
          }}
        >
          <Plus size={14} />
        </button>
      </div>

      <div className="mb-3">
        <label className="form-label fw-medium">
          Select Users <span className="text-danger">*</span>
        </label>
        <div className="d-flex flex-wrap gap-2 p-2 rounded-3 border bg-light">
          {SYSTEM_USERS.map((u) => {
            const selected = current.users.includes(u);
            return (
              <button
                key={u}
                type="button"
                className={`btn btn-sm rounded-pill ${selected ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
                onClick={() =>
                  updateCurrent({
                    users: selected
                      ? current.users.filter((x) => x !== u)
                      : [...current.users, u],
                  })
                }
              >
                {u}
              </button>
            );
          })}
        </div>
      </div>

      <div className="row g-3 mb-3">
        <div className="col-md-6">
          <label className="form-label fw-medium">
            Icon <span className="text-danger">*</span>
          </label>
          <select
            className="form-select"
            value={current.icon}
            onChange={(e) => updateCurrent({ icon: e.target.value })}
          >
            {NOTIFICATION_ICONS.map((ic) => (
              <option key={ic} value={ic}>
                {ic}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-6">
          <label className="form-label fw-medium">
            Snooze For Mins <span className="text-danger">*</span>
          </label>
          <input
            type="number"
            className="form-control"
            placeholder="Input Snooze For Mins"
            value={current.snoozeMins}
            onChange={(e) => updateCurrent({ snoozeMins: e.target.value })}
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label fw-medium">
          Notification Type <span className="text-danger">*</span>
        </label>
        <select
          className="form-select"
          value={current.notificationType}
          onChange={(e) => updateCurrent({ notificationType: e.target.value })}
        >
          {NOTIFICATION_TYPES.map((nt) => (
            <option key={nt} value={nt}>
              {nt}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="form-label fw-medium">
          Notification Message <span className="text-danger">*</span>
        </label>
        <textarea
          className="form-control"
          rows={3}
          placeholder="Enter alert notification message..."
          value={current.message}
          onChange={(e) => updateCurrent({ message: e.target.value })}
        />
      </div>
    </Modal>
  );
}

/* 2. Create Condition Modal */
export function CreateConditionModal({
  open,
  locations,
  moduleGroups,
  deviceEntities,
  moduleTemplates,
  onClose,
  onSave,
}: {
  open: boolean;
  locations: IsmartLocationNode[];
  moduleGroups: ModuleGroupEntity[];
  deviceEntities: DeviceEntity[];
  moduleTemplates: ModuleTemplateItem[];
  onClose: () => void;
  onSave: (item: RuleConditionItem) => void;
}) {
  const locationOptions = useMemo(
    () =>
      locations
        .filter((l) => l.type === 'AREA' || l.type === 'SITE_BUILDING' || l.type === 'ZONE')
        .map((l) => getBreadcrumbPath(locations, l.id).map((n) => n.name).join(' > ')),
    [locations]
  );

  const eventFieldOptions = useMemo(() => {
    const fields = new Set<string>(['kw_total', 'supply_temp', 'voltage_ry', 'flow_rate', 'door_sensor']);
    moduleTemplates.forEach((m) => m.eventFields.forEach((ef) => fields.add(ef.fieldName)));
    return Array.from(fields);
  }, [moduleTemplates]);

  const [targetKind, setTargetKind] = useState<'MODULE_GROUP' | 'DEVICE'>('MODULE_GROUP');
  const [locationPath, setLocationPath] = useState(locationOptions[0] || '');
  const [targetName, setTargetName] = useState(moduleGroups[0]?.name || deviceEntities[0]?.name || '');
  const [name, setName] = useState('');
  const [eventField, setEventField] = useState(eventFieldOptions[0] || 'kw_total');
  const [operator, setOperator] = useState<RuleConditionItem['operator']>('>');
  const [thresholdValue, setThresholdValue] = useState('');
  const [debounceSeconds, setDebounceSeconds] = useState('30');
  const [description, setDescription] = useState('');

  const targetChoices =
    targetKind === 'MODULE_GROUP' ? moduleGroups.map((m) => m.name) : deviceEntities.map((d) => d.name);

  return (
    <Modal
      open={open}
      size="lg"
      title="Create Condition"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-sm btn-sochiot-primary px-4"
            disabled={!name.trim() || !thresholdValue.trim()}
            onClick={() => {
              onSave({
                id: `cond-${Date.now()}`,
                targetKind,
                locationPath,
                targetName: targetName || targetChoices[0] || 'Target',
                name: name.trim(),
                eventField,
                operator,
                thresholdValue: thresholdValue.trim(),
                debounceSeconds: debounceSeconds.trim() || '0',
                description: description.trim() || undefined,
              });
              setName('');
              setThresholdValue('');
              setDescription('');
            }}
          >
            Save
          </button>
        </>
      }
    >
      <div className="mb-3">
        <label className="form-label fw-medium d-block">
          Create Condition on <span className="text-danger">*</span>
        </label>
        <div className="btn-group btn-group-sm" role="group">
          <button
            type="button"
            className={`btn ${targetKind === 'MODULE_GROUP' ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
            onClick={() => {
              setTargetKind('MODULE_GROUP');
              setTargetName(moduleGroups[0]?.name || '');
            }}
          >
            Module Group
          </button>
          <button
            type="button"
            className={`btn ${targetKind === 'DEVICE' ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
            onClick={() => {
              setTargetKind('DEVICE');
              setTargetName(deviceEntities[0]?.name || '');
            }}
          >
            Device
          </button>
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label fw-medium">
          Location <span className="text-danger">*</span>
        </label>
        <select
          className="form-select"
          value={locationPath}
          onChange={(e) => setLocationPath(e.target.value)}
        >
          {locationOptions.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label fw-medium">
          {targetKind === 'MODULE_GROUP' ? 'Module Group' : 'Device'} <span className="text-danger">*</span>
        </label>
        <select
          className="form-select"
          value={targetName}
          onChange={(e) => setTargetName(e.target.value)}
        >
          {targetChoices.map((tc) => (
            <option key={tc} value={tc}>
              {tc}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label fw-medium">
          Name <span className="text-danger">*</span>
        </label>
        <input
          className="form-control"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="row g-3 mb-3">
        <div className="col-md-6">
          <label className="form-label fw-medium">
            Event Field <span className="text-danger">*</span>
          </label>
          <select
            className="form-select"
            value={eventField}
            onChange={(e) => setEventField(e.target.value)}
          >
            {eventFieldOptions.map((ef) => (
              <option key={ef} value={ef}>
                {ef}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-6">
          <label className="form-label fw-medium">
            Condition <span className="text-danger">*</span>
          </label>
          <select
            className="form-select"
            value={operator}
            onChange={(e) => setOperator(e.target.value as RuleConditionItem['operator'])}
          >
            {CONDITION_OPERATORS.map((op) => (
              <option key={op} value={op}>
                {op}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="row g-3 mb-3">
        <div className="col-md-6">
          <label className="form-label fw-medium">
            Threshold Value <span className="text-danger">*</span>
          </label>
          <input
            className="form-control"
            placeholder="e.g., 450"
            value={thresholdValue}
            onChange={(e) => setThresholdValue(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-medium">Debounce Time</label>
          <input
            type="number"
            className="form-control"
            placeholder="30"
            value={debounceSeconds}
            onChange={(e) => setDebounceSeconds(e.target.value)}
          />
          <div className="form-text">Time in seconds</div>
        </div>
      </div>

      <div>
        <label className="form-label fw-medium">Description</label>
        <textarea
          className="form-control"
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
    </Modal>
  );
}

/* 3. Create Consequence Modal */
export function CreateConsequenceModal({
  open,
  locations,
  moduleGroups,
  deviceEntities,
  moduleTemplates,
  onClose,
  onSave,
}: {
  open: boolean;
  locations: IsmartLocationNode[];
  moduleGroups: ModuleGroupEntity[];
  deviceEntities: DeviceEntity[];
  moduleTemplates: ModuleTemplateItem[];
  onClose: () => void;
  onSave: (item: RuleConsequenceItem) => void;
}) {
  const locationOptions = useMemo(
    () =>
      locations
        .filter((l) => l.type === 'AREA' || l.type === 'SITE_BUILDING' || l.type === 'ZONE')
        .map((l) => getBreadcrumbPath(locations, l.id).map((n) => n.name).join(' > ')),
    [locations]
  );

  const commandOptions = useMemo(() => {
    const cmds = new Set<string>(['pump_cmd', 'relay_do_1', 'chiller_mode', 'alarm_buzzer', 'door_unlock']);
    moduleTemplates.forEach((m) =>
      m.settingFields.filter((sf) => sf.useAsCommand).forEach((sf) => cmds.add(sf.fieldName))
    );
    return Array.from(cmds);
  }, [moduleTemplates]);

  const [targetKind, setTargetKind] = useState<'MODULE_GROUP' | 'DEVICE'>('MODULE_GROUP');
  const [locationPath, setLocationPath] = useState(locationOptions[0] || '');
  const [targetName, setTargetName] = useState(moduleGroups[0]?.name || deviceEntities[0]?.name || '');
  const [name, setName] = useState('');
  const [commandField, setCommandField] = useState(commandOptions[0] || 'relay_do_1');
  const [commandArgument, setCommandArgument] = useState('state');
  const [argumentValue, setArgumentValue] = useState('');
  const [description, setDescription] = useState('');

  const targetChoices =
    targetKind === 'MODULE_GROUP' ? moduleGroups.map((m) => m.name) : deviceEntities.map((d) => d.name);

  return (
    <Modal
      open={open}
      size="lg"
      title="Create Consequence"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={onClose}>
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-sm btn-sochiot-primary px-4"
            disabled={!name.trim() || !commandArgument.trim() || !argumentValue.trim()}
            onClick={() => {
              onSave({
                id: `cons-${Date.now()}`,
                targetKind,
                locationPath,
                targetName: targetName || targetChoices[0] || 'Target',
                name: name.trim(),
                commandField,
                commandArgument: commandArgument.trim(),
                argumentValue: argumentValue.trim(),
                description: description.trim() || undefined,
              });
              setName('');
              setArgumentValue('');
              setDescription('');
            }}
          >
            Save
          </button>
        </>
      }
    >
      <div className="mb-3">
        <label className="form-label fw-medium d-block">
          Create Consequence on <span className="text-danger">*</span>
        </label>
        <div className="btn-group btn-group-sm" role="group">
          <button
            type="button"
            className={`btn ${targetKind === 'MODULE_GROUP' ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
            onClick={() => {
              setTargetKind('MODULE_GROUP');
              setTargetName(moduleGroups[0]?.name || '');
            }}
          >
            Module Group
          </button>
          <button
            type="button"
            className={`btn ${targetKind === 'DEVICE' ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
            onClick={() => {
              setTargetKind('DEVICE');
              setTargetName(deviceEntities[0]?.name || '');
            }}
          >
            Device
          </button>
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label fw-medium">
          Location <span className="text-danger">*</span>
        </label>
        <select
          className="form-select"
          value={locationPath}
          onChange={(e) => setLocationPath(e.target.value)}
        >
          {locationOptions.map((loc) => (
            <option key={loc} value={loc}>
              {loc}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label fw-medium">
          {targetKind === 'MODULE_GROUP' ? 'Module Group' : 'Device'} <span className="text-danger">*</span>
        </label>
        <select
          className="form-select"
          value={targetName}
          onChange={(e) => setTargetName(e.target.value)}
        >
          {targetChoices.map((tc) => (
            <option key={tc} value={tc}>
              {tc}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label fw-medium">
          Name <span className="text-danger">*</span>
        </label>
        <input
          className="form-control"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="row g-3 mb-3">
        <div className="col-md-6">
          <label className="form-label fw-medium">
            Command Field <span className="text-danger">*</span>
          </label>
          <select
            className="form-select"
            value={commandField}
            onChange={(e) => setCommandField(e.target.value)}
          >
            {commandOptions.map((cmd) => (
              <option key={cmd} value={cmd}>
                {cmd}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-6">
          <label className="form-label fw-medium">
            Command Argument <span className="text-danger">*</span>
          </label>
          <input
            className="form-control"
            placeholder="e.g., state"
            value={commandArgument}
            onChange={(e) => setCommandArgument(e.target.value)}
          />
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label fw-medium">
          Argument Value <span className="text-danger">*</span>
        </label>
        <input
          className="form-control"
          placeholder="Value"
          value={argumentValue}
          onChange={(e) => setArgumentValue(e.target.value)}
        />
      </div>

      <div>
        <label className="form-label fw-medium">Description</label>
        <textarea
          className="form-control"
          rows={2}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
    </Modal>
  );
}

/* 4. Create Email Groups Modal */
export function CreateEmailGroupModal({
  open,
  emailGroups,
  onClose,
  onCreate,
}: {
  open: boolean;
  emailGroups: EmailGroupItem[];
  onClose: () => void;
  onCreate: (group: Omit<EmailGroupItem, 'id'>) => void;
}) {
  const [name, setName] = useState('');
  const [emails, setEmails] = useState('');
  const [description, setDescription] = useState('');

  return (
    <Modal
      open={open}
      size="lg"
      title="Create Email Groups"
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={onClose}>
            Close
          </button>
          <button
            type="button"
            className="btn btn-sm btn-sochiot-primary px-4"
            disabled={!name.trim() || !emails.trim()}
            onClick={() => {
              onCreate({
                name: name.trim(),
                emails: emails.trim(),
                description: description.trim() || undefined,
              });
              setName('');
              setEmails('');
              setDescription('');
            }}
          >
            Save Group
          </button>
        </>
      }
    >
      <div className="row g-3 mb-3">
        <div className="col-md-6">
          <label className="form-label fw-medium">Group Name *</label>
          <input
            className="form-control"
            placeholder="e.g., Night Shift Supervisors"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="col-md-6">
          <label className="form-label fw-medium">Recipient Emails *</label>
          <input
            className="form-control"
            placeholder="ops@sochiot.com, lead@sochiot.com"
            value={emails}
            onChange={(e) => setEmails(e.target.value)}
          />
        </div>
        <div className="col-12">
          <label className="form-label fw-medium">Description</label>
          <input
            className="form-control"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </div>

      <h6 className="fw-bold mb-2">Existing Email Groups ({emailGroups.length})</h6>
      <div className="sochiot-table-wrap">
        <table className="table ismart-list-table">
          <thead>
            <tr>
              <th>Group Name</th>
              <th>Emails</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {emailGroups.map((eg) => (
              <tr key={eg.id}>
                <td className="fw-semibold text-primary">{eg.name}</td>
                <td><code>{eg.emails}</code></td>
                <td className="text-muted small">{eg.description || '--'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Modal>
  );
}
