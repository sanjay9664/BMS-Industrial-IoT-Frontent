import React, { useMemo, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Archive, Rocket } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import type {
  ClusterRecord,
  HardwareModelSummary,
  LocationSummary,
  OtaDeploymentRecord,
  OtaReleaseRecord,
} from '@/types/domain';
import { useUiStore } from '@/stores/uiStore';
import { EmptyState, FilterDropdown, PageHeader, StatusBadge } from '@/components/common/Primitives';

export default function OtaFirmwarePage() {
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);

  const [activeTab, setActiveTab] = useState<'REPO' | 'ROLLOUT'>('REPO');

  // Tab 1: Upload Form
  const [file, setFile] = useState<File | null>(null);
  const [version, setVersion] = useState('2.0.1');
  const [mcuArch, setMcuArch] = useState('ESP32-D0WD');
  const [compatibleModels, setCompatibleModels] = useState<string[]>([]);
  const [releaseNotes, setReleaseNotes] = useState('');

  // Tab 2: Rollout Form
  const [selectedReleaseId, setSelectedReleaseId] = useState('');
  const [batchSize, setBatchSize] = useState(10);
  const [selectedClusterIds, setSelectedClusterIds] = useState<string[]>([]);
  const [filters, setFilters] = useState({ locationId: '', hardwareModelId: '', fwVersion: '' });

  const { data: releases = [] } = useQuery<OtaReleaseRecord[]>({
    queryKey: ['ota-releases'],
    queryFn: () => apiFetch<OtaReleaseRecord[]>('/ota/releases'),
  });
  const { data: deployments = [] } = useQuery<any[]>({
    queryKey: ['ota-deployments'],
    queryFn: () => apiFetch<any[]>('/ota/deployments'),
    refetchInterval: 5000,
  });
  const { data: hwModels = [] } = useQuery<HardwareModelSummary[]>({
    queryKey: ['hardware-models'],
    queryFn: () => apiFetch<HardwareModelSummary[]>('/hardware-models'),
  });
  const { data: locations = [] } = useQuery<LocationSummary[]>({
    queryKey: ['locations'],
    queryFn: () => apiFetch<LocationSummary[]>('/locations'),
  });
  const { data: clustersData } = useQuery<{ items: ClusterRecord[] }>({
    queryKey: ['clusters-all'],
    queryFn: () => apiFetch<{ items: ClusterRecord[] }>('/clusters?pageSize=200'),
  });

  const clusters = clustersData?.items || [];

  const filteredClusters = useMemo(() => {
    return clusters.filter((c: any) => {
      if (filters.locationId && c.locationId !== filters.locationId) return false;
      if (filters.hardwareModelId && c.hardwareModelId !== filters.hardwareModelId) return false;
      return true;
    });
  }, [clusters, filters]);

  const uploadMutation = useMutation({
    mutationFn: () => {
      if (!file) throw new Error('Select a .bin firmware file');
      const fd = new FormData();
      fd.append('firmware', file);
      fd.append('version', version);
      fd.append('mcuArch', mcuArch);
      fd.append('compatibleModelCodes', JSON.stringify(compatibleModels));
      fd.append('releaseNotes', releaseNotes);
      return apiFetch('/ota/releases', { method: 'POST', body: fd, isMultipart: true });
    },
    onSuccess: (rel: any) => {
      queryClient.invalidateQueries({ queryKey: ['ota-releases'] });
      setFile(null);
      setSelectedReleaseId(rel.id);
      addToast({ type: 'success', title: 'Firmware Uploaded', message: `SHA-256: ${rel.sha256Checksum.slice(0, 16)}...` });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Upload Failed', message: err.message }),
  });

  const deployMutation = useMutation({
    mutationFn: () =>
      apiFetch('/ota/deployments', {
        method: 'POST',
        body: JSON.stringify({
          releaseId: selectedReleaseId,
          clusterUuids: selectedClusterIds,
          batchSize,
        }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ota-deployments'] });
      addToast({ type: 'success', title: 'OTA Canary Rollout Started' });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Rollout Failed', message: err.message }),
  });

  const retryMutation = useMutation({
    mutationFn: ({ depId, clusterUuid }: { depId: string; clusterUuid: string }) =>
      apiFetch(`/ota/deployments/${depId}/retry`, {
        method: 'POST',
        body: JSON.stringify({ clusterUuid }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['ota-deployments'] });
      addToast({ type: 'info', title: 'OTA Retry Dispatched' });
    },
  });

  const allVisibleSelected =
    filteredClusters.length > 0 &&
    filteredClusters.every((c: any) => selectedClusterIds.includes(c.gatewayUuid));

  return (
    <div>
      <PageHeader
        title="OTA Firmware Management"
        subtitle="Manage unified ESP32 firmware binaries with SHA-256 verification and canary batch rollouts"
        breadcrumbs={[{ label: 'Dashboard', href: '/dashboard' }, { label: 'OTA Firmware' }]}
      />

      <div className="sochiot-tabs">
        <button
          type="button"
          className={`btn btn-link text-decoration-none sochiot-tab-link ${activeTab === 'REPO' ? 'active' : ''}`}
          onClick={() => setActiveTab('REPO')}
        >
          <Archive size={15} />
          <span>1. Firmware Repository</span>
        </button>
        <button
          type="button"
          className={`btn btn-link text-decoration-none sochiot-tab-link ${activeTab === 'ROLLOUT' ? 'active' : ''}`}
          onClick={() => setActiveTab('ROLLOUT')}
        >
          <Rocket size={15} />
          <span>2. Rollout Campaigns & Progress</span>
        </button>
      </div>

      {activeTab === 'REPO' && (
        <div className="row g-3">
          <div className="col-12 col-lg-5">
            <div className="sochiot-card">
              <h2 className="section-heading mb-3">Upload Unified Firmware (.bin)</h2>
              <div className="mb-3">
                <label className="form-label fw-medium">Firmware Binary (.bin) *</label>
                <input
                  type="file"
                  accept=".bin"
                  className="form-control"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                />
                {file && (
                  <div className="text-label-xs mt-1">
                    Size: {(file.size / 1024).toFixed(1)} KB (SHA-256 computed server-side on upload)
                  </div>
                )}
              </div>
              <div className="row g-2 mb-3">
                <div className="col-6">
                  <label className="form-label fw-medium">Version *</label>
                  <input className="form-control" value={version} onChange={(e) => setVersion(e.target.value)} />
                </div>
                <div className="col-6">
                  <label className="form-label fw-medium">Target MCU Arch</label>
                  <select className="form-select" value={mcuArch} onChange={(e) => setMcuArch(e.target.value)}>
                    <option value="ESP32-D0WD">ESP32-D0WD</option>
                    <option value="ESP32-S3">ESP32-S3</option>
                  </select>
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label fw-medium">Compatible Hardware Models (Multi-Model Unified FW)</label>
                <div className="d-flex flex-wrap gap-2">
                  {hwModels.map((m: any) => {
                    const active = compatibleModels.includes(m.modelCode);
                    return (
                      <button
                        key={m.id}
                        type="button"
                        className={`btn btn-sm ${active ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
                        onClick={() =>
                          setCompatibleModels((prev) =>
                            active ? prev.filter((x) => x !== m.modelCode) : [...prev, m.modelCode]
                          )
                        }
                      >
                        {m.modelCode}
                      </button>
                    );
                  })}
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label fw-medium">Release Notes</label>
                <textarea className="form-control" rows={2} value={releaseNotes} onChange={(e) => setReleaseNotes(e.target.value)} />
              </div>
              <button
                type="button"
                className="btn btn-sm btn-sochiot-primary w-100"
                disabled={!file || uploadMutation.isPending}
                onClick={() => uploadMutation.mutate()}
              >
                {uploadMutation.isPending ? 'Uploading & Hashing...' : 'Upload Firmware Release'}
              </button>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <div className="sochiot-card h-100">
              <h2 className="section-heading mb-3">Signed Firmware Releases</h2>
              {releases.length === 0 ? (
                <EmptyState title="No Firmware Releases" message="Upload a compiled .bin firmware image to start OTA campaigns." icon="bi-cloud-upload" />
              ) : (
                <div className="table-responsive">
                  <table className="table sochiot-table">
                    <thead>
                      <tr>
                        <th>Version</th>
                        <th>MCU</th>
                        <th>Size</th>
                        <th>SHA-256</th>
                        <th>Compatible Models</th>
                      </tr>
                    </thead>
                    <tbody>
                      {releases.map((r: any) => (
                        <tr key={r.id}>
                          <td className="fw-bold">v{r.version}</td>
                          <td><code>{r.mcuArch}</code></td>
                          <td>{(r.fileSizeBytes / 1024).toFixed(1)} KB</td>
                          <td><code style={{ fontSize: 11 }}>{r.sha256Checksum.slice(0, 14)}...</code></td>
                          <td>
                            {r.compatibleModelCodes?.length
                              ? r.compatibleModelCodes.map((c: string) => (
                                  <span key={c} className="badge bg-light text-dark border me-1">{c}</span>
                                ))
                              : 'All Models'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'ROLLOUT' && (
        <div className="row g-3">
          <div className="col-12 col-lg-5">
            <div className="sochiot-card">
              <h2 className="section-heading mb-3">Launch Canary Rollout Campaign</h2>
              <div className="mb-3">
                <label className="form-label fw-medium">Firmware Release *</label>
                <select className="form-select" value={selectedReleaseId} onChange={(e) => setSelectedReleaseId(e.target.value)}>
                  <option value="">Select Release...</option>
                  {releases.map((r: any) => (
                    <option key={r.id} value={r.id}>v{r.version} ({r.mcuArch}) — {r.fileName}</option>
                  ))}
                </select>
              </div>
              <div className="mb-3">
                <label className="form-label fw-medium">Canary Batch Size (clusters per wave)</label>
                <input type="number" min={1} max={100} className="form-control" value={batchSize} onChange={(e) => setBatchSize(Number(e.target.value))} />
              </div>

              <div className="d-flex flex-wrap gap-2 mb-2">
                <FilterDropdown
                  label="Location"
                  value={filters.locationId}
                  options={locations.map((l: any) => ({ label: l.name, value: l.id }))}
                  onChange={(locationId) => setFilters({ ...filters, locationId })}
                />
                <FilterDropdown
                  label="HW Model"
                  value={filters.hardwareModelId}
                  options={hwModels.map((m: any) => ({ label: m.modelCode, value: m.id }))}
                  onChange={(hardwareModelId) => setFilters({ ...filters, hardwareModelId })}
                />
              </div>

              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="text-label-xs">Target Clusters ({selectedClusterIds.length} selected)</span>
                <button
                  type="button"
                  className="btn btn-sm btn-link p-0 text-decoration-none"
                  onClick={() =>
                    setSelectedClusterIds(
                      allVisibleSelected ? [] : filteredClusters.map((c: any) => c.gatewayUuid)
                    )
                  }
                >
                  {allVisibleSelected ? 'Deselect all' : 'Select all'}
                </button>
              </div>

              <div className="border rounded-3 p-2 mb-3" style={{ maxHeight: 200, overflowY: 'auto' }}>
                {filteredClusters.map((c: any) => (
                  <div key={c.gatewayUuid} className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      checked={selectedClusterIds.includes(c.gatewayUuid)}
                      onChange={(e) => {
                        setSelectedClusterIds((prev) =>
                          e.target.checked
                            ? [...prev, c.gatewayUuid]
                            : prev.filter((x) => x !== c.gatewayUuid)
                        );
                      }}
                    />
                    <label className="form-check-label" style={{ fontSize: 12.5 }}>
                      {c.name} (<code>{c.hardwareModel?.modelCode}</code>)
                    </label>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="btn btn-sm btn-sochiot-primary w-100"
                disabled={!selectedReleaseId || selectedClusterIds.length === 0 || deployMutation.isPending}
                onClick={() => deployMutation.mutate()}
              >
                Start OTA Rollout
              </button>
            </div>
          </div>

          <div className="col-12 col-lg-7">
            <div className="sochiot-card">
              <h2 className="section-heading mb-3">Live Rollout Progress</h2>
              {deployments.length === 0 ? (
                <EmptyState title="No Rollout Campaigns" message="Launch an OTA rollout campaign to track per-cluster progress." />
              ) : (
                deployments.map((dep: any) => (
                  <div key={dep.id} className="border rounded-3 p-3 mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <div>
                        <strong>v{dep.release?.version}</strong> · Batch Size {dep.batchSize}
                      </div>
                      <StatusBadge status={dep.status} />
                    </div>
                    <table className="table sochiot-table">
                      <thead>
                        <tr>
                          <th>Cluster</th>
                          <th>Current → Target</th>
                          <th>Progress</th>
                          <th>Status</th>
                          <th>Retry</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(dep.targets || []).map((t: any) => (
                          <tr key={t.id}>
                            <td>{t.cluster?.name}</td>
                            <td><code>{t.currentVersion} → {t.targetVersion}</code></td>
                            <td>{t.progressPct}%</td>
                            <td><StatusBadge status={t.status} /></td>
                            <td>
                              {(t.status === 'FAILED' || t.status === 'ROLLED_BACK') && (
                                <button
                                  type="button"
                                  className="btn btn-sm btn-sochiot-outline"
                                  onClick={() => retryMutation.mutate({ depId: dep.id, clusterUuid: t.clusterUuid })}
                                >
                                  Retry
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
