import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowUpRight, Plus, Trash2 } from 'lucide-react';
import { createTemplateSchema, PROTOCOL_TYPES, TEMPLATE_CATEGORIES } from '@sochiot/shared';
import { apiFetch } from '@/lib/api';
import { useUiStore } from '@/stores/uiStore';
import { DataTable, DataTableColumn } from '@/components/common/DataTable';
import { ConfirmationModal, Modal, PageHeader, StatusBadge } from '@/components/common/Primitives';
import type { DeviceTemplateRecord } from '@/types/domain';

export default function TemplatesPage() {
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);
  const [showCreate, setShowCreate] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<DeviceTemplateRecord | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: '',
    category: 'Energy Meter',
    protocol: 'MODBUS_RTU',
    description: '',
  });

  const { data: templates = [], isLoading, error, refetch } = useQuery<DeviceTemplateRecord[]>({
    queryKey: ['templates'],
    queryFn: () => apiFetch<DeviceTemplateRecord[]>('/templates'),
  });

  const createMutation = useMutation({
    mutationFn: () => {
      const parsed = createTemplateSchema.safeParse({
        name: form.name.trim(),
        category: form.category,
        protocol: form.protocol,
        description: form.description.trim() || null,
      });
      if (!parsed.success) {
        throw new Error(parsed.error.issues.map((i) => i.message).join(' · '));
      }
      return apiFetch('/templates', { method: 'POST', body: JSON.stringify(parsed.data) });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['templates'] });
      setShowCreate(false);
      setFormError(null);
      setForm({ name: '', category: 'Energy Meter', protocol: 'MODBUS_RTU', description: '' });
      addToast({ type: 'success', title: 'Device Template Created' });
    },
    onError: (err: Error) => {
      setFormError(err.message);
      addToast({ type: 'error', title: 'Create Failed', message: err.message });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiFetch(`/templates/${id}`, { method: 'DELETE' }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['templates'] });
      setDeleteTarget(null);
      addToast({ type: 'success', title: 'Template Deleted' });
    },
    onError: (err: Error) => addToast({ type: 'error', title: 'Delete Failed', message: err.message }),
  });

  const columns: DataTableColumn<DeviceTemplateRecord>[] = [
    {
      key: 'name',
      header: 'Template Name',
      sortable: true,
      render: (t) => (
        <Link to={`/templates/${t.id}`} className="fw-semibold text-decoration-none" style={{ color: 'var(--sochiot-navy)' }}>
          {t.name}
        </Link>
      ),
    },
    { key: 'category', header: 'Category', sortable: true },
    { key: 'protocol', header: 'Protocol', render: (t) => <code>{t.protocol}</code> },
    { key: 'version', header: 'Version', render: (t) => <StatusBadge status="INFO" label={`v${t.version}`} /> },
    { key: 'modules', header: 'Modules', render: (t) => t._count?.modules ?? 0 },
    { key: 'devices', header: 'Linked Devices', render: (t) => t._count?.devices ?? 0 },
    { key: 'updatedAt', header: 'Updated', render: (t) => new Date(t.updatedAt).toLocaleDateString() },
    { key: 'isActive', header: 'Status', render: (t) => <StatusBadge status={t.isActive ? 'ACTIVE' : 'OFFLINE'} /> },
    {
      key: 'actions',
      header: 'Actions',
      render: (t) => (
        <div className="d-flex align-items-center gap-1">
          <Link to={`/templates/${t.id}`} className="btn btn-sm btn-sochiot-primary">
            <span>Open Builder</span>
            <ArrowUpRight size={13} />
          </Link>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger sochiot-icon-btn"
            aria-label={`Delete ${t.name}`}
            title="Delete Template"
            onClick={() => setDeleteTarget(t)}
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
        title="Device Template & Module Library"
        subtitle="Reusable equipment register, object, and tag blueprints across Modbus, BACnet, OPC UA, I/O, and 3rd-Party MQTT"
        breadcrumbs={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'Device Templates' }]}
        actions={
          <button
            type="button"
            className="btn btn-sm btn-sochiot-primary"
            onClick={() => {
              setFormError(null);
              setShowCreate(true);
            }}
          >
            <Plus size={15} />
            <span>New Template</span>
          </button>
        }
      />

      <div className="sochiot-card">
        <DataTable
          data={templates}
          columns={columns}
          loading={isLoading}
          error={(error as Error)?.message}
          onRetry={() => refetch()}
          searchPlaceholder="Search template name, category, protocol..."
        />
      </div>

      <Modal
        open={showCreate}
        title="Create Device Template"
        onClose={() => setShowCreate(false)}
        footer={
          <>
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setShowCreate(false)}>
              Cancel
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary"
              disabled={!form.name.trim() || createMutation.isPending}
              onClick={() => createMutation.mutate()}
            >
              {createMutation.isPending ? 'Creating...' : 'Create Template'}
            </button>
          </>
        }
      >
        {formError && (
          <div className="alert alert-danger py-2 px-3 mb-3" style={{ fontSize: 12.5 }}>
            {formError}
          </div>
        )}
        <div className="mb-3">
          <label className="form-label fw-medium">Template Name *</label>
          <input
            className="form-control"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g., Carrier Chiller 30XA Modbus"
          />
        </div>
        <div className="row g-2 mb-3">
          <div className="col-6">
            <label className="form-label fw-medium">Category</label>
            <select className="form-select" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {TEMPLATE_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-6">
            <label className="form-label fw-medium">Protocol</label>
            <select className="form-select" value={form.protocol} onChange={(e) => setForm({ ...form, protocol: e.target.value })}>
              {PROTOCOL_TYPES.map((p) => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
        </div>
        <div>
          <label className="form-label fw-medium">Description</label>
          <textarea className="form-control" rows={2} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
      </Modal>

      <ConfirmationModal
        open={Boolean(deleteTarget)}
        title="Delete Template"
        message={`Delete "${deleteTarget?.name}"?`}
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
