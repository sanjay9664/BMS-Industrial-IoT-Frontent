import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  BarChart3,
  Eye,
  EyeOff,
  Info,
  Loader2,
  Lock,
  LogIn,
  Mail,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { apiFetch, isStandaloneMode, setStoredToken } from '@/lib/api';
import { useUiStore } from '@/stores/uiStore';

const REMEMBER_EMAIL_KEY = 'sochiot_remember_email';
const DEMO_EMAIL = 'admin@sochiot.com';
const DEMO_PASSWORD = 'SochIoT@2026!';

export function LoginPage() {
  const setUser = useUiStore((s) => s.setUser);
  const addToast = useUiStore((s) => s.addToast);

  const standalone = isStandaloneMode();
  const [email, setEmail] = useState(standalone ? DEMO_EMAIL : '');
  const [password, setPassword] = useState(standalone ? DEMO_PASSWORD : '');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotHelp, setShowForgotHelp] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const savedEmail = localStorage.getItem(REMEMBER_EMAIL_KEY);
      if (savedEmail) {
        setEmail(savedEmail);
        setRememberMe(true);
      }
    } catch {
      // ignore storage access issues
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 4) {
      setError('Please enter your password (minimum 4 characters).');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await apiFetch<{ token?: string; accessToken?: string; user: any }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: trimmedEmail, password }),
      });

      try {
        if (rememberMe) {
          localStorage.setItem(REMEMBER_EMAIL_KEY, trimmedEmail);
        } else {
          localStorage.removeItem(REMEMBER_EMAIL_KEY);
        }
      } catch {
        // ignore storage errors
      }

      setStoredToken(res.accessToken || res.token || null);
      setUser(res.user);
      addToast({
        type: 'success',
        title: 'Signed In',
        message: `Welcome back, ${res.user?.name || 'Administrator'}`,
      });
    } catch (err: any) {
      if (err?.code === 'BACKEND_UNREACHABLE') {
        setError('Unable to reach the authentication service right now. Please try again shortly.');
      } else {
        setError(err?.message || 'Invalid credentials. Please verify your email and password.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="sochiot-wave-login">
      {/* Desktop Curved S-Wave Split Backdrop */}
      <svg
        className="sochiot-wave-bg-desktop"
        viewBox="0 0 1440 820"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sochiotLeftNavyGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#04122B" />
            <stop offset="52%" stopColor="#07224D" />
            <stop offset="100%" stopColor="#093678" />
          </linearGradient>
          <linearGradient id="sochiotBlueRibbon" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#1D9BF0" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#067AD9" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#06C7F5" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="sochiotRibbonSoft" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#BAE6FD" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Soft Translucent Outer Wave Ribbon */}
        <path
          d="M 790 0 C 660 220, 840 500, 745 820 L 0 820 L 0 0 Z"
          fill="url(#sochiotRibbonSoft)"
        />
        {/* Electric Blue S-Wave Edge */}
        <path
          d="M 745 0 C 618 220, 800 505, 705 820 L 0 820 L 0 0 Z"
          fill="url(#sochiotBlueRibbon)"
        />
        {/* Primary Deep Navy Brand Region */}
        <path
          d="M 718 0 C 598 225, 770 505, 650 820 L 0 820 L 0 0 Z"
          fill="url(#sochiotLeftNavyGrad)"
        />
        {/* Bottom-Left Electric Blue Curve Highlight */}
        <path
          d="M 0 742 C 210 795, 420 795, 656 710 L 620 820 L 0 820 Z"
          fill="url(#sochiotBlueRibbon)"
          opacity="0.42"
        />

        {/* Subtle Bottom-Right Factory Watermark Silhouette */}
        <g opacity="0.14" fill="#60A5FA">
          <path d="M 1110 820 L 1110 785 L 1138 785 L 1138 764 L 1152 764 L 1152 785 L 1172 785 L 1172 752 L 1184 752 L 1184 785 L 1205 785 L 1228 770 L 1228 785 L 1255 770 L 1255 785 L 1278 785 L 1278 738 L 1290 738 L 1290 785 L 1318 785 L 1318 760 L 1358 760 L 1358 776 L 1396 776 L 1396 748 L 1408 748 L 1408 785 L 1440 785 L 1440 820 Z" />
        </g>
      </svg>

      {/* Subtle Dot Grid Accents */}
      <div className="sochiot-dot-pattern-dark" aria-hidden="true" />
      <div className="sochiot-dot-pattern-light d-none d-lg-block" aria-hidden="true" />

      {/* LEFT SIDE: SochIoT Brand, Hero Text, Glowing Cloud + Factory Scene & 3 Features */}
      <section className="sochiot-wave-left" aria-label="SochIoT Brand Overview">
        {/* Top Logo */}
        <div>
          <img
            src="/sochiot-logo.png"
            alt="SochIoT — Be Smart Be Future Ready"
            className="d-block"
            style={{ height: 50, width: 'auto', maxWidth: '100%', objectFit: 'contain' }}
          />
        </div>

        {/* Center Hero Typography + Orbiting IoT Cloud + Industrial Skyline */}
        <div className="my-3 position-relative">
          <div style={{ maxWidth: 460 }}>
            <h1
              className="mb-2"
              style={{
                fontSize: 'clamp(28px, 3vw, 42px)',
                fontWeight: 700,
                letterSpacing: '-0.025em',
                lineHeight: 1.12,
                color: '#FFFFFF',
              }}
            >
              Intelligent
              <br />
              Industrial <span style={{ color: '#06C7F5' }}>IoT</span>
            </h1>
            <p
              className="mb-3"
              style={{
                fontSize: 15.5,
                fontWeight: 500,
                letterSpacing: '0.015em',
                color: '#C7DDF5',
              }}
            >
              Monitor. Analyze. Control.
            </p>
          </div>

          {/* Integrated Glowing IoT Cloud Network + Industrial Facility Horizon */}
          <div className="w-100 mt-1" style={{ maxWidth: 590 }}>
            <svg
              viewBox="0 0 580 285"
              className="w-100 h-auto d-block"
              role="img"
              aria-label="Glowing IoT cloud connected to industrial factory, analytics, automation, and security nodes"
            >
              <defs>
                <radialGradient id="iotCloudGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#06C7F5" stopOpacity="0.45" />
                  <stop offset="55%" stopColor="#087DE0" stopOpacity="0.18" />
                  <stop offset="100%" stopColor="#041430" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="cloudBodyGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1479D8" stopOpacity="0.92" />
                  <stop offset="100%" stopColor="#07346E" stopOpacity="0.95" />
                </linearGradient>
                <linearGradient id="factorySilhouette" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0E4A94" />
                  <stop offset="100%" stopColor="#04193B" />
                </linearGradient>
                <linearGradient id="waterHorizon" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#06C7F5" stopOpacity="0.05" />
                  <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#06C7F5" stopOpacity="0.05" />
                </linearGradient>
                <filter id="cyanSoftGlow" x="-35%" y="-35%" width="170%" height="170%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Industrial Facility Skyline Backdrop (Left -> Right) */}
              <g>
                {/* Distant towers & chimneys */}
                <path
                  d="M 10 232 L 10 206 L 34 206 L 34 190 L 56 190 L 56 208 L 88 208 L 88 184 L 116 184 L 116 198 L 154 198 L 154 148 L 164 148 L 164 198 L 178 198 L 178 142 L 188 142 L 188 198 L 210 198 L 210 176 L 266 176 L 266 186 L 298 186 L 298 168 L 352 168 L 352 192 L 386 192 L 386 170 L 424 170 L 424 188 L 456 188 L 456 164 L 468 164 L 468 194 L 502 194 L 502 204 L 548 204 L 548 232 Z"
                  fill="url(#factorySilhouette)"
                  opacity="0.82"
                />
                {/* Foreground Illuminated Factory Complexes */}
                <path
                  d="M 24 232 L 24 210 L 66 210 L 66 198 L 108 198 L 108 210 L 138 210 L 138 188 L 198 188 L 220 178 L 220 202 L 252 190 L 252 206 L 290 206 L 290 185 L 366 185 L 366 206 L 408 206 L 408 192 L 458 192 L 458 212 L 518 212 L 518 232 Z"
                  fill="#051E45"
                  stroke="rgba(56, 189, 248, 0.35)"
                  strokeWidth="1"
                />
                {/* Lit Factory Windows */}
                <g fill="#38BDF8" opacity="0.72">
                  <rect x="74" y="206" width="8" height="4" rx="1" />
                  <rect x="86" y="206" width="8" height="4" rx="1" />
                  <rect x="148" y="198" width="12" height="5" rx="1" />
                  <rect x="166" y="198" width="12" height="5" rx="1" />
                  <rect x="184" y="198" width="12" height="5" rx="1" />
                  <rect x="148" y="208" width="12" height="5" rx="1" />
                  <rect x="166" y="208" width="12" height="5" rx="1" />
                  <rect x="184" y="208" width="12" height="5" rx="1" />
                  <rect x="302" y="195" width="14" height="5" rx="1" />
                  <rect x="322" y="195" width="14" height="5" rx="1" />
                  <rect x="342" y="195" width="14" height="5" rx="1" />
                  <rect x="418" y="201" width="10" height="4" rx="1" />
                  <rect x="434" y="201" width="10" height="4" rx="1" />
                </g>
                {/* Chimney Beacon Lights */}
                <circle cx="159" cy="148" r="2" fill="#06C7F5" />
                <circle cx="183" cy="142" r="2" fill="#06C7F5" />
                <circle cx="462" cy="164" r="2" fill="#06C7F5" />

                {/* Horizon Water Reflection */}
                <rect x="0" y="232" width="580" height="36" fill="rgba(4, 19, 44, 0.55)" />
                <line x1="12" y1="232" x2="568" y2="232" stroke="url(#waterHorizon)" strokeWidth="1.5" />
                <line x1="120" y1="242" x2="260" y2="242" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1.2" />
                <line x1="295" y1="249" x2="430" y2="249" stroke="rgba(56, 189, 248, 0.2)" strokeWidth="1.2" />
              </g>

              {/* Soft Radial Glow Behind Central IoT Cloud */}
              <circle cx="332" cy="108" r="102" fill="url(#iotCloudGlow)" />

              {/* Outer Dashed Rotating Orbit Circle */}
              <circle
                cx="332"
                cy="108"
                r="82"
                fill="none"
                stroke="rgba(56, 189, 248, 0.28)"
                strokeWidth="1.2"
                strokeDasharray="4 6"
                className="sochiot-orbit-ring"
              />
              <circle
                cx="332"
                cy="108"
                r="58"
                fill="none"
                stroke="rgba(6, 199, 245, 0.2)"
                strokeWidth="1"
                className="sochiot-pulse-ring"
              />

              {/* Animated Radial Connection Beams from Cloud Center to Orbit Nodes */}
              <path id="beamTop" d="M 332 82 L 332 32" fill="none" stroke="#06C7F5" strokeOpacity="0.65" strokeWidth="1.4" className="sochiot-telemetry-line" />
              <path id="beamRight" d="M 378 102 L 434 74" fill="none" stroke="#06C7F5" strokeOpacity="0.65" strokeWidth="1.4" className="sochiot-telemetry-line" />
              <path id="beamBottomRight" d="M 372 132 L 424 166" fill="none" stroke="#06C7F5" strokeOpacity="0.65" strokeWidth="1.4" className="sochiot-telemetry-line" />
              <path id="beamBottomLeft" d="M 288 130 L 222 162" fill="none" stroke="#06C7F5" strokeOpacity="0.72" strokeWidth="1.4" className="sochiot-telemetry-line" />

              {/* Traveling Energy Particles */}
              <circle r="2.6" fill="#FFFFFF">
                <animateMotion dur="2.2s" repeatCount="indefinite"><mpath href="#beamBottomLeft" /></animateMotion>
              </circle>
              <circle r="2.6" fill="#06C7F5">
                <animateMotion dur="2.4s" begin="0.5s" repeatCount="indefinite"><mpath href="#beamTop" /></animateMotion>
              </circle>
              <circle r="2.6" fill="#38BDF8">
                <animateMotion dur="2.3s" begin="1s" repeatCount="indefinite"><mpath href="#beamRight" /></animateMotion>
              </circle>
              <circle r="2.6" fill="#06C7F5">
                <animateMotion dur="2.5s" begin="1.4s" repeatCount="indefinite"><mpath href="#beamBottomRight" /></animateMotion>
              </circle>

              {/* Central Glowing IoT Cloud */}
              <g filter="url(#cyanSoftGlow)">
                <path
                  d="M 289 136 H 374 A 19 19 0 0 0 377 98.4 A 27 27 0 0 0 326 84 A 23 23 0 0 0 304 100 A 18 18 0 0 0 289 136 Z"
                  fill="url(#cloudBodyGrad)"
                  stroke="#38BDF8"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
                <text
                  x="333"
                  y="121"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="24"
                  fontFamily="Inter, sans-serif"
                  fontWeight="700"
                  letterSpacing="-0.02em"
                >
                  IoT
                </text>
              </g>

              {/* Orbit Node 1 (Top): Real-Time Chart */}
              <g className="sochiot-float-node">
                <circle cx="332" cy="24" r="18" fill="#082B5E" stroke="#38BDF8" strokeWidth="1.4" />
                <rect x="324" y="24" width="3.5" height="7" rx="0.8" fill="#FFFFFF" />
                <rect x="330" y="19" width="3.5" height="12" rx="0.8" fill="#06C7F5" />
                <rect x="336" y="21" width="3.5" height="10" rx="0.8" fill="#FFFFFF" />
              </g>

              {/* Orbit Node 2 (Right): Automation Gear */}
              <g className="sochiot-float-node-delay">
                <circle cx="446" cy="68" r="19" fill="#082B5E" stroke="#38BDF8" strokeWidth="1.4" />
                <circle cx="446" cy="68" r="6.5" fill="none" stroke="#FFFFFF" strokeWidth="2" />
                <circle cx="446" cy="68" r="2.2" fill="#06C7F5" />
                <path
                  d="M446 58v2.5M446 75.5V78M436 68h2.5M453.5 68H456M439 61l1.8 1.8M451.2 73.2L453 75M453 61l-1.8 1.8M440.8 73.2L439 75"
                  stroke="#38BDF8"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </g>

              {/* Orbit Node 3 (Bottom-Right): Security Shield */}
              <g className="sochiot-float-node-slow">
                <circle cx="436" cy="172" r="19" fill="#082B5E" stroke="#38BDF8" strokeWidth="1.4" />
                <path
                  d="M436 162l8 3.2v5.4c0 4.8-3.3 8.8-8 10.4-4.7-1.6-8-5.6-8-10.4v-5.4l8-3.2Z"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path d="M432.5 171.2l2.3 2.3 4.8-4.8" fill="none" stroke="#06C7F5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </g>

              {/* Orbit Node 4 (Bottom-Left): Smart Factory */}
              <g className="sochiot-float-node">
                <circle cx="212" cy="166" r="19" fill="#082B5E" stroke="#38BDF8" strokeWidth="1.4" />
                <path
                  d="M203 175v-9l5.5 3.2V166l5.5 3.2V163h5v12H203Z"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              </g>
            </svg>
          </div>
        </div>

        {/* Bottom 3 Enterprise Value Pillars */}
        <div className="row g-0 pt-2" style={{ maxWidth: 520 }}>
          <div className="col-4 pe-2 sochiot-feature-divider d-flex flex-column align-items-center text-center">
            <BarChart3 size={22} color="#38BDF8" className="mb-1" strokeWidth={1.8} />
            <div style={{ fontSize: 12, fontWeight: 500, lineHeight: 1.25, color: '#E2E8F0' }}>
              Real-Time
              <br />
              Monitoring
            </div>
          </div>
          <div className="col-4 px-2 sochiot-feature-divider d-flex flex-column align-items-center text-center">
            <ShieldCheck size={22} color="#38BDF8" className="mb-1" strokeWidth={1.8} />
            <div style={{ fontSize: 12, fontWeight: 500, lineHeight: 1.25, color: '#E2E8F0' }}>
              Secure &amp;
              <br />
              Reliable
            </div>
          </div>
          <div className="col-4 ps-2 sochiot-feature-divider d-flex flex-column align-items-center text-center">
            <Zap size={22} color="#38BDF8" className="mb-1" strokeWidth={1.8} />
            <div style={{ fontSize: 12, fontWeight: 500, lineHeight: 1.25, color: '#E2E8F0' }}>
              Smart
              <br />
              Automation
            </div>
          </div>
        </div>
      </section>

      {/* RIGHT SIDE: Elevated Login Card with Top Lock Emblem */}
      <main className="sochiot-wave-right">
        <div className="sochiot-login-card-elevated">
          {/* Top Floating Blue Lock Emblem */}
          <div className="sochiot-lock-badge" aria-hidden="true">
            <Lock size={23} strokeWidth={2.2} />
          </div>

          <div className="text-center mb-4">
            <h2
              className="mb-1"
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: '#0F1F36',
                letterSpacing: '-0.02em',
              }}
            >
              Welcome Back
            </h2>
            <p className="mb-2" style={{ fontSize: 13.5, color: '#64748B' }}>
              Sign in to your control room.
            </p>
            <div
              className="mx-auto"
              style={{
                width: 44,
                height: 3,
                borderRadius: 999,
                backgroundColor: '#087DE0',
              }}
            />
          </div>

          {error && (
            <div
              role="alert"
              className="d-flex align-items-start gap-2 px-3 py-2 mb-3 rounded-3 border"
              style={{
                backgroundColor: '#FEF2F2',
                borderColor: '#FECACA',
                color: '#B91C1C',
                fontSize: 12.5,
              }}
            >
              <AlertCircle size={15} className="mt-1 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <div className="input-group sochiot-pill-input-group">
                <span className="input-group-text ps-3 pe-2" style={{ color: '#087DE0' }}>
                  <Mail size={16} strokeWidth={1.9} />
                </span>
                <input
                  id="sochiot-login-email"
                  type="email"
                  className="form-control pe-3"
                  placeholder="Email Address"
                  aria-label="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <div className="input-group sochiot-pill-input-group">
                <span className="input-group-text ps-3 pe-2" style={{ color: '#087DE0' }}>
                  <Lock size={16} strokeWidth={1.9} />
                </span>
                <input
                  id="sochiot-login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="form-control"
                  placeholder="Password"
                  aria-label="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="btn px-3"
                  style={{ color: '#64748B' }}
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} strokeWidth={1.9} /> : <Eye size={16} strokeWidth={1.9} />}
                </button>
              </div>
            </div>

            <div className="d-flex align-items-center justify-content-between px-1 mb-4">
              <div className="form-check mb-0">
                <input
                  id="sochiot-remember-me"
                  type="checkbox"
                  className="form-check-input"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <label
                  htmlFor="sochiot-remember-me"
                  className="form-check-label"
                  style={{ fontSize: 12.5, color: '#334155', cursor: 'pointer' }}
                >
                  Remember Me
                </label>
              </div>

              <button
                type="button"
                className="btn btn-link p-0 text-decoration-none"
                style={{ fontSize: 12.5, fontWeight: 500, color: '#087DE0' }}
                onClick={() => setShowForgotHelp((v) => !v)}
              >
                Forgot Password?
              </button>
            </div>

            {showForgotHelp && (
              <div
                className="d-flex align-items-start gap-2 px-3 py-2 mb-3 rounded-3 border"
                style={{
                  backgroundColor: '#F7FAFD',
                  borderColor: '#E2ECF7',
                  color: '#475569',
                  fontSize: 12,
                }}
              >
                <Info size={14} color="#087DE0" className="mt-1 flex-shrink-0" />
                <span>Contact your SochIoT administrator to reset credentials.</span>
              </div>
            )}

            <button
              type="submit"
              className="btn sochiot-pill-submit w-100 d-inline-flex align-items-center justify-content-center gap-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="sochiot-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <>
                  <LogIn size={16} />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          {standalone && (
            <>
              {/* Divider + Visible Control Room Access Credentials */}
          <div className="d-flex align-items-center gap-2 my-3">
            <div className="flex-grow-1 border-top" style={{ borderColor: '#E2ECF7' }} />
            <span style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.08em', color: '#94A3B8' }}>
              CREDENTIALS
            </span>
            <div className="flex-grow-1 border-top" style={{ borderColor: '#E2ECF7' }} />
          </div>

          <button
            type="button"
            className="sochiot-cred-pill w-100 d-flex align-items-center justify-content-center gap-2 border"
            onClick={() => {
              setEmail(DEMO_EMAIL);
              setPassword(DEMO_PASSWORD);
              setError(null);
            }}
            title="Click to autofill default credentials"
          >
            <ShieldCheck size={14} color="#087DE0" className="flex-shrink-0" />
            <span className="fw-medium text-truncate">
              {DEMO_EMAIL} <span className="text-muted mx-1">/</span> {DEMO_PASSWORD}
            </span>
          </button>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
