import { ApiError, getApiBaseUrl, getStoredToken, isStandaloneMode } from '@/lib/api';
import { rawRequest, strictRequest } from '@/lib/liveBackendAdapter';

export type BmsUserRole = 'SUPER_ADMIN' | 'ADMIN' | 'MANAGER' | 'OPERATOR' | 'VIEWER';
export type BmsUserStatus = 'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'PENDING_VERIFICATION';

export interface UserFeatureFlags {
  dashboard?: boolean;
  reports?: boolean;
  alarm?: boolean;
  ackAlarm?: boolean;
  ticket?: boolean;
  serviceHistory?: boolean;
  dpr?: boolean;
}

export interface UserLocationMapping {
  companyId?: string | null;
  tenantId?: string | null;
  siteId?: number | null;
}

export interface BmsUserRecord {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  employeeId?: string | null;
  role: BmsUserRole | string;
  bmsRoleId?: string | null;
  roleId?: string | number | null;
  status: BmsUserStatus | string;
  tenantId?: string | null;
  companyId?: string | null;
  siteId?: number | null;
  scopeType?: string | null;
  scopeId?: string | null;
  features?: UserFeatureFlags;
  locationMappings?: UserLocationMapping[];
  createdAt?: string;
  updatedAt?: string;
}

export interface RbacPermissionItem {
  id: string;
  code: string;
  name: string;
  category?: string;
  description?: string | null;
}

export interface RbacRoleItem {
  id: string;
  name: string;
  description?: string | null;
  isSystem?: boolean;
  isPredefined?: boolean;
  permissionCodes?: string[];
  permissions?: Array<string | RbacPermissionItem | { permission?: RbacPermissionItem; permissionCode?: string }>;
  _count?: { users?: number };
  userCount?: number;
}

export interface UserScopeOptions {
  companies: Array<{ id: string; name: string }>;
  tenants: Array<{ id: string; name: string; companyId?: string }>;
  sites: Array<{ id: number; name: string; tenantId?: string }>;
}

const DEMO_USERS_KEY = 'sochiot_demo_users_v1';
const DEMO_ROLES_KEY = 'sochiot_demo_roles_v1';

const DEFAULT_DEMO_PERMISSIONS: RbacPermissionItem[] = [
  { id: 'p-1', code: 'user:read', name: 'Read Users', category: 'Users' },
  { id: 'p-2', code: 'user:write', name: 'Manage Users', category: 'Users' },
  { id: 'p-3', code: 'role:manage', name: 'Manage Roles', category: 'RBAC' },
  { id: 'p-4', code: 'site:read', name: 'View Sites', category: 'Sites' },
  { id: 'p-5', code: 'device:read', name: 'View Devices', category: 'Devices' },
  { id: 'p-6', code: 'device:write', name: 'Configure Devices', category: 'Devices' },
  { id: 'p-7', code: 'report:read', name: 'View Reports', category: 'Reports' },
];

const DEFAULT_DEMO_USERS: BmsUserRecord[] = [
  {
    id: 'usr-demo-1',
    name: 'Platform Admin',
    email: 'admin@sochiot.local',
    phone: '+91 9800000001',
    employeeId: 'EMP-001',
    role: 'SUPER_ADMIN',
    status: 'ACTIVE',
    features: { dashboard: true, reports: true, alarm: true, ackAlarm: true, ticket: true },
    createdAt: new Date().toISOString(),
  },
];

const DEFAULT_DEMO_ROLES: RbacRoleItem[] = [
  {
    id: 'role-demo-admin',
    name: 'Site Administrator',
    description: 'Full site management access',
    isSystem: true,
    permissionCodes: ['user:read', 'user:write', 'site:read', 'device:read', 'device:write', 'report:read'],
  },
  {
    id: 'role-demo-operator',
    name: 'BMS Operator',
    description: 'Monitor devices and acknowledge alarms',
    isSystem: false,
    permissionCodes: ['site:read', 'device:read', 'report:read'],
  },
];

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

function normalizeUserRecord(u: Record<string, any>): BmsUserRecord {
  return {
    id: String(u.id || u.userId || ''),
    name: String(u.name || u.email || 'User'),
    email: String(u.email || ''),
    phone: u.phone ? String(u.phone) : null,
    employeeId: u.employeeId ? String(u.employeeId) : null,
    role: String(u.role || 'VIEWER'),
    bmsRoleId: u.bmsRoleId ? String(u.bmsRoleId) : u.bmsRole?.id ? String(u.bmsRole.id) : null,
    roleId: u.roleId ?? null,
    status: String(u.status || 'ACTIVE'),
    tenantId: u.tenantId ? String(u.tenantId) : null,
    companyId: u.companyId ? String(u.companyId) : null,
    siteId: typeof u.siteId === 'number' ? u.siteId : u.siteId ? Number(u.siteId) : null,
    scopeType: u.scopeType ? String(u.scopeType) : null,
    scopeId: u.scopeId ? String(u.scopeId) : null,
    features: u.features && typeof u.features === 'object' ? (u.features as UserFeatureFlags) : {},
    locationMappings: Array.isArray(u.locationMappings) ? u.locationMappings : [],
    createdAt: u.createdAt ? String(u.createdAt) : undefined,
    updatedAt: u.updatedAt ? String(u.updatedAt) : undefined,
  };
}

export function extractRolePermissionCodes(role: RbacRoleItem): string[] {
  if (Array.isArray(role.permissionCodes)) {
    return role.permissionCodes.map((c) => String(c));
  }
  if (!Array.isArray(role.permissions)) return [];
  const codes: string[] = [];
  for (const p of role.permissions) {
    if (typeof p === 'string') {
      codes.push(p);
    } else if (p && typeof p === 'object') {
      if ('code' in p && p.code) codes.push(String(p.code));
      else if ('permissionCode' in p && p.permissionCode) codes.push(String(p.permissionCode));
      else if ('permission' in p && p.permission?.code) codes.push(String(p.permission.code));
    }
  }
  return codes;
}

export async function fetchUsersFromBackend(params?: {
  search?: string;
  role?: string;
  status?: string;
  page?: number;
  pageSize?: number;
}): Promise<{ items: BmsUserRecord[]; total: number }> {
  if (isStandaloneMode() || !getStoredToken()) {
    const all = readLocal<BmsUserRecord[]>(DEMO_USERS_KEY, DEFAULT_DEMO_USERS);
    const q = (params?.search || '').trim().toLowerCase();
    const filtered = all.filter((u) => {
      if (q && !u.name.toLowerCase().includes(q) && !u.email.toLowerCase().includes(q)) return false;
      if (params?.role && u.role !== params.role) return false;
      if (params?.status && u.status !== params.status) return false;
      return true;
    });
    return { items: filtered, total: filtered.length };
  }

  const query = new URLSearchParams();
  if (params?.search?.trim()) query.set('search', params.search.trim());
  if (params?.role) query.set('role', params.role);
  if (params?.status) query.set('status', params.status);
  query.set('page', String(params?.page ?? 1));
  query.set('pageSize', String(params?.pageSize ?? 50));

  const res = await strictRequest<unknown>(getApiBaseUrl(), `/users?${query.toString()}`);
  const list = Array.isArray(res)
    ? res
    : Array.isArray((res as Record<string, any>)?.items)
      ? (res as Record<string, any>).items
      : Array.isArray((res as Record<string, any>)?.users)
        ? (res as Record<string, any>).users
        : [];
  const items = (list as Array<Record<string, any>>).map(normalizeUserRecord);
  const total =
    typeof (res as Record<string, any>)?.total === 'number'
      ? Number((res as Record<string, any>).total)
      : items.length;
  return { items, total };
}

export async function createUserInBackend(payload: {
  name: string;
  email: string;
  password?: string;
  phone?: string;
  employeeId?: string;
  role: BmsUserRole | string;
  bmsRoleId?: string;
  status?: BmsUserStatus | string;
  companyId?: string;
  tenantId?: string;
  siteId?: number;
  features?: UserFeatureFlags;
  locationMappings?: UserLocationMapping[];
}): Promise<BmsUserRecord> {
  if (isStandaloneMode() || !getStoredToken()) {
    const existing = readLocal<BmsUserRecord[]>(DEMO_USERS_KEY, DEFAULT_DEMO_USERS);
    if (existing.some((u) => u.email.toLowerCase() === payload.email.trim().toLowerCase())) {
      throw new ApiError(409, 'USER_ALREADY_EXISTS', `User ${payload.email} already exists.`);
    }
    const created: BmsUserRecord = {
      id: `usr-${Date.now()}`,
      name: payload.name.trim(),
      email: payload.email.trim(),
      phone: payload.phone?.trim() || null,
      employeeId: payload.employeeId?.trim() || null,
      role: payload.role || 'VIEWER',
      bmsRoleId: payload.bmsRoleId || null,
      status: payload.status || 'ACTIVE',
      companyId: payload.companyId || null,
      tenantId: payload.tenantId || null,
      siteId: payload.siteId || null,
      features: payload.features || {},
      locationMappings: payload.locationMappings || [],
      createdAt: new Date().toISOString(),
    };
    writeLocal(DEMO_USERS_KEY, [created, ...existing]);
    return created;
  }

  const body: Record<string, any> = {
    name: payload.name.trim(),
    email: payload.email.trim(),
    role: payload.role || 'VIEWER',
    status: payload.status || 'ACTIVE',
  };
  if (payload.password?.trim()) body.password = payload.password.trim();
  if (payload.phone?.trim()) body.phone = payload.phone.trim();
  if (payload.employeeId?.trim()) body.employeeId = payload.employeeId.trim();
  if (payload.bmsRoleId?.trim()) body.bmsRoleId = payload.bmsRoleId.trim();
  if (payload.tenantId?.trim()) body.tenantId = payload.tenantId.trim();
  else if (payload.companyId?.trim()) body.companyId = payload.companyId.trim();
  if (payload.siteId && payload.siteId > 0) body.siteId = Math.trunc(payload.siteId);
  if (payload.features && Object.keys(payload.features).length > 0) body.features = payload.features;
  if (payload.locationMappings && payload.locationMappings.length > 0) {
    body.locationMappings = payload.locationMappings;
  }

  const created = await strictRequest<Record<string, any>>(getApiBaseUrl(), '/users', {
    method: 'POST',
    body: JSON.stringify(body),
  });
  return normalizeUserRecord(created);
}

export async function updateUserInBackend(
  userId: string,
  payload: {
    name?: string;
    email?: string;
    phone?: string | null;
    employeeId?: string | null;
    role?: BmsUserRole | string;
    bmsRoleId?: string;
    status?: BmsUserStatus | string;
    companyId?: string;
    tenantId?: string;
    siteId?: number;
    features?: UserFeatureFlags;
  }
): Promise<BmsUserRecord> {
  if (isStandaloneMode() || !getStoredToken()) {
    const existing = readLocal<BmsUserRecord[]>(DEMO_USERS_KEY, DEFAULT_DEMO_USERS);
    let updatedItem: BmsUserRecord | null = null;
    const next = existing.map((u) => {
      if (u.id !== userId) return u;
      updatedItem = {
        ...u,
        ...(payload.name !== undefined ? { name: payload.name.trim() } : {}),
        ...(payload.email !== undefined ? { email: payload.email.trim() } : {}),
        ...(payload.phone !== undefined ? { phone: payload.phone } : {}),
        ...(payload.employeeId !== undefined ? { employeeId: payload.employeeId } : {}),
        ...(payload.role !== undefined ? { role: payload.role } : {}),
        ...(payload.bmsRoleId !== undefined ? { bmsRoleId: payload.bmsRoleId || null } : {}),
        ...(payload.status !== undefined ? { status: payload.status } : {}),
        ...(payload.features !== undefined ? { features: payload.features } : {}),
        updatedAt: new Date().toISOString(),
      };
      return updatedItem;
    });
    writeLocal(DEMO_USERS_KEY, next);
    if (!updatedItem) throw new ApiError(404, 'NOT_FOUND', 'User not found');
    return updatedItem;
  }

  const body: Record<string, any> = {};
  if (payload.name !== undefined) body.name = payload.name.trim();
  if (payload.email !== undefined) body.email = payload.email.trim();
  if (payload.phone !== undefined) body.phone = payload.phone || null;
  if (payload.employeeId !== undefined) body.employeeId = payload.employeeId || null;
  if (payload.role !== undefined) body.role = payload.role;
  if (payload.bmsRoleId) body.bmsRoleId = payload.bmsRoleId;
  if (payload.status !== undefined) body.status = payload.status;
  if (payload.tenantId) body.tenantId = payload.tenantId;
  else if (payload.companyId) body.companyId = payload.companyId;
  if (payload.siteId && payload.siteId > 0) body.siteId = Math.trunc(payload.siteId);
  if (payload.features !== undefined) body.features = payload.features;

  const updated = await strictRequest<Record<string, any>>(getApiBaseUrl(), `/users/${userId}`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  });
  return normalizeUserRecord(updated);
}

export async function deleteUserInBackend(userId: string): Promise<void> {
  if (isStandaloneMode() || !getStoredToken()) {
    const existing = readLocal<BmsUserRecord[]>(DEMO_USERS_KEY, DEFAULT_DEMO_USERS);
    writeLocal(
      DEMO_USERS_KEY,
      existing.filter((u) => u.id !== userId)
    );
    return;
  }
  await strictRequest(getApiBaseUrl(), `/users/${userId}`, { method: 'DELETE' });
}

export async function changeUserPasswordInBackend(userId: string, password: string): Promise<void> {
  if (isStandaloneMode() || !getStoredToken()) return;
  await strictRequest(getApiBaseUrl(), `/users/${userId}/change-password`, {
    method: 'POST',
    body: JSON.stringify({ password }),
  });
}

export async function unlockUserAccountInBackend(userId: string): Promise<void> {
  if (isStandaloneMode() || !getStoredToken()) {
    const existing = readLocal<BmsUserRecord[]>(DEMO_USERS_KEY, DEFAULT_DEMO_USERS);
    writeLocal(
      DEMO_USERS_KEY,
      existing.map((u) => (u.id === userId ? { ...u, status: 'ACTIVE' } : u))
    );
    return;
  }
  await strictRequest(getApiBaseUrl(), `/users/${userId}/unlock`, { method: 'POST' });
}

export async function sendUserInvitationInBackend(payload: {
  email: string;
  role: BmsUserRole | string;
  invitedBy?: string;
}): Promise<unknown> {
  if (isStandaloneMode() || !getStoredToken()) {
    return { id: `inv-${Date.now()}`, email: payload.email.trim(), role: payload.role, status: 'PENDING' };
  }
  return strictRequest(getApiBaseUrl(), '/invitations', {
    method: 'POST',
    body: JSON.stringify({
      email: payload.email.trim(),
      role: payload.role || 'OPERATOR',
      invitedBy: payload.invitedBy || 'Admin',
    }),
  });
}

export async function exportUsersCsvFromBackend(): Promise<string> {
  if (isStandaloneMode() || !getStoredToken()) {
    const users = readLocal<BmsUserRecord[]>(DEMO_USERS_KEY, DEFAULT_DEMO_USERS);
    const header = 'ID,Name,Email,Role,Status,Phone,EmployeeId';
    const rows = users.map(
      (u) => `"${u.id}","${u.name}","${u.email}","${u.role}","${u.status}","${u.phone || ''}","${u.employeeId || ''}"`
    );
    return [header, ...rows].join('\n');
  }
  const res = await rawRequest<string>(getApiBaseUrl(), '/users/export?format=csv');
  if (!res.ok) {
    throw new ApiError(res.status, res.errorCode || 'EXPORT_ERROR', res.errorMessage || 'Failed to export users');
  }
  return typeof res.data === 'string' ? res.data : JSON.stringify(res.data, null, 2);
}

export async function fetchRolesFromBackend(): Promise<RbacRoleItem[]> {
  if (isStandaloneMode() || !getStoredToken()) {
    return readLocal<RbacRoleItem[]>(DEMO_ROLES_KEY, DEFAULT_DEMO_ROLES);
  }
  const res = await rawRequest<RbacRoleItem[] | { roles?: RbacRoleItem[] }>(getApiBaseUrl(), '/roles');
  if (!res.ok) return [];
  if (Array.isArray(res.data)) return res.data;
  if (Array.isArray((res.data as { roles?: RbacRoleItem[] })?.roles)) {
    return (res.data as { roles: RbacRoleItem[] }).roles;
  }
  return [];
}

export async function fetchPermissionsFromBackend(): Promise<RbacPermissionItem[]> {
  if (isStandaloneMode() || !getStoredToken()) {
    return DEFAULT_DEMO_PERMISSIONS;
  }
  const res = await rawRequest<unknown>(getApiBaseUrl(), '/permissions');
  if (!res.ok) return [];
  const rawList = Array.isArray(res.data)
    ? res.data
    : Array.isArray((res.data as Record<string, any>)?.permissions)
      ? (res.data as Record<string, any>).permissions
      : [];
  return (rawList as unknown[]).map((item, idx) => {
    if (typeof item === 'string') {
      return { id: `perm-${idx}`, code: item, name: item };
    }
    const obj = (item || {}) as Record<string, any>;
    const code = String(obj.code || obj.id || `perm_${idx}`);
    return {
      id: String(obj.id || code),
      code,
      name: String(obj.name || obj.label || code),
      category: obj.category ? String(obj.category) : undefined,
      description: obj.description ? String(obj.description) : null,
    };
  });
}

export async function createRoleInBackend(payload: {
  name: string;
  description?: string;
  permissionCodes: string[];
}): Promise<RbacRoleItem> {
  if (isStandaloneMode() || !getStoredToken()) {
    const existing = readLocal<RbacRoleItem[]>(DEMO_ROLES_KEY, DEFAULT_DEMO_ROLES);
    const created: RbacRoleItem = {
      id: `role-${Date.now()}`,
      name: payload.name.trim(),
      description: payload.description?.trim() || '',
      isSystem: false,
      permissionCodes: payload.permissionCodes,
    };
    writeLocal(DEMO_ROLES_KEY, [created, ...existing]);
    return created;
  }
  return strictRequest<RbacRoleItem>(getApiBaseUrl(), '/roles', {
    method: 'POST',
    body: JSON.stringify({
      name: payload.name.trim(),
      description: payload.description?.trim() || undefined,
      permissionCodes: payload.permissionCodes,
    }),
  });
}

export async function updateRoleInBackend(
  roleId: string,
  payload: { name?: string; description?: string; permissionCodes?: string[] }
): Promise<RbacRoleItem> {
  if (isStandaloneMode() || !getStoredToken()) {
    const existing = readLocal<RbacRoleItem[]>(DEMO_ROLES_KEY, DEFAULT_DEMO_ROLES);
    let updated: RbacRoleItem | null = null;
    const next = existing.map((r) => {
      if (r.id !== roleId) return r;
      updated = { ...r, ...payload };
      return updated;
    });
    writeLocal(DEMO_ROLES_KEY, next);
    if (!updated) throw new ApiError(404, 'NOT_FOUND', 'Role not found');
    return updated;
  }
  return strictRequest<RbacRoleItem>(getApiBaseUrl(), `/roles/${roleId}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  });
}

export async function deleteRoleInBackend(roleId: string): Promise<void> {
  if (isStandaloneMode() || !getStoredToken()) {
    const existing = readLocal<RbacRoleItem[]>(DEMO_ROLES_KEY, DEFAULT_DEMO_ROLES);
    writeLocal(
      DEMO_ROLES_KEY,
      existing.filter((r) => r.id !== roleId)
    );
    return;
  }
  await strictRequest(getApiBaseUrl(), `/roles/${roleId}`, { method: 'DELETE' });
}

export async function cloneRoleInBackend(
  roleId: string,
  payload: { name: string; description?: string }
): Promise<RbacRoleItem> {
  if (isStandaloneMode() || !getStoredToken()) {
    const existing = readLocal<RbacRoleItem[]>(DEMO_ROLES_KEY, DEFAULT_DEMO_ROLES);
    const orig = existing.find((r) => r.id === roleId);
    if (!orig) throw new ApiError(404, 'NOT_FOUND', 'Role not found');
    const cloned: RbacRoleItem = {
      ...orig,
      id: `role-${Date.now()}`,
      name: payload.name.trim(),
      description: payload.description?.trim() || orig.description,
      isSystem: false,
    };
    writeLocal(DEMO_ROLES_KEY, [cloned, ...existing]);
    return cloned;
  }
  return strictRequest<RbacRoleItem>(getApiBaseUrl(), `/roles/${roleId}/clone`, {
    method: 'POST',
    body: JSON.stringify({
      name: payload.name.trim(),
      description: payload.description?.trim() || undefined,
    }),
  });
}

export async function fetchUserScopeOptionsFromBackend(): Promise<UserScopeOptions> {
  if (isStandaloneMode() || !getStoredToken()) {
    return {
      companies: [{ id: 'comp-1', name: 'SochIoT HQ' }],
      tenants: [{ id: 'ten-1', name: 'Primary Organization', companyId: 'comp-1' }],
      sites: [{ id: 1, name: 'Primary Site', tenantId: 'ten-1' }],
    };
  }
  const bmsBase = getApiBaseUrl();
  const [compRes, tenRes, siteRes] = await Promise.all([
    rawRequest<Array<Record<string, any>>>(bmsBase, '/companies'),
    rawRequest<Array<Record<string, any>>>(bmsBase, '/tenants'),
    rawRequest<Array<Record<string, any>>>(bmsBase, '/sites'),
  ]);
  return {
    companies: compRes.ok && Array.isArray(compRes.data)
      ? compRes.data.map((c) => ({ id: String(c.id), name: String(c.name || c.id) }))
      : [],
    tenants: tenRes.ok && Array.isArray(tenRes.data)
      ? tenRes.data.map((t) => ({
          id: String(t.id),
          name: String(t.name || t.id),
          companyId: t.companyId ? String(t.companyId) : undefined,
        }))
      : [],
    sites: siteRes.ok && Array.isArray(siteRes.data)
      ? siteRes.data.map((s) => ({
          id: Number(s.id),
          name: String(s.name || `Site ${s.id}`),
          tenantId: s.tenantId ? String(s.tenantId) : undefined,
        }))
      : [],
  };
}
