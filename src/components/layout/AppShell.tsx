import React, { useCallback, useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Cpu,
  Info,
  Layers,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Radio,
  RefreshCw,
  Server,
  ShieldCheck,
  UploadCloud,
  User,
  Users,
  X,
} from 'lucide-react';
import { LoginPage } from '@/features/auth/LoginPage';
import {
  AUTH_REFRESH_INTERVAL_MS,
  apiFetch,
  clearStoredSession,
  getStoredToken,
  isStandaloneMode,
} from '@/lib/api';
import { forceLogout, refreshAuthSession } from '@/lib/liveBackendAdapter';
import { useUiStore } from '@/stores/uiStore';
import { useRealtimeWebSocket } from '@/hooks/useWebSocket';
import {
  ConfigurationDrawer,
  ConnectionIndicator,
  PinMapPreview,
  StatusBadge,
} from '@/components/common/Primitives';
import type { AuthUser, ClusterRecord } from '@/types/domain';

const DEVICE_ASSET_ITEMS = [
  { label: 'Clusters', href: '/clusters', Icon: Server },
  { label: 'Hardware Models', href: '/hardware-models', Icon: Cpu },
  { label: 'Devices & Modules', href: '/ismart/device-modules', Icon: Cpu },
  { label: 'Location', href: '/ismart/locations', Icon: MapPin },
  { label: 'OTA Firmware', href: '/ota', Icon: UploadCloud },
  { label: 'Event Explorer', href: '/events', Icon: Activity },
  { label: 'MQTT Config', href: '/mqtt-config', Icon: Radio },
] as const;

const REPORT_MENU_ITEMS = [
  { label: 'Report & Analytics', href: '/ismart/report-and-analytics', Icon: BarChart3 },
] as const;

export function AppSidebar() {
  const { pathname } = useLocation();
  const sidebarOpen = useUiStore((s) => s.sidebarOpen);
  const setSidebarOpen = useUiStore((s) => s.setSidebarOpen);
  const sidebarCollapsed = useUiStore((s) => s.sidebarCollapsed);
  const toggleSidebarCollapsed = useUiStore((s) => s.toggleSidebarCollapsed);
  const isDeviceAssetRoute = DEVICE_ASSET_ITEMS.some(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`)
  );
  const isReportRoute = REPORT_MENU_ITEMS.some(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`)
  );
  const [deviceAssetsOpen, setDeviceAssetsOpen] = useState(true);
  const [reportOpen, setReportOpen] = useState(isReportRoute);

  return (
    <>
      {sidebarOpen && (
        <div
          className="d-lg-none position-fixed top-0 start-0 w-100 h-100"
          style={{
            background: 'rgba(6,26,51,0.38)',
            backdropFilter: 'blur(4px)',
            WebkitBackdropFilter: 'blur(4px)',
            zIndex: 1025,
          }}
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside className={`sochiot-sidebar ${sidebarOpen ? 'open' : ''} ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div
          className="sochiot-sidebar-header px-3 py-3 d-flex align-items-center justify-content-center position-relative border-bottom"
        >
          <Link
            to="/dashboard"
            className="sochiot-brand-link text-decoration-none d-flex align-items-center justify-content-center overflow-hidden"
          >
            {sidebarCollapsed ? (
              <img
                src="/favicon.png?v=5"
                alt="SochIoT"
                className="sochiot-favicon-circle flex-shrink-0"
                style={{ width: 40, height: 40 }}
              />
            ) : (
              <img
                src="/sochiot-logo.png"
                alt="SochIoT — Be Smart Be Future Ready"
                className="sochiot-brand-logo d-block mx-auto"
              />
            )}
          </Link>

          <button
            type="button"
            className="btn btn-sm text-white d-lg-none p-1 position-absolute end-0 me-2"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="py-3 flex-grow-1" style={{ overflowY: 'auto' }} aria-label="Primary Navigation">
          {!sidebarCollapsed && (
            <div
              className="px-3 mb-2 text-uppercase fw-semibold"
              style={{ fontSize: 10, color: '#64748B', letterSpacing: '0.07em' }}
            >
              Platform Core
            </div>
          )}
          <Link
            to="/dashboard"
            title={sidebarCollapsed ? 'Dashboard' : undefined}
            className={`sochiot-nav-link ${pathname === '/dashboard' || pathname.startsWith('/dashboard/') ? 'active' : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            <LayoutDashboard size={18} strokeWidth={pathname === '/dashboard' ? 2.2 : 1.9} />
            {!sidebarCollapsed && <span>Dashboard</span>}
          </Link>

          <Link
            to="/users"
            title={sidebarCollapsed ? 'User Management' : undefined}
            className={`sochiot-nav-link ${pathname === '/users' || pathname.startsWith('/users/') ? 'active' : ''}`}
            onClick={() => setSidebarOpen(false)}
          >
            <Users size={18} strokeWidth={pathname === '/users' ? 2.2 : 1.9} />
            {!sidebarCollapsed && <span>User Management</span>}
          </Link>

          <div className="sochiot-nav-group">
            <button
              type="button"
              aria-expanded={deviceAssetsOpen}
              title={sidebarCollapsed ? 'Device & Assets' : undefined}
              className={`sochiot-nav-link sochiot-nav-group-btn ${isDeviceAssetRoute ? 'group-active' : ''}`}
              onClick={() => setDeviceAssetsOpen((open) => !open)}
            >
              <span className="d-flex align-items-center gap-3 overflow-hidden">
                <Layers size={18} strokeWidth={isDeviceAssetRoute ? 2.2 : 1.9} />
                {!sidebarCollapsed && <span>Device &amp; Assets</span>}
              </span>
              {!sidebarCollapsed && (
                deviceAssetsOpen ? <ChevronDown size={16} /> : <ChevronUp size={16} />
              )}
            </button>

            {deviceAssetsOpen && (
              <div className="sochiot-nav-submenu">
                {DEVICE_ASSET_ITEMS.map(({ label, href, Icon }) => {
                  const active = pathname === href || pathname.startsWith(`${href}/`);
                  return (
                    <Link
                      key={href}
                      to={href}
                      title={sidebarCollapsed ? label : undefined}
                      className={`sochiot-nav-link sochiot-nav-sublink ${active ? 'active' : ''}`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <Icon size={16} strokeWidth={active ? 2.2 : 1.9} />
                      {!sidebarCollapsed && <span>{label}</span>}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <div className="sochiot-nav-group mt-1">
            <button
              type="button"
              aria-expanded={reportOpen}
              title={sidebarCollapsed ? 'Report' : undefined}
              className={`sochiot-nav-link sochiot-nav-group-btn ${isReportRoute ? 'group-active' : ''}`}
              onClick={() => setReportOpen((open) => !open)}
            >
              <span className="d-flex align-items-center gap-3 overflow-hidden">
                <BarChart3 size={18} strokeWidth={isReportRoute ? 2.2 : 1.9} />
                {!sidebarCollapsed && <span>Report</span>}
              </span>
              {!sidebarCollapsed && (
                reportOpen ? <ChevronDown size={16} /> : <ChevronUp size={16} />
              )}
            </button>

            {reportOpen && (
              <div className="sochiot-nav-submenu">
                {REPORT_MENU_ITEMS.map(({ label, href, Icon }) => {
                  const active = pathname === href || pathname.startsWith(`${href}/`);
                  return (
                    <Link
                      key={href}
                      to={href}
                      title={sidebarCollapsed ? label : undefined}
                      className={`sochiot-nav-link sochiot-nav-sublink ${active ? 'active' : ''}`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <Icon size={16} strokeWidth={active ? 2.2 : 1.9} />
                      {!sidebarCollapsed && <span>{label}</span>}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        <div
          className="sochiot-sidebar-footer p-2 px-3 border-top d-flex align-items-center justify-content-between"
          style={{ fontSize: 11.5, color: '#94A3B8' }}
        >
          {!sidebarCollapsed && (
            <div className="d-flex align-items-center gap-2">
              <ShieldCheck size={15} color="#06C7F5" />
              <span>{isStandaloneMode() ? 'Standalone Demo Mode' : 'Self-Hosted Control'}</span>
            </div>
          )}
          <button
            type="button"
            className="btn btn-sm sochiot-sidebar-toggle d-none d-lg-inline-flex p-1 ms-auto"
            onClick={toggleSidebarCollapsed}
            title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            aria-label={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {sidebarCollapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
          </button>
        </div>
      </aside>
    </>
  );
}

export function AppHeader() {
  const queryClient = useQueryClient();
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);
  const wsConnected = useUiStore((s) => s.wsConnected);
  const lastWsEventAt = useUiStore((s) => s.lastWsEventAt);
  const user = useUiStore((s) => s.user);
  const setUser = useUiStore((s) => s.setUser);
  const [refreshing, setRefreshing] = useState(false);
  const serverMode = import.meta.env.VITE_SERVER_MODE || 'CLOUD_HOSTED';

  const handleGlobalRefresh = async () => {
    setRefreshing(true);
    try {
      await queryClient.invalidateQueries();
    } finally {
      setTimeout(() => setRefreshing(false), 300);
    }
  };

  return (
    <header className="sochiot-header">
      <div className="d-flex flex-wrap align-items-center gap-2">
        <button
          type="button"
          className="btn btn-sm btn-sochiot-outline d-lg-none"
          onClick={toggleSidebar}
          aria-label="Toggle Menu"
        >
          <Menu size={16} />
        </button>

        <StatusBadge status={serverMode} label={serverMode.replace(/_/g, ' ')} />
        <ConnectionIndicator connected={wsConnected} label={wsConnected ? 'WS Live' : 'WS Reconnecting'} />

        <span
          className="d-none d-md-inline-flex align-items-center gap-1 text-label-xs px-2 py-1 rounded-pill border bg-light"
          style={{ borderColor: 'var(--sochiot-border)' }}
        >
          <Clock size={12} />
          <span>
            Last Event:{' '}
            {lastWsEventAt ? new Date(lastWsEventAt).toLocaleTimeString() : 'Listening'}
          </span>
        </span>
      </div>

      <div className="d-flex align-items-center gap-2">
        <button
          type="button"
          className="btn btn-sm btn-sochiot-outline"
          onClick={handleGlobalRefresh}
          title="Refresh Dashboard & Live Data"
        >
          <RefreshCw size={14} className={refreshing ? 'sochiot-spin text-primary' : ''} />
          <span className="d-none d-sm-inline">Refresh</span>
        </button>

        {user && (
          <div
            className="d-flex align-items-center gap-2 px-2 py-1 rounded-3 border"
            style={{ borderColor: 'var(--sochiot-border)', backgroundColor: '#F8FAFC' }}
          >
            <span
              className="d-inline-flex align-items-center justify-content-center rounded-circle"
              style={{
                width: 28,
                height: 28,
                backgroundColor: 'rgba(6, 159, 240, 0.14)',
                color: 'var(--sochiot-blue)',
              }}
            >
              <User size={15} />
            </span>
            <div className="text-start d-none d-sm-block me-1">
              <div className="fw-semibold" style={{ fontSize: 12, lineHeight: 1.2, color: 'var(--sochiot-navy)' }}>
                {user.name}
              </div>
              <div className="text-label-xs" style={{ fontSize: 10 }}>
                {user.role}
              </div>
            </div>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline py-1 px-2"
              onClick={async () => {
                if (!isStandaloneMode()) {
                  await forceLogout();
                } else {
                  clearStoredSession();
                }
                queryClient.clear();
                setUser(null);
              }}
              title="Sign Out"
              aria-label="Sign Out"
            >
              <LogOut size={14} />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export function ToastNotifications() {
  const toasts = useUiStore((s) => s.toasts);
  const removeToast = useUiStore((s) => s.removeToast);
  if (toasts.length === 0) return null;

  return (
    <div
      className="position-fixed bottom-0 end-0 p-3 d-flex flex-column gap-2"
      style={{ zIndex: 1090, maxWidth: 360 }}
    >
      {toasts.map((t) => {
        const bg =
          t.type === 'success'
            ? '#16A36A'
            : t.type === 'error'
              ? '#DC2626'
              : t.type === 'warning'
                ? '#D97706'
                : '#0284C7';
        const ToastIcon =
          t.type === 'success'
            ? CheckCircle2
            : t.type === 'error'
              ? AlertOctagon
              : t.type === 'warning'
                ? AlertTriangle
                : Info;
        return (
          <div
            key={t.id}
            className="toast show border-0 text-white"
            style={{ backgroundColor: bg, borderRadius: 12, boxShadow: 'var(--sochiot-shadow-hover)' }}
          >
            <div className="d-flex align-items-start justify-content-between p-2 px-3 gap-2">
              <div className="d-flex align-items-start gap-2">
                <ToastIcon size={16} className="mt-1 flex-shrink-0" />
                <div>
                  <div className="fw-semibold" style={{ fontSize: 13 }}>{t.title}</div>
                  {t.message && <div style={{ fontSize: 12, opacity: 0.92 }}>{t.message}</div>}
                </div>
              </div>
              <button
                type="button"
                className="btn-close btn-close-white ms-2"
                style={{ fontSize: 10 }}
                aria-label="Dismiss notification"
                onClick={() => removeToast(t.id)}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function GlobalPinMapDrawer() {
  const clusterUuid = useUiStore((s) => s.pinMapDrawerClusterUuid);
  const openPinMapDrawer = useUiStore((s) => s.openPinMapDrawer);

  const { data } = useQuery<ClusterRecord>({
    queryKey: ['cluster-pinmap-preview', clusterUuid],
    queryFn: () => apiFetch<ClusterRecord>(`/clusters/${clusterUuid}`),
    enabled: Boolean(clusterUuid),
  });

  return (
    <ConfigurationDrawer
      open={Boolean(clusterUuid)}
      title="Read-Only Hardware Pin Map Preview"
      subtitle={
        data?.hardwareModel
          ? `${data.hardwareModel.name} (${data.hardwareModel.modelCode}) — Pin Map v${data.hardwareModel.pinMapVersion}`
          : 'Loading pin map...'
      }
      onClose={() => openPinMapDrawer(null)}
    >
      {data?.hardwareModel?.pinMappings && (
        <PinMapPreview pins={data.hardwareModel.pinMappings} />
      )}
    </ConfigurationDrawer>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const user = useUiStore((s) => s.user);
  const setUser = useUiStore((s) => s.setUser);
  const queryClient = useQueryClient();
  const [checking, setChecking] = useState(true);

  useRealtimeWebSocket();

  const handleStrictLogout = useCallback(() => {
    clearStoredSession();
    queryClient.clear();
    setUser(null);
  }, [queryClient, setUser]);

  useEffect(() => {
    const onUnauth = () => handleStrictLogout();
    window.addEventListener('sochiot:unauthorized', onUnauth);

    const token = getStoredToken();
    if (!token) {
      setChecking(false);
    } else {
      apiFetch<AuthUser>('/auth/me')
        .then((u) => setUser(u))
        .catch(() => handleStrictLogout())
        .finally(() => setChecking(false));
    }
    return () => window.removeEventListener('sochiot:unauthorized', onUnauth);
  }, [handleStrictLogout, setUser]);

  useEffect(() => {
    if (!user || isStandaloneMode()) return;

    const intervalId = window.setInterval(() => {
      void refreshAuthSession().then((result) => {
        if (!result.ok && result.reason === 'unauthorized') {
          void forceLogout();
        }
      });
    }, AUTH_REFRESH_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, [user]);

  if (checking) {
    return (
      <div className="min-vh-100 d-flex flex-column align-items-center justify-content-center gap-2" style={{ backgroundColor: 'var(--sochiot-bg)' }}>
        <img src="/favicon.png?v=5" alt="SochIoT" style={{ width: 46, height: 46 }} className="sochiot-favicon-circle" />
        <div className="spinner-border spinner-border-sm text-primary mt-1" role="status" />
        <span className="text-label-xs">Loading SochIoT Control Room...</span>
      </div>
    );
  }

  if (!user) return <LoginPage />;

  return (
    <div className="sochiot-shell">
      <AppSidebar />
      <div className="sochiot-main-wrapper">
        <AppHeader />
        <main className="sochiot-content">
          <div className="sochiot-content-inner">{children}</div>
        </main>
      </div>
      <GlobalPinMapDrawer />
      <ToastNotifications />
    </div>
  );
}
