import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Activity,
  ArrowRight,
  Bell,
  CheckCheck,
  CheckCircle2,
  Cpu,
  HardDrive,
  HeartPulse,
  Plug,
  Radio,
  RefreshCw,
  RotateCcw,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  WifiOff,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { apiFetch, configFetch } from '@/lib/api';
import {
  EmptyState,
  ErrorState,
  FilterDropdown,
  LoadingSkeleton,
  PageHeader,
  StatCard,
  StatusBadge,
} from '@/components/ui/Primitives';
import { FleetDeploymentMap } from '@/components/dashboard/FleetDeploymentMap';

const PIE_COLORS = ['#16A36A', '#DC4545'];
const BAR_COLOR = '#069FF0';

function asList<T = any>(res: any): T[] {
  if (Array.isArray(res)) return res;
  if (Array.isArray(res?.items)) return res.items;
  if (Array.isArray(res?.data)) return res.data;
  return [];
}

export default function DashboardPage() {
  const [filters, setFilters] = useState({
    tenantId: '',
    locationId: '',
    hardwareModelId: '',
    protocol: '',
    status: '',
    syncState: '',
  });

  const { data: tenantsRaw } = useQuery({
    queryKey: ['tenants'],
    queryFn: () => apiFetch('/tenants').catch(() => []),
  });
  const tenants = useMemo(() => asList(tenantsRaw), [tenantsRaw]);

  const { data: sitesRaw, error: sitesError } = useQuery({
    queryKey: ['sites'],
    queryFn: () => apiFetch('/sites'),
  });
  const sites = useMemo(() => asList(sitesRaw), [sitesRaw]);

  const { data: hwModelsRaw } = useQuery({
    queryKey: ['hardware-models'],
    queryFn: () => configFetch('/catalog/hardware-models').catch(() => []),
  });
  const hwModels = useMemo(() => asList(hwModelsRaw), [hwModelsRaw]);

  const targetSites = useMemo(() => {
    return sites.filter((s: any) => {
      if (filters.tenantId && String(s.tenantId) !== String(filters.tenantId)) return false;
      if (filters.locationId && String(s.id) !== String(filters.locationId)) return false;
      return true;
    });
  }, [sites, filters.tenantId, filters.locationId]);

  const { data, isLoading, isFetching, error, refetch } = useQuery({
    queryKey: ['dashboard', targetSites.map((s: any) => s.id), filters],
    enabled: sites.length > 0 || Boolean(sitesError),
    queryFn: async () => {
      const siteResults = await Promise.allSettled(
        targetSites.slice(0, 20).map(async (site: any) => {
          const res = await configFetch(`/sites/${site.id}/gateways`);
          return asList(res).map((g: any) => ({ ...g, site }));
        })
      );

      let gateways = siteResults.flatMap((r) => (r.status === 'fulfilled' ? r.value : []));

      if (filters.hardwareModelId) {
        gateways = gateways.filter(
          (g: any) => String(g.hardwareModelId || g.hardwareRevisionId || '') === filters.hardwareModelId
        );
      }
      if (filters.status) {
        gateways = gateways.filter(
          (g: any) => String(g.status || '').toUpperCase() === filters.status
        );
      }
      if (filters.syncState) {
        gateways = gateways.filter((g: any) => {
          const pending = Boolean(g.resyncRequired || g.pinmapResyncRequired || g.syncState === 'RESYNC_PENDING');
          return filters.syncState === 'RESYNC_PENDING' ? pending : !pending;
        });
      }

      const onlineCount = gateways.filter((g: any) => String(g.status || '').toUpperCase() === 'ONLINE').length;
      const offlineCount = gateways.length - onlineCount;
      const pendingList = gateways.filter(
        (g: any) => Boolean(g.resyncRequired || g.pinmapResyncRequired || g.syncState === 'RESYNC_PENDING')
      );
      const totalDevices = gateways.reduce(
        (acc: number, g: any) => acc + Number(g.deviceCount ?? g.subDeviceCount ?? 0),
        0
      );

      return {
        kpis: {
          totalClusters: gateways.length,
          onlineClusters: onlineCount,
          offlineClusters: offlineCount,
          totalDevices,
          pendingResync: pendingList.length,
          activeAlarms: 0,
          sdBackfillQueue: 0,
        },
        distributions: {
          gatewayStatus:
            gateways.length > 0
              ? [
                  { name: 'Online', value: onlineCount },
                  { name: 'Offline', value: offlineCount },
                ]
              : [],
          deviceByProtocol: [],
        },
        deploymentMap: {
          sites: targetSites.map((s: any) => {
            const siteGateways = gateways.filter((g: any) => String(g.site?.id) === String(s.id));
            return {
              id: String(s.id),
              code: s.code || String(s.id),
              name: s.name,
              siteType: s.siteType || 'BUILDING',
              city: s.city ?? null,
              address: s.address ?? null,
              latitude: s.latitude ?? null,
              longitude: s.longitude ?? null,
              clusterCount: siteGateways.length,
              onlineClusterCount: siteGateways.filter(
                (g: any) => String(g.status || '').toUpperCase() === 'ONLINE'
              ).length,
              deviceCount: siteGateways.reduce(
                (acc: number, g: any) => acc + Number(g.deviceCount ?? g.subDeviceCount ?? 0),
                0
              ),
            };
          }),
          markers: gateways
            .filter((g: any) => g.site?.latitude != null && g.site?.longitude != null)
            .map((g: any) => ({
              gatewayUuid: String(g.id || g.gatewayId || g.uuid || ''),
              name: g.name,
              hwId: g.hardwareIdentity || g.hwId || '—',
              status: g.status || 'OFFLINE',
              hardwareModel: g.hardwareModel?.modelCode || g.hardwareKey || '—',
              networkMode: g.networkMode || 'ETHERNET',
              enabledProtocols: Array.isArray(g.enabledProtocols) ? g.enabledProtocols : [],
              locationId: String(g.site.id),
              locationName: g.site.name,
              locationCode: g.site.code || String(g.site.id),
              city: g.site.city ?? null,
              siteType: g.site.siteType || 'BUILDING',
              latitude: g.site.latitude,
              longitude: g.site.longitude,
              ipAddress: g.ipAddress ?? null,
              signalRssiDbm: g.signalRssiDbm ?? null,
              lastSeenAt: g.lastSeenAt || g.updatedAt || null,
              deviceCount: Number(g.deviceCount ?? g.subDeviceCount ?? 0),
              devices: [],
            })),
        },
        recentActivity: gateways.slice(0, 10).map((g: any) => ({
          gatewayUuid: g.id || g.gatewayId || g.uuid,
          name: g.name,
          hwId: g.hardwareIdentity || g.hwId || '—',
          hardwareModel: g.hardwareModel?.modelCode || g.hardwareKey || '—',
          location: g.site?.name || '—',
          status: g.status || 'OFFLINE',
          lastSeenAt: g.lastSeenAt || g.updatedAt || null,
        })),
        pendingSyncList: pendingList.slice(0, 10).map((g: any) => ({
          gatewayUuid: g.id || g.gatewayId || g.uuid,
          name: g.name,
          hwId: g.hardwareIdentity || g.hwId || '—',
          resyncRequired: Boolean(g.resyncRequired),
          pinmapResyncRequired: Boolean(g.pinmapResyncRequired),
          appliedSettingsVersion: g.appliedSettingsVersion ?? 0,
          settingsVersion: g.settingsVersion ?? 0,
          appliedPinMapVersion: g.appliedPinMapVersion ?? 0,
          pinMapVersion: g.pinMapVersion ?? 0,
        })),
        recentAlarms: [],
        latestHealthSummary: [],
      };
    },
  });

  const locations = sites;

  const sStatus: any = null;
  const kpis = data?.kpis;
  const gatewayDist = useMemo(() => data?.distributions?.gatewayStatus || [], [data]);
  const totalGatewaysInDonut = useMemo(
    () => gatewayDist.reduce((acc: number, item: any) => acc + Number(item.value || 0), 0),
    [gatewayDist]
  );

  const hasActiveFilters = Object.values(filters).some(Boolean);

  return (
    <div>
      <PageHeader
        title="Fleet Overview"
        subtitle="Real-time operational health across gateways, industrial protocol collectors, and telemetry pipelines"
        actions={
          <div className="d-flex flex-wrap align-items-center gap-2">
            {sStatus && (
              <>
                <StatusBadge
                  status={sStatus.serverMode}
                  label={sStatus.serverMode.replace(/_/g, ' ')}
                  size="md"
                />
                <StatusBadge
                  status={sStatus.bridgeState}
                  label={`Bridge: ${sStatus.bridgeState}`}
                  size="md"
                />
                <span
                  className="d-inline-flex align-items-center gap-2 rounded-pill border bg-white fw-semibold"
                  style={{
                    fontSize: 13,
                    padding: '5px 12px',
                    borderColor: 'var(--sochiot-border)',
                    color: 'var(--sochiot-navy)',
                  }}
                >
                  <Radio size={15} color="#069FF0" />
                  <span>MQTT: {sStatus.activeMqttConnections}</span>
                </span>
                <span
                  className="d-inline-flex align-items-center gap-2 rounded-pill border bg-white fw-semibold"
                  style={{
                    fontSize: 13,
                    padding: '5px 12px',
                    borderColor: 'var(--sochiot-border)',
                    color: 'var(--sochiot-navy)',
                  }}
                >
                  <Plug size={15} color="#087CC1" />
                  <span>Collectors: {sStatus.activeProtocolCollectors}</span>
                </span>
                <span
                  className="px-1 fw-medium"
                  style={{ fontSize: 13, color: 'var(--sochiot-text-muted)' }}
                >
                  Updated: {new Date(sStatus.lastRefreshAt).toLocaleTimeString()}
                </span>
              </>
            )}
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline"
              onClick={() => refetch()}
              disabled={isFetching}
            >
              <RefreshCw size={14} className={isFetching ? 'sochiot-spin text-primary' : ''} />
              <span>{isFetching ? 'Refreshing...' : 'Refresh'}</span>
            </button>
          </div>
        }
      />

      {/* Section 6: Single Clean Horizontal Filter Panel */}
      <div className="sochiot-card-compact mb-4">
        <div className="d-flex align-items-center justify-content-between mb-2 pb-2 border-bottom" style={{ borderColor: 'var(--sochiot-border)' }}>
          <div className="d-flex align-items-center gap-2">
            <SlidersHorizontal size={14} color="#069FF0" />
            <span className="fw-semibold" style={{ fontSize: 12.5, color: 'var(--sochiot-navy)' }}>
              Fleet Filters
            </span>
          </div>
          {hasActiveFilters && (
            <span className="text-label-xs text-primary fw-medium">Filtered View Active</span>
          )}
        </div>

        <div className="filter-grid-panel">
          <FilterDropdown
            label="Tenant"
            value={filters.tenantId}
            options={tenants.map((t: any) => ({ label: t.name, value: t.id }))}
            onChange={(tenantId) => setFilters((f) => ({ ...f, tenantId }))}
          />
          <FilterDropdown
            label="Location"
            value={filters.locationId}
            options={locations.map((l: any) => ({ label: l.name, value: l.id }))}
            onChange={(locationId) => setFilters((f) => ({ ...f, locationId }))}
          />
          <FilterDropdown
            label="Hardware Model"
            value={filters.hardwareModelId}
            options={hwModels.map((m: any) => ({ label: m.modelCode, value: m.id }))}
            onChange={(hardwareModelId) => setFilters((f) => ({ ...f, hardwareModelId }))}
          />
          <FilterDropdown
            label="Active Protocol"
            value={filters.protocol}
            options={[
              { label: 'Modbus RTU', value: 'MODBUS_RTU' },
              { label: 'Modbus TCP', value: 'MODBUS_TCP' },
              { label: 'BACnet/IP', value: 'BACNET_IP' },
              { label: 'BACnet MS/TP', value: 'BACNET_MSTP' },
              { label: 'OPC UA', value: 'OPC_UA' },
              { label: 'MQTT', value: 'THIRD_PARTY' },
            ]}
            onChange={(protocol) => setFilters((f) => ({ ...f, protocol }))}
          />
          <FilterDropdown
            label="Cluster Status"
            value={filters.status}
            options={[
              { label: 'Online', value: 'ONLINE' },
              { label: 'Offline', value: 'OFFLINE' },
              { label: 'Pending Approval', value: 'PENDING_APPROVAL' },
            ]}
            onChange={(status) => setFilters((f) => ({ ...f, status }))}
          />
          <FilterDropdown
            label="Sync State"
            value={filters.syncState}
            options={[
              { label: 'Synced', value: 'SYNCED' },
              { label: 'Resync Pending', value: 'RESYNC_PENDING' },
            ]}
            onChange={(syncState) => setFilters((f) => ({ ...f, syncState }))}
          />
          <div>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline w-100"
              style={{ minHeight: 34 }}
              onClick={() =>
                setFilters({
                  tenantId: '',
                  locationId: '',
                  hardwareModelId: '',
                  protocol: '',
                  status: '',
                  syncState: '',
                })
              }
            >
              <RotateCcw size={13} />
              <span>Clear</span>
            </button>
          </div>
        </div>
      </div>

      {(sitesError || error) && (
        <ErrorState
          message={((sitesError || error) as Error).message}
          onRetry={() => refetch()}
        />
      )}

      {isLoading ? (
        <LoadingSkeleton rows={6} />
      ) : (
        <>
          {/* Section 7: 7 Enterprise KPI Metric Cards */}
          <div className="kpi-grid-7 mb-4">
            <StatCard
              label="Total Clusters"
              value={kpis?.totalClusters ?? 0}
              sublabel="Provisioned Gateways"
              icon={<Server size={17} />}
              tone="navy"
            />
            <StatCard
              label="Online Clusters"
              value={kpis?.onlineClusters ?? 0}
              sublabel="Active MQTT Session"
              icon={<CheckCircle2 size={17} />}
              tone="success"
            />
            <StatCard
              label="Offline Clusters"
              value={kpis?.offlineClusters ?? 0}
              sublabel="Disconnected / Pending"
              icon={<WifiOff size={17} />}
              tone="danger"
            />
            <StatCard
              label="Total Devices"
              value={kpis?.totalDevices ?? 0}
              sublabel="RTU / LAN / 3rd-Party"
              icon={<Cpu size={17} />}
              tone="info"
            />
            <StatCard
              label="Pending Resync"
              value={kpis?.pendingResync ?? 0}
              sublabel="Awaiting device/ack"
              icon={<RefreshCw size={17} />}
              tone="warning"
            />
            <StatCard
              label="Active Alarms"
              value={kpis?.activeAlarms ?? 0}
              sublabel="Unacknowledged Alerts"
              icon={<Bell size={17} />}
              tone={(kpis?.activeAlarms ?? 0) > 0 ? 'danger' : 'success'}
            />
            <StatCard
              label="SD Backfill Queue"
              value={kpis?.sdBackfillQueue ?? 0}
              sublabel="Offline Events Pending"
              icon={<HardDrive size={17} />}
              tone="info"
            />
          </div>

          {/* Section 8: Analytics Charts (Donut + Bar) */}
          <div className="row g-3 mb-4">
            <div className="col-12 col-lg-5">
              <div className="sochiot-card h-100 d-flex flex-column justify-content-between">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <h2 className="section-heading">Gateway Online / Offline Distribution</h2>
                    <div className="text-label-xs mt-1">Live EMQX broker connection breakdown</div>
                  </div>
                  <StatusBadge status="INFO" label={`${totalGatewaysInDonut} Total`} />
                </div>

                {totalGatewaysInDonut > 0 ? (
                  <div className="row align-items-center g-2">
                    <div className="col-12 col-sm-7 position-relative" style={{ height: 220 }}>
                      <ResponsiveContainer>
                        <PieChart>
                          <Pie
                            data={gatewayDist}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            innerRadius={56}
                            outerRadius={84}
                            paddingAngle={3}
                          >
                            {gatewayDist.map((_: any, idx: number) => (
                              <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip
                            contentStyle={{
                              borderRadius: 8,
                              border: '1px solid #E5EBF2',
                              fontSize: 12,
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                      <div
                        className="position-absolute top-50 start-50 translate-middle text-center"
                        style={{ pointerEvents: 'none' }}
                      >
                        <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--sochiot-navy)', lineHeight: 1.1 }}>
                          {totalGatewaysInDonut}
                        </div>
                        <div className="text-label-xs" style={{ fontSize: 10.5 }}>
                          Gateways
                        </div>
                      </div>
                    </div>

                    <div className="col-12 col-sm-5">
                      <div className="d-flex flex-column gap-2">
                        {gatewayDist.map((item: any, idx: number) => {
                          const pct = totalGatewaysInDonut > 0
                            ? Math.round((Number(item.value || 0) / totalGatewaysInDonut) * 100)
                            : 0;
                          return (
                            <div
                              key={item.name}
                              className="p-2 px-3 rounded-3 border d-flex justify-content-between align-items-center"
                              style={{ borderColor: 'var(--sochiot-border)', backgroundColor: '#F8FAFC' }}
                            >
                              <div className="d-flex align-items-center gap-2">
                                <span
                                  style={{
                                    width: 10,
                                    height: 10,
                                    borderRadius: '50%',
                                    backgroundColor: PIE_COLORS[idx % PIE_COLORS.length],
                                    display: 'inline-block',
                                  }}
                                />
                                <span className="fw-medium" style={{ fontSize: 12.5 }}>{item.name}</span>
                              </div>
                              <div className="text-end">
                                <span className="fw-bold" style={{ color: 'var(--sochiot-navy)' }}>{item.value}</span>
                                <span className="text-label-xs ms-1">({pct}%)</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <EmptyState
                    icon={<Server size={20} />}
                    title="No Gateways Provisioned"
                    message="Onboard a Cluster to view online/offline distribution."
                  />
                )}
              </div>
            </div>

            <div className="col-12 col-lg-7">
              <div className="sochiot-card h-100">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <h2 className="section-heading">Device Distribution by Protocol</h2>
                    <div className="text-label-xs mt-1">Sub-devices and industrial collectors across all protocols</div>
                  </div>
                  <StatusBadge status="INFO" label={`${kpis?.totalDevices ?? 0} Devices`} />
                </div>

                {data?.distributions?.deviceByProtocol?.length ? (
                  <div style={{ width: '100%', height: 220 }}>
                    <ResponsiveContainer>
                      <BarChart data={data.distributions.deviceByProtocol} margin={{ top: 8, right: 12, left: -12, bottom: 4 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E5EBF2" vertical={false} />
                        <XAxis dataKey="protocol" tick={{ fontSize: 11, fill: '#64748B' }} axisLine={{ stroke: '#E5EBF2' }} />
                        <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748B' }} axisLine={{ stroke: '#E5EBF2' }} />
                        <Tooltip
                          contentStyle={{
                            borderRadius: 8,
                            border: '1px solid #E5EBF2',
                            fontSize: 12,
                          }}
                        />
                        <Bar dataKey="count" name="Devices" fill={BAR_COLOR} radius={[6, 6, 0, 0]} maxBarSize={48} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <EmptyState
                    icon={<Cpu size={20} />}
                    title="No Devices Registered"
                    message="Onboard sub-devices inside a Cluster to view protocol distribution."
                  />
                )}
              </div>
            </div>
          </div>

          {/* Site & Device Deployment Map */}
          <FleetDeploymentMap
            sites={data?.deploymentMap?.sites || []}
            markers={data?.deploymentMap?.markers || []}
          />

          {/* Sections 9, 10, 11, 12: Operational Tables Grid */}
          <div className="row g-3">
            {/* Section 9: Recent Gateway Activity */}
            <div className="col-12 col-xl-6">
              <div className="sochiot-card h-100">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <Activity size={16} color="#069FF0" />
                    <h2 className="section-heading">Recent Gateway Activity</h2>
                  </div>
                  <Link
                    to="/clusters"
                    className="btn btn-sm btn-sochiot-outline"
                    style={{ fontSize: 12 }}
                  >
                    <span>View All Clusters</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
                {data?.recentActivity?.length ? (
                  <div className="table-responsive">
                    <table className="table sochiot-table">
                      <thead>
                        <tr>
                          <th>Cluster</th>
                          <th>HW Model</th>
                          <th>Location</th>
                          <th>Status</th>
                          <th>Last Seen</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.recentActivity.map((c: any) => (
                          <tr key={c.gatewayUuid}>
                            <td>
                              <Link
                                to={`/clusters/${c.gatewayUuid}/settings`}
                                className="fw-semibold text-decoration-none"
                                style={{ color: 'var(--sochiot-navy)' }}
                              >
                                {c.name}
                              </Link>
                              <div className="text-label-xs"><code>{c.hwId}</code></div>
                            </td>
                            <td><code>{c.hardwareModel}</code></td>
                            <td>{c.location}</td>
                            <td><StatusBadge status={c.status} /></td>
                            <td className="tabular-nums text-secondary" style={{ fontSize: 12 }}>
                              {c.lastSeenAt ? new Date(c.lastSeenAt).toLocaleString() : 'Never'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <EmptyState
                    icon={<Server size={20} />}
                    title="No Gateways"
                    message="Create your first Cluster to monitor gateway activity."
                  />
                )}
              </div>
            </div>

            {/* Section 10: Pending Synchronization */}
            <div className="col-12 col-xl-6">
              <div className="sochiot-card h-100">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <RefreshCw size={16} color="#E9A23B" />
                    <h2 className="section-heading">Pending Synchronization</h2>
                  </div>
                  <StatusBadge
                    status={data?.pendingSyncList?.length ? 'PENDING' : 'SYNCED'}
                    label={`${data?.pendingSyncList?.length || 0} Pending`}
                  />
                </div>
                {data?.pendingSyncList?.length ? (
                  <div className="table-responsive">
                    <table className="table sochiot-table">
                      <thead>
                        <tr>
                          <th>Cluster</th>
                          <th>Config Ver</th>
                          <th>Pin Map Ver</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.pendingSyncList.map((p: any) => (
                          <tr key={p.gatewayUuid}>
                            <td>
                              <div className="fw-semibold">{p.name}</div>
                              <div className="text-label-xs"><code>{p.hwId}</code></div>
                            </td>
                            <td>
                              <StatusBadge
                                status={p.resyncRequired ? 'PENDING' : 'IN_SYNC'}
                                label={`v${p.appliedSettingsVersion} → v${p.settingsVersion}`}
                              />
                            </td>
                            <td>
                              <StatusBadge
                                status={p.pinmapResyncRequired ? 'PENDING' : 'IN_SYNC'}
                                label={`v${p.appliedPinMapVersion} → v${p.pinMapVersion}`}
                              />
                            </td>
                            <td>
                              <Link to={`/clusters/${p.gatewayUuid}/settings`} className="btn btn-sm btn-sochiot-outline">
                                Open
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <EmptyState
                    icon={<CheckCheck size={20} />}
                    title="All Clusters Synchronized"
                    message="Zero clusters have pending configuration or pin-map changes."
                  />
                )}
              </div>
            </div>

            {/* Section 11: Recent Alarms */}
            <div className="col-12 col-xl-6">
              <div className="sochiot-card h-100">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <Bell size={16} color={(kpis?.activeAlarms ?? 0) > 0 ? '#DC4545' : '#16A36A'} />
                    <h2 className="section-heading">Recent Alarms</h2>
                  </div>
                  <StatusBadge
                    status={(kpis?.activeAlarms ?? 0) > 0 ? 'CRITICAL' : 'OK'}
                    label={`${kpis?.activeAlarms ?? 0} Active`}
                  />
                </div>
                {data?.recentAlarms?.length ? (
                  <div className="table-responsive">
                    <table className="table sochiot-table">
                      <thead>
                        <tr>
                          <th>Severity</th>
                          <th>Cluster</th>
                          <th>Description</th>
                          <th>Ack Status</th>
                          <th>Time</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.recentAlarms.map((a: any) => (
                          <tr key={a.id}>
                            <td><StatusBadge status={a.severity} /></td>
                            <td className="fw-medium">{a.cluster?.name || '—'}</td>
                            <td>
                              <div>{a.message}</div>
                              <div className="text-label-xs"><code>{a.source}</code></div>
                            </td>
                            <td>
                              <StatusBadge
                                status={a.acknowledged ? 'SYNCED' : 'WARNING'}
                                label={a.acknowledged ? 'Acknowledged' : 'Active'}
                              />
                            </td>
                            <td>{new Date(a.createdAt).toLocaleTimeString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <EmptyState
                    icon={<ShieldCheck size={20} />}
                    title="No Active Alarms"
                    message="All monitored gateways and health thresholds are nominal."
                  />
                )}
              </div>
            </div>

            {/* Section 12: Latest Device Health Summary */}
            <div className="col-12 col-xl-6">
              <div className="sochiot-card h-100">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="d-flex align-items-center gap-2">
                    <HeartPulse size={16} color="#069FF0" />
                    <h2 className="section-heading">Latest Device Health Summary</h2>
                  </div>
                  <span className="text-label-xs">DRAM &lt; 35 KB flagged</span>
                </div>
                {data?.latestHealthSummary?.length ? (
                  <div className="table-responsive">
                    <table className="table sochiot-table">
                      <thead>
                        <tr>
                          <th>Cluster</th>
                          <th>DRAM Free</th>
                          <th>SD Free</th>
                          <th>RSSI</th>
                          <th>FW / PINMAP</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.latestHealthSummary.map((h: any) => (
                          <tr key={h.clusterUuid}>
                            <td>
                              <Link
                                to={`/clusters/${h.clusterUuid}/health`}
                                className="fw-semibold text-decoration-none"
                                style={{ color: 'var(--sochiot-navy)' }}
                              >
                                {h.cluster?.name}
                              </Link>
                            </td>
                            <td>
                              <StatusBadge
                                status={h.internalDramFreeKb < 35 ? 'CRITICAL' : 'OK'}
                                label={`${h.internalDramFreeKb} KB`}
                              />
                            </td>
                            <td>{h.sdFreeSpacePct?.toFixed(1)}% ({h.sdFreeSpaceMb} MB)</td>
                            <td>{h.signalRssiDbm} dBm</td>
                            <td><code>v{h.firmwareVersion || '?'} / pm-v{h.appliedPinMapVersion}</code></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <EmptyState
                    icon={<HeartPulse size={20} />}
                    title="No Health Telemetry Yet"
                    message="Waiting for gateway heartbeats on device/health."
                  />
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
