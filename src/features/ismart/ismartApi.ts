import { getApiBaseUrl } from '@/lib/api';
import { strictRequest } from '@/lib/liveBackendAdapter';
import type {
  DeviceEntity,
  DeviceEntityModuleRow,
  DeviceTemplateItem,
  GatewayClaimItem,
  IsmartLocationNode,
  IsmartRule,
  ModuleGroupEntity,
  ModuleTemplateField,
  ModuleTemplateItem,
  ModuleTypeItem,
  NetworkTemplateField,
  NetworkTemplateItem,
  NetworkingGatewayEntity,
  TemplateDataType,
} from './ismartStore';
import { fetchLocationsFromBackend } from './location/ismartLocationApi';

const CONFIG_API_BASE = import.meta.env.VITE_CONFIG_API_URL || '/api/config/v1';
const EVENT_API_BASE = import.meta.env.VITE_EVENT_API_URL || '/api/events/v1';

export async function apiJsonRequest<T = unknown>(
  baseUrl: string,
  path: string,
  options: RequestInit = {}
): Promise<T> {
  return strictRequest<T>(baseUrl, path, options);
}

function slugifyCatalogKey(raw: string, fallback: string): string {
  const cleaned = raw
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, '')
    .slice(0, 62);
  return cleaned.length >= 2 ? cleaned : `${fallback}-${Date.now().toString(36)}`;
}

function toTemplateDataType(raw?: string): TemplateDataType {
  switch (String(raw || '').toUpperCase()) {
    case 'BOOLEAN':
    case 'BOOL':
      return 'Boolean';
    case 'INTEGER':
    case 'INT':
      return 'Integer';
    case 'FLOAT':
    case 'DOUBLE':
    case 'DECIMAL':
      return 'Decimal';
    default:
      return 'Text Short';
  }
}

function toProfileFieldDataType(dt: TemplateDataType): 'FLOAT' | 'INTEGER' | 'BOOLEAN' | 'STRING' {
  switch (dt) {
    case 'Boolean':
      return 'BOOLEAN';
    case 'Integer':
      return 'INTEGER';
    case 'Decimal':
      return 'FLOAT';
    default:
      return 'STRING';
  }
}

const VALID_DEVICE_CATEGORIES = new Set([
  'ENERGY_METER',
  'MAIN_ENERGY_METER',
  'SUB_ENERGY_METER',
  'SOLAR_SYSTEM',
  'INVERTER',
  'UPS',
  'UG_TANK',
  'AG_TANK',
  'PUMP',
  'VALVE',
  'GENERATOR',
  'LT_PANEL',
  'FIRE_PUMP',
  'HVAC_CHILLER',
  'HVAC_AHU',
  'HVAC_COOLING_TOWER',
  'VRV',
  'AQI_SENSOR',
  'BREAKER',
  'STP',
  'WTP',
  'LIFT',
  'LIGHTING',
  'FIRE_PANEL',
  'CONTROLLER',
  'SENSOR',
  'AC',
  'OTHER',
]);

const VALID_FUNCTIONAL_SYSTEMS = new Set([
  'WATER_SUPPLY',
  'SEWAGE',
  'WATER_TREATMENT',
  'DG_POWER',
  'ELECTRICAL',
  'FIRE_SAFETY',
  'HVAC',
  'LIGHTING_CONTROL',
  'LIFT_ELEVATOR',
  'AIR_QUALITY',
  'GENERIC',
]);

export function resolveSiteIdFromLocationPath(
  locationPath: string,
  locations: IsmartLocationNode[],
  fallbackSiteId = 1
): number {
  const parts = locationPath
    .split('>')
    .map((p) => p.trim())
    .filter(Boolean);
  for (let i = parts.length - 1; i >= 0; i--) {
    const matchedSite = locations.find(
      (l) => l.type === 'SITE_BUILDING' && l.name.toLowerCase() === parts[i].toLowerCase()
    );
    if (matchedSite && !Number.isNaN(Number(matchedSite.id))) {
      return Number(matchedSite.id);
    }
  }
  const anySite = locations.find((l) => l.type === 'SITE_BUILDING' && !Number.isNaN(Number(l.id)));
  return anySite ? Number(anySite.id) : fallbackSiteId;
}

/* ============================================================================
 * 2. Devices & Modules (Templates + Entities)
 * ============================================================================ */

export interface SyncedDevicesModulesData {
  locations: IsmartLocationNode[];
  networkTemplates: NetworkTemplateItem[];
  moduleTypes: ModuleTypeItem[];
  moduleTemplates: ModuleTemplateItem[];
  deviceTemplates: DeviceTemplateItem[];
  networkingGateways: NetworkingGatewayEntity[];
  gatewayClaims: GatewayClaimItem[];
  moduleGroups: ModuleGroupEntity[];
  deviceEntities: DeviceEntity[];
}

export async function fetchDevicesAndModulesFromBackend(): Promise<SyncedDevicesModulesData> {
  const bmsBase = getApiBaseUrl();

  const [
    locations,
    sitesRaw,
    hwRes,
    tagsRes,
    cfgDevTplRes,
    bmsDevTplRaw,
    profilesRaw,
    bmsDevicesRaw,
  ] = await Promise.all([
    fetchLocationsFromBackend().catch(() => [] as IsmartLocationNode[]),
    apiJsonRequest<Array<Record<string, any>>>(bmsBase, '/sites').catch(() => []),
    apiJsonRequest<{ items?: Array<Record<string, any>> }>(
      CONFIG_API_BASE,
      '/catalog/hardware-models?includeRetired=false'
    ).catch(() => ({ items: [] })),
    apiJsonRequest<{ items?: Array<Record<string, any>> }>(
      CONFIG_API_BASE,
      '/catalog/tags?includeRetired=false'
    ).catch(() => ({ items: [] })),
    apiJsonRequest<{ items?: Array<Record<string, any>> }>(
      CONFIG_API_BASE,
      '/catalog/device-templates?includeRetired=false'
    ).catch(() => ({ items: [] })),
    apiJsonRequest<Array<Record<string, any>>>(bmsBase, '/device-templates').catch(() => []),
    apiJsonRequest<Array<Record<string, any>>>(bmsBase, '/profiles').catch(() => []),
    apiJsonRequest<Array<Record<string, any>>>(bmsBase, '/devices').catch(() => []),
  ]);

  const sites = Array.isArray(sitesRaw) ? sitesRaw : [];
  const targetSites = sites.length > 0 ? sites : [{ id: 1, name: 'Primary Site' }];

  const siteScopedLists = await Promise.all(
    targetSites.map(async (site) => {
      const sId = Number(site.id);
      const siteLocPath =
        locations.find((l) => l.type === 'SITE_BUILDING' && l.id === String(sId))?.name ||
        String(site.name || `Site ${sId}`);

      const [gwRes, claimsRes, mgRes] = await Promise.all([
        apiJsonRequest<{ items?: Array<Record<string, any>> }>(
          CONFIG_API_BASE,
          `/sites/${sId}/gateways`
        ).catch(() => ({ items: [] })),
        apiJsonRequest<{ items?: Array<Record<string, any>> }>(
          CONFIG_API_BASE,
          `/sites/${sId}/gateway-claims`
        ).catch(() => ({ items: [] })),
        apiJsonRequest<{ items?: Array<Record<string, any>> }>(
          CONFIG_API_BASE,
          `/sites/${sId}/module-groups`
        ).catch(() => ({ items: [] })),
      ]);

      const gws = Array.isArray(gwRes?.items) ? gwRes.items : [];
      const gwDevicesEntries = await Promise.all(
        gws.map(async (g) => {
          const devRes = await apiJsonRequest<{ items?: Array<Record<string, any>> }>(
            CONFIG_API_BASE,
            `/sites/${sId}/gateways/${g.id || g.gatewayUuid}/devices`
          ).catch(() => ({ items: [] }));
          return {
            gatewayId: String(g.id || g.gatewayUuid),
            draftVersion: Number(g.draftVersion ?? 1),
            items: Array.isArray(devRes?.items) ? devRes.items : [],
          };
        })
      );

      return { sId, siteLocPath, gwRes, claimsRes, mgRes, gwDevicesEntries };
    })
  );

  // 1. Network Templates <- Config Engine Hardware Models + Revisions
  const hwItems = (Array.isArray(hwRes?.items) ? hwRes.items : []).filter((h) => !h.retiredAt);
  const hwRevEntries = await Promise.all(
    hwItems.map(async (h) => {
      const revRes = await apiJsonRequest<{ items?: Array<Record<string, any>> }>(
        CONFIG_API_BASE,
        `/catalog/hardware-models/${h.id || h.key}/revisions`
      ).catch(() => ({ items: [] }));
      return Array.isArray(revRes?.items) ? revRes.items : [];
    })
  );

  const networkTemplates: NetworkTemplateItem[] = hwItems.map((h, idx) => {
    const directFields = Array.isArray(h.fields) ? (h.fields as NetworkTemplateField[]) : [];
    let derivedFields: NetworkTemplateField[] = directFields;

    if (derivedFields.length === 0) {
      const revs = hwRevEntries[idx] || [];
      const latestRev = revs[0];
      const def = (latestRev?.definition || {}) as Record<string, any>;
      const built: NetworkTemplateField[] = [];
      if (def.boardCode) {
        built.push({
          id: `${h.id}-board`,
          fieldName: 'board_code',
          displayName: 'Board Code',
          fieldType: 'Read',
          dataType: 'Text Short',
          supportedValues: String(def.boardCode),
        });
      }
      if (def.mcu) {
        built.push({
          id: `${h.id}-mcu`,
          fieldName: 'mcu',
          displayName: 'MCU',
          fieldType: 'Read',
          dataType: 'Text Short',
          supportedValues: String(def.mcu),
        });
      }
      if (def.pcbRevision) {
        built.push({
          id: `${h.id}-pcb`,
          fieldName: 'pcb_revision',
          displayName: 'PCB Revision',
          fieldType: 'Read',
          dataType: 'Text Short',
          supportedValues: String(def.pcbRevision),
        });
      }
      if (Array.isArray(def.ports)) {
        for (const p of def.ports) {
          built.push({
            id: `${h.id}-port-${p.portKey}`,
            fieldName: String(p.portKey || 'port'),
            displayName: `${String(p.uart || 'UART')} (${String(p.kind || 'rs485')})`,
            fieldType: 'Write',
            dataType: 'Integer',
            supportedValues: Array.isArray(p.allowedBaudRates) ? p.allowedBaudRates.join('|') : '',
          });
        }
      }
      if (Array.isArray(def.requiredCapabilities) && def.requiredCapabilities.length > 0) {
        built.push({
          id: `${h.id}-caps`,
          fieldName: 'capabilities',
          displayName: 'Required Capabilities',
          fieldType: 'Read',
          dataType: 'Text Long',
          supportedValues: def.requiredCapabilities.join('|'),
        });
      }
      derivedFields = built;
    }

    return {
      id: String(h.id || h.key),
      name: String(h.name || h.key),
      nodeType: String(h.nodeType || 'Cluster'),
      lastUpdated: h.updatedAt ? new Date(String(h.updatedAt)).toLocaleString() : new Date().toLocaleString(),
      fields: derivedFields,
    };
  });

  // 2. Module Types <- Config Engine Tags ONLY (no built-in BMS system enums)
  const tagItems = Array.isArray(tagsRes?.items) ? tagsRes.items : [];
  const moduleTypes: ModuleTypeItem[] = tagItems
    .filter((t) => !t.retiredAt)
    .map((t, idx) => ({
      id: String(t.id || t.key),
      displayName: String(t.name || t.key),
      name: String(t.key || t.name),
      identifier: String(idx + 1),
      description: String(t.description || `Catalog tag (${t.key})`),
    }));

  // 3. Module Templates <- BMS Device Profiles (/api/v1/profiles)
  const profiles = Array.isArray(profilesRaw) ? profilesRaw : [];
  const moduleTemplates: ModuleTemplateItem[] = profiles.map((p) => {
    const mappings = (p.fieldMappings || {}) as Record<string, Record<string, any>>;
    const settingFields: ModuleTemplateField[] = [];
    const eventFields: ModuleTemplateField[] = [];

    Object.entries(mappings).forEach(([fieldName, cfg], idx) => {
      const item: ModuleTemplateField = {
        id: `${p.id}-f-${idx}`,
        fieldName,
        displayName: String(cfg?.displayName || fieldName),
        dataType: toTemplateDataType(cfg?.dataType),
        unit: cfg?.unit ? String(cfg.unit) : '',
        defaultValue: '',
        useAsCommand: Boolean(cfg?.isCommand),
      };
      if (cfg?.isCommand) {
        settingFields.push(item);
      } else {
        eventFields.push(item);
      }
    });

    return {
      id: String(p.id),
      name: String(p.name || 'Device Profile'),
      moduleType: String(p.functionalSystem || 'GENERIC'),
      moduleSubType: String(p.category || 'OTHER'),
      lastUpdated: p.updatedAt ? new Date(String(p.updatedAt)).toLocaleString() : new Date().toLocaleString(),
      settingFields,
      eventFields,
    };
  });

  // 4. Device Templates <- Config Engine + BMS Device Templates
  const cfgTemplates = Array.isArray(cfgDevTplRes?.items) ? cfgDevTplRes.items : [];
  const bmsTemplates = Array.isArray(bmsDevTplRaw) ? bmsDevTplRaw : [];
  const deviceTemplates: DeviceTemplateItem[] = [
    ...cfgTemplates
      .filter((t) => !t.retiredAt)
      .map((t) => ({
        id: String(t.id || t.key),
        name: String(t.name || t.key),
        description: String(t.description || `Config template (${t.key})`),
        inUseEntities: 0,
        lastUpdated: t.updatedAt ? new Date(String(t.updatedAt)).toLocaleString() : new Date().toLocaleString(),
        modules: Array.isArray(t.modules) ? t.modules : [],
      })),
    ...bmsTemplates
      .filter((bt) => !cfgTemplates.some((ct) => ct.name === bt.name))
      .map((bt) => ({
        id: String(bt.id || bt.name),
        name: String(bt.name || 'Template'),
        description: String(bt.description || bt.category || ''),
        inUseEntities: Number(bt._count?.devices ?? 0),
        lastUpdated: bt.updatedAt ? new Date(String(bt.updatedAt)).toLocaleString() : new Date().toLocaleString(),
        modules: Array.isArray(bt.modules) ? bt.modules : [],
      })),
  ];

  // 5. Networking Gateways <- Config Engine Site Gateways + Pending Claims
  const networkingGateways: NetworkingGatewayEntity[] = [];
  const gatewayClaims: GatewayClaimItem[] = [];
  const moduleGroups: ModuleGroupEntity[] = [];
  const configDeviceByKey = new Map<
    string,
    { configGatewayId: string; configDeviceId: string; configDraftVersion: number }
  >();

  for (const sc of siteScopedLists) {
    const gws = Array.isArray(sc.gwRes?.items) ? sc.gwRes.items : [];
    for (const entry of sc.gwDevicesEntries || []) {
      for (const cd of entry.items) {
        const ref = {
          configGatewayId: entry.gatewayId,
          configDeviceId: String(cd.id),
          configDraftVersion: entry.draftVersion,
        };
        if (cd.deviceKey) configDeviceByKey.set(String(cd.deviceKey).toLowerCase(), ref);
        if (cd.serialNumber) configDeviceByKey.set(String(cd.serialNumber).toLowerCase(), ref);
        if (cd.name) configDeviceByKey.set(String(cd.name).toLowerCase(), ref);
        if (cd.bmsDeviceId) configDeviceByKey.set(String(cd.bmsDeviceId), ref);
      }
    }

    for (const g of gws) {
      const gwStatus = String(g.status || g.connectivityState || 'PROVISIONING').toUpperCase();
      const isSuspended = gwStatus === 'SUSPENDED';
      const isOnline =
        !isSuspended &&
        (gwStatus === 'ONLINE' || String(g.connectivityState || '').toUpperCase() === 'ONLINE');

      networkingGateways.push({
        id: String(g.id || g.gatewayUuid),
        siteId: sc.sId,
        name: String(g.name || g.hardwareId || g.id),
        hardwareId: String(g.hardwareId || g.id),
        hardwareMode: isOnline ? 'Online' : 'Offline',
        locationPath: sc.siteLocPath,
        hardwareType: isSuspended
          ? 'Cluster (Suspended)'
          : String(g.hardwareType || 'Cluster'),
        connectionType: 'Have Device Nodes',
        templateName: String(g.hardwareRevisionId || g.modelCode || '--'),
        numberOfNodes: Number(g.deviceCount ?? 0),
        icon: 'AccessPoint',
        mobilityType: 'Static',
        networkFields: [],
        lastUpdated: g.updatedAt ? new Date(String(g.updatedAt)).toLocaleString() : new Date().toLocaleString(),
        isPendingClaim: false,
        gatewayStatus: gwStatus,
        draftVersion: typeof g.draftVersion === 'number' ? g.draftVersion : Number(g.draftVersion ?? 1),
        hardwareRevisionId: g.hardwareRevisionId ? String(g.hardwareRevisionId) : undefined,
      });
    }

    const claims = Array.isArray(sc.claimsRes?.items) ? sc.claimsRes.items : [];
    for (const cl of claims) {
      const claimStatus = String(cl.status || 'PENDING').toUpperCase();
      gatewayClaims.push({
        id: String(cl.id),
        siteId: sc.sId,
        locationPath: sc.siteLocPath,
        hardwareId: String(cl.hardwareIdentity || cl.hardwareId || cl.id),
        hardwareSerial: cl.hardwareSerial ? String(cl.hardwareSerial) : undefined,
        claimStatus,
        expiresAt: cl.expiresAt ? String(cl.expiresAt) : undefined,
        createdAt: cl.createdAt ? String(cl.createdAt) : undefined,
        hardwareRevisionId: cl.hardwareRevisionId ? String(cl.hardwareRevisionId) : undefined,
      });

      if (claimStatus !== 'PENDING') continue;
      networkingGateways.push({
        id: String(cl.id),
        siteId: sc.sId,
        name: String(cl.name || cl.hardwareIdentity || cl.id),
        hardwareId: String(cl.hardwareIdentity || cl.id),
        hardwareMode: 'Offline',
        locationPath: sc.siteLocPath,
        hardwareType: 'Cluster (Pending Claim)',
        connectionType: 'Have Device Nodes',
        templateName: '--',
        numberOfNodes: 0,
        icon: 'AccessPoint',
        mobilityType: 'Static',
        networkFields: [],
        lastUpdated: cl.createdAt ? new Date(String(cl.createdAt)).toLocaleString() : new Date().toLocaleString(),
        isPendingClaim: true,
        claimId: String(cl.id),
        claimStatus,
        claimExpiresAt: cl.expiresAt ? String(cl.expiresAt) : undefined,
        gatewayStatus: 'PENDING_CLAIM',
      });
    }

    const mgs = Array.isArray(sc.mgRes?.items) ? sc.mgRes.items : [];
    for (const mg of mgs) {
      moduleGroups.push({
        id: String(mg.id || mg.key),
        siteId: sc.sId,
        name: String(mg.name || mg.key),
        locationPath: sc.siteLocPath,
        moduleType: String(mg.groupType || 'general'),
        lastUpdated: mg.updatedAt ? new Date(String(mg.updatedAt)).toLocaleString() : new Date().toLocaleString(),
      });
    }
  }

  // 6. Device Entities <- BMS Devices (/api/v1/devices)
  const bmsDevices = Array.isArray(bmsDevicesRaw) ? bmsDevicesRaw : [];
  const deviceEntities: DeviceEntity[] = bmsDevices.map((d) => {
    const serialKey = String(d.serialNumber || d.bmsDeviceId || d.id || '').toLowerCase();
    const nameKey = String(d.name || '').toLowerCase();
    const cfgMatch =
      configDeviceByKey.get(String(d.id)) ||
      configDeviceByKey.get(serialKey) ||
      configDeviceByKey.get(nameKey);

    return {
      id: String(d.id),
      siteId: d.siteId ? Number(d.siteId) : 1,
      name: String(d.name || `Device ${d.id}`),
      hardwareId: String(d.serialNumber || d.bmsDeviceId || d.id),
      hardwareMode: d.isActive === false ? 'Offline' : 'Online',
      locationPath: String(d.building?.name || d.area?.name || d.asset?.name || `Site ${d.siteId || 1}`),
      parentNode: String(d.energyGroup?.name || `Site ${d.siteId || 1}`),
      connectionType: 'Through Network Hardware',
      templateName: String(d.profile?.name || d.templateName || d.category || '--'),
      icon: 'Device',
      mobilityType: 'Static',
      modules: Array.isArray(d.settings)
        ? d.settings.map((s: Record<string, any>, idx: number) => ({
            moduleName: String(s.displayName || s.moduleName || s.sochiotFieldName || s.fieldName || `Setting ${idx + 1}`),
            moduleNumber: String(s.moduleId ?? idx + 1),
            moduleType: String(d.profile?.functionalSystem || 'general'),
            moduleSubType: String(s.dataType || d.category || 'FLOAT'),
            settingId: s.id ? Number(s.id) : undefined,
            moduleId: s.moduleId ? Number(s.moduleId) : idx + 1,
            sochiotFieldName: s.sochiotFieldName
              ? String(s.sochiotFieldName)
              : s.fieldName
                ? String(s.fieldName)
                : undefined,
            displayName: s.displayName ? String(s.displayName) : undefined,
            dataType: s.dataType ? String(s.dataType) : 'FLOAT',
            unit: s.unit ? String(s.unit) : undefined,
            moduleKey: s.moduleName ? String(s.moduleName) : undefined,
          }))
        : [],
      lastUpdated: d.updatedAt ? new Date(String(d.updatedAt)).toLocaleString() : new Date().toLocaleString(),
      configGatewayId: cfgMatch?.configGatewayId,
      configDeviceId: cfgMatch?.configDeviceId,
      configDraftVersion: cfgMatch?.configDraftVersion,
    };
  });

  return {
    locations,
    networkTemplates,
    moduleTypes,
    moduleTemplates,
    deviceTemplates,
    networkingGateways,
    gatewayClaims,
    moduleGroups,
    deviceEntities,
  };
}

export async function createNetworkTemplateInBackend(payload: {
  name: string;
  nodeType?: string;
  fields?: NetworkTemplateField[];
}): Promise<Record<string, any>> {
  return apiJsonRequest<Record<string, any>>(CONFIG_API_BASE, '/catalog/hardware-models', {
    method: 'POST',
    body: JSON.stringify({
      key: slugifyCatalogKey(payload.name, 'hw'),
      name: payload.name.trim(),
    }),
  });
}

export async function retireNetworkTemplateInBackend(id: string) {
  return apiJsonRequest(CONFIG_API_BASE, `/catalog/hardware-models/${id}/retire`, {
    method: 'POST',
    body: JSON.stringify({ reason: 'Retired from UI' }),
  });
}

export async function createModuleTypeInBackend(payload: {
  displayName: string;
  name: string;
  identifier?: string;
  description?: string;
}): Promise<Record<string, any>> {
  return apiJsonRequest<Record<string, any>>(CONFIG_API_BASE, '/catalog/tags', {
    method: 'POST',
    body: JSON.stringify({
      key: slugifyCatalogKey(payload.name || payload.displayName, 'tag'),
      name: payload.displayName.trim() || payload.name.trim(),
    }),
  });
}

export async function retireModuleTypeInBackend(id: string) {
  return apiJsonRequest(CONFIG_API_BASE, `/catalog/tags/${id}/retire`, {
    method: 'POST',
    body: JSON.stringify({ reason: 'Retired from UI' }),
  });
}

export async function createModuleTemplateInBackend(payload: Omit<ModuleTemplateItem, 'id' | 'lastUpdated'>) {
  const bmsBase = getApiBaseUrl();
  const fieldMappings: Record<string, Record<string, unknown>> = {};
  const allFields = [
    ...payload.settingFields.map((f) => ({ ...f, isCommand: true })),
    ...payload.eventFields.map((f) => ({ ...f, isCommand: false })),
  ];
  allFields.forEach((f, idx) => {
    const key = f.fieldName.trim() || slugifyCatalogKey(f.displayName, 'field');
    fieldMappings[key] = {
      displayName: f.displayName.trim() || key,
      unit: f.unit || '',
      dataType: toProfileFieldDataType(f.dataType),
      isCommand: f.isCommand,
      graphable: !f.isCommand,
      displayOrder: idx + 1,
      enumValues: [],
    };
  });

  if (Object.keys(fieldMappings).length === 0) {
    fieldMappings['status'] = {
      displayName: 'Status',
      unit: '',
      dataType: 'STRING',
      isCommand: false,
      graphable: false,
      displayOrder: 1,
      enumValues: [],
    };
  }

  const catUpper = payload.moduleSubType.toUpperCase().replace(/[^A-Z0-9_]+/g, '_');
  const sysUpper = payload.moduleType.toUpperCase().replace(/[^A-Z0-9_]+/g, '_');

  return apiJsonRequest(bmsBase, '/profiles', {
    method: 'POST',
    body: JSON.stringify({
      name: payload.name,
      category: VALID_DEVICE_CATEGORIES.has(catUpper) ? catUpper : 'OTHER',
      functionalSystem: VALID_FUNCTIONAL_SYSTEMS.has(sysUpper) ? sysUpper : 'GENERIC',
      description: payload.moduleSubType,
      fieldMappings,
      isActive: true,
    }),
  });
}

export async function deleteModuleTemplateInBackend(id: string) {
  return apiJsonRequest(getApiBaseUrl(), `/profiles/${id}`, { method: 'DELETE' });
}

export async function createDeviceTemplateInBackend(payload: { name: string }) {
  return apiJsonRequest(CONFIG_API_BASE, '/catalog/device-templates', {
    method: 'POST',
    body: JSON.stringify({
      key: slugifyCatalogKey(payload.name, 'tpl'),
      name: payload.name.trim(),
    }),
  });
}

export async function retireDeviceTemplateInBackend(id: string) {
  return apiJsonRequest(CONFIG_API_BASE, `/catalog/device-templates/${id}/retire`, {
    method: 'POST',
    body: JSON.stringify({ reason: 'Retired from UI' }),
  });
}

export async function createNetworkingGatewayInBackend(
  payload: { name: string; locationPath: string; hardwareId?: string },
  locations: IsmartLocationNode[]
) {
  const siteId = resolveSiteIdFromLocationPath(payload.locationPath, locations);
  const hwId = payload.hardwareId?.trim() || `gw-${Date.now().toString(16)}`;
  return apiJsonRequest(CONFIG_API_BASE, `/sites/${siteId}/gateway-claims`, {
    method: 'POST',
    body: JSON.stringify({
      hardwareIdentity: hwId,
      name: payload.name.trim(),
      expiresInSeconds: 3600,
    }),
  });
}

export async function createModuleGroupInBackend(
  payload: { name: string; locationPath: string; moduleType: string },
  locations: IsmartLocationNode[]
) {
  const siteId = resolveSiteIdFromLocationPath(payload.locationPath, locations);
  return apiJsonRequest(CONFIG_API_BASE, `/sites/${siteId}/module-groups`, {
    method: 'POST',
    body: JSON.stringify({
      key: slugifyCatalogKey(payload.name, 'mg'),
      name: payload.name.trim(),
      groupType: payload.moduleType || 'general',
    }),
  });
}

export async function deleteModuleGroupInBackend(mg: ModuleGroupEntity, locations: IsmartLocationNode[]) {
  const siteId = mg.siteId || resolveSiteIdFromLocationPath(mg.locationPath, locations);
  return apiJsonRequest(CONFIG_API_BASE, `/sites/${siteId}/module-groups/${mg.id}`, {
    method: 'DELETE',
  });
}

export async function createDeviceEntityInBackend(
  payload: {
    name: string;
    locationPath: string;
    templateName: string;
    hardwareId?: string;
    modules?: DeviceEntityModuleRow[];
  },
  locations: IsmartLocationNode[]
) {
  const siteId = resolveSiteIdFromLocationPath(payload.locationPath, locations);
  const templateSettings = (payload.modules || []).map((m, idx) => {
    const rawType = String(m.dataType || m.moduleSubType || 'FLOAT').toUpperCase();
    const dataType = VALID_BMS_SETTING_DATA_TYPES.has(rawType) ? rawType : 'FLOAT';
    return {
      moduleId: Math.max(1, Math.trunc(Number(m.moduleId ?? m.moduleNumber) || idx + 1)),
      sochiotFieldName:
        m.sochiotFieldName?.trim() || slugifyCatalogKey(m.moduleName, `field_${idx + 1}`),
      displayName: m.displayName?.trim() || m.moduleName?.trim() || `Setting ${idx + 1}`,
      moduleName: m.moduleName?.trim() || `Module ${idx + 1}`,
      dataType,
      ...(m.unit?.trim() ? { unit: m.unit.trim() } : {}),
    };
  });

  return apiJsonRequest(getApiBaseUrl(), `/sites/${siteId}/devices/from-template`, {
    method: 'POST',
    body: JSON.stringify({
      sochiotDeviceIds: [Math.floor(1000 + Math.random() * 90000)],
      name: payload.name.trim(),
      category: 'ENERGY_METER',
      templateName: payload.templateName || undefined,
      serialNumber: payload.hardwareId || undefined,
      template_settings: templateSettings,
      isActive: true,
    }),
  });
}

export async function updateDeviceEntityInBackend(
  dev: DeviceEntity,
  patch: Partial<DeviceEntity>,
  locations: IsmartLocationNode[]
) {
  const siteId = dev.siteId || resolveSiteIdFromLocationPath(dev.locationPath, locations);
  return apiJsonRequest(getApiBaseUrl(), `/sites/${siteId}/devices/${dev.id}`, {
    method: 'PATCH',
    body: JSON.stringify({
      name: patch.name,
      serialNumber: patch.hardwareId,
      isActive: patch.hardwareMode ? patch.hardwareMode === 'Online' : undefined,
    }),
  });
}

export async function deleteDeviceEntityInBackend(dev: DeviceEntity, locations: IsmartLocationNode[]) {
  const siteId = dev.siteId || resolveSiteIdFromLocationPath(dev.locationPath, locations);
  return apiJsonRequest(getApiBaseUrl(), `/sites/${siteId}/devices/${dev.id}`, {
    method: 'DELETE',
  });
}

/* ============================================================================
 * 3. Rule Engine
 * ============================================================================ */

export async function fetchRulesFromBackend(): Promise<{
  rules: IsmartRule[];
  locations: IsmartLocationNode[];
  devices: Array<{ id: number; siteId: number; name: string }>;
}> {
  const bmsBase = getApiBaseUrl();
  const [locations, devicesRaw] = await Promise.all([
    fetchLocationsFromBackend().catch(() => [] as IsmartLocationNode[]),
    apiJsonRequest<Array<Record<string, any>>>(bmsBase, '/devices').catch(() => []),
  ]);

  const devices = (Array.isArray(devicesRaw) ? devicesRaw : [])
    .filter((d) => d.id && d.siteId)
    .map((d) => ({
      id: Number(d.id),
      siteId: Number(d.siteId),
      name: String(d.name || `Device ${d.id}`),
    }));

  const perDeviceRules = await Promise.all(
    devices.map(async (d) => {
      const rulesList = await apiJsonRequest<Array<Record<string, any>>>(
        bmsBase,
        `/sites/${d.siteId}/devices/${d.id}/rules`
      ).catch(() => []);
      return (Array.isArray(rulesList) ? rulesList : []).map((r) => ({ d, r }));
    })
  );

  const rules: IsmartRule[] = perDeviceRules.flat().map(({ d, r }) => {
    const fields = Array.isArray(r.fields) ? (r.fields as Array<Record<string, any>>) : [];
    const condFields = fields.filter((f) => f.fieldGroup === 'CONDITION' || f.fieldGroup === 'COMPARISON');
    const consFields = fields.filter((f) => f.fieldGroup === 'CONSEQUENCE');
    const siteName =
      locations.find((l) => l.type === 'SITE_BUILDING' && l.id === String(d.siteId))?.name ||
      `Site ${d.siteId}`;

    return {
      id: String(r.id),
      siteId: d.siteId,
      deviceId: d.id,
      name: String(r.name || `Rule ${r.id}`),
      locationName: siteName,
      conditions: condFields.map((cf, idx) => ({
        id: String(cf.id || `cf-${idx}`),
        targetKind: 'DEVICE',
        locationPath: siteName,
        targetName: d.name,
        name: String(cf.displayName || cf.fieldName),
        eventField: String(cf.fieldName),
        operator: '>',
        thresholdValue: String(cf.value ?? '--'),
        debounceSeconds: '0',
      })),
      consequences: consFields.map((cf, idx) => ({
        id: String(cf.id || `cons-${idx}`),
        targetKind: 'DEVICE',
        locationPath: siteName,
        targetName: d.name,
        name: String(cf.displayName || cf.fieldName),
        commandField: String(cf.fieldName),
        commandArgument: 'value',
        argumentValue: String(cf.value ?? '--'),
      })),
      notifications: [],
      conditionSummary: condFields.map((f) => `${f.fieldName}=${f.value ?? ''}`).join(', ') || r.ruleType || 'CONDITION',
      consequenceSummary: consFields.map((f) => `${f.fieldName}=${f.value ?? ''}`).join(', ') || 'Synced Rule',
      active: Boolean(r.isActive ?? true),
      lastUpdated: r.updatedAt ? new Date(String(r.updatedAt)).toLocaleString() : new Date().toLocaleString(),
    };
  });

  return { rules, locations, devices };
}

export async function toggleRuleInBackend(rule: IsmartRule): Promise<void> {
  if (!rule.siteId || !rule.deviceId) return;
  await apiJsonRequest(
    getApiBaseUrl(),
    `/sites/${rule.siteId}/devices/${rule.deviceId}/rules/${rule.id}`,
    {
      method: 'PUT',
      body: JSON.stringify({
        isActive: !rule.active,
        fields: [],
      }),
    }
  );
}

export async function deleteRuleInBackend(rule: IsmartRule): Promise<void> {
  if (!rule.siteId || !rule.deviceId) return;
  await apiJsonRequest(
    getApiBaseUrl(),
    `/sites/${rule.siteId}/devices/${rule.deviceId}/rules/${rule.id}`,
    { method: 'DELETE' }
  );
}

export async function sendRuleNotificationInBackend(payload: {
  title: string;
  message: string;
  emails?: string;
}): Promise<void> {
  await apiJsonRequest(getApiBaseUrl(), '/notifications/send', {
    method: 'POST',
    body: JSON.stringify({
      type: payload.emails ? 'EMAIL' : 'IN_APP',
      recipient: payload.emails || 'superadmin12@gmail.com',
      subject: payload.title,
      message: payload.message,
    }),
  });
}

/* ============================================================================
 * 4. Report & Analytics (Realtime Events, Reports, Audit Logs)
 * ============================================================================ */

export interface BackendTelemetryRow {
  id: string;
  building: string;
  hardwareName: string;
  hardwareKind: 'Device' | 'Gateway';
  moduleType: string;
  formattedSummary: string;
  rawPairs: Array<[string, string]>;
  dateTime: string;
  ageMins: number;
}

export interface BackendAuditLogRow {
  id: string;
  user: string;
  functionality: string;
  operationMode: string;
  target: string;
  dateTime: string;
  ageMins: number;
  details: string;
}

export async function fetchReportsAndTelemetryFromBackend(siteId: number): Promise<{
  telemetryRows: BackendTelemetryRow[];
  auditRows: BackendAuditLogRow[];
  reportsList: Array<Record<string, any>>;
}> {
  const bmsBase = getApiBaseUrl();

  const [recentEventsRes, eventFeedRes, datasetRes, reportsRes, siteDevicesRes] = await Promise.all([
    apiJsonRequest<Array<Record<string, any>>>(bmsBase, `/sites/${siteId}/recent_events`).catch(() => []),
    apiJsonRequest<{ items?: Array<Record<string, any>> }>(EVENT_API_BASE, `/sites/${siteId}/feed`).catch(() => ({
      items: [],
    })),
    apiJsonRequest<{ items?: Array<Record<string, any>> }>(
      EVENT_API_BASE,
      `/sites/${siteId}/events/dataset`
    ).catch(() => ({ items: [] })),
    apiJsonRequest<Array<Record<string, any>>>(bmsBase, `/sites/${siteId}/reports`).catch(() => []),
    apiJsonRequest<Array<Record<string, any>>>(bmsBase, `/sites/${siteId}/devices`).catch(() => []),
  ]);

  const nowMs = Date.now();
  const telemetryRows: BackendTelemetryRow[] = [];

  const pushEvent = (ev: Record<string, any>, idx: number, source: string) => {
    const ts = ev.occurredAt || ev.generatedAt || ev.timestamp || ev.createdAt;
    const d = ts ? new Date(String(ts)) : new Date();
    const ageMins = Math.max(0, Math.round((nowMs - d.getTime()) / 60_000));
    const measurements = (ev.measurements || ev.values || ev.data || {}) as Record<string, unknown>;
    const rawPairs: Array<[string, string]> = Object.entries(measurements).map(([k, v]) => [
      k,
      String(v ?? ''),
    ]);
    const formattedSummary =
      rawPairs.length > 0
        ? rawPairs.map(([k, v]) => `${k}: ${v}`).join(' · ')
        : String(ev.summary || ev.eventType || source);

    telemetryRows.push({
      id: String(ev.id || ev._id || ev.eventId || `${source}-${idx}`),
      building: String(ev.siteName || ev.buildingName || `Site ${siteId}`),
      hardwareName: String(ev.deviceName || ev.gatewayName || ev.deviceId || 'Device'),
      hardwareKind: ev.gatewayId && !ev.deviceId ? 'Gateway' : 'Device',
      moduleType: String(ev.moduleId ?? ev.moduleType ?? 'general'),
      formattedSummary,
      rawPairs,
      dateTime: d.toLocaleString(),
      ageMins,
    });
  };

  if (Array.isArray(recentEventsRes)) {
    recentEventsRes.forEach((ev, idx) => pushEvent(ev, idx, 'bms-recent'));
  }
  const feedItems = Array.isArray(eventFeedRes?.items) ? eventFeedRes.items : [];
  feedItems.forEach((ev, idx) => pushEvent(ev, idx, 'event-feed'));
  const datasetItems = Array.isArray(datasetRes?.items) ? datasetRes.items : [];
  datasetItems.forEach((ev, idx) => pushEvent(ev, idx, 'event-dataset'));

  const devices = Array.isArray(siteDevicesRes) ? siteDevicesRes : [];
  const auditNested = await Promise.all(
    devices.slice(0, 10).map(async (dev) => {
      const logs = await apiJsonRequest<Array<Record<string, any>>>(
        bmsBase,
        `/sites/${siteId}/devices/${dev.id}/audit-log`
      ).catch(() => []);
      return (Array.isArray(logs) ? logs : []).map((l) => ({ dev, l }));
    })
  );

  const auditRows: BackendAuditLogRow[] = auditNested.flat().map(({ dev, l }, idx) => {
    const d = l.createdAt ? new Date(String(l.createdAt)) : new Date();
    const ageMins = Math.max(0, Math.round((nowMs - d.getTime()) / 60_000));
    return {
      id: String(l.id || `au-${idx}`),
      user: String(l.user?.name || l.actorName || l.source || 'System'),
      functionality: String(l.entityType || 'Device'),
      operationMode: String(l.action || l.operation || 'Update'),
      target: String(dev.name || `Device ${dev.id}`),
      dateTime: d.toLocaleString(),
      ageMins,
      details: String(l.details || l.description || JSON.stringify(l.changes || {})),
    };
  });

  return {
    telemetryRows,
    auditRows,
    reportsList: Array.isArray(reportsRes) ? reportsRes : [],
  };
}

export async function generateSiteReportInBackend(siteId: number, title: string) {
  const now = new Date();
  const start = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  return apiJsonRequest(getApiBaseUrl(), `/sites/${siteId}/reports`, {
    method: 'POST',
    body: JSON.stringify({
      title: title || `Telemetry Report ${now.toISOString().slice(0, 10)}`,
      reportType: 'TELEMETRY',
      scope: 'SITE',
      scopeEntityId: String(siteId),
      periodStart: start.toISOString(),
      periodEnd: now.toISOString(),
    }),
  });
}

/* ============================================================================
 * 5. Gateway Edit, Suspend, Claim Approval/Rejection & Device Module Edit
 * ============================================================================ */

export interface HardwareRevisionOption {
  id: string;
  modelId: string;
  modelName: string;
  revisionCode: string;
  revisionName: string;
}

export async function fetchHardwareRevisionsForClaims(): Promise<HardwareRevisionOption[]> {
  const modelsRes = await apiJsonRequest<{ items?: Array<Record<string, any>> }>(
    CONFIG_API_BASE,
    '/catalog/hardware-models?includeRetired=false'
  ).catch(() => ({ items: [] }));

  const models = (Array.isArray(modelsRes?.items) ? modelsRes.items : []).filter((m) => !m.retiredAt);
  const revGroups = await Promise.all(
    models.map(async (m) => {
      const revRes = await apiJsonRequest<{ items?: Array<Record<string, any>> }>(
        CONFIG_API_BASE,
        `/catalog/hardware-models/${m.id}/revisions`
      ).catch(() => ({ items: [] }));
      const revs = Array.isArray(revRes?.items) ? revRes.items : [];
      return revs
        .filter((r) => !r.retiredAt)
        .map((r) => ({
          id: String(r.id),
          modelId: String(m.id),
          modelName: String(m.name || m.key || 'Hardware Model'),
          revisionCode: String(r.revisionCode || r.code || r.version || 'Rev 1'),
          revisionName: String(r.name || r.revisionCode || r.id),
        }));
    })
  );

  return revGroups.flat();
}

export async function fetchGatewayDetailAndSettingsFromBackend(siteId: number, gatewayId: string) {
  const [gateway, settings] = await Promise.all([
    apiJsonRequest<Record<string, any>>(CONFIG_API_BASE, `/sites/${siteId}/gateways/${gatewayId}`),
    apiJsonRequest<Record<string, any>>(
      CONFIG_API_BASE,
      `/sites/${siteId}/gateways/${gatewayId}/settings`
    ).catch(() => null),
  ]);
  return { gateway, settings };
}

export async function updateGatewayAndSettingsInBackend(
  siteId: number,
  gatewayId: string,
  payload: {
    name: string;
    hardwareRevisionId?: string;
    telemetryIntervalSec: number;
    recoveryWindowSec: number;
    wifiSsid?: string;
    ntpServer?: string;
    draftVersion?: number;
  }
) {
  const freshGw = await apiJsonRequest<Record<string, any>>(
    CONFIG_API_BASE,
    `/sites/${siteId}/gateways/${gatewayId}`
  ).catch(() => null);

  const draftVersion = Number(freshGw?.draftVersion ?? payload.draftVersion ?? 1);

  const patchBody: Record<string, any> = {
    name: payload.name.trim(),
  };
  if (payload.hardwareRevisionId?.trim()) {
    patchBody.hardwareRevisionId = payload.hardwareRevisionId.trim();
  }

  const updatedGateway = await apiJsonRequest<Record<string, any>>(
    CONFIG_API_BASE,
    `/sites/${siteId}/gateways/${gatewayId}`,
    {
      method: 'PATCH',
      headers: {
        'If-Match': `"draft-${draftVersion}"`,
      },
      body: JSON.stringify(patchBody),
    }
  );

  const settingsBody: Record<string, any> = {
    telemetryIntervalSec: Math.trunc(payload.telemetryIntervalSec),
    recoveryWindowSec: Math.trunc(payload.recoveryWindowSec),
  };
  const netProfile: Record<string, string> = {};
  if (payload.ntpServer?.trim()) netProfile.ntpServer = payload.ntpServer.trim();
  if (payload.wifiSsid?.trim()) netProfile.wifiSsid = payload.wifiSsid.trim();
  if (Object.keys(netProfile).length > 0) {
    settingsBody.networkProfile = netProfile;
  }

  const updatedSettings = await apiJsonRequest<Record<string, any>>(
    CONFIG_API_BASE,
    `/sites/${siteId}/gateways/${gatewayId}/settings`,
    {
      method: 'PUT',
      body: JSON.stringify(settingsBody),
    }
  );

  return { gateway: updatedGateway, settings: updatedSettings };
}

export async function suspendGatewayInBackend(siteId: number, gatewayId: string, reason: string) {
  return apiJsonRequest<Record<string, any>>(
    CONFIG_API_BASE,
    `/sites/${siteId}/gateways/${gatewayId}/suspend`,
    {
      method: 'POST',
      body: JSON.stringify({
        reason: reason.trim(),
      }),
    }
  );
}

export async function approveGatewayClaimInBackend(
  siteId: number,
  claimId: string,
  hardwareRevisionId: string
) {
  return apiJsonRequest<Record<string, any>>(
    CONFIG_API_BASE,
    `/sites/${siteId}/gateway-claims/${claimId}/approve`,
    {
      method: 'POST',
      body: JSON.stringify({
        hardwareRevisionId: hardwareRevisionId.trim(),
      }),
    }
  );
}

export async function rejectGatewayClaimInBackend(siteId: number, claimId: string, reason: string) {
  return apiJsonRequest<Record<string, any>>(
    CONFIG_API_BASE,
    `/sites/${siteId}/gateway-claims/${claimId}/reject`,
    {
      method: 'POST',
      body: JSON.stringify({
        reason: reason.trim(),
      }),
    }
  );
}

const VALID_BMS_SETTING_DATA_TYPES = new Set(['FLOAT', 'INTEGER', 'BOOLEAN', 'STRING', 'ENUM']);

function toBmsSettingDto(s: Record<string, any>): Record<string, any> {
  const rawType = String(s.dataType || 'FLOAT').toUpperCase();
  const dto: Record<string, any> = {
    moduleId: Math.max(1, Math.trunc(Number(s.moduleId ?? 1))),
    sochiotFieldName: String(s.sochiotFieldName || s.fieldName || s.displayName || 'field'),
    displayName: String(s.displayName || s.sochiotFieldName || 'Setting'),
    dataType: VALID_BMS_SETTING_DATA_TYPES.has(rawType) ? rawType : 'FLOAT',
  };
  if (s.id !== undefined && s.id !== null) dto.id = Number(s.id);
  if (s.fieldId !== undefined && s.fieldId !== null) dto.fieldId = Number(s.fieldId);
  if (s.sochiotFieldId !== undefined && s.sochiotFieldId !== null) {
    dto.sochiotFieldId = Number(s.sochiotFieldId);
  }
  if (s.graphId !== undefined && s.graphId !== null) dto.graphId = Number(s.graphId);
  if (s.eventId !== undefined && s.eventId !== null) dto.eventId = Number(s.eventId);
  if (s.eventKey) dto.eventKey = String(s.eventKey);
  if (s.moduleName) dto.moduleName = String(s.moduleName);
  if (s.deviceName) dto.deviceName = String(s.deviceName);
  if (s.unit) dto.unit = String(s.unit);
  if (Array.isArray(s.enumValues)) dto.enumValues = s.enumValues;
  if (s.defaultThresholds && typeof s.defaultThresholds === 'object') {
    dto.defaultThresholds = s.defaultThresholds;
  }
  return dto;
}

export async function updateDeviceModuleInBackend(
  dev: DeviceEntity,
  editedIndex: number,
  updatedModule: DeviceEntityModuleRow,
  allModules: DeviceEntityModuleRow[],
  locations: IsmartLocationNode[]
) {
  const bmsBase = getApiBaseUrl();
  const siteId = dev.siteId || resolveSiteIdFromLocationPath(dev.locationPath, locations);

  const existingRaw = await apiJsonRequest<Array<Record<string, any>>>(
    bmsBase,
    `/sites/${siteId}/devices/${dev.id}/settings`
  ).catch(async () => {
    const devDetail = await apiJsonRequest<Record<string, any>>(
      bmsBase,
      `/sites/${siteId}/devices/${dev.id}`
    ).catch(() => null);
    return Array.isArray(devDetail?.settings) ? devDetail.settings : [];
  });

  const existingSettings = Array.isArray(existingRaw) ? existingRaw : [];
  const nextDataTypeRaw = String(updatedModule.dataType || updatedModule.moduleSubType || 'FLOAT').toUpperCase();
  const nextDataType = VALID_BMS_SETTING_DATA_TYPES.has(nextDataTypeRaw) ? nextDataTypeRaw : 'FLOAT';
  const parsedModuleId = Math.max(
    1,
    Math.trunc(Number(updatedModule.moduleId ?? updatedModule.moduleNumber) || 1)
  );

  let updatedBmsResult: unknown = null;

  if (existingSettings.length > 0) {
    let matched = false;
    const rebuiltSettings = existingSettings.map((s, idx) => {
      const dto = toBmsSettingDto(s);
      const isTarget =
        (updatedModule.settingId && Number(s.id) === Number(updatedModule.settingId)) ||
        (!updatedModule.settingId && idx === editedIndex);
      if (isTarget) {
        matched = true;
        dto.moduleId = parsedModuleId;
        dto.displayName = updatedModule.moduleName.trim();
        dto.moduleName = updatedModule.moduleName.trim();
        dto.dataType = nextDataType;
        if (updatedModule.sochiotFieldName?.trim()) {
          dto.sochiotFieldName = updatedModule.sochiotFieldName.trim();
        }
        if (updatedModule.unit !== undefined) {
          if (updatedModule.unit.trim()) dto.unit = updatedModule.unit.trim();
          else delete dto.unit;
        }
      }
      return dto;
    });

    if (!matched && rebuiltSettings[editedIndex]) {
      const targetDto = rebuiltSettings[editedIndex];
      targetDto.moduleId = parsedModuleId;
      targetDto.displayName = updatedModule.moduleName.trim();
      targetDto.moduleName = updatedModule.moduleName.trim();
      targetDto.dataType = nextDataType;
      if (updatedModule.sochiotFieldName?.trim()) {
        targetDto.sochiotFieldName = updatedModule.sochiotFieldName.trim();
      }
      if (updatedModule.unit !== undefined) {
        if (updatedModule.unit.trim()) targetDto.unit = updatedModule.unit.trim();
        else delete targetDto.unit;
      }
    }

    updatedBmsResult = await apiJsonRequest(bmsBase, `/sites/${siteId}/devices/${dev.id}/settings`, {
      method: 'PUT',
      body: JSON.stringify({ settings: rebuiltSettings }),
    });
  } else {
    const fallbackSettings = allModules.map((mod, idx) => {
      const target = idx === editedIndex ? updatedModule : mod;
      const dtUpper = String(target.dataType || target.moduleSubType || 'FLOAT').toUpperCase();
      return {
        moduleId: Math.max(1, Math.trunc(Number(target.moduleId ?? target.moduleNumber) || idx + 1)),
        sochiotFieldName:
          target.sochiotFieldName?.trim() || slugifyCatalogKey(target.moduleName, `field_${idx + 1}`),
        displayName: target.moduleName.trim(),
        moduleName: target.moduleName.trim(),
        dataType: VALID_BMS_SETTING_DATA_TYPES.has(dtUpper) ? dtUpper : 'FLOAT',
        ...(target.unit?.trim() ? { unit: target.unit.trim() } : {}),
      };
    });

    updatedBmsResult = await apiJsonRequest(bmsBase, `/sites/${siteId}/devices/${dev.id}/settings`, {
      method: 'PUT',
      body: JSON.stringify({ settings: fallbackSettings }),
    });
  }

  let updatedConfigResult: unknown = null;
  if (dev.configGatewayId && dev.configDeviceId && allModules.length > 0) {
    const freshGw = await apiJsonRequest<Record<string, any>>(
      CONFIG_API_BASE,
      `/sites/${siteId}/gateways/${dev.configGatewayId}`
    ).catch(() => null);
    const draftVersion = Number(freshGw?.draftVersion ?? dev.configDraftVersion ?? 1);

    const configModules = allModules.slice(0, 32).map((m, idx) => {
      const target = idx === editedIndex ? updatedModule : m;
      const key = slugifyCatalogKey(target.moduleKey || target.moduleName, `mod_${idx + 1}`);
      const modId = Math.trunc(Number(target.moduleId ?? target.moduleNumber));
      return {
        moduleKey: key,
        ...(Number.isFinite(modId) && modId >= 1 ? { moduleId: modId } : {}),
        ...(target.moduleSubType?.trim()
          ? { moduleSubType: target.moduleSubType.trim().slice(0, 64) }
          : {}),
      };
    });

    updatedConfigResult = await apiJsonRequest(
      CONFIG_API_BASE,
      `/sites/${siteId}/gateways/${dev.configGatewayId}/devices/${dev.configDeviceId}/modules`,
      {
        method: 'PUT',
        headers: {
          'If-Match': `"draft-${draftVersion}"`,
        },
        body: JSON.stringify({ modules: configModules }),
      }
    );
  }

  return { bms: updatedBmsResult, config: updatedConfigResult };
}
