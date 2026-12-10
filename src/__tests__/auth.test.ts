import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  authFetch,
  clearStoredSession,
  getStoredSession,
  loginWithPassword,
  logoutSession,
  refreshAccessToken,
  setStoredSession,
} from '@/lib/auth';

function jsonResponse(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

describe('BMS Auth & Session Storage', () => {
  beforeEach(() => {
    clearStoredSession();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    clearStoredSession();
  });

  it('stores session in sessionStorage on login and clears on logout', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/auth/login')) {
        return jsonResponse({
          success: true,
          data: {
            user: { name: 'Admin', email: 'admin@bms.local', role: 'SUPER_ADMIN' },
            accessToken: 'access-1',
            refreshToken: 'refresh-1',
            expiresIn: 900,
          },
        });
      }
      if (url.endsWith('/auth/logout')) {
        return jsonResponse({ success: true, data: { message: 'Logged out' } });
      }
      return jsonResponse({ success: false }, 404);
    });

    await loginWithPassword('admin@bms.local', 'secret');
    const stored = getStoredSession();
    expect(stored?.accessToken).toBe('access-1');
    expect(stored?.refreshToken).toBe('refresh-1');
    expect(stored?.user?.email).toBe('admin@bms.local');

    await logoutSession();
    expect(getStoredSession()).toBeNull();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('deduplicates concurrent refresh calls and retries 401 requests', async () => {
    setStoredSession({
      accessToken: 'expired-access',
      refreshToken: 'refresh-1',
      expiresAt: Date.now() + 600_000,
      user: { name: 'Admin', email: 'admin@bms.local', role: 'ADMIN' },
    });

    let refreshCount = 0;
    let meCount = 0;

    vi.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
      const url = String(input);
      const auth = (init?.headers as Record<string, string> | undefined)?.['Authorization'];

      if (url.endsWith('/auth/refresh')) {
        refreshCount += 1;
        return jsonResponse({
          success: true,
          data: {
            accessToken: 'access-2',
            refreshToken: 'refresh-2',
            expiresIn: 900,
          },
        });
      }

      if (url.endsWith('/auth/me')) {
        meCount += 1;
        if (auth === 'Bearer expired-access') {
          return jsonResponse({ success: false, error: { code: 'UNAUTHORIZED', message: 'Expired' } }, 401);
        }
        return jsonResponse({
          success: true,
          data: { id: 'u1', name: 'Admin', email: 'admin@bms.local', role: 'ADMIN' },
        });
      }

      return jsonResponse({ success: false }, 404);
    });

    const [t1, t2] = await Promise.all([refreshAccessToken(), refreshAccessToken()]);
    expect(t1).toBe('access-2');
    expect(t2).toBe('access-2');
    expect(refreshCount).toBe(1);

    setStoredSession({
      accessToken: 'expired-access',
      refreshToken: 'refresh-2',
      expiresAt: Date.now() + 600_000,
      user: { name: 'Admin', email: 'admin@bms.local', role: 'ADMIN' },
    });

    const me = await authFetch<{ id: string }>('/auth/me');
    expect(me.id).toBe('u1');
    expect(meCount).toBe(2);
    expect(refreshCount).toBe(2);
    expect(getStoredSession()?.accessToken).toBe('access-2');
    expect(getStoredSession()?.refreshToken).toBe('refresh-2');
  });

  it('deduplicates concurrent identical GET requests (connection caching)', async () => {
    setStoredSession({
      accessToken: 'valid-access',
      refreshToken: 'refresh-1',
      expiresAt: Date.now() + 600_000,
    });

    let getCount = 0;
    vi.spyOn(globalThis, 'fetch').mockImplementation(async () => {
      getCount += 1;
      return jsonResponse({ success: true, data: { id: 'u1' } });
    });

    const [a, b] = await Promise.all([authFetch('/auth/me'), authFetch('/auth/me')]);
    expect(a).toEqual({ id: 'u1' });
    expect(b).toEqual({ id: 'u1' });
    expect(getCount).toBe(1);
  });
});
