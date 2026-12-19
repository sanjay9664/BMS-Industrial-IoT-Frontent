import type {
  AuthUser,
  ClusterRecord,
  DashboardOverviewResponse,
  DecodedEventRow,
  DeviceTemplateRecord,
  HardwareModelSummary,
  LocationSummary,
  RawEventDocument,
  TenantSummary,
} from '@/types/domain';
import {
  ApiError,
  clearStoredSession,
  getApiBaseUrl,
  getStoredToken,
  setStoredToken,
} from './api';

const CONFIG_API_BASE = import.meta.env.VITE_CONFIG_API_URL || '/api/config/v1';
const EVENT_API_BASE = import.meta.env.VITE_EVENT_API_URL || '/api/events/v1';
const CLUSTER_DRAFT_STORAGE_KEY = 'sochiot_cluster_draft_state_v1';

interface ClusterDraftEntry {
  patch: Partial<ClusterRecord> & Record<string, any>;
  subDevices: Array<Record<string, any>>;
  comms: Record<string, any>;
}

function readClusterDraftStore(): Record<string, ClusterDraftEntry> {
  try {
    const raw = localStorage.getItem(CLUSTER_DRAFT_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeClusterDraftStore(store: Record<string, ClusterDraftEntry>) {
  try {
    localStorage.setItem(CLUSTER_DRAFT_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors
  }
}

function getClusterDraft(uuid: string): ClusterDraftEntry {
  const store = readClusterDraftStore();
  return store[uuid] || { patch: {}, subDevices: [], comms: {} };
}

function saveClusterDraftPatch(uuid: string, patch: Partial<ClusterRecord> & Record<string, any>) {
  const store = readClusterDraftStore();
  const prev = store[uuid] || { patch: {}, subDevices: [], comms: {} };
  store[uuid] = {
    ...prev,
    patch: { ...prev.patch, ...patch },
  };
  writeClusterDraftStore(store);
}

function saveClusterDraftSubDevices(uuid: string, subDevices: Array<Record<string, any>>) {
  const store = readClusterDraftStore();
  const prev = store[uuid] || { patch: {}, subDevices: [], comms: {} };
  store[uuid] = { ...prev, subDevices };
  writeClusterDraftStore(store);
}

function saveClusterDraftComms(uuid: string, key: string, payload: unknown) {
  const store = readClusterDraftStore();
  const prev = store[uuid] || { patch: {}, subDevices: [], comms: {} };
  store[uuid] = {
    ...prev,
    comms: { ...prev.comms, [key]: payload },
  };
  writeClusterDraftStore(store);
}

interface RawHttpResult<T = unknown> {
  ok: boolean;
  status: number;
  data: T;
  errorCode?: string;
  errorMessage?: string;
  details?: unknown;
}

export type AuthRefreshResult =
  | { ok: true; accessToken: string }
  | { ok: false; reason: 'unauthorized' | 'error'; status: number };

let inflightRefresh: Promise<AuthRefreshResult> | null = null;
let inflightLogout: Promise<void> | null = null;

export async function refreshAuthSession(): Promise<AuthRefreshResult> {
  if (inflightRefresh) return inflightRefresh;
  const bmsBase = getApiBaseUrl();

  inflightRefresh = (async (): Promise<AuthRefreshResult> => {
    try {
      const res = await fetch(`${bmsBase}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({}),
      });
      if (!res.ok) {
        const reason = res.status === 401 || res.status === 403 ? 'unauthorized' : 'error';
        return { ok: false, reason, status: res.status };
      }
      const json = (await res.json().catch(() => ({}))) as {
        data?: { accessToken?: string; token?: string };
        accessToken?: string;
        token?: string;
      };
      const payload = json.data || json;
      const nextAccess = payload.accessToken || payload.token;
      if (!nextAccess) {
        return { ok: false, reason: 'unauthorized', status: res.status };
      }
      setStoredToken(nextAccess);
      return { ok: true, accessToken: nextAccess };
    } catch {
      return { ok: false, reason: 'error', status: 0 };
    } finally {
      inflightRefresh = null;
    }
  })();

  return inflightRefresh;
}

export function forceLogout(): Promise<void> {
  if (inflightLogout) return inflightLogout;

  const bmsBase = getApiBaseUrl();
  const accessToken = getStoredToken();

  // Immediately wipe all client-accessible storage & cookies and notify UI.
  clearStoredSession();
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('sochiot:unauthorized'));
  }

  // Best-effort server logout to revoke tokens and clear HttpOnly cookies.
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  }

  inflightLogout = fetch(`${bmsBase}/auth/logout`, {
    method: 'POST',
    credentials: 'include',
    headers,
    body: JSON.stringify({}),
  })
    .then(() => undefined)
    .catch(() => undefined)
    .finally(() => {
      inflightLogout = null;
    });

  return inflightLogout;
}

export async function rawRequest<T = unknown>(
  baseUrl: string,
  path: string,
  options: RequestInit & { isMultipart?: boolean } = {}
): Promise<RawHttpResult<T>> {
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
    res = await fetch(`${baseUrl}${path}`, {
      cache: 'no-store',
      credentials: 'include',
      ...options,
      headers,
    });
  } catch {
    throw new ApiError(
      0,
      'BACKEND_UNREACHABLE',
      `Cannot reach SochIoT Backend API (${baseUrl}). Ensure Docker services are running on port 8080.`
    );
  }

  if (
    res.status === 401 &&
    typeof window !== 'undefined' &&
    !path.startsWith('/auth/login') &&
    !path.startsWith('/auth/logout')
  ) {
    await forceLogout();
  }

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const text = await res.text();
    return {
      ok: res.ok,
      status: res.status,
      data: text as unknown as T,
      errorCode: res.ok ? undefined : 'HTTP_ERROR',
      errorMessage: res.ok ? undefined : `Request failed (${res.status})`,
    };
  }

  const json = (await res.json()) as {
    success?: boolean;
    data?: T;
    error?: { code?: string; message?: string; details?: unknown };
    message?: string;
  };

  if (!res.ok || json.success === false) {
    return {
      ok: false,
      status: res.status,
      data: json.data as T,
      errorCode: json?.error?.code || 'API_ERROR',
      errorMessage: json?.error?.message || json?.message || `Request failed (${res.status})`,
      details: json?.error?.details,
    };
  }

  return {
    ok: true,
    status: res.status,
    data: (json.data !== undefined ? json.data : json) as T,
  };
}

export async function strictRequest<T = unknown>(
  baseUrl: string,
  path: string,
  options?: RequestInit & { isMultipart?: boolean }
): Promise<T> {
  const r = await rawRequest<T>(baseUrl, path, options);
  if (!r.ok) {
    throw new ApiError(r.status, r.errorCode || 'API_ERROR', r.errorMessage || `Request failed (${r.status})`, r.details);
  }
  return r.data;
}

function normalizeUser(raw: Record<string, any>): AuthUser {
  return {
    userId: String(raw.id || raw.userId || ''),
    tenantId: String(raw.tenantId || raw.scopeId || ''),
    email: String(raw.email || ''),
    name: String(raw.name || 'User'),
    role: String(raw.role || 'VIEWER'),
  };
}

function slugifyKey(raw: string, fallbackPrefix: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '')
    .slice(0, 62);
  return cleaned.length >= 2 ? cleaned : `${fallbackPrefix}-${Date.now().toString(36)}`;
}

function normalizeHardwareModel(item: Record<string, any>): HardwareModelSummary {
  const key = String(item.key || item.modelCode || item.id || 'HW_MODEL');
  return {
    id: String(item.id || key),
    name: String(item.name || key),
    modelCode: String(item.modelCode || key.toUpperCase().replace(/[^A-Z0-9_]/g, '_')),
    mcuFamily: String(item.mcuFamily || 'ESP32-WROOM-32'),
    pcbRevision: String(item.pcbRevision || `Rev ${item.latestRevision || 1}.0`),
    description: item.description ? String(item.description) : null,
    pinMapVersion: Number(item.pinMapVersion ?? item.latestRevision ?? 1),
    pinMappings: Array.isArray(item.pinMappings) ? item.pinMappings : [],
    i2cExpanders: Array.isArray(item.i2cExpanders) ? item.i2cExpanders : [],
    _count: item._count || { clusters: 0 },
  };
}

function normalizeTemplate(item: Record<string, any>): DeviceTemplateRecord {
  return {
    id: String(item.id || item.key || ''),
    name: String(item.name || item.key || 'Device Template'),
    category: String(item.category || 'Energy Meter'),
    protocol: String(item.protocol || 'MODBUS_RTU'),
    description: item.description ? String(item.description) : null,
    version: Number(item.version ?? item.latestRevision ?? 1),
    isActive: item.status ? String(item.status).toUpperCase() !== 'RETIRED' : true,
    updatedAt: String(item.updatedAt || item.createdAt || new Date().toISOString()),
    modules: Array.isArray(item.modules) ? item.modules : [],
    _count: item._count || { modules: 0, devices: 0 },
  };
}

function hydrateClusterSettings(
  cluster: ClusterRecord,
  settings?: Record<string, any> | null
): ClusterRecord {
  if (!settings) return cluster;
  const cf = (settings.customFields || {}) as Record<string, any>;
  const net = (settings.networkProfile || {}) as Record<string, any>;

  let enabledProtocols = cluster.enabledProtocols;
  if (typeof cf.enabledProtocols === 'string') {
    try {
      const parsed = JSON.parse(cf.enabledProtocols);
      if (Array.isArray(parsed)) enabledProtocols = parsed.map(String);
    } catch {
      // Keep default enabledProtocols
    }
  }

  let customTopicsJson = cluster.customTopicsJson;
  if (typeof cf.customTopicsJson === 'string') {
    try {
      const parsed = JSON.parse(cf.customTopicsJson);
      if (parsed && typeof parsed === 'object') customTopicsJson = parsed;
    } catch {
      // Ignore invalid JSON
    }
  }

  return {
    ...cluster,
    networkMode:
      typeof net.networkType === 'string'
        ? net.networkType === 'GSM'
          ? 'CELLULAR'
          : net.networkType
        : typeof cf.networkMode === 'string'
          ? cf.networkMode
          : cluster.networkMode,
    wifiSsid: typeof net.wifiSsid === 'string' ? net.wifiSsid : cluster.wifiSsid,
    cellularApn:
      typeof net.cellularApn === 'string'
        ? net.cellularApn
        : typeof cf.cellularApn === 'string'
          ? cf.cellularApn
          : cluster.cellularApn,
    ethernetStaticIp:
      typeof net.ethernetStaticIp === 'string'
        ? net.ethernetStaticIp
        : typeof cf.ethernetStaticIp === 'string'
          ? cf.ethernetStaticIp
          : cluster.ethernetStaticIp,
    enabledProtocols,
    maxSubDevices:
      typeof cf.maxSubDevices === 'number' ? cf.maxSubDevices : cluster.maxSubDevices,
    mqttSaveIntervalSec:
      typeof settings.telemetryIntervalSec === 'number'
        ? settings.telemetryIntervalSec
        : cluster.mqttSaveIntervalSec,
    healthReportIntervalSec:
      typeof cf.healthReportIntervalSec === 'number'
        ? cf.healthReportIntervalSec
        : cluster.healthReportIntervalSec,
    enableOnboardIo:
      typeof settings.enableOnboardIo === 'boolean'
        ? settings.enableOnboardIo
        : typeof cf.enableOnboardIo === 'boolean'
          ? cf.enableOnboardIo
          : cluster.enableOnboardIo,
    enableLocalRuleEngine:
      typeof settings.enableLocalRuleEngine === 'boolean'
        ? settings.enableLocalRuleEngine
        : typeof cf.enableLocalRuleEngine === 'boolean'
          ? cf.enableLocalRuleEngine
          : cluster.enableLocalRuleEngine,
    ioPollIntervalMs:
      typeof settings.ioPollIntervalMs === 'number'
        ? settings.ioPollIntervalMs
        : cluster.ioPollIntervalMs,
    virtualDevices: Array.isArray(settings.virtualDevices)
      ? settings.virtualDevices
      : cluster.virtualDevices,
    scheduledRestartTime:
      typeof cf.scheduledRestartTime === 'string'
        ? cf.scheduledRestartTime
        : cluster.scheduledRestartTime,
    customTopicsJson,
  };
}

function normalizeGateway(item: Record<string, any>, site?: LocationSummary): ClusterRecord {
  const uuid = String(item.id || item.gatewayUuid || '');
  return {
    gatewayUuid: uuid,
    name: String(item.name || item.hardwareId || uuid),
    hwId: String(item.hardwareId || item.hwId || uuid.slice(0, 12)),
    hardwareModelId: String(item.hardwareModelId || item.hardwareRevisionId || ''),
    hardwareModel: item.hardwareModel
      ? normalizeHardwareModel(item.hardwareModel)
      : {
          id: String(item.hardwareRevisionId || 'hw-1'),
          name: String(item.boardName || 'SochIoT Gateway'),
          modelCode: String(item.modelCode || 'SOCHIOT_GW'),
          mcuFamily: 'ESP32-WROOM-32',
          pcbRevision: 'Rev 1.0',
          pinMapVersion: 1,
          pinMappings: [],
        },
    locationId: String(item.siteId ?? site?.id ?? '1'),
    location: site || {
      id: String(item.siteId ?? '1'),
      code: `SITE-${item.siteId ?? '1'}`,
      name: `Site ${item.siteId ?? '1'}`,
      siteType: 'SITE',
    },
    status: String(item.status || item.connectivityState || 'OFFLINE').toUpperCase(),
    networkMode: String(item.networkMode || 'ETHERNET'),
    enabledProtocols: Array.isArray(item.enabledProtocols) ? item.enabledProtocols : ['MODBUS_RTU'],
    maxSubDevices: Number(item.maxSubDevices ?? 32),
    mqttSaveIntervalSec: Number(item.mqttSaveIntervalSec ?? 30),
    healthReportIntervalSec: Number(item.healthReportIntervalSec ?? 300),
    enableOnboardIo: Boolean(item.enableOnboardIo ?? true),
    enableLocalRuleEngine: Boolean(item.enableLocalRuleEngine ?? true),
    settingsVersion: Number(item.desiredReleaseVersion ?? item.settingsVersion ?? 1),
    appliedSettingsVersion: Number(item.appliedReleaseVersion ?? item.appliedSettingsVersion ?? 1),
    pinMapVersion: Number(item.pinMapVersion ?? 1),
    appliedPinMapVersion: Number(item.appliedPinMapVersion ?? 1),
    resyncRequired: Boolean(item.resyncRequired ?? false),
    pinmapResyncRequired: Boolean(item.pinmapResyncRequired ?? false),
    lastSeenAt: item.lastSeenAt || item.updatedAt || null,
  };
}

async function fetchSites(bmsBase: string): Promise<LocationSummary[]> {
  const res = await rawRequest<Array<Record<string, any>>>(bmsBase, '/sites');
  if (!res.ok || !Array.isArray(res.data)) return [];
  return res.data.map((s) => ({
    id: String(s.id),
    code: `SITE-${s.id}`,
    name: String(s.name || `Site ${s.id}`),
    siteType: 'SITE',
    city: s.city ?? null,
    address: s.address ?? null,
    latitude: typeof s.latitude === 'number' ? s.latitude : null,
    longitude: typeof s.longitude === 'number' ? s.longitude : null,
  }));
}

async function fetchAllGatewaysWithSource(sites: LocationSummary[]): Promise<{
  clusters: ClusterRecord[];
  claimOnlyIds: Set<string>;
}> {
  const targetSites = sites.length > 0 ? sites : [{ id: '1', code: 'SITE-1', name: 'Primary Site', siteType: 'SITE' }];
  const draftStore = readClusterDraftStore();
  const claimOnlyIds = new Set<string>();

  const lists = await Promise.all(
    targetSites.map(async (site) => {
      const [gwRes, claimRes] = await Promise.all([
        rawRequest<{ items?: Array<Record<string, any>> }>(
          CONFIG_API_BASE,
          `/sites/${site.id}/gateways`
        ),
        rawRequest<{ items?: Array<Record<string, any>> }>(
          CONFIG_API_BASE,
          `/sites/${site.id}/gateway-claims`
        ),
      ]);
      const gwItems = gwRes.ok && Array.isArray(gwRes.data?.items) ? gwRes.data.items : [];
      const gateways = gwItems.map((gw) => normalizeGateway(gw, site));
      const realHwSet = new Set(gateways.map((g) => g.hwId));
      const realIdSet = new Set(gateways.map((g) => g.gatewayUuid));

      const claimItems = claimRes.ok && Array.isArray(claimRes.data?.items) ? claimRes.data.items : [];
      const activeClaims: ClusterRecord[] = [];
      for (const cl of claimItems) {
        const st = String(cl.status || '').toLowerCase();
        if (st !== 'pending') continue;
        const cid = String(cl.id);
        const hwIdentity = String(cl.hardwareIdentity || '');
        if (realIdSet.has(cid) || (hwIdentity && realHwSet.has(hwIdentity))) continue;

        claimOnlyIds.add(cid);
        const base = normalizeGateway(
          {
            id: cid,
            name: cl.name,
            hardwareId: cl.hardwareIdentity,
            siteId: cl.siteId || site.id,
            status: 'ONLINE',
            lastSeenAt: cl.createdAt,
          },
          site
        );
        const draft = draftStore[cid]?.patch || {};
        activeClaims.push({
          ...base,
          ...draft,
          gatewayUuid: cid,
          status: 'ONLINE',
          _count: {
            devices: (draftStore[cid]?.subDevices || []).length,
            localRules: 0,
          },
        });
      }

      return [...gateways, ...activeClaims];
    })
  );

  return { clusters: lists.flat(), claimOnlyIds };
}

async function fetchAllGateways(sites: LocationSummary[]): Promise<ClusterRecord[]> {
  const { clusters } = await fetchAllGatewaysWithSource(sites);
  return clusters;
}

export async function liveBackendFetch<T = unknown>(
  path: string,
  options: RequestInit & { isMultipart?: boolean } = {}
): Promise<T> {
  const bmsBase = getApiBaseUrl();
  const method = (options.method || 'GET').toUpperCase();
  const [pathname, rawQuery = ''] = path.split('?');

  // 1. Auth
  if (pathname === '/auth/login' && method === 'POST') {
    const bodyObj = options.body ? JSON.parse(String(options.body)) : {};
    const data = await strictRequest<Record<string, any>>(bmsBase, '/auth/login', {
      ...options,
      body: JSON.stringify({ ...bodyObj, rememberMe: bodyObj.rememberMe ?? true }),
    });
    const accessToken = data.accessToken || data.token;
    if (accessToken) setStoredToken(accessToken);
    return {
      token: accessToken,
      accessToken,
      user: normalizeUser(data.user || {}),
    } as unknown as T;
  }

  if (pathname === '/auth/logout' && method === 'POST') {
    try {
      await rawRequest(bmsBase, '/auth/logout', {
        method: 'POST',
        body: JSON.stringify({}),
      });
    } finally {
      clearStoredSession();
    }
    return { message: 'Logged out' } as unknown as T;
  }

  if (pathname === '/auth/me') {
    const data = await strictRequest<Record<string, any>>(bmsBase, '/auth/me', options);
    return normalizeUser(data) as unknown as T;
  }

  if (pathname === '/auth/tenants') {
    const res = await rawRequest<Array<Record<string, any>>>(bmsBase, '/tenants');
    const items: TenantSummary[] =
      res.ok && Array.isArray(res.data)
        ? res.data.map((t) => ({ id: String(t.id), name: String(t.name), code: t.code ? String(t.code) : undefined }))
        : [];
    return items as unknown as T;
  }

  // 2. Locations -> BMS Sites
  if (pathname === '/locations') {
    const sites = await fetchSites(bmsBase);
    return sites as unknown as T;
  }

  // 3. Dashboard Overview (Aggregated from BMS + Config Engine)
  if (pathname === '/dashboard/overview') {
    const [sites, hwRes, devRes] = await Promise.all([
      fetchSites(bmsBase),
      rawRequest<{ items?: Array<Record<string, any>> }>(CONFIG_API_BASE, '/catalog/hardware-models'),
      rawRequest<Array<Record<string, any>>>(bmsBase, '/devices'),
    ]);
    const clusters = await fetchAllGateways(sites);
    const devices = devRes.ok && Array.isArray(devRes.data) ? devRes.data : [];
    const online = clusters.filter((c) => c.status === 'ONLINE').length;
    const offline = clusters.length - online;
    const pendingResync = clusters.filter((c) => c.resyncRequired || c.pinmapResyncRequired).length;
    const hwModelsCount = hwRes.ok && Array.isArray(hwRes.data?.items) ? hwRes.data.items.length : 0;

    const overview: DashboardOverviewResponse = {
      serverStatus: {
        serverMode: import.meta.env.VITE_SERVER_MODE || 'LOCAL_ON_PREM_ONLINE',
        bridgeState: 'CONNECTED',
        activeMqttConnections: online,
        activeProtocolCollectors: hwModelsCount,
        lastRefreshAt: new Date().toISOString(),
      },
      kpis: {
        totalClusters: clusters.length,
        onlineClusters: online,
        offlineClusters: offline,
        totalDevices: devices.length,
        pendingResync,
        activeAlarms: 0,
        sdBackfillQueue: 0,
      },
      distributions: {
        gatewayStatus: [
          { name: 'Online', value: online },
          { name: 'Offline', value: offline },
        ],
        deviceByProtocol: [],
      },
      deploymentMap: {
        sites: sites.map((s) => {
          const siteClusters = clusters.filter((c) => c.locationId === s.id);
          return {
            ...s,
            clusterCount: siteClusters.length,
            onlineClusterCount: siteClusters.filter((c) => c.status === 'ONLINE').length,
            deviceCount: devices.filter((d) => String(d.siteId) === s.id).length,
          };
        }),
        markers: clusters.map((c) => ({
          gatewayUuid: c.gatewayUuid,
          name: c.name,
          hwId: c.hwId,
          status: c.status,
          hardwareModel: c.hardwareModel?.modelCode || 'SOCHIOT_GW',
          networkMode: c.networkMode,
          enabledProtocols: c.enabledProtocols,
          locationId: c.locationId,
          locationName: c.location?.name || 'Primary Site',
          locationCode: c.location?.code || 'SITE-1',
          city: c.location?.city ?? null,
          siteType: 'SITE',
          latitude: c.location?.latitude ?? null,
          longitude: c.location?.longitude ?? null,
          lastSeenAt: c.lastSeenAt ?? null,
          deviceCount: 0,
          devices: [],
        })),
      },
      recentActivity: clusters.slice(0, 10).map((c) => ({
        gatewayUuid: c.gatewayUuid,
        name: c.name,
        hwId: c.hwId,
        hardwareModel: c.hardwareModel?.modelCode || 'SOCHIOT_GW',
        location: c.location?.name || 'Primary Site',
        status: c.status,
        lastSeenAt: c.lastSeenAt ?? null,
      })),
      pendingSyncList: clusters
        .filter((c) => c.resyncRequired || c.pinmapResyncRequired)
        .map((c) => ({
          gatewayUuid: c.gatewayUuid,
          name: c.name,
          hwId: c.hwId,
          settingsVersion: c.settingsVersion,
          appliedSettingsVersion: c.appliedSettingsVersion,
          pinMapVersion: c.pinMapVersion,
          appliedPinMapVersion: c.appliedPinMapVersion,
          resyncRequired: c.resyncRequired,
          pinmapResyncRequired: c.pinmapResyncRequired,
        })),
      recentAlarms: [],
      latestHealthSummary: [],
    };
    return overview as unknown as T;
  }

  // 4. Hardware Models -> Config Engine Catalog
  if (pathname === '/hardware-models') {
    if (method === 'GET') {
      const res = await strictRequest<{ items?: Array<Record<string, any>> }>(
        CONFIG_API_BASE,
        '/catalog/hardware-models'
      );
      return (res.items || []).filter((m) => !m.retiredAt).map(normalizeHardwareModel) as unknown as T;
    }
    if (method === 'POST') {
      const bodyObj = options.body ? JSON.parse(String(options.body)) : {};
      const key = slugifyKey(String(bodyObj.modelCode || bodyObj.name || ''), 'hw');
      const created = await strictRequest<Record<string, any>>(
        CONFIG_API_BASE,
        '/catalog/hardware-models',
        {
          method: 'POST',
          body: JSON.stringify({ key, name: String(bodyObj.name || key) }),
        }
      );
      return normalizeHardwareModel({ ...bodyObj, ...created }) as unknown as T;
    }
  }

  const hwDetailMatch = pathname.match(/^\/hardware-models\/([^/]+)$/);
  if (hwDetailMatch) {
    const id = hwDetailMatch[1];
    if (method === 'GET') {
      const list = await strictRequest<{ items?: Array<Record<string, any>> }>(
        CONFIG_API_BASE,
        '/catalog/hardware-models'
      );
      const found = (list.items || []).find((m) => String(m.id) === id || String(m.key) === id);
      if (!found) throw new ApiError(404, 'NOT_FOUND', `Hardware model "${id}" not found`);
      return normalizeHardwareModel(found) as unknown as T;
    }
    if (method === 'DELETE') {
      return strictRequest(CONFIG_API_BASE, `/catalog/hardware-models/${id}/retire`, {
        method: 'POST',
        body: JSON.stringify({ reason: 'Retired from UI' }),
      });
    }
  }

  // 5. Global Tags, Module Types, Module Templates & Device Templates -> Config Engine Catalog
  if (pathname === '/tags' && method === 'GET') {
    const res = await strictRequest<{ items?: Array<Record<string, any>> }>(
      CONFIG_API_BASE,
      `/tags${rawQuery ? `?${rawQuery}` : ''}`
    );
    return (res.items || []) as unknown as T;
  }
  if (pathname === '/tags' && method === 'POST') {
    return strictRequest(CONFIG_API_BASE, '/tags', { method: 'POST', body: options.body || '{}' });
  }
  if (pathname === '/module-types') {
    if (method === 'GET') {
      const res = await strictRequest<{ items?: Array<Record<string, any>> }>(
        CONFIG_API_BASE,
        '/catalog/module-types'
      );
      return (res.items || []) as unknown as T;
    }
    if (method === 'POST') {
      return strictRequest(CONFIG_API_BASE, '/catalog/module-types', {
        method: 'POST',
        body: options.body || '{}',
      });
    }
  }
  if (pathname === '/module-templates') {
    if (method === 'GET') {
      const res = await strictRequest<{ items?: Array<Record<string, any>> }>(
        CONFIG_API_BASE,
        '/catalog/module-templates'
      );
      return (res.items || []) as unknown as T;
    }
    if (method === 'POST') {
      return strictRequest(CONFIG_API_BASE, '/catalog/module-templates', {
        method: 'POST',
        body: options.body || '{}',
      });
    }
  }
  const modTplRevMatch = pathname.match(/^\/module-templates\/([^/]+)\/revisions$/);
  if (modTplRevMatch) {
    const modTplId = modTplRevMatch[1];
    if (method === 'GET') {
      const res = await strictRequest<{ items?: Array<Record<string, any>> }>(
        CONFIG_API_BASE,
        `/catalog/module-templates/${modTplId}/revisions`
      );
      return (res.items || []) as unknown as T;
    }
    if (method === 'POST') {
      return strictRequest(CONFIG_API_BASE, `/catalog/module-templates/${modTplId}/revisions`, {
        method: 'POST',
        body: options.body || '{}',
      });
    }
  }

  if (pathname === '/templates') {
    if (method === 'GET') {
      const res = await strictRequest<{ items?: Array<Record<string, any>> }>(
        CONFIG_API_BASE,
        '/catalog/device-templates'
      );
      return (res.items || []).filter((t) => !t.retiredAt).map(normalizeTemplate) as unknown as T;
    }
    if (method === 'POST') {
      const bodyObj = options.body ? JSON.parse(String(options.body)) : {};
      const key = slugifyKey(String(bodyObj.name || ''), 'tpl');
      const created = await strictRequest<Record<string, any>>(
        CONFIG_API_BASE,
        '/catalog/device-templates',
        {
          method: 'POST',
          body: JSON.stringify({ key, name: String(bodyObj.name || key) }),
        }
      );
      return normalizeTemplate({ ...bodyObj, ...created }) as unknown as T;
    }
  }

  const tplDetailMatch = pathname.match(/^\/templates\/([^/]+)$/);
  if (tplDetailMatch) {
    const id = tplDetailMatch[1];
    if (method === 'GET') {
      const list = await strictRequest<{ items?: Array<Record<string, any>> }>(
        CONFIG_API_BASE,
        '/catalog/device-templates'
      );
      const found = (list.items || []).find((t) => String(t.id) === id || String(t.key) === id);
      if (!found) throw new ApiError(404, 'NOT_FOUND', `Template "${id}" not found`);
      return normalizeTemplate(found) as unknown as T;
    }
    if (method === 'DELETE') {
      return strictRequest(CONFIG_API_BASE, `/catalog/device-templates/${id}/retire`, {
        method: 'POST',
        body: JSON.stringify({ reason: 'Retired from UI' }),
      });
    }
  }

  // 6. Clusters -> Config Engine Gateways across accessible Sites
  if (pathname === '/clusters') {
    const sites = await fetchSites(bmsBase);
    if (method === 'GET') {
      const items = await fetchAllGateways(sites);
      return { items, total: items.length } as unknown as T;
    }
    if (method === 'POST') {
      const bodyObj = options.body ? JSON.parse(String(options.body)) : {};
      const siteId = String(bodyObj.locationId || sites[0]?.id || '1');
      const res = await rawRequest<Record<string, any>>(
        CONFIG_API_BASE,
        `/sites/${siteId}/gateway-claims`,
        {
          method: 'POST',
          body: JSON.stringify({
            hardwareIdentity: String(bodyObj.hwId || '').trim(),
            name: String(bodyObj.name || '').trim(),
            expiresInSeconds: 3600,
          }),
        }
      );
      if (!res.ok) {
        if (res.errorCode === 'PENDING_CLAIM_EXISTS') {
          throw new ApiError(
            409,
            'PENDING_CLAIM_EXISTS',
            `A cluster claim already exists for Hardware ID "${bodyObj.hwId}". Refresh the Clusters table to open it.`
          );
        }
        throw new ApiError(res.status, res.errorCode || 'API_ERROR', res.errorMessage || 'Create failed');
      }
      const createdId = String(res.data?.id || res.data?.claimId || '');
      if (createdId) {
        saveClusterDraftPatch(createdId, {
          name: String(bodyObj.name || '').trim(),
          hwId: String(bodyObj.hwId || '').trim(),
          hardwareModelId: bodyObj.hardwareModelId ? String(bodyObj.hardwareModelId) : '',
          locationId: siteId,
          networkMode: bodyObj.networkMode || 'ETHERNET',
          wifiSsid: bodyObj.wifiSsid || '',
          cellularApn: bodyObj.cellularApn || '',
          ethernetStaticIp: bodyObj.ethernetStaticIp || null,
          enabledProtocols: Array.isArray(bodyObj.enabledProtocols)
            ? bodyObj.enabledProtocols
            : ['MODBUS_RTU', 'ONBOARD_IO'],
          maxSubDevices: Number(bodyObj.maxSubDevices ?? 32),
          mqttSaveIntervalSec: Number(bodyObj.mqttSaveIntervalSec ?? 30),
          healthReportIntervalSec: Number(bodyObj.healthReportIntervalSec ?? 300),
          enableOnboardIo: Boolean(bodyObj.enableOnboardIo ?? true),
          enableLocalRuleEngine: Boolean(bodyObj.enableLocalRuleEngine ?? true),
          scheduledRestartTime: bodyObj.scheduledRestartTime || null,
          isVirtualLocalServer: Boolean(bodyObj.isVirtualLocalServer ?? false),
          customTopicsJson: bodyObj.customTopics || undefined,
          status: 'ONLINE',
        });
      }
      return { ...res.data, status: 'ONLINE' } as T;
    }
  }

  const clusterMatch = pathname.match(/^\/clusters\/([^/]+)$/);
  if (clusterMatch) {
    const uuid = clusterMatch[1];
    const sites = await fetchSites(bmsBase);
    const { clusters: all, claimOnlyIds } = await fetchAllGatewaysWithSource(sites);
    const found = all.find((c) => c.gatewayUuid === uuid || c.hwId === uuid);
    const isClaimOnly = found ? claimOnlyIds.has(found.gatewayUuid) : false;

    if (method === 'GET') {
      if (!found) {
        throw new ApiError(404, 'NOT_FOUND', `Gateway cluster "${uuid}" not found`);
      }
      const getSiteId = found.locationId || sites[0]?.id || '1';
      if (!isClaimOnly) {
        const settingsRes = await rawRequest<Record<string, any>>(
          CONFIG_API_BASE,
          `/sites/${getSiteId}/gateways/${uuid}/settings`
        );
        if (settingsRes.ok && settingsRes.data) {
          return hydrateClusterSettings(found, settingsRes.data) as unknown as T;
        }
      }
      return found as unknown as T;
    }
    const siteId = found?.locationId || sites[0]?.id || '1';
    if (method === 'PATCH') {
      const bodyObj = options.body ? (JSON.parse(String(options.body)) as Record<string, any>) : {};

      if (isClaimOnly || !found) {
        const targetId = found?.gatewayUuid || uuid;
        const patchToSave: Record<string, any> = { status: 'ONLINE' };
        if (bodyObj.name !== undefined) patchToSave.name = String(bodyObj.name).trim();
        if (bodyObj.hardwareModelId !== undefined) patchToSave.hardwareModelId = bodyObj.hardwareModelId;
        if (bodyObj.locationId !== undefined) patchToSave.locationId = String(bodyObj.locationId);
        if (bodyObj.networkMode !== undefined) patchToSave.networkMode = bodyObj.networkMode;
        if (bodyObj.wifiSsid !== undefined) patchToSave.wifiSsid = bodyObj.wifiSsid;
        if (bodyObj.cellularApn !== undefined) patchToSave.cellularApn = bodyObj.cellularApn;
        if (bodyObj.ethernetStaticIp !== undefined) patchToSave.ethernetStaticIp = bodyObj.ethernetStaticIp;
        if (Array.isArray(bodyObj.enabledProtocols)) {
          patchToSave.enabledProtocols = bodyObj.enabledProtocols;
        }
        if (bodyObj.maxSubDevices !== undefined) patchToSave.maxSubDevices = Number(bodyObj.maxSubDevices);
        if (bodyObj.mqttSaveIntervalSec !== undefined) {
          patchToSave.mqttSaveIntervalSec = Number(bodyObj.mqttSaveIntervalSec);
        }
        if (bodyObj.healthReportIntervalSec !== undefined) {
          patchToSave.healthReportIntervalSec = Number(bodyObj.healthReportIntervalSec);
        }
        if (bodyObj.enableOnboardIo !== undefined) {
          patchToSave.enableOnboardIo = Boolean(bodyObj.enableOnboardIo);
        }
        if (bodyObj.enableLocalRuleEngine !== undefined) {
          patchToSave.enableLocalRuleEngine = Boolean(bodyObj.enableLocalRuleEngine);
        }
        if (bodyObj.scheduledRestartTime !== undefined) {
          patchToSave.scheduledRestartTime = bodyObj.scheduledRestartTime;
        }
        if (bodyObj.customTopics && typeof bodyObj.customTopics === 'object') {
          patchToSave.customTopicsJson = bodyObj.customTopics;
        }
        saveClusterDraftPatch(targetId, patchToSave);
        return { ...(found || {}), ...patchToSave, gatewayUuid: targetId } as unknown as T;
      }
      const [gwDetailRes, settingsRes] = await Promise.all([
        rawRequest<Record<string, any>>(CONFIG_API_BASE, `/sites/${siteId}/gateways/${uuid}`),
        rawRequest<Record<string, any>>(
          CONFIG_API_BASE,
          `/sites/${siteId}/gateways/${uuid}/settings`
        ),
      ]);

      const currentGw = gwDetailRes.ok ? gwDetailRes.data : null;
      const existingSettings = settingsRes.ok ? settingsRes.data : null;

      if (typeof bodyObj.name === 'string' && bodyObj.name.trim() && currentGw) {
        const nextName = bodyObj.name.trim();
        if (nextName !== currentGw.name) {
          const draftVer = Number(currentGw.draftVersion ?? 1);
          await strictRequest(CONFIG_API_BASE, `/sites/${siteId}/gateways/${uuid}`, {
            method: 'PATCH',
            headers: { 'If-Match': `"draft-${draftVer}"` },
            body: JSON.stringify({ name: nextName }),
          });
        }
      }

      const existingCf = (existingSettings?.customFields || {}) as Record<string, unknown>;
      const customFields: Record<string, string | number | boolean | null> = {};
      for (const [k, v] of Object.entries(existingCf)) {
        if (
          /^[a-zA-Z0-9._:-]{1,64}$/.test(k) &&
          (v === null || typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean')
        ) {
          customFields[k] = typeof v === 'string' ? v.slice(0, 4096) : v;
        }
      }

      if (bodyObj.networkMode !== undefined) {
        customFields.networkMode = String(bodyObj.networkMode);
      }
      if (bodyObj.cellularApn !== undefined) {
        customFields.cellularApn = bodyObj.cellularApn ? String(bodyObj.cellularApn).slice(0, 128) : null;
      }
      if (bodyObj.ethernetStaticIp !== undefined) {
        const ipStr = bodyObj.ethernetStaticIp ? String(bodyObj.ethernetStaticIp).trim().slice(0, 64) : '';
        customFields.ethernetStaticIp = ipStr || null;
        customFields.ethernetIpMode = ipStr ? 'STATIC' : 'DHCP';
      }
      if (Array.isArray(bodyObj.enabledProtocols)) {
        customFields.enabledProtocols = JSON.stringify(bodyObj.enabledProtocols).slice(0, 4096);
      }
      if (bodyObj.maxSubDevices !== undefined) {
        customFields.maxSubDevices = Math.max(1, Math.trunc(Number(bodyObj.maxSubDevices) || 32));
      }
      if (bodyObj.healthReportIntervalSec !== undefined) {
        customFields.healthReportIntervalSec = Math.max(
          10,
          Math.trunc(Number(bodyObj.healthReportIntervalSec) || 300)
        );
      }
      if (bodyObj.enableOnboardIo !== undefined) {
        customFields.enableOnboardIo = Boolean(bodyObj.enableOnboardIo);
      }
      if (bodyObj.enableLocalRuleEngine !== undefined) {
        customFields.enableLocalRuleEngine = Boolean(bodyObj.enableLocalRuleEngine);
      }
      if (bodyObj.scheduledRestartTime !== undefined) {
        customFields.scheduledRestartTime = bodyObj.scheduledRestartTime
          ? String(bodyObj.scheduledRestartTime).slice(0, 64)
          : null;
      }
      if (bodyObj.customTopics && typeof bodyObj.customTopics === 'object') {
        customFields.customTopicsJson = JSON.stringify(bodyObj.customTopics).slice(0, 4096);
      }

      const telemetryIntervalSec = Math.min(
        3600,
        Math.max(
          1,
          Math.trunc(
            Number(bodyObj.mqttSaveIntervalSec ?? existingSettings?.telemetryIntervalSec ?? 30) || 30
          )
        )
      );
      const recoveryWindowSec = Math.min(
        600,
        Math.max(5, Math.trunc(Number(existingSettings?.recoveryWindowSec ?? 30) || 30))
      );

      const existingNet = (existingSettings?.networkProfile || {}) as Record<string, any>;
      const nextNetProfile: Record<string, string | null> = {};
      const rawNetMode =
        bodyObj.networkMode !== undefined ? String(bodyObj.networkMode).toUpperCase() : '';
      const mappedNetType =
        rawNetMode === 'CELLULAR' || rawNetMode === 'GSM'
          ? 'GSM'
          : rawNetMode === 'WIFI' || rawNetMode === 'ETHERNET'
            ? rawNetMode
            : typeof existingNet.networkType === 'string'
              ? existingNet.networkType
              : '';
      if (mappedNetType) nextNetProfile.networkType = mappedNetType;

      const wifiVal =
        bodyObj.wifiSsid !== undefined ? String(bodyObj.wifiSsid).trim() : String(existingNet.wifiSsid || '').trim();
      if (wifiVal) nextNetProfile.wifiSsid = wifiVal.slice(0, 64);

      const apnVal =
        bodyObj.cellularApn !== undefined
          ? String(bodyObj.cellularApn || '').trim()
          : String(existingNet.cellularApn || '').trim();
      if (apnVal) nextNetProfile.cellularApn = apnVal.slice(0, 128);

      if (bodyObj.ethernetStaticIp !== undefined) {
        const ipStr = bodyObj.ethernetStaticIp ? String(bodyObj.ethernetStaticIp).trim() : '';
        nextNetProfile.ethernetStaticIp = ipStr || null;
      } else if (typeof existingNet.ethernetStaticIp === 'string' && existingNet.ethernetStaticIp.trim()) {
        nextNetProfile.ethernetStaticIp = existingNet.ethernetStaticIp.trim();
      }

      if (typeof existingNet.ntpServer === 'string' && existingNet.ntpServer.trim()) {
        nextNetProfile.ntpServer = existingNet.ntpServer.trim().slice(0, 128);
      }
      if (typeof existingNet.credentialRef === 'string' && existingNet.credentialRef.trim()) {
        nextNetProfile.credentialRef = existingNet.credentialRef.trim().slice(0, 128);
      }

      const putPayload: Record<string, any> = {
        telemetryIntervalSec,
        recoveryWindowSec,
      };
      if (bodyObj.enableOnboardIo !== undefined) {
        putPayload.enableOnboardIo = Boolean(bodyObj.enableOnboardIo);
      }
      if (bodyObj.enableLocalRuleEngine !== undefined) {
        putPayload.enableLocalRuleEngine = Boolean(bodyObj.enableLocalRuleEngine);
      }
      if (bodyObj.ioPollIntervalMs !== undefined) {
        putPayload.ioPollIntervalMs = Math.min(
          60000,
          Math.max(100, Math.trunc(Number(bodyObj.ioPollIntervalMs) || 1000))
        );
      }
      if (Object.keys(nextNetProfile).length > 0) {
        putPayload.networkProfile = nextNetProfile;
      }
      if (Object.keys(customFields).length > 0) {
        putPayload.customFields = customFields;
      }

      return strictRequest(CONFIG_API_BASE, `/sites/${siteId}/gateways/${uuid}/settings`, {
        method: 'PUT',
        body: JSON.stringify(putPayload),
      });
    }
  }

  const clusterSubMatch = pathname.match(/^\/clusters\/([^/]+)\/(devices|rules|health|health\/history|health\/trigger-bulk-sync|resync|restart)$/);
  if (clusterSubMatch) {
    const [, uuid, sub] = clusterSubMatch;
    const sites = await fetchSites(bmsBase);
    const { claimOnlyIds } = await fetchAllGatewaysWithSource(sites);
    const isClaimOnly = claimOnlyIds.has(uuid);
    const siteId = sites[0]?.id || '1';

    if (sub === 'devices' && method === 'GET') {
      if (isClaimOnly) {
        return getClusterDraft(uuid).subDevices as unknown as T;
      }
      const res = await rawRequest<{ items?: unknown[] }>(
        CONFIG_API_BASE,
        `/sites/${siteId}/gateways/${uuid}/devices`
      );
      return (res.ok && Array.isArray(res.data?.items) ? res.data.items : []) as unknown as T;
    }
    if (sub === 'devices' && method === 'POST') {
      const bodyObj = options.body ? JSON.parse(String(options.body)) : {};
      if (isClaimOnly) {
        const draft = getClusterDraft(uuid);
        const createdDev = {
          deviceUuid: `draft-dev-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: String(bodyObj.name || 'Sub-Device').trim(),
          templateId: bodyObj.templateId,
          onboardingMode: bodyObj.onboardingMode || 'NATIVE',
          slaveId: Number(bodyObj.protocolBinding?.slaveId ?? 1),
          protocolBindingJson: bodyObj.protocolBinding || {},
          status: 'ONLINE',
          createdAt: new Date().toISOString(),
        };
        saveClusterDraftSubDevices(uuid, [...draft.subDevices, createdDev]);
        return createdDev as unknown as T;
      }
      const gwDetail = await strictRequest<Record<string, any>>(
        CONFIG_API_BASE,
        `/sites/${siteId}/gateways/${uuid}`
      );
      const buses = (gwDetail.buses || gwDetail.gateway?.buses || []) as Array<Record<string, any>>;
      const modbusBus = buses.find((b) => String(b.protocol) === 'modbus_rtu') || buses[0];
      const busId = String(modbusBus?.id || '');
      const draftVersion = Number(gwDetail.draftVersion ?? gwDetail.gateway?.draftVersion ?? 1);
      if (!busId) {
        throw new ApiError(
          400,
          'NO_BUS_CONFIGURED',
          'No RS485 bus is provisioned on this gateway yet.'
        );
      }
      const tplDetail = await rawRequest<Record<string, any>>(
        CONFIG_API_BASE,
        `/catalog/device-templates/${bodyObj.templateId}/revisions`
      );
      const revisions = (Array.isArray(tplDetail.data?.items) ? tplDetail.data.items : [])
        .slice()
        .sort((a: Record<string, any>, b: Record<string, any>) => Number(b.revision ?? 0) - Number(a.revision ?? 0));
      const templateRevisionId = String(revisions[0]?.id || bodyObj.templateId || '');
      const deviceKey = slugifyKey(String(bodyObj.name || 'device'), 'dev').replace(/[^a-z0-9_]/g, '_');

      return strictRequest(CONFIG_API_BASE, `/sites/${siteId}/gateways/${uuid}/devices`, {
        method: 'POST',
        headers: {
          'If-Match': `"draft-${draftVersion}"`,
        },
        body: JSON.stringify({
          busId,
          deviceKey,
          name: String(bodyObj.name || 'Sub-Device').trim(),
          slaveAddress: Number(bodyObj.protocolBinding?.slaveId ?? 1),
          templateRevisionId,
        }),
      });
    }
    if (sub === 'rules' && method === 'GET') {
      return { rules: [], ioOptions: { inputs: ['INPUT_1', 'INPUT_2'], outputs: ['OUTPUT_1', 'OUTPUT_2'], analogs: ['AI_1', 'AI_2'] } } as unknown as T;
    }
    if (sub === 'health' && method === 'GET') {
      return { health: null, commandControls: [] } as unknown as T;
    }
    if (sub === 'health/history' && method === 'GET') {
      return [] as unknown as T;
    }
    if ((sub === 'resync' || sub === 'restart' || sub === 'health/trigger-bulk-sync') && method === 'POST') {
      if (isClaimOnly) {
        return { ok: true, messagesSent: [{ type: sub }] } as unknown as T;
      }
      if (sub === 'resync') {
        return strictRequest(CONFIG_API_BASE, `/gateways/${uuid}/configuration/publish`, {
          method: 'POST',
          body: options.body || '{}',
        });
      }
      return { ok: true } as unknown as T;
    }
  }

  const clusterCommsMatch = pathname.match(/^\/clusters\/([^/]+)\/comms\/(.+)$/);
  if (clusterCommsMatch) {
    const [, uuid, commsPath] = clusterCommsMatch;
    if (commsPath === 'modbus-rtu' || commsPath === 'modbus-rtu/scan') {
      const sites = await fetchSites(bmsBase);
      const { claimOnlyIds } = await fetchAllGatewaysWithSource(sites);
      const siteId = sites[0]?.id || '1';

      if (!claimOnlyIds.has(uuid)) {
        if (commsPath === 'modbus-rtu' && method === 'GET') {
          const [gwRes, hwListRes, healthRes] = await Promise.all([
            rawRequest<Record<string, any>>(CONFIG_API_BASE, `/sites/${siteId}/gateways/${uuid}`),
            rawRequest<{ items?: Array<Record<string, any>> }>(
              CONFIG_API_BASE,
              '/catalog/hardware-models'
            ),
            rawRequest<Record<string, any>>(EVENT_API_BASE, `/health/gateways/${uuid}`),
          ]);
          const gw = gwRes.ok ? gwRes.data : null;
          const hardwareRevisionId = gw?.hardwareRevisionId ? String(gw.hardwareRevisionId) : '';
          let hwPorts: Array<Record<string, any>> = [];
          if (hardwareRevisionId && hwListRes.ok && Array.isArray(hwListRes.data?.items)) {
            for (const model of hwListRes.data.items) {
              const revRes = await rawRequest<{ items?: Array<Record<string, any>> }>(
                CONFIG_API_BASE,
                `/catalog/hardware-models/${model.id}/revisions`
              );
              const matched = (revRes.data?.items || []).find(
                (r) => String(r.id) === hardwareRevisionId
              );
              if (matched?.definition?.ports && Array.isArray(matched.definition.ports)) {
                hwPorts = matched.definition.ports;
                break;
              }
            }
          }

          const hardwareUartPorts = hwPorts.map((p) => ({
            alias: String(p.portKey || 'rs485_1'),
            uart: String(p.uart || 'UART1'),
            rxGpio: p.rxPin ?? null,
            txGpio: p.txPin ?? null,
            deReGpio: p.dePin ?? null,
            allowedBaudRates: Array.isArray(p.allowedBaudRates) ? p.allowedBaudRates : [],
          }));

          const buses = Array.isArray(gw?.buses) ? gw.buses : [];
          const activeBus =
            buses.find((b: any) => b.protocol === 'modbus_rtu') || buses[0] || null;
          const ts = (activeBus?.transportSettings || {}) as Record<string, any>;
          const profile = activeBus
            ? {
                hwUartRef: String(activeBus.portKey || hardwareUartPorts[0]?.alias || 'rs485_1'),
                configJson: {
                  hwUartRef: String(activeBus.portKey || hardwareUartPorts[0]?.alias || 'rs485_1'),
                  operatingMode: String(ts.operatingMode || 'master').toUpperCase(),
                  localSlaveId: Number(ts.localSlaveId ?? 1),
                  baudRate: Number(ts.baudRate ?? 9600),
                  dataBits: Number(ts.dataBits ?? 8),
                  parity: String(ts.parity || 'none').toUpperCase(),
                  stopBits: Number(ts.stopBits ?? 1),
                  responseTimeoutMs: Number(ts.timeoutMs ?? 1000),
                  interFrameDelayMs: Number(ts.interFrameDelayMs ?? 50),
                  retries: Number(ts.retries ?? 2),
                  coalescingEnabled:
                    ts.coalescingEnabled !== undefined ? Boolean(ts.coalescingEnabled) : true,
                  maxRegisters: Number(ts.maxRegisters ?? 60),
                  probeRegister: ts.probeRegister ?? null,
                },
              }
            : null;

          const healthDevices = Array.isArray(healthRes.data?.devices)
            ? healthRes.data.devices
            : [];
          const healthByModule = new Map<number, Record<string, any>>();
          for (const hd of healthDevices) {
            if (typeof hd?.moduleId === 'number') healthByModule.set(hd.moduleId, hd);
          }

          const gwDevices = Array.isArray(gw?.devices) ? gw.devices : [];
          const slaves = gwDevices.map((d: any) => {
            const hd = typeof d.moduleId === 'number' ? healthByModule.get(d.moduleId) : undefined;
            return {
              deviceUuid: String(d.id),
              slaveId: d.slaveAddress ?? d.modbusSlaveAddress ?? null,
              name: String(d.name || d.deviceKey || ''),
              templateName: String(d.templateName || d.templateRevisionId || '—'),
              lastPollLatencyMs: hd?.lastPollLatencyMs ?? 0,
              crcErrorCount: hd?.crcErrors ?? 0,
              timeoutPct: hd?.timeoutPct ?? 0,
              status: String(hd?.status || 'UNKNOWN'),
            };
          });

          return { profile, hardwareUartPorts, slaves } as unknown as T;
        }

        if (commsPath === 'modbus-rtu' && (method === 'PUT' || method === 'POST' || method === 'PATCH')) {
          const bodyObj = options.body ? JSON.parse(String(options.body)) : {};
          const cfg = (bodyObj.configJson || bodyObj) as Record<string, any>;
          const portKey = String(bodyObj.hwUartRef || cfg.hwUartRef || 'rs485_1').trim();

          const gwDetail = await strictRequest<Record<string, any>>(
            CONFIG_API_BASE,
            `/sites/${siteId}/gateways/${uuid}`
          );
          const draftVersion = Number(gwDetail.draftVersion ?? 1);
          const operatingMode = String(cfg.operatingMode || 'MASTER').toLowerCase() === 'slave'
            ? 'slave'
            : 'master';
          const payload: Record<string, any> = {
            protocol: 'modbus_rtu',
            operatingMode,
            ...(operatingMode === 'slave'
              ? { localSlaveId: Math.min(247, Math.max(1, Number(cfg.localSlaveId ?? 1))) }
              : {}),
            baudRate: Number(cfg.baudRate ?? 9600),
            dataBits: Number(cfg.dataBits) === 7 ? 7 : 8,
            parity: String(cfg.parity || 'NONE').toLowerCase(),
            stopBits: Number(cfg.stopBits) === 2 ? 2 : 1,
            timeoutMs: Math.min(10000, Math.max(50, Number(cfg.responseTimeoutMs ?? cfg.timeoutMs ?? 1000))),
            interFrameDelayMs: Math.min(5000, Math.max(0, Number(cfg.interFrameDelayMs ?? 50))),
            retries: Math.min(5, Math.max(0, Number(cfg.retries ?? 2))),
            coalescingEnabled:
              cfg.coalescingEnabled !== undefined ? Boolean(cfg.coalescingEnabled) : true,
            maxRegisters: Math.min(125, Math.max(1, Number(cfg.maxRegisters ?? 60))),
          };
          if (cfg.probeRegister && typeof cfg.probeRegister === 'object') {
            payload.probeRegister = cfg.probeRegister;
          }

          return strictRequest(
            CONFIG_API_BASE,
            `/sites/${siteId}/gateways/${uuid}/buses/${encodeURIComponent(portKey)}`,
            {
              method: 'PUT',
              headers: { 'If-Match': `"draft-${draftVersion}"` },
              body: JSON.stringify(payload),
            }
          );
        }

        if (commsPath === 'modbus-rtu/scan' && method === 'POST') {
          const bodyObj = options.body ? JSON.parse(String(options.body)) : {};
          const startId = Math.min(247, Math.max(1, Number(bodyObj.startId ?? 1)));
          const endId = Math.min(247, Math.max(startId, Number(bodyObj.endId ?? 16)));
          const cmd = await strictRequest<Record<string, any>>(
            CONFIG_API_BASE,
            `/gateways/${uuid}/commands`,
            {
              method: 'POST',
              body: JSON.stringify({
                commandKey: 'DISCOVER_DEVICES',
                arguments: { startSlaveId: startId, endSlaveId: endId },
                ttlSeconds: 60,
              }),
            }
          );
          return {
            command: cmd,
            discoveredSlaves: [],
            frames: [],
            simulatedResults: false,
          } as unknown as T;
        }
      }
    }

    if (method === 'GET') {
      return (getClusterDraft(uuid).comms[commsPath] || { bindings: [], devices: [] }) as unknown as T;
    }
    if (method === 'POST' || method === 'PUT' || method === 'PATCH') {
      const bodyObj = options.body ? JSON.parse(String(options.body)) : {};
      saveClusterDraftComms(uuid, commsPath, bodyObj);
      return { ok: true, ...bodyObj } as unknown as T;
    }
    if (method === 'DELETE') {
      return { ok: true } as unknown as T;
    }
  }

  const draftDeviceDeleteMatch = pathname.match(/^\/devices\/(draft-dev-[^/]+)$/);
  if (draftDeviceDeleteMatch && method === 'DELETE') {
    const devUuid = draftDeviceDeleteMatch[1];
    const store = readClusterDraftStore();
    for (const [cid, entry] of Object.entries(store)) {
      if (entry.subDevices.some((d) => d.deviceUuid === devUuid)) {
        saveClusterDraftSubDevices(
          cid,
          entry.subDevices.filter((d) => d.deviceUuid !== devUuid)
        );
      }
    }
    return { ok: true } as unknown as T;
  }

  // 7. Events -> Event Engine Feed
  if (pathname === '/events') {
    const params = new URLSearchParams(rawQuery);
    const sites = await fetchSites(bmsBase);
    const siteId = params.get('siteId') || sites[0]?.id || '1';
    const res = await rawRequest<{ items?: Array<Record<string, any>> }>(
      EVENT_API_BASE,
      `/sites/${siteId}/feed`
    );
    const items: RawEventDocument[] = res.ok && Array.isArray(res.data?.items)
      ? res.data.items.map((ev) => ({
          _id: String(ev.id || ev.eventId || ''),
          generatedAt: String(ev.occurredAt || ev.generatedAt || ev.timestamp || new Date().toISOString()),
          receivedAt: String(ev.ingestedAt || ev.receivedAt || new Date().toISOString()),
          meta: {
            deviceUuid: String(ev.deviceId || ''),
            moduleId: ev.moduleId ?? 1,
            source: String(ev.source || 'LIVE'),
          },
          ...ev,
        }))
      : [];
    const decodedRows: DecodedEventRow[] = [];
    for (const doc of items) {
      const measurements = (doc.measurements || doc.values || {}) as Record<string, unknown>;
      for (const [field, value] of Object.entries(measurements)) {
        decodedRows.push({
          timestamp: doc.generatedAt,
          deviceName: String(doc.deviceName || doc.meta?.deviceUuid || 'Device'),
          moduleId: doc.meta?.moduleId ?? 1,
          field,
          displayName: field,
          value,
          rawValue: value,
          unit: null,
          source: doc.meta?.source || 'LIVE',
        });
      }
    }
    return { total: items.length, items, decodedRows } as unknown as T;
  }

  // 8. Graceful fallbacks for auxiliary endpoints
  if (pathname === '/commands' || pathname === '/ota/releases' || pathname === '/ota/deployments') {
    return [] as unknown as T;
  }

  // 9. Direct BMS API fallback for any standard /api/v1/* route
  return strictRequest<T>(bmsBase, path, options);
}
