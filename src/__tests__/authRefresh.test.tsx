import React from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  AUTH_REFRESH_INTERVAL_MS,
  clearStoredSession,
  getStoredToken,
  setStoredToken,
} from '@/lib/api';
import { forceLogout, rawRequest, refreshAuthSession } from '@/lib/liveBackendAdapter';
import { AppShell } from '@/components/layout/AppShell';
import { useUiStore } from '@/stores/uiStore';

describe('Auth 14m refresh and strict logout', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    sessionStorage.clear();
    document.cookie = 'session_flag=; Expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    document.cookie = 'ui_pref=; Expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
    useUiStore.getState().setUser(null);
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('uses a 14-minute refresh interval', () => {
    expect(AUTH_REFRESH_INTERVAL_MS).toBe(14 * 60 * 1000);
  });

  it('clearStoredSession clears localStorage, sessionStorage, and accessible cookies', () => {
    localStorage.setItem('sochiot_token', 'acc-1');
    localStorage.setItem('extra_key', 'value');
    sessionStorage.setItem('draft_state', 'xyz');
    document.cookie = 'session_flag=1; path=/';
    document.cookie = 'ui_pref=compact; path=/';

    clearStoredSession();

    expect(localStorage.length).toBe(0);
    expect(sessionStorage.length).toBe(0);
    expect(document.cookie).toBe('');
  });

  it('refreshAuthSession updates only the access token and relies on HttpOnly cookie', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({ data: { accessToken: 'new-acc', refreshToken: 'ignored-ref' } }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    const result = await refreshAuthSession();

    expect(result).toEqual({ ok: true, accessToken: 'new-acc' });
    expect(getStoredToken()).toBe('new-acc');
    expect(localStorage.getItem('sochiot_refresh_token')).toBeNull();
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/v1/auth/refresh',
      expect.objectContaining({
        method: 'POST',
        credentials: 'include',
        body: JSON.stringify({}),
      })
    );
  });

  it('refreshAuthSession reports unauthorized on 401/403 and error on 429/network failure', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch');

    fetchMock.mockResolvedValueOnce(new Response('{}', { status: 401 }));
    expect(await refreshAuthSession()).toEqual({ ok: false, reason: 'unauthorized', status: 401 });

    fetchMock.mockResolvedValueOnce(new Response('{}', { status: 429 }));
    expect(await refreshAuthSession()).toEqual({ ok: false, reason: 'error', status: 429 });

    fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    expect(await refreshAuthSession()).toEqual({ ok: false, reason: 'error', status: 0 });
  });

  it('forceLogout clears all storage/cookies, emits unauthorized event, and notifies /auth/logout', async () => {
    setStoredToken('acc-1');
    sessionStorage.setItem('k', 'v');
    document.cookie = 'session_flag=1; path=/';

    const onUnauth = vi.fn();
    window.addEventListener('sochiot:unauthorized', onUnauth);
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(new Response('{}', { status: 200 }));

    await forceLogout();

    window.removeEventListener('sochiot:unauthorized', onUnauth);
    expect(localStorage.length).toBe(0);
    expect(sessionStorage.length).toBe(0);
    expect(document.cookie).toBe('');
    expect(onUnauth).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/v1/auth/logout',
      expect.objectContaining({
        method: 'POST',
        credentials: 'include',
        headers: expect.objectContaining({ Authorization: 'Bearer acc-1' }),
        body: JSON.stringify({}),
      })
    );
  });

  it('AppShell refreshes every 14m when authenticated in live mode and logs out strictly on 401', async () => {
    vi.useFakeTimers();
    const apiModule = await import('@/lib/api');
    vi.spyOn(apiModule, 'isStandaloneMode').mockReturnValue(false);

    const user = {
      userId: 'u-1',
      tenantId: 't-1',
      name: 'Admin User',
      email: 'admin@sochiot.com',
      role: 'ADMIN',
      permissions: [],
    };
    setStoredToken('acc-initial');
    sessionStorage.setItem('cached_tab', 'clusters');
    document.cookie = 'session_flag=1; path=/';

    const queryClient = new QueryClient();
    queryClient.setQueryData(['clusters'], [{ id: 'c-1' }]);

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/auth/me')) {
        return new Response(JSON.stringify({ data: user }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        });
      }
      if (url.endsWith('/auth/refresh')) {
        const refreshCalls = fetchMock.mock.calls.filter(([u]) => String(u).endsWith('/auth/refresh')).length;
        if (refreshCalls === 1) {
          return new Response(
            JSON.stringify({ data: { accessToken: 'acc-2', refreshToken: 'ref-2' } }),
            { status: 200, headers: { 'Content-Type': 'application/json' } }
          );
        }
        return new Response('{}', { status: 401 });
      }
      if (url.endsWith('/auth/logout')) {
        return new Response('{}', { status: 200 });
      }
      return new Response(JSON.stringify({ data: [] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    });

    render(
      <QueryClientProvider client={queryClient}>
        <MemoryRouter>
          <AppShell>
            <div>Protected Content</div>
          </AppShell>
        </MemoryRouter>
      </QueryClientProvider>
    );

    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(useUiStore.getState().user?.email).toBe('admin@sochiot.com');

    // First 14m tick -> refreshes token
    await act(async () => {
      await vi.advanceTimersByTimeAsync(14 * 60 * 1000);
    });
    expect(fetchMock.mock.calls.filter(([u]) => String(u).endsWith('/auth/refresh')).length).toBe(1);
    expect(getStoredToken()).toBe('acc-2');
    expect(useUiStore.getState().user?.email).toBe('admin@sochiot.com');

    // Second 14m tick -> 401 -> strict logout & wipe cookies/storage/query cache
    await act(async () => {
      await vi.advanceTimersByTimeAsync(14 * 60 * 1000);
    });
    expect(useUiStore.getState().user).toBeNull();
    expect(localStorage.length).toBe(0);
    expect(sessionStorage.length).toBe(0);
    expect(document.cookie).toBe('');
    expect(queryClient.getQueryData(['clusters'])).toBeUndefined();
  });

  it('rawRequest logs out immediately on 401 and calls /auth/logout without refreshing', async () => {
    setStoredToken('acc-expired');
    const onUnauth = vi.fn();
    window.addEventListener('sochiot:unauthorized', onUnauth);

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockImplementation(async (input) => {
      const url = String(input);
      if (url.endsWith('/clusters')) {
        return new Response('{}', { status: 401 });
      }
      return new Response('{}', { status: 200 });
    });

    await rawRequest('/api/v1', '/clusters');

    window.removeEventListener('sochiot:unauthorized', onUnauth);
    const urls = fetchMock.mock.calls.map(([u]) => String(u));
    expect(urls).toEqual(['/api/v1/clusters', '/api/v1/auth/logout']);
    expect(onUnauth).toHaveBeenCalledTimes(1);
    expect(localStorage.length).toBe(0);
  });
});
