import { ApiError, getApiBaseUrl } from '@/lib/api';
import { strictRequest } from '@/lib/liveBackendAdapter';
import type { IsmartLocationNode, IsmartLocationType } from '../ismartStore';

interface RawTreeNode {
  id: string | number;
  name: string;
  type: string;
  parentId?: string | null;
  assetType?: string;
  siteId?: number;
  address?: string | null;
  city?: string | null;
  children?: RawTreeNode[] | string;
}

async function bmsRequest<T = unknown>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  return strictRequest<T>(getApiBaseUrl(), path, options);
}

function mapAssetCategoryToEnum(cat?: string): string {
  switch ((cat || '').toLowerCase()) {
    case 'electrical':
      return 'PANEL';
    case 'hvac':
    case 'fire & safety':
    case 'it / bms':
      return 'EQUIPMENT';
    case 'water & utility':
      return 'PUMP_ROOM';
    default:
      return 'OTHER';
  }
}

function slugifyCode(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 32) || 'item';
}

function cleanTimezone(tz?: string): string {
  if (!tz) return 'Asia/Kolkata';
  return tz.split(' ')[0] || 'Asia/Kolkata';
}

function walkAncestors(locations: IsmartLocationNode[], startId: string | null): IsmartLocationNode[] {
  const byId = new Map(locations.map((l) => [l.id, l]));
  const chain: IsmartLocationNode[] = [];
  let cur = startId ? byId.get(startId) : undefined;
  const seen = new Set<string>();
  while (cur && !seen.has(cur.id)) {
    seen.add(cur.id);
    chain.unshift(cur);
    cur = cur.parentId ? byId.get(cur.parentId) : undefined;
  }
  return chain;
}

/**
 * Fetches unified 7-level Location hierarchy from bms-backend:
 * Company -> Tenant (Organization) -> Zone -> Area -> Site -> Asset -> Device
 */
export async function fetchLocationsFromBackend(): Promise<IsmartLocationNode[]> {
  const [treeData, sitesList, devicesList] = await Promise.all([
    bmsRequest<RawTreeNode[]>('/locations/tree?includeCompany=true'),
    bmsRequest<Array<Record<string, any>>>('/sites').catch(() => []),
    bmsRequest<Array<Record<string, any>>>('/devices').catch(() => []),
  ]);

  const siteById = new Map<string, Record<string, any>>();
  if (Array.isArray(sitesList)) {
    for (const s of sitesList) {
      siteById.set(String(s.id), s);
    }
  }

  const flatNodes: IsmartLocationNode[] = [];

  const visit = (node: RawTreeNode, resolvedParentId: string | null) => {
    const rawType = String(node.type || '').toUpperCase();
    const childrenArr = Array.isArray(node.children) ? node.children : [];

    let mappedType: IsmartLocationType = 'ASSET';
    if (rawType === 'COMPANY') mappedType = 'COMPANY';
    else if (rawType === 'TENANT' || rawType === 'ORGANIZATION') mappedType = 'ORGANIZATION';
    else if (rawType === 'ZONE') mappedType = 'ZONE';
    else if (rawType === 'AREA' || rawType === 'TENANT_AREA') mappedType = 'AREA';
    else if (rawType === 'SITE' || rawType === 'SITE_BUILDING') mappedType = 'SITE_BUILDING';
    else if (rawType === 'DEVICE') mappedType = 'DEVICE';

    const idStr = String(node.id);
    const siteMeta = mappedType === 'SITE_BUILDING' ? siteById.get(idStr) : undefined;

    flatNodes.push({
      id: idStr,
      name: String(node.name || 'Unnamed'),
      type: mappedType,
      parentId: resolvedParentId,
      code:
        mappedType === 'SITE_BUILDING'
          ? `SITE-${idStr}`
          : `${mappedType.slice(0, 4)}-${idStr.slice(-4).toUpperCase()}`,
      addressLine1: siteMeta?.address ?? node.address ?? undefined,
      city: siteMeta?.city ?? node.city ?? undefined,
      state: siteMeta?.state ?? undefined,
      zipCode: siteMeta?.pincode ?? undefined,
      latitude: typeof siteMeta?.latitude === 'number' ? siteMeta.latitude : undefined,
      longitude: typeof siteMeta?.longitude === 'number' ? siteMeta.longitude : undefined,
      timeZone: siteMeta?.timezone ?? undefined,
      assetCategory: node.assetType ?? undefined,
      inUse: childrenArr.length > 0,
    });

    for (const child of childrenArr) {
      visit(child, idStr);
    }
  };

  if (Array.isArray(treeData)) {
    for (const root of treeData) {
      visit(root, null);
    }
  }

  // Attach Device leaves under their Asset or Site
  if (Array.isArray(devicesList)) {
    const existingIds = new Set(flatNodes.map((n) => n.id));
    for (const dev of devicesList) {
      const devId = String(dev.id);
      if (existingIds.has(devId)) continue;
      const parentId = dev.assetId
        ? String(dev.assetId)
        : dev.siteId
          ? String(dev.siteId)
          : null;
      if (!parentId) continue;

      flatNodes.push({
        id: devId,
        name: String(dev.name || `Device ${devId}`),
        type: 'DEVICE',
        parentId,
        code: `DEV-${devId.slice(-4).toUpperCase()}`,
        templateName: dev.templateName ?? undefined,
        serialOrMac: dev.serialNumber ?? undefined,
        protocol: dev.category ?? undefined,
        deviceStatus: dev.isActive === false ? 'OFFLINE' : 'ONLINE',
        inUse: false,
      });
    }
  }

  return flatNodes;
}

/**
 * Creates a node at the corresponding bms-backend endpoint based on hierarchy type.
 */
export async function createLocationInBackend(
  payload: Omit<IsmartLocationNode, 'id'>,
  locations: IsmartLocationNode[]
): Promise<string> {
  const ancestors = walkAncestors(locations, payload.parentId);
  const findAncestor = (t: IsmartLocationType) => ancestors.find((a) => a.type === t);

  switch (payload.type) {
    case 'COMPANY': {
      const created = await bmsRequest<{ id: string }>('/companies', {
        method: 'POST',
        body: JSON.stringify({
          name: payload.name,
          code: payload.code || undefined,
          address: payload.addressLine1 || undefined,
          status: 'ACTIVE',
        }),
      });
      return String(created.id);
    }

    case 'ORGANIZATION': {
      const company = findAncestor('COMPANY');
      if (!company) {
        throw new ApiError(400, 'MISSING_PARENT', 'Select a parent Company before creating an Organization.');
      }
      const created = await bmsRequest<{ id: string }>('/tenants', {
        method: 'POST',
        body: JSON.stringify({
          companyId: company.id,
          name: payload.name,
          email: `${slugifyCode(payload.name)}@sochiot.local`,
          address: payload.addressLine1 || undefined,
        }),
      });
      return String(created.id);
    }

    case 'ZONE': {
      const org = findAncestor('ORGANIZATION');
      if (!org) {
        throw new ApiError(400, 'MISSING_PARENT', 'Select a parent Organization before creating a Zone.');
      }
      const created = await bmsRequest<{ id: string }>(`/tenants/${org.id}/zones`, {
        method: 'POST',
        body: JSON.stringify({
          tenantId: org.id,
          name: payload.name,
          region: payload.state || undefined,
          country: payload.country || 'India',
          timezone: cleanTimezone(payload.timeZone),
        }),
      });
      return String(created.id);
    }

    case 'AREA': {
      const org = findAncestor('ORGANIZATION');
      const zone = findAncestor('ZONE');
      if (!org || !zone) {
        throw new ApiError(400, 'MISSING_PARENT', 'Select a parent Zone before creating an Area.');
      }
      const created = await bmsRequest<{ id: string }>(
        `/tenants/${org.id}/zones/${zone.id}/areas`,
        {
          method: 'POST',
          body: JSON.stringify({
            tenantId: org.id,
            zoneId: zone.id,
            name: payload.name,
            description: payload.addressLine1 || undefined,
          }),
        }
      );
      return String(created.id);
    }

    case 'SITE_BUILDING': {
      const org = findAncestor('ORGANIZATION');
      const zone = findAncestor('ZONE');
      const area = findAncestor('AREA');
      if (!org || !zone || !area) {
        throw new ApiError(400, 'MISSING_PARENT', 'Select a parent Area before creating a Site / Building.');
      }
      const created = await bmsRequest<{ id: number | string }>('/sites', {
        method: 'POST',
        body: JSON.stringify({
          name: payload.name,
          tenantId: org.id,
          zoneId: zone.id,
          areaId: area.id,
          address: payload.addressLine1 || undefined,
          city: payload.city || undefined,
          state: payload.state || undefined,
          pincode: payload.zipCode || undefined,
          latitude: typeof payload.latitude === 'number' ? payload.latitude : undefined,
          longitude: typeof payload.longitude === 'number' ? payload.longitude : undefined,
          timezone: cleanTimezone(payload.timeZone),
        }),
      });
      return String(created.id);
    }

    case 'ASSET': {
      const site = findAncestor('SITE_BUILDING');
      const parentAsset = findAncestor('ASSET');
      if (!site) {
        throw new ApiError(400, 'MISSING_PARENT', 'Select a parent Site / Building before creating an Asset.');
      }
      const created = await bmsRequest<{ id: string }>(`/sites/${site.id}/assets`, {
        method: 'POST',
        body: JSON.stringify({
          siteId: Number(site.id),
          name: payload.name,
          assetType: mapAssetCategoryToEnum(payload.assetCategory),
          parentId: parentAsset?.id || undefined,
        }),
      });
      return String(created.id);
    }

    case 'DEVICE': {
      const site = findAncestor('SITE_BUILDING');
      const asset = findAncestor('ASSET');
      if (!site) {
        throw new ApiError(400, 'MISSING_PARENT', 'Device must belong to a Site / Building.');
      }
      const created = await bmsRequest<{ id: string | number }>(
        `/sites/${site.id}/devices/from-template`,
        {
          method: 'POST',
          body: JSON.stringify({
            sochiotDeviceIds: [Math.floor(1000 + Math.random() * 90000)],
            name: payload.name,
            category: 'ENERGY_METER',
            assetId: asset?.id || undefined,
            serialNumber: payload.serialOrMac || undefined,
            templateName: payload.templateName || undefined,
            isActive: payload.deviceStatus !== 'OFFLINE',
          }),
        }
      );
      return String(created.id);
    }
  }
}

export async function updateLocationInBackend(
  id: string,
  patch: Partial<IsmartLocationNode>,
  locations: IsmartLocationNode[]
): Promise<void> {
  const existing = locations.find((l) => l.id === id);
  if (!existing) return;
  const ancestors = walkAncestors(locations, existing.parentId);
  const site = ancestors.find((a) => a.type === 'SITE_BUILDING');

  switch (existing.type) {
    case 'COMPANY':
      await bmsRequest(`/companies/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name: patch.name,
          code: patch.code,
          address: patch.addressLine1,
        }),
      });
      return;
    case 'ORGANIZATION':
      await bmsRequest(`/tenants/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name: patch.name,
          address: patch.addressLine1,
        }),
      });
      return;
    case 'ZONE':
      await bmsRequest(`/zones/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name: patch.name,
          region: patch.state,
          country: patch.country,
          timezone: patch.timeZone ? cleanTimezone(patch.timeZone) : undefined,
        }),
      });
      return;
    case 'AREA':
      await bmsRequest(`/areas/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name: patch.name,
          description: patch.addressLine1,
        }),
      });
      return;
    case 'SITE_BUILDING':
      await bmsRequest(`/sites/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name: patch.name,
          address: patch.addressLine1,
          city: patch.city,
          state: patch.state,
          pincode: patch.zipCode,
          latitude: patch.latitude,
          longitude: patch.longitude,
          timezone: patch.timeZone ? cleanTimezone(patch.timeZone) : undefined,
        }),
      });
      return;
    case 'ASSET':
      await bmsRequest(`/assets/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name: patch.name,
          assetType: patch.assetCategory ? mapAssetCategoryToEnum(patch.assetCategory) : undefined,
        }),
      });
      return;
    case 'DEVICE':
      if (!site) return;
      await bmsRequest(`/sites/${site.id}/devices/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name: patch.name,
          serialNumber: patch.serialOrMac,
          templateName: patch.templateName,
          isActive: patch.deviceStatus ? patch.deviceStatus !== 'OFFLINE' : undefined,
        }),
      });
      return;
  }
}

export async function deleteLocationInBackend(
  node: IsmartLocationNode,
  locations: IsmartLocationNode[]
): Promise<void> {
  const ancestors = walkAncestors(locations, node.parentId);
  const site = ancestors.find((a) => a.type === 'SITE_BUILDING');

  switch (node.type) {
    case 'COMPANY':
      await bmsRequest(`/companies/${node.id}`, { method: 'DELETE' });
      return;
    case 'ORGANIZATION':
      await bmsRequest(`/tenants/${node.id}`, { method: 'DELETE' });
      return;
    case 'ZONE':
      await bmsRequest(`/zones/${node.id}`, { method: 'DELETE' });
      return;
    case 'AREA':
      await bmsRequest(`/areas/${node.id}`, { method: 'DELETE' });
      return;
    case 'SITE_BUILDING':
      await bmsRequest(`/sites/${node.id}`, { method: 'DELETE' });
      return;
    case 'ASSET':
      await bmsRequest(`/assets/${node.id}`, { method: 'DELETE' });
      return;
    case 'DEVICE':
      if (site) {
        await bmsRequest(`/sites/${site.id}/devices/${node.id}`, { method: 'DELETE' });
      }
      return;
  }
}
