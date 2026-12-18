import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type IsmartLocationType =
  | 'COMPANY'
  | 'ORGANIZATION'
  | 'ZONE'
  | 'AREA'
  | 'SITE_BUILDING'
  | 'ASSET'
  | 'DEVICE';

export interface IsmartLocationNode {
  id: string;
  name: string;
  type: IsmartLocationType;
  parentId: string | null;
  code: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  country?: string;
  zipCode?: string;
  timeZone?: string;
  latitude?: number;
  longitude?: number;
  assetCategory?: string;
  templateName?: string;
  serialOrMac?: string;
  protocol?: string;
  deviceStatus?: 'ONLINE' | 'OFFLINE' | 'UNLINKED';
  inUse?: boolean;
}

export interface RuleConditionItem {
  id: string;
  targetKind: 'MODULE_GROUP' | 'DEVICE';
  locationPath: string;
  targetName: string;
  name: string;
  eventField: string;
  operator: '>' | '>=' | '<' | '<=' | '==' | '!=';
  thresholdValue: string;
  debounceSeconds: string;
  description?: string;
}

export interface RuleConsequenceItem {
  id: string;
  targetKind: 'MODULE_GROUP' | 'DEVICE';
  locationPath: string;
  targetName: string;
  name: string;
  commandField: string;
  commandArgument: string;
  argumentValue: string;
  description?: string;
}

export interface RuleNotificationItem {
  id: string;
  tabLabel: string;
  users: string[];
  icon: string;
  snoozeMins: string;
  notificationType: string;
  message: string;
}

export interface EmailGroupItem {
  id: string;
  name: string;
  emails: string;
  description?: string;
}

export interface IsmartRule {
  id: string;
  siteId?: number;
  deviceId?: number;
  name: string;
  locationName: string;
  conditions: RuleConditionItem[];
  consequences: RuleConsequenceItem[];
  emailGroup?: string;
  notifications: RuleNotificationItem[];
  conditionSummary: string;
  consequenceSummary: string;
  active: boolean;
  lastUpdated: string;
}

export type TemplateFieldType = 'Read' | 'Write';
export type TemplateDataType =
  | 'Boolean'
  | 'Binary'
  | 'Date'
  | 'Date Time'
  | 'Integer'
  | 'Decimal'
  | 'Text Short'
  | 'Text Long'
  | 'Single Select List'
  | 'Multi Select List';

export interface NetworkTemplateField {
  id: string;
  displayName: string;
  fieldName: string;
  fieldType: TemplateFieldType;
  dataType: TemplateDataType;
  supportedValues?: string;
}

export interface NetworkTemplateItem {
  id: string;
  name: string;
  nodeType: string;
  lastUpdated: string;
  fields: NetworkTemplateField[];
}

export interface ModuleTypeItem {
  id: string;
  displayName: string;
  name: string;
  identifier: string;
  description: string;
}

export interface ModuleTemplateField {
  id: string;
  fieldName: string;
  displayName: string;
  dataType: TemplateDataType;
  unit: string;
  multiplier?: string;
  commandAlias?: string;
  supportedValues?: string;
  defaultValue: string;
  useAsCommand: boolean;
}

export interface ModuleTemplateItem {
  id: string;
  name: string;
  moduleType: string;
  moduleSubType: string;
  lastUpdated: string;
  settingFields: ModuleTemplateField[];
  eventFields: ModuleTemplateField[];
}

export interface DeviceTemplateModuleRef {
  id: string;
  moduleType: string;
  moduleTemplate: string;
  moduleName: string;
  moduleNumber: string;
}

export interface DeviceTemplateItem {
  id: string;
  name: string;
  description: string;
  inUseEntities: number;
  lastUpdated: string;
  modules: DeviceTemplateModuleRef[];
}

export interface NetworkFieldValueItem {
  fieldName: string;
  dataType: TemplateDataType;
  fieldType: TemplateFieldType;
  value: string;
  supportedValue: string;
}

export interface GatewayClaimItem {
  id: string;
  siteId: number;
  locationPath: string;
  hardwareId: string;
  hardwareSerial?: string;
  claimStatus: 'PENDING' | 'APPROVED' | 'REJECTED' | string;
  expiresAt?: string;
  createdAt?: string;
  hardwareRevisionId?: string;
}

export interface NetworkingGatewayEntity {
  id: string;
  siteId?: number;
  name: string;
  hardwareId: string;
  hardwareMode: 'Online' | 'Offline';
  locationPath: string;
  hardwareType: string;
  connectionType: string;
  templateName: string;
  numberOfNodes: number;
  icon: string;
  mobilityType: 'Static' | 'Moving';
  networkFields: NetworkFieldValueItem[];
  lastUpdated: string;
  isPendingClaim?: boolean;
  claimId?: string;
  claimStatus?: string;
  claimExpiresAt?: string;
  gatewayStatus?: string;
  draftVersion?: number;
  hardwareRevisionId?: string;
  telemetryIntervalSec?: number;
  recoveryWindowSec?: number;
  wifiSsid?: string;
  ntpServer?: string;
}

export interface ModuleGroupEntity {
  id: string;
  siteId?: number;
  name: string;
  locationPath: string;
  moduleType: string;
  lastUpdated: string;
}

export interface DeviceEntityModuleRow {
  moduleName: string;
  moduleNumber: string;
  moduleType: string;
  moduleSubType: string;
  settingId?: number;
  moduleId?: number;
  sochiotFieldName?: string;
  displayName?: string;
  dataType?: string;
  unit?: string;
  moduleKey?: string;
}

export interface DeviceEntity {
  id: string;
  siteId?: number;
  name: string;
  hardwareId: string;
  hardwareMode: 'Online' | 'Offline';
  locationPath: string;
  latitude?: string;
  longitude?: string;
  parentNode: string;
  connectionType: string;
  templateName: string;
  icon: string;
  mobilityType: 'Static' | 'Moving';
  modules: DeviceEntityModuleRow[];
  lastUpdated: string;
  configGatewayId?: string;
  configDeviceId?: string;
  configDraftVersion?: number;
}

interface IsmartStoreState {
  locations: IsmartLocationNode[];
  activeScopeId: string;
  rules: IsmartRule[];
  networkTemplates: NetworkTemplateItem[];
  networkTemplateMeta: Record<string, { nodeType?: string; fields: NetworkTemplateField[] }>;
  moduleTypes: ModuleTypeItem[];
  moduleTypeMeta: Record<string, { name?: string; identifier?: string; description?: string }>;
  moduleTemplates: ModuleTemplateItem[];
  deviceTemplates: DeviceTemplateItem[];
  networkingGateways: NetworkingGatewayEntity[];
  gatewayClaims: GatewayClaimItem[];
  moduleGroups: ModuleGroupEntity[];
  deviceEntities: DeviceEntity[];
  emailGroups: EmailGroupItem[];
  setActiveScopeId: (id: string) => void;
  setLocations: (locations: IsmartLocationNode[]) => void;
  setRules: (rules: IsmartRule[]) => void;
  setNetworkTemplates: (networkTemplates: NetworkTemplateItem[]) => void;
  saveNetworkTemplateMeta: (
    keyOrId: string,
    meta: { nodeType?: string; fields: NetworkTemplateField[] }
  ) => void;
  addNetworkTemplateField: (tplId: string, field: NetworkTemplateField) => void;
  deleteNetworkTemplateField: (tplId: string, fieldId: string) => void;
  setModuleTypes: (moduleTypes: ModuleTypeItem[]) => void;
  saveModuleTypeMeta: (
    keyOrId: string,
    meta: { name?: string; identifier?: string; description?: string }
  ) => void;
  setModuleTemplates: (moduleTemplates: ModuleTemplateItem[]) => void;
  setDeviceTemplates: (deviceTemplates: DeviceTemplateItem[]) => void;
  setNetworkingGateways: (networkingGateways: NetworkingGatewayEntity[]) => void;
  setGatewayClaims: (gatewayClaims: GatewayClaimItem[]) => void;
  setModuleGroups: (moduleGroups: ModuleGroupEntity[]) => void;
  setDeviceEntities: (deviceEntities: DeviceEntity[]) => void;
  setEmailGroups: (emailGroups: EmailGroupItem[]) => void;
  addLocation: (loc: Omit<IsmartLocationNode, 'id'>) => IsmartLocationNode;
  updateLocation: (id: string, patch: Partial<Omit<IsmartLocationNode, 'id'>>) => void;
  deleteLocation: (id: string) => void;
  addRule: (rule: Omit<IsmartRule, 'id' | 'lastUpdated'>) => IsmartRule;
  toggleRule: (id: string) => void;
  deleteRule: (id: string) => void;
  addEmailGroup: (group: Omit<EmailGroupItem, 'id'>) => EmailGroupItem;
  addNetworkTemplate: (tpl: Omit<NetworkTemplateItem, 'id' | 'lastUpdated'>) => NetworkTemplateItem;
  deleteNetworkTemplate: (id: string) => void;
  cloneNetworkTemplate: (id: string) => void;
  addModuleType: (mt: Omit<ModuleTypeItem, 'id'>) => ModuleTypeItem;
  deleteModuleType: (id: string) => void;
  cloneModuleType: (id: string) => void;
  addModuleTemplate: (tpl: Omit<ModuleTemplateItem, 'id' | 'lastUpdated'>) => ModuleTemplateItem;
  addModuleTemplateField: (tplId: string, kind: 'SETTING' | 'EVENT', field: ModuleTemplateField) => void;
  deleteModuleTemplate: (id: string) => void;
  cloneModuleTemplate: (id: string) => void;
  addDeviceTemplate: (tpl: Omit<DeviceTemplateItem, 'id' | 'lastUpdated' | 'inUseEntities'>) => DeviceTemplateItem;
  updateDeviceTemplate: (id: string, patch: Partial<Omit<DeviceTemplateItem, 'id'>>) => void;
  deleteDeviceTemplate: (id: string) => void;
  cloneDeviceTemplate: (id: string) => void;
  addNetworkingGateway: (gw: Omit<NetworkingGatewayEntity, 'id' | 'lastUpdated' | 'numberOfNodes' | 'hardwareId' | 'hardwareMode'> & { hardwareId?: string; hardwareMode?: 'Online' | 'Offline' }) => NetworkingGatewayEntity;
  updateNetworkingGateway: (id: string, patch: Partial<Omit<NetworkingGatewayEntity, 'id'>>) => void;
  deleteNetworkingGateway: (id: string) => void;
  addModuleGroup: (mg: Omit<ModuleGroupEntity, 'id' | 'lastUpdated'>) => ModuleGroupEntity;
  deleteModuleGroup: (id: string) => void;
  addDeviceEntity: (dev: Omit<DeviceEntity, 'id' | 'lastUpdated' | 'hardwareId' | 'hardwareMode'> & { hardwareId?: string; hardwareMode?: 'Online' | 'Offline' }) => DeviceEntity;
  updateDeviceEntity: (id: string, patch: Partial<Omit<DeviceEntity, 'id'>>) => void;
  deleteDeviceEntity: (id: string) => void;
}

export const useIsmartStore = create<IsmartStoreState>()(
  persist(
    (set) => ({
      locations: [],
      activeScopeId: '',
      rules: [],
      emailGroups: [],
      networkTemplates: [],
      networkTemplateMeta: {},
      moduleTypes: [],
      moduleTypeMeta: {},
      moduleTemplates: [],
      deviceTemplates: [],
      networkingGateways: [],
      gatewayClaims: [],
      moduleGroups: [],
      deviceEntities: [],
  setActiveScopeId: (id) => set({ activeScopeId: id }),
  setLocations: (locations) => set({ locations }),
  setRules: (rules) => set({ rules }),
  setNetworkTemplates: (networkTemplates) =>
    set((s) => {
      const merged = networkTemplates.map((nt) => {
        const meta =
          s.networkTemplateMeta[nt.id] ||
          s.networkTemplateMeta[nt.name.toLowerCase()];
        if (!meta) return nt;
        return {
          ...nt,
          nodeType: meta.nodeType || nt.nodeType,
          fields: nt.fields.length > 0 ? nt.fields : meta.fields,
        };
      });
      return { networkTemplates: merged };
    }),
  saveNetworkTemplateMeta: (keyOrId, meta) =>
    set((s) => ({
      networkTemplateMeta: {
        ...s.networkTemplateMeta,
        [keyOrId]: meta,
      },
      networkTemplates: s.networkTemplates.map((nt) =>
        nt.id === keyOrId || nt.name.toLowerCase() === keyOrId.toLowerCase()
          ? {
              ...nt,
              nodeType: meta.nodeType || nt.nodeType,
              fields: meta.fields,
            }
          : nt
      ),
    })),
  addNetworkTemplateField: (tplId, field) =>
    set((s) => {
      const target = s.networkTemplates.find((t) => t.id === tplId);
      const nextFields = target ? [...target.fields, field] : [field];
      const nextMeta = { ...s.networkTemplateMeta };
      nextMeta[tplId] = { nodeType: target?.nodeType, fields: nextFields };
      if (target?.name) {
        nextMeta[target.name.toLowerCase()] = { nodeType: target.nodeType, fields: nextFields };
      }
      return {
        networkTemplateMeta: nextMeta,
        networkTemplates: s.networkTemplates.map((t) =>
          t.id === tplId ? { ...t, fields: nextFields } : t
        ),
      };
    }),
  deleteNetworkTemplateField: (tplId, fieldId) =>
    set((s) => {
      const target = s.networkTemplates.find((t) => t.id === tplId);
      const nextFields = target ? target.fields.filter((f) => f.id !== fieldId) : [];
      const nextMeta = { ...s.networkTemplateMeta };
      nextMeta[tplId] = { nodeType: target?.nodeType, fields: nextFields };
      if (target?.name) {
        nextMeta[target.name.toLowerCase()] = { nodeType: target.nodeType, fields: nextFields };
      }
      return {
        networkTemplateMeta: nextMeta,
        networkTemplates: s.networkTemplates.map((t) =>
          t.id === tplId ? { ...t, fields: nextFields } : t
        ),
      };
    }),
  setModuleTypes: (moduleTypes) =>
    set((s) => ({
      moduleTypes: moduleTypes.map((mt) => {
        const meta =
          s.moduleTypeMeta[mt.id] ||
          s.moduleTypeMeta[mt.name.toLowerCase()] ||
          s.moduleTypeMeta[mt.displayName.toLowerCase()];
        if (!meta) return mt;
        return {
          ...mt,
          name: meta.name || mt.name,
          identifier: meta.identifier || mt.identifier,
          description: meta.description || mt.description,
        };
      }),
    })),
  saveModuleTypeMeta: (keyOrId, meta) =>
    set((s) => ({
      moduleTypeMeta: {
        ...s.moduleTypeMeta,
        [keyOrId]: meta,
      },
      moduleTypes: s.moduleTypes.map((mt) =>
        mt.id === keyOrId ||
        mt.name.toLowerCase() === keyOrId.toLowerCase() ||
        mt.displayName.toLowerCase() === keyOrId.toLowerCase()
          ? {
              ...mt,
              name: meta.name || mt.name,
              identifier: meta.identifier || mt.identifier,
              description: meta.description || mt.description,
            }
          : mt
      ),
    })),
  setModuleTemplates: (moduleTemplates) => set({ moduleTemplates }),
  setDeviceTemplates: (deviceTemplates) => set({ deviceTemplates }),
  setNetworkingGateways: (networkingGateways) => set({ networkingGateways }),
  setGatewayClaims: (gatewayClaims) => set({ gatewayClaims }),
  setModuleGroups: (moduleGroups) => set({ moduleGroups }),
  setDeviceEntities: (deviceEntities) => set({ deviceEntities }),
  setEmailGroups: (emailGroups) => set({ emailGroups }),
  addLocation: (loc) => {
    const created: IsmartLocationNode = {
      ...loc,
      id: `loc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    set((s) => ({
      locations: [...s.locations, created],
    }));
    return created;
  },
  updateLocation: (id, patch) =>
    set((s) => ({
      locations: s.locations.map((l) => (l.id === id ? { ...l, ...patch } : l)),
    })),
  deleteLocation: (id) =>
    set((s) => {
      const toRemove = new Set<string>([id]);
      let added = true;
      while (added) {
        added = false;
        for (const loc of s.locations) {
          if (loc.parentId && toRemove.has(loc.parentId) && !toRemove.has(loc.id)) {
            toRemove.add(loc.id);
            added = true;
          }
        }
      }
      const remaining = s.locations.filter((l) => !toRemove.has(l.id));
      return {
        locations: remaining,
        activeScopeId: toRemove.has(s.activeScopeId) ? remaining[0]?.id || '' : s.activeScopeId,
      };
    }),
  addRule: (rule) => {
    const created: IsmartRule = {
      ...rule,
      id: `rul-${Date.now()}`,
      lastUpdated: new Date().toLocaleString(),
    };
    set((s) => ({
      rules: [created, ...s.rules],
    }));
    return created;
  },
  toggleRule: (id) =>
    set((s) => ({
      rules: s.rules.map((r) => (r.id === id ? { ...r, active: !r.active } : r)),
    })),
  deleteRule: (id) =>
    set((s) => ({
      rules: s.rules.filter((r) => r.id !== id),
    })),
  addEmailGroup: (group) => {
    const created: EmailGroupItem = { ...group, id: `eg-${Date.now()}` };
    set((s) => ({ emailGroups: [created, ...s.emailGroups] }));
    return created;
  },
  addNetworkTemplate: (tpl) => {
    const created: NetworkTemplateItem = {
      ...tpl,
      id: `nt-${Date.now()}`,
      lastUpdated: new Date().toLocaleString(),
    };
    set((s) => ({ networkTemplates: [created, ...s.networkTemplates] }));
    return created;
  },
  deleteNetworkTemplate: (id) =>
    set((s) => ({ networkTemplates: s.networkTemplates.filter((t) => t.id !== id) })),
  cloneNetworkTemplate: (id) =>
    set((s) => {
      const orig = s.networkTemplates.find((t) => t.id === id);
      if (!orig) return s;
      return {
        networkTemplates: [
          { ...orig, id: `nt-${Date.now()}`, name: `${orig.name}_COPY`, lastUpdated: new Date().toLocaleString() },
          ...s.networkTemplates,
        ],
      };
    }),
  addModuleType: (mt) => {
    const created: ModuleTypeItem = { ...mt, id: `mt-${Date.now()}` };
    set((s) => ({ moduleTypes: [created, ...s.moduleTypes] }));
    return created;
  },
  deleteModuleType: (id) =>
    set((s) => ({ moduleTypes: s.moduleTypes.filter((m) => m.id !== id) })),
  cloneModuleType: (id) =>
    set((s) => {
      const orig = s.moduleTypes.find((m) => m.id === id);
      if (!orig) return s;
      return {
        moduleTypes: [
          { ...orig, id: `mt-${Date.now()}`, displayName: `${orig.displayName} Copy`, name: `${orig.name}_COPY` },
          ...s.moduleTypes,
        ],
      };
    }),
  addModuleTemplate: (tpl) => {
    const created: ModuleTemplateItem = {
      ...tpl,
      id: `modt-${Date.now()}`,
      lastUpdated: new Date().toLocaleString(),
    };
    set((s) => ({ moduleTemplates: [created, ...s.moduleTemplates] }));
    return created;
  },
  addModuleTemplateField: (tplId, kind, field) =>
    set((s) => ({
      moduleTemplates: s.moduleTemplates.map((m) =>
        m.id === tplId
          ? {
              ...m,
              settingFields: kind === 'SETTING' ? [...m.settingFields, field] : m.settingFields,
              eventFields: kind === 'EVENT' ? [...m.eventFields, field] : m.eventFields,
              lastUpdated: new Date().toLocaleString(),
            }
          : m
      ),
    })),
  deleteModuleTemplate: (id) =>
    set((s) => ({ moduleTemplates: s.moduleTemplates.filter((m) => m.id !== id) })),
  cloneModuleTemplate: (id) =>
    set((s) => {
      const orig = s.moduleTemplates.find((m) => m.id === id);
      if (!orig) return s;
      return {
        moduleTemplates: [
          { ...orig, id: `modt-${Date.now()}`, name: `${orig.name}_COPY`, lastUpdated: new Date().toLocaleString() },
          ...s.moduleTemplates,
        ],
      };
    }),
  addDeviceTemplate: (tpl) => {
    const created: DeviceTemplateItem = {
      ...tpl,
      id: `dt-${Date.now()}`,
      inUseEntities: 0,
      lastUpdated: new Date().toLocaleString(),
    };
    set((s) => ({ deviceTemplates: [created, ...s.deviceTemplates] }));
    return created;
  },
  updateDeviceTemplate: (id, patch) =>
    set((s) => ({
      deviceTemplates: s.deviceTemplates.map((d) =>
        d.id === id ? { ...d, ...patch, lastUpdated: new Date().toLocaleString() } : d
      ),
    })),
  deleteDeviceTemplate: (id) =>
    set((s) => ({ deviceTemplates: s.deviceTemplates.filter((d) => d.id !== id) })),
  cloneDeviceTemplate: (id) =>
    set((s) => {
      const orig = s.deviceTemplates.find((d) => d.id === id);
      if (!orig) return s;
      return {
        deviceTemplates: [
          { ...orig, id: `dt-${Date.now()}`, name: `${orig.name}_COPY`, inUseEntities: 0, lastUpdated: new Date().toLocaleString() },
          ...s.deviceTemplates,
        ],
      };
    }),
  addNetworkingGateway: (gw) => {
    const created: NetworkingGatewayEntity = {
      ...gw,
      id: `gw-${Date.now()}`,
      hardwareId: gw.hardwareId || Math.random().toString(16).slice(2, 13),
      hardwareMode: gw.hardwareMode || 'Online',
      numberOfNodes: 0,
      lastUpdated: new Date().toLocaleString(),
    };
    set((s) => ({ networkingGateways: [created, ...s.networkingGateways] }));
    return created;
  },
  updateNetworkingGateway: (id, patch) =>
    set((s) => ({
      networkingGateways: s.networkingGateways.map((g) =>
        g.id === id ? { ...g, ...patch, lastUpdated: new Date().toLocaleString() } : g
      ),
    })),
  deleteNetworkingGateway: (id) =>
    set((s) => ({ networkingGateways: s.networkingGateways.filter((g) => g.id !== id) })),
  addModuleGroup: (mg) => {
    const created: ModuleGroupEntity = {
      ...mg,
      id: `mg-${Date.now()}`,
      lastUpdated: new Date().toLocaleString(),
    };
    set((s) => ({ moduleGroups: [created, ...s.moduleGroups] }));
    return created;
  },
  deleteModuleGroup: (id) =>
    set((s) => ({ moduleGroups: s.moduleGroups.filter((m) => m.id !== id) })),
  addDeviceEntity: (dev) => {
    const created: DeviceEntity = {
      ...dev,
      id: `dev-${Date.now()}`,
      hardwareId: dev.hardwareId || Math.random().toString(16).slice(2, 15),
      hardwareMode: dev.hardwareMode || 'Online',
      lastUpdated: new Date().toLocaleString(),
    };
    set((s) => ({
      deviceEntities: [created, ...s.deviceEntities],
      networkingGateways: s.networkingGateways.map((gw) =>
        gw.name === dev.parentNode ? { ...gw, numberOfNodes: gw.numberOfNodes + 1 } : gw
      ),
    }));
    return created;
  },
  updateDeviceEntity: (id, patch) =>
    set((s) => ({
      deviceEntities: s.deviceEntities.map((d) =>
        d.id === id ? { ...d, ...patch, lastUpdated: new Date().toLocaleString() } : d
      ),
    })),
  deleteDeviceEntity: (id) =>
    set((s) => ({ deviceEntities: s.deviceEntities.filter((d) => d.id !== id) })),
    }),
    {
      name: 'sochiot_ismart_bms_v1',
    }
  )
);
