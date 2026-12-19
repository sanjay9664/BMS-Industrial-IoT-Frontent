import { demoApiFetch } from './demoApi';
import { liveBackendFetch } from './liveBackendAdapter';

const IS_TEST_ENV = import.meta.env.MODE === 'test' || import.meta.env.VITEST === 'true';
const EXPLICIT_API_URL = import.meta.env.VITE_API_URL;
const USE_LIVE_BACKEND =
  !IS_TEST_ENV &&
  (import.meta.env.VITE_USE_BACKEND === 'true' ||
    (typeof EXPLICIT_API_URL === 'string' && /^https?:\/\//i.test(EXPLICIT_API_URL)));

const API_BASE = EXPLICIT_API_URL || '/api/v1';

export function isStandaloneMode(): boolean {
  return !USE_LIVE_BACKEND;
}

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
    public readonly details?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('sochiot_token');
}

export function setStoredToken(token: string | null) {
  if (typeof window === 'undefined') return;
  if (token) localStorage.setItem('sochiot_token', token);
  else localStorage.removeItem('sochiot_token');
}

export const AUTH_REFRESH_INTERVAL_MS = 14 * 60 * 1000;

function clearAllCookies() {
  if (typeof document === 'undefined' || !document.cookie) return;
  try {
    const expired = 'Expires=Thu, 01 Jan 1970 00:00:00 GMT; Max-Age=0';
    const hostname = typeof window !== 'undefined' ? window.location.hostname : '';
    const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';
    const pathParts = pathname.split('/').filter(Boolean);
    const paths = new Set<string>(['/']);
    let acc = '';
    for (const part of pathParts) {
      acc += `/${part}`;
      paths.add(acc);
    }

    const domains = new Set<string>(['']);
    if (hostname) {
      domains.add(hostname);
      domains.add(`.${hostname}`);
      const hostParts = hostname.split('.');
      if (hostParts.length > 2) {
        domains.add(`.${hostParts.slice(-2).join('.')}`);
      }
    }

    for (const entry of document.cookie.split(';')) {
      const name = entry.split('=')[0]?.trim();
      if (!name) continue;
      for (const path of paths) {
        for (const domain of domains) {
          const domainAttr = domain ? `; domain=${domain}` : '';
          document.cookie = `${name}=; ${expired}; path=${path}${domainAttr}`;
        }
      }
    }
  } catch {
    // ignore cookie access errors
  }
}

export function clearStoredSession() {
  if (typeof window === 'undefined') return;
  try {
    localStorage.clear();
  } catch {
    setStoredToken(null);
  }
  try {
    sessionStorage.clear();
  } catch {
    // ignore storage access errors
  }
  clearAllCookies();
}

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit & { isMultipart?: boolean } = {}
): Promise<T> {
  if (isStandaloneMode()) {
    return demoApiFetch<T>(path, options);
  }

  return liveBackendFetch<T>(path, options);
}

export function getApiBaseUrl(): string {
  return API_BASE;
}
