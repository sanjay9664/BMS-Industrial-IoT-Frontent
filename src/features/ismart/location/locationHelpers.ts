import type { IsmartLocationNode, IsmartLocationType } from '../ismartStore';

export const HIERARCHY_ORDER: IsmartLocationType[] = [
  'COMPANY',
  'ORGANIZATION',
  'ZONE',
  'AREA',
  'SITE_BUILDING',
  'ASSET',
  'DEVICE',
];

export interface HierarchyStats {
  organizationCount: number;
  zoneCount: number;
  areaCount: number;
  siteBuildingCount: number;
  assetCount: number;
  deviceCount: number;
  onlineDeviceCount: number;
  offlineDeviceCount: number;
}

export function getDescendantIds(locations: IsmartLocationNode[], rootId: string): Set<string> {
  const result = new Set<string>();
  const queue = [rootId];
  while (queue.length > 0) {
    const current = queue.shift()!;
    for (const loc of locations) {
      if (loc.parentId === current && !result.has(loc.id)) {
        result.add(loc.id);
        queue.push(loc.id);
      }
    }
  }
  return result;
}

export function getBreadcrumbPath(locations: IsmartLocationNode[], nodeId: string): IsmartLocationNode[] {
  const byId = new Map(locations.map((l) => [l.id, l]));
  const chain: IsmartLocationNode[] = [];
  let current = byId.get(nodeId);
  const visited = new Set<string>();
  while (current && !visited.has(current.id)) {
    visited.add(current.id);
    chain.unshift(current);
    current = current.parentId ? byId.get(current.parentId) : undefined;
  }
  return chain;
}

export function computeNodeStats(locations: IsmartLocationNode[], nodeId: string): HierarchyStats {
  const descIds = getDescendantIds(locations, nodeId);
  const descendants = locations.filter((l) => descIds.has(l.id));
  const devices = descendants.filter((d) => d.type === 'DEVICE');

  return {
    organizationCount: descendants.filter((d) => d.type === 'ORGANIZATION').length,
    zoneCount: descendants.filter((d) => d.type === 'ZONE').length,
    areaCount: descendants.filter((d) => d.type === 'AREA').length,
    siteBuildingCount: descendants.filter((d) => d.type === 'SITE_BUILDING').length,
    assetCount: descendants.filter((d) => d.type === 'ASSET').length,
    deviceCount: devices.length,
    onlineDeviceCount: devices.filter((d) => d.deviceStatus === 'ONLINE').length,
    offlineDeviceCount: devices.filter((d) => d.deviceStatus !== 'ONLINE').length,
  };
}

export function getNextChildType(parentType: IsmartLocationType | null): IsmartLocationType | null {
  if (!parentType) return 'COMPANY';
  switch (parentType) {
    case 'COMPANY':
      return 'ORGANIZATION';
    case 'ORGANIZATION':
      return 'ZONE';
    case 'ZONE':
      return 'AREA';
    case 'AREA':
      return 'SITE_BUILDING';
    case 'SITE_BUILDING':
      return 'ASSET';
    case 'ASSET':
      return 'DEVICE';
    case 'DEVICE':
      return null;
  }
}

export function formatLocationTypeLabel(type: IsmartLocationType): string {
  switch (type) {
    case 'COMPANY':
      return 'Company';
    case 'ORGANIZATION':
      return 'Organization';
    case 'ZONE':
      return 'Zone';
    case 'AREA':
      return 'Area';
    case 'SITE_BUILDING':
      return 'Site / Building';
    case 'ASSET':
      return 'Asset';
    case 'DEVICE':
      return 'Device';
  }
}
