import { authFetch, clearStoredSession, getAuthApiUrl, getStoredSession } from '@/lib/auth';

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
    public readonly details?: unknown
  ) {
    super(message);
  }
}

export function getStoredToken(): string | null {
  return getStoredSession()?.accessToken ?? null;
}

export function setStoredToken(token: string | null) {
  if (!token) {
    clearStoredSession();
  }
}

function getEnvUrl(key: string, label: string): string {
  const url = (import.meta as any).env?.[key];
  if (!url) {
    throw new ApiError(500, 'ENV_NOT_CONFIGURED', `${label} (${key}) is not set in .env`);
  }
  return String(url).replace(/\/+$/, '');
}

export function getApiBaseUrl(): string {
  return getAuthApiUrl();
}

export function getConfigEngineUrl(): string {
  return getEnvUrl('VITE_CONFIG_ENGINE_URL', 'Config Engine URL');
}

export function getEventEngineUrl(): string {
  return getEnvUrl('VITE_EVENT_ENGINE_URL', 'Event Engine URL');
}

export async function apiFetch<T = any>(
  path: string,
  options: RequestInit & { isMultipart?: boolean } = {}
): Promise<T> {
  return authFetch<T>(path, options, true, getAuthApiUrl());
}

export async function configFetch<T = any>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  return authFetch<T>(path, options, true, getConfigEngineUrl());
}

export async function eventFetch<T = any>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  return authFetch<T>(path, options, true, getEventEngineUrl());
}
