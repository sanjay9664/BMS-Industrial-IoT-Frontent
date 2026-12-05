'use client';

import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  CheckCircle2,
  Cpu,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  Mail,
  Network,
  Radio,
  RefreshCw,
  Server,
  ShieldCheck,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { apiFetch, getApiBaseUrl, setStoredToken } from '@/lib/api';
import { useUiStore } from '@/stores/uiStore';

const CAPABILITY_TILES = [
  {
    icon: Cpu,
    title: 'Pin-Mapping & OTA',
    subtitle: 'Hardware abstraction',
    tint: '#069FF0',
  },
  {
    icon: Network,
    title: 'Modbus & BACnet',
    subtitle: 'OPC UA & MQTT ready',
    tint: '#06C7F5',
  },
  {
    icon: Radio,
    title: 'Smart IoT Telemetry',
    subtitle: 'Live fleet streaming',
    tint: '#16A36A',
  },
  {
    icon: ShieldCheck,
    title: 'Cloud & On-Premise',
    subtitle: 'Role-isolated access',
    tint: '#38BDF8',
  },
] as const;

export function LoginPage() {
  const setUser = useUiStore((s) => s.setUser);
  const addToast = useUiStore((s) => s.addToast);
  const [email, setEmail] = useState('admin@sochiot.com');
  const [password, setPassword] = useState('SochIoT@2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [apiStatus, setApiStatus] = useState<'CHECKING' | 'ONLINE' | 'OFFLINE'>('CHECKING');
  const [serverMode, setServerMode] = useState<string>('CLOUD_HOSTED');

  const healthUrl = getApiBaseUrl().replace(/\/api\/v1\/?$/, '') + '/healthz';

  const checkBackendHealth = useCallback(async () => {
    setApiStatus('CHECKING');
    try {
      const res = await fetch(healthUrl, { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        setApiStatus('ONLINE');
        if (json?.serverMode) setServerMode(json.serverMode);
        setError((prev) => (prev && prev.includes('Backend API') ? null : prev));
      } else {
        setApiStatus('OFFLINE');
      }
    } catch {
      setApiStatus('OFFLINE');
    }
  }, [healthUrl]);

  useEffect(() => {
    void checkBackendHealth();
  }, [checkBackendHealth]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await apiFetch<{ token: string; user: any }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: email.trim(), password }),
      });
      setStoredToken(res.token);
      setUser(res.user);
      addToast({
        type: 'success',
        title: 'Signed In',
        message: `Welcome back, ${res.user?.name || 'Administrator'}`,
      });
    } catch (err: any) {
      if (err?.code === 'BACKEND_UNREACHABLE') {
        setApiStatus('OFFLINE');
      }
      setError(err?.message || 'Sign in failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center p-3 p-md-4"
      style={{ backgroundColor: 'var(--sochiot-bg)' }}
    >
      <div
        className="sochiot-login-card w-100 overflow-hidden bg-white border"
        style={{
          maxWidth: 960,
          borderRadius: 16,
          borderColor: 'var(--sochiot-border)',
          boxShadow: 'var(--sochiot-shadow)',
        }}
      >
        <div className="row g-0">
          {/* Left Panel: Enterprise Brand, Animated Telemetry Topology & Health */}
          <div className="col-12 col-lg-5 sochiot-login-brand-panel p-4 p-md-5 d-flex flex-column justify-content-between text-white position-relative overflow-hidden">
            <div>
              {/* Brand Header */}
              <div className="d-flex align-items-center gap-3 mb-4">
                <div
                  className="sochiot-float-badge d-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                  style={{
                    width: 46,
                    height: 46,
                    background: 'linear-gradient(135deg, #06C7F5 0%, #069FF0 55%, #087CC1 100%)',
                    color: '#FFFFFF',
                    boxShadow: '0 10px 24px rgba(6, 159, 240, 0.42)',
                  }}
                >
                  <Server size={22} />
                </div>
                <div>
                  <div className="fw-bold" style={{ fontSize: 19, letterSpacing: '-0.02em', lineHeight: 1.15 }}>
                    SOCHIOT
                  </div>
                  <div style={{ fontSize: 12, color: '#94A3B8' }}>
                    Independent BMS &amp; Industrial IoT v2.0
                  </div>
                </div>
              </div>

              {/* Multi-tier Animated IoT Telemetry Topology Diagram */}
              <div
                className="rounded-3 border p-2 mb-3 position-relative"
                style={{
                  backgroundColor: 'rgba(10, 29, 56, 0.72)',
                  borderColor: 'rgba(148, 163, 184, 0.2)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.06)',
                }}
              >
                <svg
                  viewBox="0 0 340 164"
                  className="w-100 d-block"
                  style={{ height: 158 }}
                  aria-label="Animated SochIoT Telemetry Topology"
                >
                  <defs>
                    <linearGradient id="sochiotIcGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#06C7F5" />
                      <stop offset="100%" stopColor="#069FF0" />
                    </linearGradient>
                    <filter id="sochiotGlow" x="-30%" y="-30%" width="160%" height="160%">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Top Collector Convergence Lines */}
                  <line x1="62" y1="18" x2="170" y2="34" stroke="#16A36A" strokeWidth="1.5" strokeOpacity="0.8" className="sochiot-telemetry-line" />
                  <line x1="170" y1="14" x2="170" y2="34" stroke="#069FF0" strokeWidth="1.5" strokeOpacity="0.85" className="sochiot-telemetry-line" />
                  <line x1="278" y1="18" x2="170" y2="34" stroke="#06C7F5" strokeWidth="1.5" strokeOpacity="0.8" className="sochiot-telemetry-line" />
                  <line x1="170" y1="34" x2="170" y2="112" stroke="#06C7F5" strokeWidth="1.5" strokeOpacity="0.7" className="sochiot-telemetry-line" />

                  {/* Top 3 Live Telemetry Source Dots */}
                  <circle cx="62" cy="18" r="8" fill="#16A36A" opacity="0.28" className="sochiot-pulse-ring" />
                  <circle cx="62" cy="18" r="4.5" fill="#16A36A" filter="url(#sochiotGlow)" />
                  <circle cx="170" cy="14" r="8" fill="#069FF0" opacity="0.28" className="sochiot-pulse-ring" />
                  <circle cx="170" cy="14" r="4.5" fill="#06C7F5" filter="url(#sochiotGlow)" />
                  <circle cx="278" cy="18" r="8" fill="#06C7F5" opacity="0.28" className="sochiot-pulse-ring" />
                  <circle cx="278" cy="18" r="4.5" fill="#06C7F5" filter="url(#sochiotGlow)" />

                  {/* Downlink Gateway Funnel Pill */}
                  <circle cx="170" cy="54" r="10" fill="#0E2A4D" stroke="rgba(148,163,184,0.45)" strokeWidth="1" />
                  <path d="M170 49.5V58.5M170 58.5L166.5 55M170 58.5L173.5 55" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />

                  {/* Framed Core Collector Topology Box */}
                  <rect
                    x="14"
                    y="72"
                    width="312"
                    height="82"
                    rx="12"
                    fill="rgba(6, 26, 51, 0.88)"
                    stroke="rgba(148, 163, 184, 0.25)"
                    strokeWidth="1"
                  />

                  {/* Internal Animated Connections */}
                  <line x1="42" y1="96" x2="156" y2="113" stroke="#16A36A" strokeWidth="1.75" className="sochiot-telemetry-line" />
                  <line x1="42" y1="132" x2="156" y2="113" stroke="#06C7F5" strokeWidth="1.75" className="sochiot-telemetry-line" />
                  <line x1="184" y1="113" x2="262" y2="113" stroke="#069FF0" strokeWidth="1.75" className="sochiot-telemetry-line" />

                  {/* Node 1: ESP32 CDI */}
                  <circle cx="42" cy="96" r="10" fill="#16A36A" opacity="0.26" className="sochiot-pulse-ring" />
                  <circle cx="42" cy="96" r="6" fill="#16A36A" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="56" y="99.5" fill="#E2E8F0" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="600">
                    ESP32 CDI
                  </text>

                  {/* Node 2: Modbus / BACnet */}
                  <circle cx="42" cy="132" r="10" fill="#06C7F5" opacity="0.26" className="sochiot-pulse-ring" />
                  <circle cx="42" cy="132" r="6" fill="#06C7F5" stroke="#FFFFFF" strokeWidth="1.5" />
                  <text x="56" y="135.5" fill="#E2E8F0" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="600">
                    Modbus / BACnet
                  </text>

                  {/* Center IC Hub */}
                  <circle cx="170" cy="113" r="18" fill="#069FF0" opacity="0.22" className="sochiot-pulse-ring" />
                  <rect x="156" y="99" width="28" height="28" rx="8" fill="url(#sochiotIcGrad)" stroke="#BAE6FD" strokeWidth="1.5" filter="url(#sochiotGlow)" />
                  <text x="170" y="117" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="700">
                    IC
                  </text>

                  {/* BMS Control Plane Node */}
                  <rect x="262" y="98" width="48" height="30" rx="8" fill="#0D2545" stroke="#06C7F5" strokeWidth="1.4" />
                  <text x="286" y="116.5" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="700">
                    BMS
                  </text>
                </svg>
              </div>

              {/* Compact 2x2 Capability Grid */}
              <div className="row g-2 mb-3">
                {CAPABILITY_TILES.map((item) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={item.title} className="col-6">
                      <div
                        className="sochiot-feature-pill h-100 p-2 rounded-3 border d-flex align-items-center gap-2"
                        style={{
                          backgroundColor: 'rgba(255, 255, 255, 0.04)',
                          borderColor: 'rgba(148, 163, 184, 0.16)',
                        }}
                      >
                        <div
                          className="d-flex align-items-center justify-content-center rounded-2 flex-shrink-0"
                          style={{
                            width: 30,
                            height: 30,
                            backgroundColor: 'rgba(6, 159, 240, 0.14)',
                            border: '1px solid rgba(6, 199, 245, 0.22)',
                          }}
                        >
                          <IconComponent size={15} color={item.tint} />
                        </div>
                        <div className="min-w-0">
                          <div className="fw-semibold text-white text-truncate" style={{ fontSize: 11.2, lineHeight: 1.25 }}>
                            {item.title}
                          </div>
                          <div className="text-truncate" style={{ fontSize: 10, color: '#94A3B8' }}>
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Live Control Plane Health Status Card */}
            <div
              className="p-3 rounded-3 border"
              style={{
                backgroundColor:
                  apiStatus === 'ONLINE'
                    ? 'rgba(22, 163, 106, 0.1)'
                    : apiStatus === 'OFFLINE'
                      ? 'rgba(220, 69, 69, 0.12)'
                      : 'rgba(255, 255, 255, 0.05)',
                borderColor:
                  apiStatus === 'ONLINE'
                    ? 'rgba(74, 222, 128, 0.35)'
                    : apiStatus === 'OFFLINE'
                      ? 'rgba(248, 113, 113, 0.4)'
                      : 'rgba(255, 255, 255, 0.14)',
              }}
            >
              <div className="d-flex align-items-center justify-content-between gap-2">
                <div className="d-flex align-items-center gap-2 min-w-0">
                  {apiStatus === 'ONLINE' ? (
                    <CheckCircle2 size={17} color="#4ADE80" className="flex-shrink-0" />
                  ) : apiStatus === 'OFFLINE' ? (
                    <WifiOff size={17} color="#F87171" className="flex-shrink-0" />
                  ) : (
                    <RefreshCw size={16} color="#38BDF8" className="flex-shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="fw-semibold text-truncate" style={{ fontSize: 12 }}>
                      Backend API:{' '}
                      <span
                        style={{
                          color:
                            apiStatus === 'ONLINE'
                              ? '#4ADE80'
                              : apiStatus === 'OFFLINE'
                                ? '#F87171'
                                : '#38BDF8',
                        }}
                      >
                        {apiStatus === 'ONLINE'
                          ? `Online (${serverMode.replace(/_/g, ' ')})`
                          : apiStatus === 'OFFLINE'
                            ? 'Offline'
                            : 'Checking...'}
                      </span>
                    </div>
                    <div className="text-truncate" style={{ fontSize: 10.5, color: '#94A3B8' }}>
                      {getApiBaseUrl()}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={checkBackendHealth}
                  className="btn btn-sm text-light border px-2 py-1 flex-shrink-0"
                  style={{
                    fontSize: 11,
                    borderColor: 'rgba(255,255,255,0.22)',
                    backgroundColor: 'rgba(255,255,255,0.07)',
                  }}
                  title="Refresh Backend Connection Status"
                  aria-label="Refresh Backend Connection Status"
                >
                  <RefreshCw size={12} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Panel: Crisp White Enterprise Sign-In Form */}
          <div className="col-12 col-lg-7 bg-white p-4 p-md-5 d-flex flex-column justify-content-center">
            <div className="mb-4">
              <div
                className="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill border mb-3"
                style={{
                  fontSize: 11.5,
                  backgroundColor: '#F4F7FB',
                  borderColor: 'var(--sochiot-border)',
                  color: 'var(--sochiot-navy)',
                }}
              >
                <Sparkles size={13} color="#069FF0" />
                <span className="fw-semibold">Enterprise Control Plane</span>
              </div>
              <h1 className="page-heading mb-1" style={{ fontSize: 26, letterSpacing: '-0.02em' }}>
                Control Room Sign In
              </h1>
              <p className="mb-0" style={{ fontSize: 13.5, color: 'var(--sochiot-text-muted)' }}>
                Sign in with your administrator or operator credentials to manage the telemetry fleet.
              </p>
            </div>

            {apiStatus === 'OFFLINE' && !error && (
              <div
                className="alert alert-warning d-flex align-items-start gap-2 py-2 px-3 mb-3"
                style={{ fontSize: 12.5, borderRadius: 10 }}
              >
                <WifiOff size={16} className="mt-1 flex-shrink-0" />
                <div>
                  <strong>Backend server is currently offline.</strong> Start Docker containers and run{' '}
                  <code>npm run dev:backend</code>, then retry.
                </div>
              </div>
            )}

            {error && (
              <div
                className="alert alert-danger d-flex align-items-start gap-2 py-2 px-3 mb-3"
                style={{ fontSize: 12.5, borderRadius: 10 }}
              >
                <AlertOctagon size={16} className="mt-1 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ fontSize: 12.5, color: 'var(--sochiot-text)' }}>
                  Email Address
                </label>
                <div className="input-group sochiot-login-input-group">
                  <span className="input-group-text text-secondary ps-3 pe-2">
                    <Mail size={16} />
                  </span>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="admin@sochiot.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold" style={{ fontSize: 12.5, color: 'var(--sochiot-text)' }}>
                  Password
                </label>
                <div className="input-group sochiot-login-input-group">
                  <span className="input-group-text text-secondary ps-3 pe-2">
                    <Lock size={16} />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-control"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                  />
                  <button
                    type="button"
                    className="btn text-secondary px-3"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn sochiot-login-submit w-100 d-inline-flex align-items-center justify-content-center gap-2"
                disabled={loading}
              >
                {loading ? <Activity size={17} /> : <LogIn size={17} />}
                <span>{loading ? 'Authenticating...' : 'Sign In to Control Room'}</span>
              </button>
            </form>

            <div
              className="mt-4 pt-3 border-top d-flex flex-wrap justify-content-between align-items-center gap-2"
              style={{ borderColor: 'var(--sochiot-border)' }}
            >
              <div className="d-flex align-items-center gap-2 flex-wrap" style={{ fontSize: 11.5, color: 'var(--sochiot-text-muted)' }}>
                <span>Dev Seed:</span>
                <code
                  className="px-2 py-1 rounded border"
                  style={{
                    backgroundColor: '#F8FAFC',
                    borderColor: 'var(--sochiot-border)',
                    color: '#0F172A',
                    fontSize: 11,
                  }}
                >
                  admin@sochiot.com / SochIoT@2026!
                </code>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-sochiot-outline py-1 px-3"
                style={{ fontSize: 11.5, borderRadius: 8 }}
                onClick={() => {
                  setEmail('admin@sochiot.com');
                  setPassword('SochIoT@2026!');
                }}
              >
                Autofill
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
