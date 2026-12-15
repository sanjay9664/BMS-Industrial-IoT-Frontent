import { demoApiFetch } from './demoApi';

const EXPLICIT_API_URL = import.meta.env.VITE_API_URL;
const USE_LIVE_BACKEND =
  import.meta.env.VITE_USE_BACKEND === 'true' ||
  (typeof EXPLICIT_API_URL === 'string' && /^https?:\/\//i.test(EXPLICIT_API_URL));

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

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit & { isMultipart?: boolean } = {}
): Promise<T> {
  if (isStandaloneMode()) {
    return demoApiFetch<T>(path, options);
  }

  const token = getStoredToken();
  const headers: Record<string, string> = {
    ...(options.isMultipart ? {} : { 'Content-Type': 'application/json' }),
    ...((options.headers as Record<string, string>) || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new ApiError(
      0,
      'BACKEND_UNREACHABLE',
      `Cannot reach SochIoT Backend API (${API_BASE}). Make sure Docker Desktop and the backend server (port 4000) are running.`
    );
  }

  if (res.status === 401 && typeof window !== 'undefined' && !path.startsWith('/auth/login')) {
    setStoredToken(null);
    window.dispatchEvent(new CustomEvent('sochiot:unauthorized'));
  }

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    if (!res.ok) throw new ApiError(res.status, 'HTTP_ERROR', `Request failed (${res.status})`);
    return (await res.text()) as unknown as T;
  }

  const json = (await res.json()) as {
    success?: boolean;
    data?: T;
    error?: { code?: string; message?: string; details?: unknown };
  };
  if (!res.ok || json.success === false) {
    throw new ApiError(
      res.status,
      json?.error?.code || 'API_ERROR',
      json?.error?.message || `Request failed (${res.status})`,
      json?.error?.details
    );
  }

  return json.data as T;
}

export function getApiBaseUrl(): string {
  return API_BASE;
}
