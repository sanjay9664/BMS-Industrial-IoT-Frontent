import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowUpRight, Copy, Plus, Trash2 } from 'lucide-react';
import { MCU_DEFINITIONS, MCU_FAMILIES } from '@sochiot/shared';
import { apiFetch } from '@/lib/api';
import { useUiStore } from '@/stores/uiStore';
import { DataTable, DataTableColumn } from '@/components/ui/DataTable';
import {
  ConfirmationModal,
  PageHeader,
  StatusBadge,
} from '@/components/ui/Primitives';

export default function HardwareModelsPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);
  const [showCreate, setShowCreate] = useState(false);
  const [cloneTarget, setCloneTarget] = useState<any | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<any | null>(null);

  const [form, setForm] = useState({
    name: '',
    modelCode: '',
    mcuFamily: 'ESP32-WROOM-32',
    pcbRevision: 'Rev 1.0',
    description: '',
  });

  const [cloneForm, setCloneForm] = useState({ name: '', modelCode: '' });

  const { data: models = [], isLoading, error, refetch } = useQuery({
    queryKey: ['hardware-models'],
    queryFn: () => apiFetch('/hardware-models'),
  });

  const createMutation = useMutation({
    mutationFn: () => apiFetch('/hardware-models', { method: 'POST', body: JSON.stringify(form) }),
    onSuccess: (created: any) => {
      queryClient.invalidateQueries({ queryKey: ['hardware-models'] });
      setShowCreate(false);
      setForm({ name: '', modelCode: '', mcuFamily: 'ESP32-WROOM-32', pcbRevision: 'Rev 1.0', description: '' });
      addToast({ type: 'success', title: 'Hardware Model Created', message: 'Opening Pin & Interface Settings...' });
      if (created?.id) {
        navigate(`/hardware-models/${created.id}`);
      }
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Create Failed', message: err.message }),
  });

  const cloneMutation = useMutation({
    mutationFn: () =>
      apiFetch(`/hardware-models/${cloneTarget.id}/clone`, {
        method: 'POST',
        body: JSON.stringify(cloneForm),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hardware-models'] });
      setCloneTarget(null);
      addToast({ type: 'success', title: 'Hardware Model Cloned' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Clone Failed', message: err.message }),
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiFetch(`/hardware-models/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['hardware-models'] });
      setDeleteTarget(null);
      addToast({ type: 'success', title: 'Hardware Model Deleted' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Delete Failed', message: err.message }),
  });

  const columns: DataTableColumn<any>[] = [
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
        actions={
          <button type="button" className="btn btn-sm btn-sochiot-primary" onClick={() => setShowCreate(true)}>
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

      {/* Create Modal */}
      {showCreate && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(6,26,51,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0" style={{ borderRadius: 12 }}>
              <div className="modal-header">
                <h6 className="modal-title fw-bold">Create Hardware Model</h6>
                <button type="button" className="btn-close" onClick={() => setShowCreate(false)} />
              </div>
              <div className="modal-body">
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
                      {MCU_FAMILIES.map((f) => (
                        <option key={f} value={f}>
                          {MCU_DEFINITIONS[f]?.displayName || f}
                        </option>
                      ))}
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
              </div>
              <div className="modal-footer">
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
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Clone Modal */}
      {cloneTarget && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(6,26,51,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0" style={{ borderRadius: 12 }}>
              <div className="modal-header">
                <h6 className="modal-title fw-bold">Clone {cloneTarget.modelCode}</h6>
                <button type="button" className="btn-close" onClick={() => setCloneTarget(null)} />
              </div>
              <div className="modal-body">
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
              </div>
              <div className="modal-footer">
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
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmationModal
        open={Boolean(deleteTarget)}
        title="Delete Hardware Model"
        message={`Delete "${deleteTarget?.name}" (${deleteTarget?.modelCode})? This is only permitted when no Clusters reference it.`}
        confirmLabel="Delete"
        danger
        loading={deleteMutation.isPending}
        onConfirm={() => deleteMutation.mutate(deleteTarget.id)}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
}
