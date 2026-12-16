import { create } from 'zustand';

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
  | 'Text Long';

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

export interface NetworkingGatewayEntity {
  id: string;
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
}

export interface ModuleGroupEntity {
  id: string;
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
}

export interface DeviceEntity {
  id: string;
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
}

interface IsmartStoreState {
  locations: IsmartLocationNode[];
  activeScopeId: string;
  rules: IsmartRule[];
  networkTemplates: NetworkTemplateItem[];
  moduleTypes: ModuleTypeItem[];
  moduleTemplates: ModuleTemplateItem[];
  deviceTemplates: DeviceTemplateItem[];
  networkingGateways: NetworkingGatewayEntity[];
  moduleGroups: ModuleGroupEntity[];
  deviceEntities: DeviceEntity[];
  emailGroups: EmailGroupItem[];
  setActiveScopeId: (id: string) => void;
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

const INITIAL_LOCATIONS: IsmartLocationNode[] = [
  // 1. Company
  {
    id: 'loc-comp-1',
    name: 'SochIoT Technologies',
    type: 'COMPANY',
    parentId: null,
    code: 'COMP-SOCHIOT',
    addressLine1: 'Plot D-28, Sector 6',
    city: 'Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    zipCode: '201301',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: true,
  },
  {
    id: 'loc-comp-2',
    name: 'AG Power Solutions',
    type: 'COMPANY',
    parentId: null,
    code: 'COMP-AGP',
    city: 'Gurugram',
    state: 'Haryana',
    country: 'India',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: true,
  },

  // 2. Organization
  {
    id: 'loc-org-1',
    name: 'SochIoT Smart BMS Org',
    type: 'ORGANIZATION',
    parentId: 'loc-comp-1',
    code: 'ORG-BMS-01',
    city: 'Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: true,
  },
  {
    id: 'loc-org-2',
    name: 'AG Plant Operations Org',
    type: 'ORGANIZATION',
    parentId: 'loc-comp-2',
    code: 'ORG-AGP-01',
    city: 'Gurugram',
    state: 'Haryana',
    country: 'India',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: true,
  },

  // 3. Zone
  {
    id: 'loc-zone-ncr',
    name: 'Delhi NCR Zone',
    type: 'ZONE',
    parentId: 'loc-org-1',
    code: 'ZONE-NCR',
    city: 'Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: true,
  },
  {
    id: 'loc-zone-west',
    name: 'West Industrial Zone',
    type: 'ZONE',
    parentId: 'loc-org-2',
    code: 'ZONE-WEST',
    city: 'Gurugram',
    state: 'Haryana',
    country: 'India',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: true,
  },

  // 4. Area
  {
    id: 'loc-area-noida',
    name: 'Noida Sector 62 Area',
    type: 'AREA',
    parentId: 'loc-zone-ncr',
    code: 'AREA-NOI-62',
    city: 'Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    zipCode: '201309',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: true,
  },
  {
    id: 'loc-area-gnoida',
    name: 'Greater Noida Ecotech Area',
    type: 'AREA',
    parentId: 'loc-zone-ncr',
    code: 'AREA-GN-ECO',
    city: 'Greater Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    zipCode: '201306',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: true,
  },
  {
    id: 'loc-area-okhla',
    name: 'Okhla Phase III Area',
    type: 'AREA',
    parentId: 'loc-zone-ncr',
    code: 'AREA-OKH-3',
    city: 'New Delhi',
    state: 'Delhi',
    country: 'India',
    zipCode: '110020',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: true,
  },

  // 5. Site / Building
  {
    id: 'loc-site-central',
    name: 'Central Noida Building',
    type: 'SITE_BUILDING',
    parentId: 'loc-area-noida',
    code: 'SITE-CN-01',
    addressLine1: 'Block B, Sector 62',
    addressLine2: 'Electronic City',
    city: 'Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    zipCode: '201309',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    latitude: 28.6279,
    longitude: 77.3649,
    inUse: true,
  },
  {
    id: 'loc-site-d28',
    name: 'D-28 Sector 6 Plant Site',
    type: 'SITE_BUILDING',
    parentId: 'loc-area-noida',
    code: 'SITE-D28',
    addressLine1: 'D-28, Sector 6',
    city: 'Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    zipCode: '201301',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    latitude: 28.5921,
    longitude: 77.3175,
    inUse: true,
  },
  {
    id: 'loc-site-eco',
    name: 'Ecotech III Substation Site',
    type: 'SITE_BUILDING',
    parentId: 'loc-area-gnoida',
    code: 'SITE-ECO-3',
    addressLine1: 'Plot 18, Ecotech III',
    city: 'Greater Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    zipCode: '201306',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    latitude: 28.5425,
    longitude: 77.4548,
    inUse: true,
  },

  // 6. Asset
  {
    id: 'loc-asset-lt',
    name: 'Main LT Electrical Panel',
    type: 'ASSET',
    parentId: 'loc-site-central',
    code: 'AST-LT-01',
    assetCategory: 'Electrical',
    city: 'Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: true,
  },
  {
    id: 'loc-asset-chiller',
    name: 'HVAC Chiller Plant #1',
    type: 'ASSET',
    parentId: 'loc-site-central',
    code: 'AST-HVAC-01',
    assetCategory: 'HVAC',
    city: 'Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: true,
  },
  {
    id: 'loc-asset-ahu',
    name: 'Production Floor AHU-02',
    type: 'ASSET',
    parentId: 'loc-site-d28',
    code: 'AST-AHU-02',
    assetCategory: 'HVAC',
    city: 'Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: true,
  },

  // 7. Device
  {
    id: 'loc-dev-1',
    name: 'Main Incomer Energy Meter',
    type: 'DEVICE',
    parentId: 'loc-asset-lt',
    code: 'DEV-EM6400-01',
    templateName: 'Schneider EM6400 Meter',
    serialOrMac: 'MODBUS-SLAVE-01',
    protocol: 'MODBUS_RTU',
    deviceStatus: 'ONLINE',
    city: 'Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: false,
  },
  {
    id: 'loc-dev-2',
    name: 'Plant-Main-GW-01',
    type: 'DEVICE',
    parentId: 'loc-asset-lt',
    code: 'DEV-GW-01',
    templateName: 'SochIoT CDI-4G-ETH',
    serialOrMac: '20e7c8e7df3c',
    protocol: 'MQTT',
    deviceStatus: 'ONLINE',
    city: 'Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: false,
  },
  {
    id: 'loc-dev-3',
    name: 'Chiller Supply Temp Sensor',
    type: 'DEVICE',
    parentId: 'loc-asset-chiller',
    code: 'DEV-PT100-03',
    templateName: 'BACnet Temp & Flow Sensor',
    serialOrMac: 'BAC-AI-104',
    protocol: 'BACNET_IP',
    deviceStatus: 'ONLINE',
    city: 'Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: false,
  },
  {
    id: 'loc-dev-4',
    name: 'AHU VFD Drive Controller',
    type: 'DEVICE',
    parentId: 'loc-asset-ahu',
    code: 'DEV-VFD-02',
    templateName: 'Danfoss FC102 Modbus',
    serialOrMac: 'MODBUS-SLAVE-04',
    protocol: 'MODBUS_TCP',
    deviceStatus: 'ONLINE',
    city: 'Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    timeZone: 'Asia/Kolkata (IST +05:30)',
    inUse: false,
  },
];

export const useIsmartStore = create<IsmartStoreState>((set) => ({
  locations: INITIAL_LOCATIONS,
  activeScopeId: 'loc-area-noida',
  rules: [
    {
      id: 'rul-1',
      name: 'High Demand Shedding Trigger',
      locationName: 'Central Noida Building',
      conditions: [
        {
          id: 'cond-1',
          targetKind: 'MODULE_GROUP',
          locationPath: 'SochIoT Technologies > SochIoT Smart BMS Org > Delhi NCR Zone > Noida Sector 62 Area > Central Noida Building',
          targetName: 'Main LT Metering Bank',
          name: 'kW Peak Threshold',
          eventField: 'kw_total',
          operator: '>',
          thresholdValue: '450',
          debounceSeconds: '60',
        },
      ],
      consequences: [
        {
          id: 'cons-1',
          targetKind: 'DEVICE',
          locationPath: 'SochIoT Technologies > SochIoT Smart BMS Org > Delhi NCR Zone > Noida Sector 62 Area > Central Noida Building',
          targetName: 'IO_VFD',
          name: 'Shed Non-Critical Load',
          commandField: 'relay_do_1',
          commandArgument: 'state',
          argumentValue: 'OFF',
        },
      ],
      emailGroup: 'Plant Operations Alert Group',
      notifications: [
        {
          id: 'not-1',
          tabLabel: 'Notification: 1',
          users: ['Super Admin', 'Plant Facility Manager'],
          icon: 'Alert Triangle',
          snoozeMins: '15',
          notificationType: 'Email + Push',
          message: 'Peak kW exceeded 450 kW at Central Noida Building.',
        },
      ],
      conditionSummary: 'kW_total > 450 kW for 60s',
      consequenceSummary: 'Set relay_do_1 = OFF & Notify',
      active: true,
      lastUpdated: 'Dec 16, 2026 11:20:00',
    },
  ],
  emailGroups: [
    {
      id: 'eg-1',
      name: 'Plant Operations Alert Group',
      emails: 'ops@sochiot.com, facility@sochiot.com',
      description: 'Primary BMS shift engineers & maintenance leads',
    },
  ],
  networkTemplates: [
    {
      id: 'nt-1',
      name: 'CLUSTER_Ver_2.0',
      nodeType: 'Cluster',
      lastUpdated: 'Mar 1, 2025 10:11:56',
      fields: [
        { id: 'ntf-1', displayName: 'Heartbeat Interval', fieldName: 'heartbeat_sec', fieldType: 'Write', dataType: 'Integer', supportedValues: '5|15|30|60|120' },
        { id: 'ntf-2', displayName: 'Firmware Version', fieldName: 'fw_version', fieldType: 'Read', dataType: 'Text Short' },
        { id: 'ntf-baud', displayName: 'Baud Rate', fieldName: 'baudrate', fieldType: 'Write', dataType: 'Integer', supportedValues: '300|1200|2400|4800|9600|19200|38400|57600|74880|115200' },
        { id: 'ntf-net', displayName: 'Network Type', fieldName: 'network_type_write', fieldType: 'Write', dataType: 'Text Short', supportedValues: 'ETHERNET|GSM|WIFI' },
      ],
    },
    {
      id: 'nt-2',
      name: 'CLUSTER_V1.0',
      nodeType: 'Cluster',
      lastUpdated: 'Feb 19, 2025 18:09:20',
      fields: [
        { id: 'ntf-3', displayName: 'Reconnect Delay', fieldName: 'reconnect_delay', fieldType: 'Write', dataType: 'Integer' },
      ],
    },
    {
      id: 'nt-3',
      name: 'BMS TEMPLATE',
      nodeType: 'Cluster',
      lastUpdated: 'Jun 16, 2023 13:00:21',
      fields: [
        { id: 'ntf-4', displayName: 'MQTT Keepalive', fieldName: 'mqtt_keepalive', fieldType: 'Write', dataType: 'Integer' },
      ],
    },
  ],
  moduleTypes: [
    { id: 'mt-1', displayName: 'RULE BOOLEAN LOGIC', name: 'RULE_BOOLEAN_LOGIC', identifier: '14', description: 'Boolean gate evaluation module' },
    { id: 'mt-2', displayName: 'RULE_ENGINE_V3', name: 'RULE_ENGINE_V3', identifier: '50', description: 'High-speed local rule processor' },
    { id: 'mt-3', displayName: 'IJ_MACHINE', name: 'IJ_MACHINES', identifier: '65', description: 'Industrial injection & machine monitor' },
    { id: 'mt-4', displayName: 'COUNTER', name: 'COUNTER', identifier: '213', description: 'Pulse & cycle counter module' },
    { id: 'mt-5', displayName: 'RULE_ENGINE', name: 'RULE_ENGINE', identifier: '32', description: 'Standard rule trigger module' },
    { id: 'mt-6', displayName: 'IO_OUTPUT', name: 'IO_OUTPUT', identifier: '39', description: 'Digital relay output control module' },
    { id: 'mt-7', displayName: 'GENERAL', name: 'general', identifier: '10', description: 'General Modbus / telemetry module' },
  ],
  moduleTemplates: [
    {
      id: 'modt-1',
      name: 'SUNSTAR-5-DG',
      moduleType: 'general',
      moduleSubType: 'DG Controller',
      lastUpdated: 'Dec 3, 2026 12:20:45',
      settingFields: [
        { id: 'ms-1', fieldName: '3,185(4)', displayName: 'DG KVAH', dataType: 'Integer', unit: 'KVAH', multiplier: '0.001', commandAlias: '--', defaultValue: '0', useAsCommand: false },
      ],
      eventFields: [
        { id: 'me-1', fieldName: 'kw_total', displayName: 'Total kW', dataType: 'Decimal', unit: 'kW', multiplier: '1', commandAlias: '--', defaultValue: '0', useAsCommand: false },
      ],
    },
    {
      id: 'modt-2',
      name: 'NEPTUNE M9_Average_Rev_1',
      moduleType: 'general',
      moduleSubType: 'Energy Meter',
      lastUpdated: 'Oct 24, 2026 17:53:06',
      settingFields: [
        { id: 'ms-2', fieldName: 'slave_id', displayName: 'Slave ID', dataType: 'Integer', unit: '', defaultValue: '1', useAsCommand: false },
      ],
      eventFields: [
        { id: 'me-2', fieldName: 'voltage_ry', displayName: 'Voltage R-Y', dataType: 'Decimal', unit: 'V', defaultValue: '415', useAsCommand: false },
      ],
    },
    {
      id: 'modt-3',
      name: 'SUNSTAR-4-SP',
      moduleType: 'general',
      moduleSubType: 'Solar Pump',
      lastUpdated: 'Oct 9, 2026 16:07:56',
      settingFields: [
        { id: 'ms-3', fieldName: 'pump_cmd', displayName: 'Pump Start', dataType: 'Boolean', unit: '', defaultValue: 'false', useAsCommand: true },
      ],
      eventFields: [
        { id: 'me-3', fieldName: 'flow_rate', displayName: 'Flow Rate', dataType: 'Decimal', unit: 'LPM', defaultValue: '0', useAsCommand: false },
      ],
    },
  ],
  deviceTemplates: [
    {
      id: 'dt-1',
      name: 'NEPTUNE M9_Avg_Rev_1',
      description: '3-Phase Multifunction Energy Meter Profile',
      inUseEntities: 0,
      lastUpdated: 'Oct 26, 2026 10:39:51',
      modules: [
        { id: 'dm-1', moduleType: 'general', moduleTemplate: 'NEPTUNE M9_Average_Rev_1', moduleName: 'Main Meter', moduleNumber: '1' },
      ],
    },
    {
      id: 'dt-2',
      name: 'SUNSTAR_SP_SU81',
      description: 'Solar & DG Hybrid Controller Bundle',
      inUseEntities: 5,
      lastUpdated: 'Oct 9, 2026 16:12:38',
      modules: [
        { id: 'dm-2', moduleType: 'general', moduleTemplate: 'SUNSTAR-4-SP', moduleName: 'Pump Module', moduleNumber: '1' },
        { id: 'dm-3', moduleType: 'general', moduleTemplate: 'SUNSTAR-5-DG', moduleName: 'DG Sync', moduleNumber: '2' },
      ],
    },
    {
      id: 'dt-3',
      name: 'OZ-AIR-V0',
      description: 'AHU & IAQ Air Quality Controller',
      inUseEntities: 0,
      lastUpdated: 'Jul 24, 2026 16:09:28',
      modules: [],
    },
  ],
  networkingGateways: [
    {
      id: 'gw-1',
      name: '419C_SOCHIOT SAAS Ver 2.0_VFD',
      hardwareId: '244cabe0ef7',
      hardwareMode: 'Online',
      locationPath: 'SochIoT Technologies > SochIoT Smart BMS Org > Delhi NCR Zone > Noida Sector 62 Area > Central Noida Building',
      hardwareType: 'Cluster',
      connectionType: 'Have Device Nodes',
      templateName: 'CLUSTER_Ver_2.0',
      numberOfNodes: 5,
      icon: 'AccessPoint',
      mobilityType: 'Static',
      networkFields: [
        { fieldName: 'baudrate', dataType: 'Integer', fieldType: 'Write', value: '9600', supportedValue: '300-115200' },
        { fieldName: 'devices', dataType: 'Text Long', fieldType: 'Write', value: '1,2,3', supportedValue: 'csv' },
        { fieldName: 'name', dataType: 'Text Long', fieldType: 'Read', value: 'N/A', supportedValue: 'string' },
      ],
      lastUpdated: 'Dec 16, 2026 13:10:36',
    },
    {
      id: 'gw-2',
      name: 'MN215',
      hardwareId: '88f31c04ab2',
      hardwareMode: 'Online',
      locationPath: 'SochIoT Technologies > SochIoT Smart BMS Org > Delhi NCR Zone > Noida Sector 62 Area > Central Noida Building',
      hardwareType: 'Cluster',
      connectionType: 'Have Device Nodes',
      templateName: 'CLUSTER_Ver_2.0',
      numberOfNodes: 8,
      icon: 'Tower',
      mobilityType: 'Static',
      networkFields: [],
      lastUpdated: 'Dec 10, 2026 13:30:07',
    },
    {
      id: 'gw-3',
      name: 'MN237',
      hardwareId: '5910aa72f01',
      hardwareMode: 'Online',
      locationPath: 'SochIoT Technologies > SochIoT Smart BMS Org > Delhi NCR Zone > Noida Sector 62 Area > D-28 Sector 6 Plant Site',
      hardwareType: 'Cluster',
      connectionType: 'Have Device Nodes',
      templateName: 'CLUSTER_Ver_2.0',
      numberOfNodes: 9,
      icon: 'Tower',
      mobilityType: 'Static',
      networkFields: [],
      lastUpdated: 'Nov 13, 2026 15:53:48',
    },
    {
      id: 'gw-4',
      name: 'EMULATED',
      hardwareId: '00emu9812fe',
      hardwareMode: 'Online',
      locationPath: 'SochIoT Technologies > SochIoT Smart BMS Org > Delhi NCR Zone > Greater Noida Ecotech Area > Ecotech III Substation Site',
      hardwareType: 'Cluster',
      connectionType: 'Have Device Nodes',
      templateName: 'CLUSTER_Ver_2.0',
      numberOfNodes: 3,
      icon: 'Router',
      mobilityType: 'Static',
      networkFields: [],
      lastUpdated: 'Oct 13, 2026 17:39:24',
    },
  ],
  moduleGroups: [
    {
      id: 'mg-1',
      name: 'HVAC Chiller Group',
      locationPath: 'SochIoT Technologies > SochIoT Smart BMS Org > Delhi NCR Zone > Noida Sector 62 Area > Central Noida Building',
      moduleType: 'RULE_ENGINE_V3',
      lastUpdated: 'Dec 16, 2026 12:15:00',
    },
    {
      id: 'mg-2',
      name: 'Main LT Metering Bank',
      locationPath: 'SochIoT Technologies > SochIoT Smart BMS Org > Delhi NCR Zone > Noida Sector 62 Area > Central Noida Building',
      moduleType: 'general',
      lastUpdated: 'Dec 14, 2026 10:42:10',
    },
  ],
  deviceEntities: [
    {
      id: 'dev-1',
      name: 'METER-237176',
      hardwareId: 'a0b76522517c176',
      hardwareMode: 'Online',
      locationPath: 'SochIoT Technologies > SochIoT Smart BMS Org > Delhi NCR Zone > Noida Sector 62 Area > Central Noida Building',
      parentNode: 'MN237',
      connectionType: 'Through Network Hardware',
      templateName: 'SUNSTAR_SP_SU81',
      icon: 'Device',
      mobilityType: 'Static',
      modules: [
        { moduleName: 'Pump Module', moduleNumber: '1', moduleType: 'general', moduleSubType: 'Solar Pump' },
        { moduleName: 'DG Sync', moduleNumber: '2', moduleType: 'general', moduleSubType: 'DG Controller' },
      ],
      lastUpdated: 'Dec 16, 2026 13:12:08',
    },
    {
      id: 'dev-2',
      name: 'Maxblis_VFD-3',
      hardwareId: 'b129e0411a08',
      hardwareMode: 'Online',
      locationPath: 'SochIoT Technologies > SochIoT Smart BMS Org > Delhi NCR Zone > Noida Sector 62 Area > Central Noida Building',
      parentNode: '419C_SOCHIOT SAAS Ver 2.0_VFD',
      connectionType: 'Through Network Hardware',
      templateName: 'NEPTUNE M9_Avg_Rev_1',
      icon: 'VFD Drive',
      mobilityType: 'Static',
      modules: [
        { moduleName: 'Main Meter', moduleNumber: '1', moduleType: 'general', moduleSubType: 'Energy Meter' },
      ],
      lastUpdated: 'Dec 16, 2026 13:10:39',
    },
    {
      id: 'dev-3',
      name: 'IO_VFD',
      hardwareId: 'c991fa038211',
      hardwareMode: 'Online',
      locationPath: 'SochIoT Technologies > SochIoT Smart BMS Org > Delhi NCR Zone > Noida Sector 62 Area > Central Noida Building',
      parentNode: '419C_SOCHIOT SAAS Ver 2.0_VFD',
      connectionType: 'Through Network Hardware',
      templateName: 'OZ-AIR-V0',
      icon: 'IO Controller',
      mobilityType: 'Static',
      modules: [],
      lastUpdated: 'Dec 16, 2026 13:10:37',
    },
  ],
  setActiveScopeId: (id) => set({ activeScopeId: id }),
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
}));
