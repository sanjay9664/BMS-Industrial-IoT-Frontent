import { ApiError } from '@/lib/api';
import { useUiStore, type AuthUser } from '@/stores/uiStore';

const SESSION_KEY = 'bms_auth_session';
const REFRESH_BUFFER_MS = 60_000;
const MIN_REFRESH_DELAY_MS = 5_000;

export interface AuthSession {
  accessToken: string;
  refreshToken?: string;
  expiresAt: number;
  user?: AuthUser | null;
}

export interface LoginResponse {
  user: AuthUser;
  accessToken: string;
  refreshToken?: string;
  expiresIn: number;
}

let refreshTimer: ReturnType<typeof setTimeout> | null = null;
let refreshInFlight: Promise<string | null> | null = null;
const inFlightGets = new Map<string, Promise<unknown>>();

export function getAuthApiUrl(): string {
  return (import.meta as any).env?.VITE_AUTH_API_URL || 'http://localhost:3001/api/v1';
}

function getStorage(): Storage | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export function getStoredSession(): AuthSession | null {
  const storage = getStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthSession;
    if (!parsed?.accessToken) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function setStoredSession(session: AuthSession | null): void {
  const storage = getStorage();
  if (!session) {
    if (refreshTimer) {
      clearTimeout(refreshTimer);
      refreshTimer = null;
    }
    storage?.removeItem(SESSION_KEY);
    return;
  }
  storage?.setItem(SESSION_KEY, JSON.stringify(session));
  scheduleTokenRefresh(session.expiresAt);
}

export function clearStoredSession(): void {
  setStoredSession(null);
}

export function scheduleTokenRefresh(expiresAt: number): void {
  if (typeof window === 'undefined') return;
  if (refreshTimer) {
    clearTimeout(refreshTimer);
    refreshTimer = null;
  }
  const delay = Math.max(MIN_REFRESH_DELAY_MS, expiresAt - Date.now() - REFRESH_BUFFER_MS);
  refreshTimer = setTimeout(() => {
    void refreshAccessToken();
  }, delay);
}

async function parseAuthResponse<T>(res: Response): Promise<T> {
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    if (!res.ok) throw new ApiError(res.status, 'HTTP_ERROR', `Request failed (${res.status})`);
    return (await res.text()) as unknown as T;
  }

  const json = await res.json();
  if (!res.ok || json?.success === false) {
    throw new ApiError(
      res.status,
      json?.error?.code || 'AUTH_ERROR',
      json?.error?.message || `Request failed (${res.status})`,
      json?.error?.details
    );
  }
  return json.data as T;
}

export async function refreshAccessToken(): Promise<string | null> {
  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = (async () => {
    const current = getStoredSession();
    try {
      const res = await fetch(`${getAuthApiUrl()}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          current?.refreshToken ? { refreshToken: current.refreshToken } : {}
        ),
      });

      const data = await parseAuthResponse<{
        accessToken: string;
        refreshToken?: string;
        expiresIn: number;
      }>(res);

      const nextSession: AuthSession = {
        accessToken: data.accessToken,
        refreshToken: data.refreshToken ?? current?.refreshToken,
        expiresAt: Date.now() + (data.expiresIn || 900) * 1000,
        user: current?.user ?? null,
      };
      setStoredSession(nextSession);
      return nextSession.accessToken;
    } catch {
      clearStoredSession();
      useUiStore.getState().setUser(null);
      return null;
    } finally {
      refreshInFlight = null;
    }
  })();

  return refreshInFlight;
}

export async function ensureValidAccessToken(): Promise<string | null> {
  const session = getStoredSession();
  if (!session) return null;
  if (session.expiresAt - Date.now() > 30_000) {
    scheduleTokenRefresh(session.expiresAt);
    return session.accessToken;
  }
  return refreshAccessToken();
}

export async function authFetch<T = any>(
  path: string,
  options: RequestInit = {},
  retryOn401 = true
): Promise<T> {
  const method = (options.method || 'GET').toUpperCase();
  if (method === 'GET' && !options.signal) {
    const existing = inFlightGets.get(path);
    if (existing) return existing as Promise<T>;
  }

  const execute = async (): Promise<T> => {
    const isPublicAuth = path === '/auth/login' || path === '/auth/refresh' || path === '/health';
    const token = isPublicAuth ? null : await ensureValidAccessToken();

    const makeRequest = async (bearerToken: string | null) => {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        ...((options.headers as Record<string, string>) || {}),
      };
      if (bearerToken) {
        headers['Authorization'] = `Bearer ${bearerToken}`;
      }

      try {
        return await fetch(`${getAuthApiUrl()}${path}`, {
          ...options,
          credentials: 'include',
          headers,
        });
      } catch {
        throw new ApiError(
          0,
          'AUTH_BACKEND_UNREACHABLE',
          `Cannot reach Auth Service (${getAuthApiUrl()}). Make sure ismartaccess_bms_backend is running.`
        );
      }
    };

    let res = await makeRequest(token);

    if (res.status === 401 && retryOn401 && !isPublicAuth) {
      const newToken = await refreshAccessToken();
      if (newToken) {
        res = await makeRequest(newToken);
      }
    }

    return parseAuthResponse<T>(res);
  };

  if (method === 'GET' && !options.signal) {
    const promise = execute().finally(() => {
      inFlightGets.delete(path);
    });
    inFlightGets.set(path, promise);
    return promise;
  }

  return execute();
}

export async function checkAuthHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${getAuthApiUrl()}/health`, {
      method: 'GET',
      credentials: 'include',
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function loginWithPassword(email: string, password: string): Promise<LoginResponse> {
  const data = await authFetch<LoginResponse>(
    '/auth/login',
    {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    },
    false
  );

  setStoredSession({
    accessToken: data.accessToken,
    refreshToken: data.refreshToken,
    expiresAt: Date.now() + (data.expiresIn || 900) * 1000,
    user: data.user,
  });

  return data;
}

export async function fetchCurrentUser(): Promise<AuthUser> {
  const user = await authFetch<AuthUser>('/auth/me');
  const current = getStoredSession();
  if (current) {
    setStoredSession({ ...current, user });
  }
  return user;
}

export async function logoutSession(): Promise<void> {
  const current = getStoredSession();
  try {
    if (current?.accessToken) {
      await fetch(`${getAuthApiUrl()}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${current.accessToken}`,
        },
        body: JSON.stringify(
          current.refreshToken ? { refreshToken: current.refreshToken } : {}
        ),
      });
    }
  } catch {
    // Ignore network errors during logout; always clear local session
  } finally {
    clearStoredSession();
  }
}
