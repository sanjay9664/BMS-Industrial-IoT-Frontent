import React, { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '@/lib/api';
import { useUiStore } from '@/stores/uiStore';
import { ClusterWorkspaceShell } from '@/components/cluster/ClusterWorkspaceShell';
import { ConfigurationDrawer, EmptyState, StatusBadge } from '@/components/common/Primitives';

const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
const COMPARISONS = ['EQUAL', 'NOT_EQUAL', 'GREATER_THAN', 'LESS_THAN', 'GREATER_EQUAL', 'LESS_EQUAL'];

function formatConditionPreview(node: any): string {
  if (!node) return '';
  if (node.conditions) {
    const inner = node.conditions.map(formatConditionPreview).join(` ${node.combinator || 'AND'} `);
    return node.conditions.length > 1 ? `(${inner})` : inner;
  }
  if (node.condition_type === 'MODBUS') {
    return `${node.condition_modbus || '(?)0'} ${node.comparison_type} ${node.comparison_value}`;
  }
  if (node.condition_type === 'DATE_TIME') {
    return `${(node.condition_date_time_repeat_days || []).join(',')} ${node.condition_date_time || ''}`;
  }
  return `${node.condition_type} ${node.comparison_type} ${node.comparison_value}`;
}

export default function ClusterRulesPage() {
  const { uuid = '' } = useParams<{ uuid: string }>();
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingRuleId, setEditingRuleId] = useState<string | null>(null);
  const [ruleForm, setRuleForm] = useState<any>({
    name: '',
    active: true,
    holdDebounceSec: 0,
    emitPriorityEvent: false,
    combinator: 'AND',
    conditions: [
      { condition_type: 'INPUT_1', comparison_type: 'EQUAL', comparison_value: '1', condition_modbus: '', condition_date_time: '', condition_date_time_repeat_days: ['MON'] },
    ],
    nestedGroups: [] as any[],
    consequences: [
      { consequence_type: 'OUTPUT_1', consequence_modbus: '', consequence_value: '0' },
    ],
  });

  const { data, isLoading } = useQuery<any>({
    queryKey: ['cluster-rules', uuid],
    queryFn: () => apiFetch<any>(`/clusters/${uuid}/rules`),
  });

  const { data: clusterDevices = [] } = useQuery<any[]>({
    queryKey: ['cluster-devices', uuid],
    queryFn: () => apiFetch<any[]>(`/clusters/${uuid}/devices`),
    enabled: Boolean(uuid),
  });

  const modbusRegisterOptions = useMemo(() => {
    const opts: Array<{ label: string; value: string }> = [];
    for (const dev of clusterDevices as any[]) {
      const proto = dev.template?.protocol || '';
      if (!proto.includes('MODBUS') && dev.onboardingMode !== 'NATIVE') continue;
      const slave = dev.slaveId ?? dev.protocolBindingJson?.unitId ?? dev.protocolBindingJson?.slaveId;
      if (slave === null || slave === undefined) continue;
      for (const mod of dev.template?.modules || []) {
        for (const f of mod.fields || []) {
          const rawReg = String(f.registerOrKey || '');
          const reg = rawReg.includes(',') ? rawReg.split(',').pop()?.trim() : rawReg.trim();
          if (!reg) continue;
          const expr = `(${slave})${reg}`;
          opts.push({
            value: expr,
            label: `${dev.name} · ${f.displayName || f.fieldName} — ${expr}`,
          });
        }
      }
    }
    return opts;
  }, [clusterDevices]);

  const saveMutation = useMutation({
    mutationFn: () => {
      const conditionTree = {
        combinator: ruleForm.combinator,
        conditions: [
          ...ruleForm.conditions,
          ...ruleForm.nestedGroups,
        ],
      };
      const payload = {
        name: ruleForm.name,
        active: ruleForm.active,
        holdDebounceSec: Number(ruleForm.holdDebounceSec),
        emitPriorityEvent: ruleForm.emitPriorityEvent,
        combinator: ruleForm.combinator,
        conditionTree,
        consequences: ruleForm.consequences,
      };
      if (editingRuleId) {
        return apiFetch(`/clusters/${uuid}/rules/${editingRuleId}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        });
      }
      return apiFetch(`/clusters/${uuid}/rules`, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cluster-rules', uuid] });
      queryClient.invalidateQueries({ queryKey: ['cluster', uuid] });
      setDrawerOpen(false);
      addToast({ type: 'success', title: 'Local Rule Saved', message: 'Marked cluster for rule sync.' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Save Rule Failed', message: err.message }),
  });

  const toggleActiveMutation = useMutation({
    mutationFn: ({ id, active }: { id: string; active: boolean }) =>
      apiFetch(`/clusters/${uuid}/rules/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ active }),
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['cluster-rules', uuid] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiFetch(`/clusters/${uuid}/rules/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cluster-rules', uuid] });
      addToast({ type: 'success', title: 'Rule Deleted' });
    },
  });

  const ioOptions = data?.ioOptions || { inputs: ['INPUT_1', 'INPUT_2'], outputs: ['OUTPUT_1', 'OUTPUT_2'], analogs: ['AI_1', 'AI_2'] };
  const conditionTypes = [...ioOptions.inputs, ...ioOptions.analogs, 'MODBUS', 'DATE_TIME'];
  const consequenceTypes = [...ioOptions.outputs, 'MODBUS', 'EMIT_EVENT'];

  const openNewRule = () => {
    setEditingRuleId(null);
    setRuleForm({
      name: '',
      active: true,
      holdDebounceSec: 0,
      emitPriorityEvent: false,
      combinator: 'AND',
      conditions: [
        { condition_type: conditionTypes[0] || 'INPUT_1', comparison_type: 'EQUAL', comparison_value: '0', condition_modbus: '', condition_date_time: '', condition_date_time_repeat_days: ['MON'] },
      ],
      nestedGroups: [],
      consequences: [
        { consequence_type: consequenceTypes[0] || 'OUTPUT_1', consequence_modbus: '', consequence_value: '0' },
      ],
    });
    setDrawerOpen(true);
  };

  return (
    <ClusterWorkspaceShell uuid={uuid}>
      <div className="sochiot-card">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div>
            <h2 className="section-heading">Offline Local Rule Engine</h2>
            <div className="text-label-xs">
              Hardware I/O channels automatically loaded from assigned Hardware Model ({ioOptions.inputs.join(', ') || 'DI'} / {ioOptions.outputs.join(', ') || 'DO'})
            </div>
          </div>
          <button type="button" className="btn btn-sm btn-sochiot-primary" onClick={openNewRule}>
            + New Local Rule
          </button>
        </div>

        {isLoading ? (
          <div className="py-4 text-center text-secondary">Loading rules...</div>
        ) : !data?.rules?.length ? (
          <EmptyState title="No Local Rules" message="Create offline automation rules executed directly on the ESP32 gateway." />
        ) : (
          <div className="table-responsive">
            <table className="table sochiot-table">
              <thead>
                <tr>
                  <th>Rule Name</th>
                  <th>Logical Expression Preview</th>
                  <th>Active</th>
                  <th>Sync Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {data.rules.map((r: any) => {
                  const preview = `${formatConditionPreview(r.conditionTreeJson)} → ${(r.consequencesJson || [])
                    .map((c: any) =>
                      c.consequence_type === 'MODBUS'
                        ? `${c.consequence_modbus}=${c.consequence_value}`
                        : `${c.consequence_type}=${c.consequence_value}`
                    )
                    .join(', ')}`;
                  return (
                    <tr key={r.id}>
                      <td className="fw-semibold">{r.name}</td>
                      <td><code style={{ fontSize: 11.5 }}>{preview}</code></td>
                      <td>
                        <div className="form-check form-switch mb-0">
                          <input
                            type="checkbox"
                            className="form-check-input"
                            checked={r.active}
                            onChange={(e) => toggleActiveMutation.mutate({ id: r.id, active: e.target.checked })}
                          />
                        </div>
                      </td>
                      <td>
                        <StatusBadge
                          status={r.syncStatus === 'PUSHED' ? 'PUSHED' : 'PENDING'}
                          label={r.syncStatus === 'PUSHED' ? `Pushed v${r.ruleVersion}` : `Pending v${r.ruleVersion}`}
                        />
                      </td>
                      <td>
                        <div className="d-flex gap-1">
                          <button
                            type="button"
                            className="btn btn-sm btn-sochiot-outline"
                            onClick={() => {
                              setEditingRuleId(r.id);
                              const conds = (r.conditionTreeJson?.conditions || []).filter((c: any) => !c.conditions);
                              const groups = (r.conditionTreeJson?.conditions || []).filter((c: any) => Boolean(c.conditions));
                              setRuleForm({
                                name: r.name,
                                active: r.active,
                                holdDebounceSec: r.holdDebounceSec,
                                emitPriorityEvent: r.emitPriorityEvent,
                                combinator: r.combinator,
                                conditions: conds.length ? conds : [{ condition_type: 'INPUT_1', comparison_type: 'EQUAL', comparison_value: '0' }],
                                nestedGroups: groups,
                                consequences: r.consequencesJson || [],
                              });
                              setDrawerOpen(true);
                            }}
                          >
                            Edit
                          </button>
                          <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => deleteMutation.mutate(r.id)}>
                            <i className="bi bi-trash" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Rule Builder Drawer */}
      <ConfigurationDrawer
        open={drawerOpen}
        title={editingRuleId ? 'Edit Local Rule' : 'Create Local Rule'}
        subtitle="Executes offline on gateway even when internet or MQTT is disconnected"
        onClose={() => setDrawerOpen(false)}
        footer={
          <>
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setDrawerOpen(false)}>Cancel</button>
            <button type="button" className="btn btn-sm btn-sochiot-primary" disabled={!ruleForm.name || saveMutation.isPending} onClick={() => saveMutation.mutate()}>
              Save Rule
            </button>
          </>
        }
      >
        <div className="mb-3">
          <label className="form-label fw-medium">Rule Name *</label>
          <input className="form-control" value={ruleForm.name} onChange={(e) => setRuleForm({ ...ruleForm, name: e.target.value })} placeholder="Chiller Fault Auto-Cutoff" />
        </div>

        <div className="row g-2 mb-3">
          <div className="col-4">
            <label className="text-label-xs">Hold / Debounce (s)</label>
            <input type="number" min={0} className="form-control form-control-sm" value={ruleForm.holdDebounceSec} onChange={(e) => setRuleForm({ ...ruleForm, holdDebounceSec: Number(e.target.value) })} />
          </div>
          <div className="col-4">
            <label className="text-label-xs">Group Combinator</label>
            <div className="btn-group btn-group-sm w-100">
              {['AND', 'OR'].map((c) => (
                <button key={c} type="button" className={`btn ${ruleForm.combinator === c ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`} onClick={() => setRuleForm({ ...ruleForm, combinator: c })}>{c}</button>
              ))}
            </div>
          </div>
          <div className="col-4 d-flex align-items-end">
            <div className="form-check form-switch">
              <input type="checkbox" className="form-check-input" checked={ruleForm.emitPriorityEvent} onChange={(e) => setRuleForm({ ...ruleForm, emitPriorityEvent: e.target.checked })} />
              <label className="form-check-label" style={{ fontSize: 12 }}>Priority Event</label>
            </div>
          </div>
        </div>

        <h6 className="fw-bold mb-2">Conditions</h6>
        {ruleForm.conditions.map((c: any, idx: number) => (
          <div key={idx} className="border rounded-3 p-2 mb-2 bg-light">
            <div className="row g-2 mb-2">
              <div className="col-4">
                <label className="text-label-xs">Condition Type</label>
                <select className="form-select form-select-sm" value={c.condition_type} onChange={(e) => {
                  const next = [...ruleForm.conditions];
                  next[idx] = { ...c, condition_type: e.target.value };
                  setRuleForm({ ...ruleForm, conditions: next });
                }}>
                  {conditionTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              {c.condition_type === 'MODBUS' && (
                <div className="col-8">
                  <label className="text-label-xs">Modbus ({'{slaveId}'}reg)</label>
                  <div className="d-flex gap-1">
                    {modbusRegisterOptions.length > 0 && (
                      <select
                        aria-label="Modbus register helper picker"
                        className="form-select form-select-sm"
                        value={modbusRegisterOptions.some((o) => o.value === c.condition_modbus) ? c.condition_modbus : ''}
                        onChange={(e) => {
                          if (!e.target.value) return;
                          const next = [...ruleForm.conditions];
                          next[idx] = { ...c, condition_modbus: e.target.value };
                          setRuleForm({ ...ruleForm, conditions: next });
                        }}
                      >
                        <option value="">Pick from Sub-Devices...</option>
                        {modbusRegisterOptions.map((o) => (
                          <option key={`${o.value}-${o.label}`} value={o.value}>{o.label}</option>
                        ))}
                      </select>
                    )}
                    <input
                      className="form-control form-control-sm font-monospace"
                      style={{ maxWidth: 150 }}
                      value={c.condition_modbus || ''}
                      onChange={(e) => {
                        const next = [...ruleForm.conditions];
                        next[idx] = { ...c, condition_modbus: e.target.value };
                        setRuleForm({ ...ruleForm, conditions: next });
                      }}
                      placeholder="(247)40001"
                    />
                  </div>
                </div>
              )}
              {c.condition_type !== 'DATE_TIME' ? (
                <>
                  <div className="col-4">
                    <label className="text-label-xs">Comparison</label>
                    <select className="form-select form-select-sm" value={c.comparison_type} onChange={(e) => {
                      const next = [...ruleForm.conditions];
                      next[idx] = { ...c, comparison_type: e.target.value };
                      setRuleForm({ ...ruleForm, conditions: next });
                    }}>
                      {COMPARISONS.map((cmp) => <option key={cmp} value={cmp}>{cmp}</option>)}
                    </select>
                  </div>
                  <div className="col-3">
                    <label className="text-label-xs">Value</label>
                    <input className="form-control form-control-sm" value={c.comparison_value || ''} onChange={(e) => {
                      const next = [...ruleForm.conditions];
                      next[idx] = { ...c, comparison_value: e.target.value };
                      setRuleForm({ ...ruleForm, conditions: next });
                    }} />
                  </div>
                </>
              ) : (
                <div className="col-8">
                  <label className="text-label-xs">Schedule Time & Repeat Days</label>
                  <input type="datetime-local" className="form-control form-control-sm mb-1" value={c.condition_date_time || ''} onChange={(e) => {
                    const next = [...ruleForm.conditions];
                    next[idx] = { ...c, condition_date_time: e.target.value };
                    setRuleForm({ ...ruleForm, conditions: next });
                  }} />
                  <div className="d-flex flex-wrap gap-1">
                    {DAYS.map((d) => {
                      const active = (c.condition_date_time_repeat_days || []).includes(d);
                      return (
                        <button key={d} type="button" className={`btn btn-xs py-0 px-1 ${active ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`} style={{ fontSize: 10 }} onClick={() => {
                          const cur = c.condition_date_time_repeat_days || [];
                          const nextDays = active ? cur.filter((x: string) => x !== d) : [...cur, d];
                          const next = [...ruleForm.conditions];
                          next[idx] = { ...c, condition_date_time_repeat_days: nextDays };
                          setRuleForm({ ...ruleForm, conditions: next });
                        }}>{d}</button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        <div className="d-flex gap-2 mb-3">
          <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setRuleForm({ ...ruleForm, conditions: [...ruleForm.conditions, { condition_type: 'INPUT_1', comparison_type: 'EQUAL', comparison_value: '1' }] })}>
            + Add Condition
          </button>
          <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setRuleForm({ ...ruleForm, nestedGroups: [...ruleForm.nestedGroups, { combinator: 'OR', conditions: [{ condition_type: 'INPUT_1', comparison_type: 'EQUAL', comparison_value: '1' }] }] })}>
            + Add Condition Group
          </button>
        </div>

        {ruleForm.nestedGroups.map((grp: any, gIdx: number) => (
          <div key={gIdx} className="border border-primary-subtle rounded-3 p-2 mb-3">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <span className="fw-semibold" style={{ fontSize: 12 }}>Nested Group ({grp.combinator})</span>
              <button type="button" className="btn btn-sm btn-outline-danger py-0" onClick={() => setRuleForm({ ...ruleForm, nestedGroups: ruleForm.nestedGroups.filter((_: any, i: number) => i !== gIdx) })}>Remove Group</button>
            </div>
            <div className="row g-2">
              <div className="col-4">
                <select className="form-select form-select-sm" value={grp.conditions[0]?.condition_type} onChange={(e) => {
                  const next = [...ruleForm.nestedGroups];
                  next[gIdx].conditions[0].condition_type = e.target.value;
                  setRuleForm({ ...ruleForm, nestedGroups: next });
                }}>
                  {conditionTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div className="col-4">
                <select className="form-select form-select-sm" value={grp.conditions[0]?.comparison_type} onChange={(e) => {
                  const next = [...ruleForm.nestedGroups];
                  next[gIdx].conditions[0].comparison_type = e.target.value;
                  setRuleForm({ ...ruleForm, nestedGroups: next });
                }}>
                  {COMPARISONS.map((cmp) => <option key={cmp} value={cmp}>{cmp}</option>)}
                </select>
              </div>
              <div className="col-4">
                <input className="form-control form-control-sm" value={grp.conditions[0]?.comparison_value || ''} onChange={(e) => {
                  const next = [...ruleForm.nestedGroups];
                  next[gIdx].conditions[0].comparison_value = e.target.value;
                  setRuleForm({ ...ruleForm, nestedGroups: next });
                }} />
              </div>
            </div>
          </div>
        ))}

        <h6 className="fw-bold mb-2">Consequences (Actions)</h6>
        {ruleForm.consequences.map((con: any, idx: number) => (
          <div key={idx} className="row g-2 mb-2">
            <div className="col-4">
              <select className="form-select form-select-sm" value={con.consequence_type} onChange={(e) => {
                const next = [...ruleForm.consequences];
                next[idx] = { ...con, consequence_type: e.target.value };
                setRuleForm({ ...ruleForm, consequences: next });
              }}>
                {consequenceTypes.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            {con.consequence_type === 'MODBUS' && (
              <div className="col-5">
                <div className="d-flex gap-1">
                  {modbusRegisterOptions.length > 0 && (
                    <select
                      aria-label="Modbus consequence helper picker"
                      className="form-select form-select-sm"
                      value={modbusRegisterOptions.some((o) => o.value === con.consequence_modbus) ? con.consequence_modbus : ''}
                      onChange={(e) => {
                        if (!e.target.value) return;
                        const next = [...ruleForm.consequences];
                        next[idx] = { ...con, consequence_modbus: e.target.value };
                        setRuleForm({ ...ruleForm, consequences: next });
                      }}
                    >
                      <option value="">Pick register...</option>
                      {modbusRegisterOptions.map((o) => (
                        <option key={`${o.value}-${o.label}`} value={o.value}>{o.label}</option>
                      ))}
                    </select>
                  )}
                  <input
                    className="form-control form-control-sm font-monospace"
                    value={con.consequence_modbus || ''}
                    onChange={(e) => {
                      const next = [...ruleForm.consequences];
                      next[idx] = { ...con, consequence_modbus: e.target.value };
                      setRuleForm({ ...ruleForm, consequences: next });
                    }}
                    placeholder="(247)40001"
                  />
                </div>
              </div>
            )}
            <div className="col-4">
              <input className="form-control form-control-sm" value={con.consequence_value || ''} onChange={(e) => {
                const next = [...ruleForm.consequences];
                next[idx] = { ...con, consequence_value: e.target.value };
                setRuleForm({ ...ruleForm, consequences: next });
              }} placeholder="Value" />
            </div>
          </div>
        ))}
      </ConfigurationDrawer>
    </ClusterWorkspaceShell>
  );
}
