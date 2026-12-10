import { clearStoredSession, getStoredSession } from '@/lib/auth';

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

export async function apiFetch<T = any>(
  _path: string,
  _options: RequestInit & { isMultipart?: boolean } = {}
): Promise<T> {
  throw new ApiError(
    503,
    'BACKEND_NOT_CONFIGURED',
    'Backend API is not configured yet.'
  );
}

export function getApiBaseUrl() {
  return '';
}
