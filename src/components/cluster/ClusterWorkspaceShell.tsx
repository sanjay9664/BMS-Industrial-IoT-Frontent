import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  CloudDownload,
  Cpu,
  HeartPulse,
  MapPin,
  Network,
  SlidersHorizontal,
  Zap,
} from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { useUiStore } from '@/stores/uiStore';
import {
  Breadcrumbs,
  EmptyState,
  ErrorState,
  LoadingSkeleton,
  StatusBadge,
  SyncStatusIndicator,
} from '@/components/common/Primitives';
import type { ClusterRecord } from '@/types/domain';

export function ClusterWorkspaceShell({
  uuid,
  children,
}: {
  uuid: string;
  children: React.ReactNode;
}) {
  const { pathname } = useLocation();
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);
  const openPinMapDrawer = useUiStore((s) => s.openPinMapDrawer);

  const { data: cluster, isLoading, error, refetch } = useQuery<ClusterRecord>({
    queryKey: ['cluster', uuid],
    queryFn: () => apiFetch<ClusterRecord>(`/clusters/${uuid}`),
  });

  const pushMutation = useMutation({
    mutationFn: () =>
      apiFetch<{ messagesSent?: unknown[] }>(`/clusters/${uuid}/resync`, {
        method: 'POST',
        body: JSON.stringify({ pushNow: true }),
      }),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ['cluster', uuid] });
      addToast({
        type: 'success',
        title: 'Pin Map & Config Pushed',
        message: `Dispatched ${res.messagesSent?.length || 0} payload(s) to gateway; awaiting device/ack.`,
      });
    },
    onError: (err: Error) => {
      addToast({ type: 'error', title: 'Push Failed', message: err.message });
    },
  });

  if (isLoading) return <LoadingSkeleton rows={6} />;
  if (error) return <ErrorState message={(error as Error).message} onRetry={() => refetch()} />;
  if (!cluster) {
    return (
      <EmptyState
        title="Cluster Not Found"
        message="This gateway cluster does not exist or could not be loaded."
        action={
          <Link to="/clusters" className="btn btn-sm btn-sochiot-primary">
            Return to Clusters
          </Link>
        }
      />
    );
  }

  const enabledComms = (cluster.enabledProtocols || []).filter((p: string) =>
    ['MODBUS_RTU', 'MODBUS_TCP', 'BACNET_IP', 'BACNET_MSTP', 'OPC_UA'].includes(p)
  );

  const defaultCommsHref = enabledComms.includes('MODBUS_RTU')
    ? `/clusters/${uuid}/comms/modbus-rtu`
    : enabledComms.includes('MODBUS_TCP')
      ? `/clusters/${uuid}/comms/modbus-tcp`
      : enabledComms.some((p: string) => p.startsWith('BACNET'))
        ? `/clusters/${uuid}/comms/bacnet`
        : `/clusters/${uuid}/comms/opcua`;

  const tabs = [
    {
      label: 'Settings',
      href: `/clusters/${uuid}/settings`,
      active: pathname.endsWith('/settings'),
      Icon: SlidersHorizontal,
    },
    ...(enabledComms.length > 0
      ? [
          {
            label: 'Communications',
            href: defaultCommsHref,
            active: pathname.includes('/comms/'),
            Icon: Network,
          },
        ]
      : []),
    {
      label: 'Sub-Devices',
      href: `/clusters/${uuid}/devices`,
      active: pathname.endsWith('/devices'),
      Icon: Cpu,
    },
    {
      label: 'Local Rules',
      href: `/clusters/${uuid}/rules`,
      active: pathname.endsWith('/rules'),
      Icon: Zap,
    },
    {
      label: 'Health & Control',
      href: `/clusters/${uuid}/health`,
      active: pathname.endsWith('/health'),
      Icon: HeartPulse,
    },
  ];

  return (
    <div>
      <Breadcrumbs
        items={[
          { label: 'Clusters', href: '/clusters' },
          { label: cluster.name },
        ]}
      />

      {/* Sticky Cluster Workspace Header */}
      <div className="cluster-sticky-header">
        <div className="d-flex flex-wrap justify-content-between align-items-start gap-3">
          <div>
            <div className="d-flex flex-wrap align-items-center gap-2">
              <h1 className="page-heading">{cluster.name}</h1>
              <StatusBadge status={cluster.status} />
              {cluster.isVirtualLocalServer && (
                <StatusBadge status="INFO" label="Virtual Local Server" />
              )}
            </div>

            <div className="d-flex flex-wrap align-items-center gap-3 mt-2" style={{ fontSize: 12.5 }}>
              <span>
                <span className="text-secondary">HW ID:</span>{' '}
                <code className="fw-semibold">{cluster.hwId}</code>
              </span>
              <span className="d-inline-flex align-items-center gap-1">
                <MapPin size={13} color="#64748B" />
                <span className="text-secondary">Location:</span>{' '}
                <strong>{cluster.location?.name || 'Unassigned'}</strong>
              </span>
              <button
                type="button"
                className="btn btn-sm btn-sochiot-outline py-1 px-2"
                style={{ fontSize: 12 }}
                onClick={() => openPinMapDrawer(uuid)}
                title="Open Read-Only Pin Map Preview Drawer"
              >
                <Cpu size={13} color="var(--sochiot-blue)" />
                <span>{cluster.hardwareModel?.modelCode} (Pin Map v{cluster.pinMapVersion})</span>
              </button>
            </div>
          </div>

          <div className="d-flex flex-wrap align-items-center gap-2">
            <SyncStatusIndicator
              label="Config"
              inSync={!cluster.resyncRequired && cluster.appliedSettingsVersion >= cluster.settingsVersion}
              version={cluster.settingsVersion}
            />
            <SyncStatusIndicator
              label="Pin Map"
              inSync={!cluster.pinmapResyncRequired && cluster.appliedPinMapVersion >= cluster.pinMapVersion}
              version={cluster.pinMapVersion}
            />
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary"
              disabled={pushMutation.isPending}
              onClick={() => pushMutation.mutate()}
            >
              <CloudDownload size={15} />
              <span>{pushMutation.isPending ? 'Pushing...' : 'Push Pin Map & Config Now'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Cluster Workspace Tabs */}
      <div className="sochiot-tabs">
        {tabs.map(({ label, href, active, Icon }) => (
          <Link
            key={label}
            to={href}
            className={`sochiot-tab-link ${active ? 'active' : ''}`}
          >
            <Icon size={15} />
            <span>{label}</span>
          </Link>
        ))}
      </div>

      {children}
    </div>
  );
}
