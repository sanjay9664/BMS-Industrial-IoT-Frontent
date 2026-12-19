import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowUpRight, Copy, Plus, Trash2 } from 'lucide-react';
import { createHardwareModelSchema, MCU_DEFINITIONS, MCU_FAMILIES } from '@sochiot/shared';
import { apiFetch } from '@/lib/api';
import { useUiStore } from '@/stores/uiStore';
import { DataTable, DataTableColumn } from '@/components/common/DataTable';
import {
  ConfirmationModal,
  Modal,
  PageHeader,
  StatusBadge,
} from '@/components/common/Primitives';
import type { HardwareModelSummary } from '@/types/domain';

export default function HardwareModelsPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);
  const [showCreate, setShowCreate] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [cloneTarget, setCloneTarget] = useState<HardwareModelSummary | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<HardwareModelSummary | null>(null);

  const [form, setForm] = useState({
    name: '',
    modelCode: '',
    mcuFamily: 'ESP32-WROOM-32',
    pcbRevision: 'Rev 1.0',
    description: '',
  });

  const [cloneForm, setCloneForm] = useState({ name: '', modelCode: '' });

  const { data: models = [], isLoading, error, refetch } = useQuery<HardwareModelSummary[]>({
    queryKey: ['hardware-models'],
    queryFn: () => apiFetch<HardwareModelSummary[]>('/hardware-models'),
  });

  const createMutation = useMutation({
    mutationFn: () => {
      const parsed = createHardwareModelSchema.safeParse({
        name: form.name.trim(),
        modelCode: form.modelCode.trim(),
        mcuFamily: form.mcuFamily,
        pcbRevision: form.pcbRevision.trim(),
        description: form.description.trim() || null,
      });
      if (!parsed.success) {
        throw new Error(parsed.error.issues.map((i) => i.message).join(' · '));
      }
      return apiFetch<HardwareModelSummary>('/hardware-models', {
        method: 'POST',
        body: JSON.stringify(parsed.data),
      });
    },
    onSuccess: (created) => {
      queryClient.invalidateQueries({ queryKey: ['hardware-models'] });
      setShowCreate(false);
      setCreateError(null);
      setForm({ name: '', modelCode: '', mcuFamily: 'ESP32-WROOM-32', pcbRevision: 'Rev 1.0', description: '' });
      addToast({ type: 'success', title: 'Hardware Model Created', message: 'Opening Pin & Interface Settings...' });
      if (created?.id) {
        navigate(`/hardware-models/${created.id}`);
      }
    },
    onError: (err: Error) => {
      setCreateError(err.message);
      addToast({ type: 'error', title: 'Create Failed', message: err.message });
    },
  });

  const cloneMutation = useMutation({
    mutationFn: () =>
      apiFetch(`/hardware-models/${cloneTarget?.id}/clone`, {
        method: 'POST',
        body: JSON.stringify(cloneForm),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hardware-models'] });
      setCloneTarget(null);
      addToast({ type: 'success', title: 'Hardware Model Cloned' });
    },
    onError: (err: Error) => addToast({ type: 'error', title: 'Clone Failed', message: err.message }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiFetch(`/hardware-models/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hardware-models'] });
      setDeleteTarget(null);
      addToast({ type: 'success', title: 'Hardware Model Deleted' });
    },
    onError: (err: Error) => addToast({ type: 'error', title: 'Delete Failed', message: err.message }),
  });

  const columns: DataTableColumn<HardwareModelSummary>[] = [
    {
      key: 'name',
      header: 'Hardware Model',
      sortable: true,
      render: (m) => (
        <div>
          <Link to={`/hardware-models/${m.id}`} className="fw-semibold text-decoration-none" style={{ color: 'var(--sochiot-navy)' }}>
            {m.name}
          </Link>
          <div className="text-label-xs"><code>{m.modelCode}</code></div>
        </div>
      ),
    },
    { key: 'mcuFamily', header: 'MCU / SoC Family', sortable: true },
    { key: 'pcbRevision', header: 'PCB Rev', sortable: true },
    {
      key: 'pinMapVersion',
      header: 'Pin Map Ver',
      render: (m) => <StatusBadge status="INFO" label={`pinmap_v${m.pinMapVersion}`} />,
    },
    {
      key: 'clusters',
      header: 'Linked Clusters',
      render: (m) => <span className="fw-semibold">{m._count?.clusters ?? 0}</span>,
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (m) => (
        <div className="d-flex align-items-center gap-1">
          <Link to={`/hardware-models/${m.id}`} className="btn btn-sm btn-sochiot-primary">
            <span>Open Studio</span>
            <ArrowUpRight size={13} />
          </Link>
          <button
            type="button"
            className="btn btn-sm btn-sochiot-outline"
            onClick={() => {
              setCloneTarget(m);
              setCloneForm({ name: `${m.name} Copy`, modelCode: `${m.modelCode}_CLONE` });
            }}
          >
            <Copy size={13} />
            <span>Clone</span>
          </button>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger sochiot-icon-btn"
            aria-label={`Delete ${m.name}`}
            title="Delete Hardware Model"
            onClick={() => setDeleteTarget(m)}
          >
            <Trash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader
        title="Hardware Model & Pin Mapping Studio"
        subtitle="Decouple unified ESP32 firmware from PCB wiring across Direct GPIO, I2C, PCF8574/8575, ADS1115/1015, RS485, and SPI"
        breadcrumbs={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Hardware Models' }]}
        actions={
          <button
            type="button"
            className="btn btn-sm btn-sochiot-primary"
            onClick={() => {
              setCreateError(null);
              setShowCreate(true);
            }}
          >
            <Plus size={15} />
            <span>New Hardware Model</span>
          </button>
        }
      />

      <div className="sochiot-card">
        <DataTable
          data={models}
          columns={columns}
          loading={isLoading}
          error={(error as Error)?.message}
          onRetry={() => refetch()}
          searchPlaceholder="Search model name, code, MCU..."
        />
      </div>

      <Modal
        open={showCreate}
        title="Create Hardware Model"
        onClose={() => setShowCreate(false)}
        footer={
          <>
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setShowCreate(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary"
              disabled={createMutation.isPending}
              onClick={() => createMutation.mutate()}
            >
              {createMutation.isPending ? 'Creating...' : 'Create Model'}
            </button>
          </>
        }
      >
        {createError && (
          <div className="alert alert-danger py-2 px-3 mb-3" style={{ fontSize: 12.5 }}>
            {createError}
          </div>
        )}
        <div className="mb-3">
          <label className="form-label fw-medium">Model Name *</label>
          <input
            className="form-control"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g., SochIoT CDI-4G-ETH Rev 2.2"
          />
        </div>
        <div className="mb-3">
          <label className="form-label fw-medium">Unique Model Code *</label>
          <input
            className="form-control font-monospace"
            value={form.modelCode}
            onChange={(e) => setForm({ ...form, modelCode: e.target.value.toUpperCase() })}
            placeholder="SOCHIOT_CDI_R22"
          />
        </div>
        <div className="row g-2 mb-3">
          <div className="col-7">
            <label className="form-label fw-medium">MCU / SoC Family</label>
            <select
              className="form-select"
              value={form.mcuFamily}
              onChange={(e) => setForm({ ...form, mcuFamily: e.target.value })}
            >
              {MCU_FAMILIES.map((f) => {
                const def = MCU_DEFINITIONS[f];
                const unsupported = def?.supported === false;
                return (
                  <option
                    key={f}
                    value={f}
                    disabled={unsupported}
                    className={unsupported ? 'text-muted' : undefined}
                  >
                    {def?.displayName || f}
                    {unsupported ? ' (Unsupported)' : ''}
                  </option>
                );
              })}
            </select>
          </div>
          <div className="col-5">
            <label className="form-label fw-medium">PCB Revision</label>
            <input
              className="form-control"
              value={form.pcbRevision}
              onChange={(e) => setForm({ ...form, pcbRevision: e.target.value })}
            />
          </div>
        </div>
        <div className="mb-2">
          <label className="form-label fw-medium">Notes</label>
          <textarea
            className="form-control"
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>
      </Modal>

      <Modal
        open={Boolean(cloneTarget)}
        title={`Clone ${cloneTarget?.modelCode || ''}`}
        onClose={() => setCloneTarget(null)}
        footer={
          <>
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setCloneTarget(null)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary"
              disabled={cloneMutation.isPending}
              onClick={() => cloneMutation.mutate()}
            >
              Clone Model
            </button>
          </>
        }
      >
        <div className="mb-3">
          <label className="form-label">New Model Name</label>
          <input
            className="form-control"
            value={cloneForm.name}
            onChange={(e) => setCloneForm({ ...cloneForm, name: e.target.value })}
          />
        </div>
        <div>
          <label className="form-label">New Model Code</label>
          <input
            className="form-control font-monospace"
            value={cloneForm.modelCode}
            onChange={(e) => setCloneForm({ ...cloneForm, modelCode: e.target.value.toUpperCase() })}
          />
        </div>
      </Modal>

      <ConfirmationModal
        open={Boolean(deleteTarget)}
        title="Delete Hardware Model"
        message={`Delete "${deleteTarget?.name}" (${deleteTarget?.modelCode})? This is only permitted when no Clusters reference it.`}
        confirmLabel="Delete"
        danger
        loading={deleteMutation.isPending}
        onConfirm={() => {
          if (deleteTarget) deleteMutation.mutate(deleteTarget.id);
        }}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
