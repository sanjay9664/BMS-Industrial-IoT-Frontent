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

export function getStoredRefreshToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('sochiot_refresh_token');
}

export function setStoredRefreshToken(token: string | null) {
  if (typeof window === 'undefined') return;
  if (token) localStorage.setItem('sochiot_refresh_token', token);
  else localStorage.removeItem('sochiot_refresh_token');
}

export function clearStoredSession() {
  setStoredToken(null);
  setStoredRefreshToken(null);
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
