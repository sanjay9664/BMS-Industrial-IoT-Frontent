'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  Activity,
  AlertOctagon,
  Clock,
  Cpu,
  FileCode2,
  LayoutDashboard,
  Lock,
  LogIn,
  LogOut,
  Mail,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  RefreshCw,
  Server,
  ShieldCheck,
  UploadCloud,
  User,
  X,
} from 'lucide-react';
import { apiFetch, getStoredToken, setStoredToken } from '@/lib/api';
import { useUiStore } from '@/stores/uiStore';
import { useRealtimeWebSocket } from '@/hooks/useWebSocket';
import {
  ConfigurationDrawer,
  ConnectionIndicator,
  PinMapPreview,
  StatusBadge,
} from '@/components/ui/Primitives';

/**
 * STRICT PRD REQUIREMENT:
 * Exactly SIX independent top-level Sidebar navigation entries.
 */
const SIDEBAR_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', Icon: LayoutDashboard },
  { label: 'Clusters', href: '/clusters', Icon: Server },
  { label: 'Hardware Models', href: '/hardware-models', Icon: Cpu },
  { label: 'Device Templates', href: '/templates', Icon: FileCode2 },
  { label: 'OTA Firmware', href: '/ota', Icon: UploadCloud },
  { label: 'Event Explorer', href: '/events', Icon: Activity },
] as const;

export function AppSidebar() {
  const pathname = usePathname();
  const sidebarOpen = useUiStore((s) => s.sidebarOpen);
  const setSidebarOpen = useUiStore((s) => s.setSidebarOpen);
  const sidebarCollapsed = useUiStore((s) => s.sidebarCollapsed);
  const toggleSidebarCollapsed = useUiStore((s) => s.toggleSidebarCollapsed);

  return (
    <>
      {sidebarOpen && (
        <div
          className="d-lg-none position-fixed top-0 start-0 w-100 h-100"
          style={{ background: 'rgba(6,26,51,0.45)', zIndex: 1025 }}
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <aside className={`sochiot-sidebar ${sidebarOpen ? 'open' : ''} ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div
          className="p-3 d-flex align-items-center justify-content-between border-bottom"
          style={{ borderColor: 'rgba(255,255,255,0.08)', minHeight: 60 }}
        >
          <Link href="/dashboard" className="text-decoration-none d-flex align-items-center gap-2 overflow-hidden">
            <div
              className="d-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
              style={{
                width: 34,
                height: 34,
                backgroundColor: 'var(--sochiot-blue)',
                color: '#FFFFFF',
              }}
            >
              <Server size={17} strokeWidth={2.2} />
            </div>
            {!sidebarCollapsed && (
              <div className="overflow-hidden">
                <div className="fw-bold text-white" style={{ fontSize: 15, letterSpacing: '-0.01em', lineHeight: 1.15 }}>
                  SOCHIOT
                </div>
                <div style={{ fontSize: 10.5, color: '#94A3B8', whiteSpace: 'nowrap' }}>
                  BMS &amp; Industrial IoT v2.0
                </div>
              </div>
            )}
          </Link>

          <button
            type="button"
            className="btn btn-sm text-white d-lg-none p-1"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="py-3 flex-grow-1" aria-label="Primary Navigation">
          {!sidebarCollapsed && (
            <div
              className="px-3 mb-2 text-uppercase fw-semibold"
              style={{ fontSize: 10, color: '#64748B', letterSpacing: '0.07em' }}
            >
              Platform Core
            </div>
          )}
          {SIDEBAR_ITEMS.map(({ label, href, Icon }) => {
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                title={sidebarCollapsed ? label : undefined}
                className={`sochiot-nav-link ${active ? 'active' : ''}`}
                onClick={() => setSidebarOpen(false)}
              >
                <Icon size={18} strokeWidth={active ? 2.2 : 1.9} />
                {!sidebarCollapsed && <span>{label}</span>}
              </Link>
            );
          })}
        </nav>

        <div
          className="p-2 px-3 border-top d-flex align-items-center justify-content-between"
          style={{ borderColor: 'rgba(255,255,255,0.08)', fontSize: 11.5, color: '#94A3B8' }}
        >
          {!sidebarCollapsed && (
            <div className="d-flex align-items-center gap-2">
              <ShieldCheck size={15} color="#06C7F5" />
              <span>Self-Hosted Control</span>
            </div>
          )}
          <button
            type="button"
            className="btn btn-sm text-light d-none d-lg-inline-flex p-1 ms-auto"
            onClick={toggleSidebarCollapsed}
            title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            aria-label={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
            style={{ opacity: 0.78 }}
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
  const serverMode = process.env.NEXT_PUBLIC_SERVER_MODE || 'CLOUD_HOSTED';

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
          <RefreshCw size={14} className={refreshing ? 'text-primary' : ''} />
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
              onClick={() => {
                setStoredToken(null);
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
              ? '#DC4545'
              : t.type === 'warning'
                ? '#E9A23B'
                : '#2497D0';
        return (
          <div
            key={t.id}
            className="toast show border-0 text-white"
            style={{ backgroundColor: bg, borderRadius: 10, boxShadow: 'var(--sochiot-shadow)' }}
          >
            <div className="d-flex align-items-start justify-content-between p-2 px-3">
              <div>
                <div className="fw-semibold" style={{ fontSize: 13 }}>{t.title}</div>
                {t.message && <div style={{ fontSize: 12, opacity: 0.92 }}>{t.message}</div>}
              </div>
              <button
                type="button"
                className="btn-close btn-close-white ms-2"
                style={{ fontSize: 10 }}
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

  const { data } = useQuery({
    queryKey: ['cluster-pinmap-preview', clusterUuid],
    queryFn: () => apiFetch(`/clusters/${clusterUuid}`),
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

function LoginView() {
  const setUser = useUiStore((s) => s.setUser);
  const [email, setEmail] = useState('admin@sochiot.com');
  const [password, setPassword] = useState('SochIoT@2026!');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await apiFetch<{ token: string; user: any }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      setStoredToken(res.token);
      setUser(res.user);
    } catch (err: any) {
      setError(err?.message || 'Sign in failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center p-3"
      style={{ backgroundColor: 'var(--sochiot-navy)' }}
    >
      <div className="sochiot-card" style={{ width: '100%', maxWidth: 430, padding: 28 }}>
        <div className="d-flex align-items-center gap-3 mb-4">
          <div
            className="d-flex align-items-center justify-content-center rounded-3"
            style={{
              width: 42,
              height: 42,
              backgroundColor: 'var(--sochiot-blue)',
              color: '#fff',
            }}
          >
            <Server size={20} />
          </div>
          <div>
            <h1 className="h5 mb-0 fw-bold" style={{ color: 'var(--sochiot-navy)' }}>
              SochIoT BMS Platform
            </h1>
            <div className="text-label-xs">Enterprise Control Room Sign In</div>
          </div>
        </div>

        {error && (
          <div className="alert alert-danger d-flex align-items-center gap-2 py-2" style={{ fontSize: 12.5 }}>
            <AlertOctagon size={16} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-medium">Email</label>
            <div className="input-group">
              <span className="input-group-text bg-white text-secondary">
                <Mail size={15} />
              </span>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="form-label fw-medium">Password</label>
            <div className="input-group">
              <span className="input-group-text bg-white text-secondary">
                <Lock size={15} />
              </span>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>
          <button type="submit" className="btn btn-sochiot-primary w-100 py-2" disabled={loading}>
            <LogIn size={16} />
            <span>{loading ? 'Signing in...' : 'Sign In'}</span>
          </button>
        </form>
        <div className="text-label-xs mt-3 text-center pt-2 border-top" style={{ borderColor: 'var(--sochiot-border)' }}>
          Development Seed: <code>admin@sochiot.com</code> / <code>SochIoT@2026!</code>
        </div>
      </div>
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const user = useUiStore((s) => s.user);
  const setUser = useUiStore((s) => s.setUser);
  const [checking, setChecking] = useState(true);

  useRealtimeWebSocket();

  useEffect(() => {
    const onUnauth = () => setUser(null);
    window.addEventListener('sochiot:unauthorized', onUnauth);

    const token = getStoredToken();
    if (!token) {
      setChecking(false);
    } else {
      apiFetch('/auth/me')
        .then((u) => setUser(u))
        .catch(() => setStoredToken(null))
        .finally(() => setChecking(false));
    }
    return () => window.removeEventListener('sochiot:unauthorized', onUnauth);
  }, [setUser]);

  if (checking) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }

  if (!user) return <LoginView />;

  return (
    <div className="sochiot-shell">
      <AppSidebar />
      <div className="sochiot-main-wrapper">
        <AppHeader />
        <main className="sochiot-content">{children}</main>
      </div>
      <GlobalPinMapDrawer />
      <ToastNotifications />
    </div>
  );
}
