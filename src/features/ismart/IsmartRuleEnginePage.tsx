import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Mail,
  MapPin,
  Plus,
  PlusCircle,
  RefreshCw,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { PageHeader, StatusBadge } from '@/components/common/Primitives';
import { getStoredToken, isStandaloneMode } from '@/lib/api';
import {
  deleteRuleInBackend,
  fetchRulesFromBackend,
  sendRuleNotificationInBackend,
  toggleRuleInBackend,
} from './ismartApi';
import {
  IsmartRule,
  RuleConditionItem,
  RuleConsequenceItem,
  RuleNotificationItem,
  useIsmartStore,
} from './ismartStore';
import { useUiStore } from '@/stores/uiStore';
import {
  CreateConditionModal,
  CreateConsequenceModal,
  CreateEmailGroupModal,
  NotificationSettingsModal,
} from './rules/RuleModals';

export default function IsmartRuleEnginePage({ embedded = false }: { embedded?: boolean } = {}) {
  const locations = useIsmartStore((s) => s.locations);
  const moduleGroups = useIsmartStore((s) => s.moduleGroups);
  const deviceEntities = useIsmartStore((s) => s.deviceEntities);
  const moduleTemplates = useIsmartStore((s) => s.moduleTemplates);
  const rules = useIsmartStore((s) => s.rules);
  const emailGroups = useIsmartStore((s) => s.emailGroups);

  const setLocations = useIsmartStore((s) => s.setLocations);
  const setRules = useIsmartStore((s) => s.setRules);
  const addRule = useIsmartStore((s) => s.addRule);
  const toggleRule = useIsmartStore((s) => s.toggleRule);
  const deleteRule = useIsmartStore((s) => s.deleteRule);
  const addEmailGroup = useIsmartStore((s) => s.addEmailGroup);
  const addToast = useUiStore((s) => s.addToast);

  const liveBackendEnabled = !isStandaloneMode();
  const [syncing, setSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const syncRules = useCallback(async () => {
    if (!liveBackendEnabled) return;
    if (!getStoredToken()) {
      setSyncError('Not signed in to BMS Backend. Sign in to sync device rules.');
      return;
    }
    setSyncing(true);
    setSyncError(null);
    try {
      const res = await fetchRulesFromBackend();
      setLocations(res.locations);
      setRules(res.rules);
    } catch (err) {
      setSyncError(err instanceof Error ? err.message : 'Failed to sync rules from backend');
    } finally {
      setSyncing(false);
    }
  }, [liveBackendEnabled, setLocations, setRules]);

  useEffect(() => {
    void syncRules();
  }, [syncRules]);

  const areaOrSiteLocations = useMemo(
    () =>
      locations.filter((l) => l.type === 'AREA' || l.type === 'SITE_BUILDING' || l.type === 'ZONE'),
    [locations]
  );

  const [selectedLocName, setSelectedLocName] = useState(
    areaOrSiteLocations[0]?.name || ''
  );
  const [viewMode, setViewMode] = useState<'LIST' | 'CREATE' | 'DETAIL'>('LIST');
  const [selectedRule, setSelectedRule] = useState<IsmartRule | null>(null);
  const [emailModalOpen, setEmailModalOpen] = useState(false);

  // Create Rule builder state
  const [ruleName, setRuleName] = useState('');
  const [ruleActive, setRuleActive] = useState(true);
  const [conditions, setConditions] = useState<RuleConditionItem[]>([]);
  const [consequences, setConsequences] = useState<RuleConsequenceItem[]>([]);
  const [emailGroup, setEmailGroup] = useState('');
  const [notifications, setNotifications] = useState<RuleNotificationItem[]>([]);

  const [notifOpen, setNotifOpen] = useState(false);
  const [condOpen, setCondOpen] = useState(false);
  const [consOpen, setConsOpen] = useState(false);

  const resetBuilder = () => {
    setRuleName('');
    setRuleActive(true);
    setConditions([]);
    setConsequences([]);
    setEmailGroup('');
    setNotifications([]);
  };

  if (viewMode === 'DETAIL' && selectedRule) {
    return (
      <div>
        {!embedded && (
          <PageHeader
            title="Rule Engine"
            subtitle="Automated cross-device trigger conditions, command consequences & notifications"
            breadcrumbs={[
              { label: 'iSmartAccess BMS', href: '/ismart/locations' },
              { label: 'Rule Engine' },
              { label: selectedRule.name },
            ]}
          />
        )}

        <div className="sochiot-elevated-card">
          <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 pb-3 mb-3 border-bottom">
            <div className="d-flex align-items-center gap-3">
              <button
                type="button"
                className="btn btn-sm btn-sochiot-outline d-inline-flex align-items-center gap-2"
                onClick={() => {
                  setSelectedRule(null);
                  setViewMode('LIST');
                }}
              >
                <ArrowLeft size={15} />
                <span>Back to Rules</span>
              </button>
              <div>
                <div className="text-label-xs">{selectedRule.locationName}</div>
                <h5 className="fw-bold mb-0">{selectedRule.name}</h5>
              </div>
            </div>
            <StatusBadge
              status={selectedRule.active ? 'ACTIVE' : 'OFFLINE'}
              label={selectedRule.active ? 'ENABLED' : 'PAUSED'}
            />
          </div>

          <div className="row g-3">
            <div className="col-lg-6">
              <div className="p-3 rounded-3 border bg-light h-100" style={{ borderColor: '#E2E8F0' }}>
                <h6 className="fw-bold mb-2">Conditions ({selectedRule.conditions.length})</h6>
                {selectedRule.conditions.length === 0 ? (
                  <div className="text-muted small">{selectedRule.conditionSummary}</div>
                ) : (
                  <div className="d-flex flex-column gap-2">
                    {selectedRule.conditions.map((c) => (
                      <div key={c.id} className="bg-white p-2 px-3 rounded-3 border">
                        <div className="fw-semibold">{c.name}</div>
                        <div className="small text-muted">
                          {c.targetName} · <code>{c.eventField} {c.operator} {c.thresholdValue}</code> (debounce {c.debounceSeconds}s)
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="col-lg-6">
              <div className="p-3 rounded-3 border bg-light h-100" style={{ borderColor: '#E2E8F0' }}>
                <h6 className="fw-bold mb-2">Consequences ({selectedRule.consequences.length})</h6>
                {selectedRule.consequences.length === 0 ? (
                  <div className="text-muted small">{selectedRule.consequenceSummary}</div>
                ) : (
                  <div className="d-flex flex-column gap-2">
                    {selectedRule.consequences.map((c) => (
                      <div key={c.id} className="bg-white p-2 px-3 rounded-3 border">
                        <div className="fw-semibold">{c.name}</div>
                        <div className="small text-muted">
                          {c.targetName} · <code>{c.commandField}.{c.commandArgument} = {c.argumentValue}</code>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (viewMode === 'CREATE') {
    return (
      <div>
        {!embedded && (
          <PageHeader
            title="Rule Engine"
            subtitle="Create automated trigger conditions, command consequences & push notifications"
            breadcrumbs={[
              { label: 'iSmartAccess BMS', href: '/ismart/locations' },
              { label: 'Rule Engine' },
              { label: 'Create Rule' },
            ]}
          />
        )}

        <div className="sochiot-elevated-card">
          <div className="d-flex align-items-center gap-2 mb-3">
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline p-1 px-2"
              onClick={() => {
                resetBuilder();
                setViewMode('LIST');
              }}
            >
              <ArrowLeft size={15} />
            </button>
            <h5 className="fw-bold mb-0">Create Rule</h5>
          </div>

          <div className="d-flex flex-wrap align-items-end gap-3 mb-4">
            <div style={{ minWidth: 280 }}>
              <label className="form-label fw-medium">
                Name <span className="text-danger">*</span>
              </label>
              <input
                className="form-control"
                placeholder="Rule Name"
                value={ruleName}
                onChange={(e) => setRuleName(e.target.value)}
              />
            </div>

            <button
              type="button"
              className="btn btn-sochiot-primary d-inline-flex align-items-center gap-2"
              onClick={() => setNotifOpen(true)}
            >
              <Bell size={15} />
              <span>Configure Push notifications</span>
              {notifications.length > 0 && (
                <span className="badge bg-white text-primary rounded-pill">{notifications.length}</span>
              )}
            </button>
          </div>

          {/* Conditions & Consequences Two Cards */}
          <div className="row g-3 mb-4">
            {/* Conditions Card */}
            <div className="col-lg-6">
              <div className="border rounded-4 p-4 h-100 d-flex flex-column" style={{ borderColor: '#E2E8F0', minHeight: 280 }}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6 className="fw-bold mb-0">Conditions</h6>
                  {conditions.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-sm btn-sochiot-outline"
                      onClick={() => setCondOpen(true)}
                    >
                      <PlusCircle size={14} />
                      <span>Add Condition</span>
                    </button>
                  )}
                </div>

                {conditions.length === 0 ? (
                  <div className="flex-grow-1 d-flex flex-column align-items-center justify-content-center text-center py-4">
                    <div
                      className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                      style={{
                        width: 64,
                        height: 64,
                        border: '1.5px dashed #CBD5E1',
                        backgroundColor: '#F8FAFC',
                        color: '#94A3B8',
                      }}
                    >
                      <Plus size={26} />
                    </div>
                    <div className="text-muted small mb-3">Please add a Conditions</div>
                    <button
                      type="button"
                      className="btn btn-sm d-inline-flex align-items-center gap-1 fw-semibold"
                      style={{
                        backgroundColor: '#EEF2FF',
                        color: '#1D4ED8',
                        border: '1px solid #C7D2FE',
                      }}
                      onClick={() => setCondOpen(true)}
                    >
                      <PlusCircle size={14} />
                      <span>Add Condition</span>
                    </button>
                  </div>
                ) : (
                  <div className="d-flex flex-column gap-2">
                    {conditions.map((c) => (
                      <div
                        key={c.id}
                        className="p-2 px-3 rounded-3 border bg-light d-flex justify-content-between align-items-center gap-2"
                      >
                        <div>
                          <div className="fw-semibold" style={{ fontSize: 13 }}>{c.name}</div>
                          <div className="text-label-xs">
                            {c.targetName} · <code>{c.eventField} {c.operator} {c.thresholdValue}</code>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn btn-sm btn-light border p-1 text-danger"
                          onClick={() => setConditions((prev) => prev.filter((x) => x.id !== c.id))}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Consequences Card */}
            <div className="col-lg-6">
              <div className="border rounded-4 p-4 h-100 d-flex flex-column" style={{ borderColor: '#E2E8F0', minHeight: 280 }}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6 className="fw-bold mb-0">Consequences</h6>
                  {consequences.length > 0 && (
                    <button
                      type="button"
                      className="btn btn-sm btn-sochiot-outline"
                      onClick={() => setConsOpen(true)}
                    >
                      <PlusCircle size={14} />
                      <span>Add Consequence</span>
                    </button>
                  )}
                </div>

                {consequences.length === 0 ? (
                  <div className="flex-grow-1 d-flex flex-column align-items-center justify-content-center text-center py-4">
                    <div
                      className="d-flex align-items-center justify-content-center rounded-3 mb-3"
                      style={{
                        width: 64,
                        height: 64,
                        border: '1.5px dashed #CBD5E1',
                        backgroundColor: '#F8FAFC',
                        color: '#94A3B8',
                      }}
                    >
                      <Plus size={26} />
                    </div>
                    <div className="text-muted small mb-3">Please add a Consequences</div>
                    <button
                      type="button"
                      className="btn btn-sm d-inline-flex align-items-center gap-1 fw-semibold"
                      style={{
                        backgroundColor: '#EEF2FF',
                        color: '#1D4ED8',
                        border: '1px solid #C7D2FE',
                      }}
                      onClick={() => setConsOpen(true)}
                    >
                      <PlusCircle size={14} />
                      <span>Add Consequence</span>
                    </button>
                  </div>
                ) : (
                  <div className="d-flex flex-column gap-2">
                    {consequences.map((c) => (
                      <div
                        key={c.id}
                        className="p-2 px-3 rounded-3 border bg-light d-flex justify-content-between align-items-center gap-2"
                      >
                        <div>
                          <div className="fw-semibold" style={{ fontSize: 13 }}>{c.name}</div>
                          <div className="text-label-xs">
                            {c.targetName} · <code>{c.commandField}.{c.commandArgument} = {c.argumentValue}</code>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn btn-sm btn-light border p-1 text-danger"
                          onClick={() => setConsequences((prev) => prev.filter((x) => x.id !== c.id))}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Bar: Create, Cancel, Active toggle */}
          <div className="d-flex flex-wrap align-items-center gap-3">
            <button
              type="button"
              className="btn btn-sochiot-primary px-4"
              disabled={!ruleName.trim()}
              onClick={() => {
                const condSummary =
                  conditions.length > 0
                    ? conditions.map((c) => `${c.eventField} ${c.operator} ${c.thresholdValue}`).join(' && ')
                    : 'Manual trigger';
                const consSummary =
                  consequences.length > 0
                    ? consequences.map((c) => `${c.commandField} = ${c.argumentValue}`).join(', ')
                    : 'Send Notification';
                addRule({
                  name: ruleName.trim(),
                  locationName: selectedLocName,
                  conditions,
                  consequences,
                  emailGroup: emailGroup || undefined,
                  notifications,
                  conditionSummary: condSummary,
                  consequenceSummary: consSummary,
                  active: ruleActive,
                });
                addToast({ type: 'success', title: 'Rule Created', message: `${ruleName.trim()} saved.` });
                resetBuilder();
                setViewMode('LIST');
              }}
            >
              Create
            </button>

            <button
              type="button"
              className="btn btn-sochiot-outline px-4"
              onClick={() => {
                resetBuilder();
                setViewMode('LIST');
              }}
            >
              Cancel
            </button>

            <div className="form-check form-switch m-0 d-flex align-items-center gap-2 ms-2">
              <input
                id="ismart-rule-active-switch"
                className="form-check-input m-0"
                type="checkbox"
                role="switch"
                checked={ruleActive}
                onChange={(e) => setRuleActive(e.target.checked)}
              />
              <label htmlFor="ismart-rule-active-switch" className="form-check-label fw-medium small">
                Active
              </label>
            </div>
          </div>
        </div>

        <NotificationSettingsModal
          open={notifOpen}
          emailGroups={emailGroups}
          initialEmailGroup={emailGroup}
          initialNotifications={notifications}
          onClose={() => setNotifOpen(false)}
          onTest={async (msg) => {
            if (liveBackendEnabled && getStoredToken()) {
              try {
                await sendRuleNotificationInBackend({
                  title: `Rule Engine Test: ${ruleName || 'Notification'}`,
                  message: msg,
                  emails: emailGroups.find((g) => g.name === emailGroup)?.emails,
                });
                addToast({ type: 'success', title: 'Backend Notification Sent', message: msg });
                return;
              } catch (err) {
                addToast({
                  type: 'error',
                  title: 'Notification Failed',
                  message: err instanceof Error ? err.message : 'Unable to send notification.',
                });
                return;
              }
            }
            addToast({ type: 'info', title: 'Test Notification Sent', message: msg });
          }}
          onSave={(grp, list) => {
            setEmailGroup(grp);
            setNotifications(list);
            setNotifOpen(false);
            addToast({ type: 'success', title: 'Notification Settings Saved' });
          }}
        />

        <CreateConditionModal
          open={condOpen}
          locations={locations}
          moduleGroups={moduleGroups}
          deviceEntities={deviceEntities}
          moduleTemplates={moduleTemplates}
          onClose={() => setCondOpen(false)}
          onSave={(item) => {
            setConditions((prev) => [...prev, item]);
            setCondOpen(false);
            addToast({ type: 'success', title: 'Condition Added' });
          }}
        />

        <CreateConsequenceModal
          open={consOpen}
          locations={locations}
          moduleGroups={moduleGroups}
          deviceEntities={deviceEntities}
          moduleTemplates={moduleTemplates}
          onClose={() => setConsOpen(false)}
          onSave={(item) => {
            setConsequences((prev) => [...prev, item]);
            setConsOpen(false);
            addToast({ type: 'success', title: 'Consequence Added' });
          }}
        />
      </div>
    );
  }

  return (
    <div>
      {!embedded ? (
        <PageHeader
          title="Rule Engine"
          subtitle="Manage location-scoped automated trigger rules and email notification groups"
          breadcrumbs={[{ label: 'iSmartAccess BMS', href: '/ismart/locations' }, { label: 'Rule Engine' }]}
          actions={
            liveBackendEnabled ? (
              <button
                type="button"
                className="btn btn-sm btn-sochiot-outline"
                disabled={syncing}
                onClick={() => void syncRules()}
              >
                <RefreshCw size={14} className={syncing ? 'spin' : ''} />
                <span>{syncing ? 'Syncing...' : 'Sync Backend'}</span>
              </button>
            ) : undefined
          }
        />
      ) : (
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <div>
            <h5 className="fw-bold mb-0">Rule Engine</h5>
            <div className="text-muted small">
              Manage location-scoped automated trigger rules and email notification groups
            </div>
          </div>
          {liveBackendEnabled && (
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline"
              disabled={syncing}
              onClick={() => void syncRules()}
            >
              <RefreshCw size={14} className={syncing ? 'spin' : ''} />
              <span>{syncing ? 'Syncing...' : 'Sync Backend'}</span>
            </button>
          )}
        </div>
      )}

      {syncError && (
        <div className="alert alert-warning py-2 px-3 small mb-3 d-flex justify-content-between align-items-center">
          <span>Backend sync warning: {syncError}</span>
          <button type="button" className="btn btn-sm btn-link p-0" onClick={() => void syncRules()}>
            Retry
          </button>
        </div>
      )}

      {/* Top Location Scope Pill + Total Rules & Email Groups Summary */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-3">
        <div className="d-inline-flex align-items-center gap-2">
          <span
            className="d-inline-flex align-items-center justify-content-center rounded-2"
            style={{ width: 32, height: 32, backgroundColor: '#BAE6FD', color: '#0369A1' }}
          >
            <MapPin size={16} />
          </span>
          <select
            className="form-select form-select-sm fw-medium"
            style={{ minWidth: 210 }}
            value={selectedLocName}
            onChange={(e) => setSelectedLocName(e.target.value)}
          >
            <option value="">All Locations</option>
            {areaOrSiteLocations.map((l) => (
              <option key={l.id} value={l.name}>
                {l.name}
              </option>
            ))}
          </select>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-3">
          <div
            className="ismart-count-tile d-inline-flex align-items-center gap-2 px-3 py-2"
            style={{ minHeight: 50 }}
          >
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-circle"
              style={{ width: 28, height: 28, backgroundColor: '#CCFBF1', color: '#0F766E' }}
            >
              <ShieldCheck size={14} />
            </span>
            <div>
              <div className="text-label-xs" style={{ fontSize: 10 }}>Total Rules</div>
              <div className="fw-bold tabular-nums" style={{ fontSize: 15, lineHeight: 1.1 }}>{rules.length}</div>
            </div>
          </div>

          <div
            className="ismart-count-tile d-inline-flex align-items-center gap-2 px-3 py-2"
            style={{ minHeight: 50 }}
          >
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-circle"
              style={{ width: 28, height: 28, backgroundColor: '#EDE9FE', color: '#6D28D9' }}
            >
              <Mail size={14} />
            </span>
            <div>
              <div className="text-label-xs" style={{ fontSize: 10 }}>Email Groups</div>
              <div className="fw-bold tabular-nums" style={{ fontSize: 15, lineHeight: 1.1 }}>{emailGroups.length}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Rules Table Card */}
      <div className="sochiot-elevated-card">
        <div className="d-flex flex-wrap justify-content-end align-items-center gap-2 mb-3">
          <button
            type="button"
            className="btn btn-sm d-inline-flex align-items-center gap-1 fw-semibold px-3"
            style={{
              backgroundColor: '#EEF2FF',
              color: '#1D4ED8',
              border: '1px solid #C7D2FE',
            }}
            onClick={() => setViewMode('CREATE')}
          >
            <PlusCircle size={14} />
            <span>Create Rule &amp; Notification</span>
          </button>

          <button
            type="button"
            className="btn btn-sm d-inline-flex align-items-center gap-1 fw-semibold px-3"
            style={{
              backgroundColor: '#EEF2FF',
              color: '#1D4ED8',
              border: '1px solid #C7D2FE',
            }}
            onClick={() => setEmailModalOpen(true)}
          >
            <Mail size={14} />
            <span>Create Email Groups</span>
          </button>
        </div>

        <div className="sochiot-table-wrap">
          <table className="table ismart-list-table align-middle mb-0">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Condition count</th>
                <th>Consequence count</th>
                <th>Enabled</th>
                <th>Last Updated</th>
                <th className="text-end">Action</th>
              </tr>
            </thead>
            <tbody>
              {rules.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center text-muted py-5">
                    No Data
                  </td>
                </tr>
              ) : (
                rules.map((r, idx) => (
                  <tr
                    key={r.id}
                    title={r.name}
                    onClick={() => {
                      setSelectedRule(r);
                      setViewMode('DETAIL');
                    }}
                  >
                    <td className="text-muted fw-medium">{idx + 1}</td>
                    <td className="fw-semibold text-primary">{r.name}</td>
                    <td>
                      <span className="badge rounded-pill" style={{ backgroundColor: '#EFF6FF', color: '#1D4ED8' }}>
                        {r.conditions.length}
                      </span>
                    </td>
                    <td>
                      <span className="badge rounded-pill" style={{ backgroundColor: '#DCFCE7', color: '#15803D' }}>
                        {r.consequences.length}
                      </span>
                    </td>
                    <td onClick={(e) => e.stopPropagation()}>
                      <div className="form-check form-switch m-0">
                        <input
                          type="checkbox"
                          className="form-check-input"
                          role="switch"
                          checked={r.active}
                          aria-label={`Toggle ${r.name}`}
                          onChange={async () => {
                            if (liveBackendEnabled && getStoredToken() && r.siteId && r.deviceId) {
                              try {
                                await toggleRuleInBackend(r);
                                await syncRules();
                                addToast({ type: 'info', title: r.active ? 'Rule Disabled' : 'Rule Enabled' });
                              } catch (err) {
                                addToast({
                                  type: 'error',
                                  title: 'Update Failed',
                                  message: err instanceof Error ? err.message : 'Unable to update rule.',
                                });
                              }
                              return;
                            }
                            toggleRule(r.id);
                            addToast({ type: 'info', title: r.active ? 'Rule Disabled' : 'Rule Enabled' });
                          }}
                        />
                      </div>
                    </td>
                    <td className="text-muted small">{r.lastUpdated}</td>
                    <td className="text-end" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        className="btn btn-sm btn-light border p-1 px-2 text-danger"
                        title="Delete Rule"
                        onClick={async () => {
                          if (liveBackendEnabled && getStoredToken() && r.siteId && r.deviceId) {
                            try {
                              await deleteRuleInBackend(r);
                              await syncRules();
                              addToast({ type: 'info', title: 'Rule Deleted' });
                            } catch (err) {
                              addToast({
                                type: 'error',
                                title: 'Delete Failed',
                                message: err instanceof Error ? err.message : 'Unable to delete rule.',
                              });
                            }
                            return;
                          }
                          deleteRule(r.id);
                          addToast({ type: 'info', title: 'Rule Deleted' });
                        }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <CreateEmailGroupModal
        open={emailModalOpen}
        emailGroups={emailGroups}
        onClose={() => setEmailModalOpen(false)}
        onCreate={(grp) => {
          addEmailGroup(grp);
          addToast({ type: 'success', title: 'Email Group Created', message: grp.name });
        }}
      />
    </div>
  );
}
