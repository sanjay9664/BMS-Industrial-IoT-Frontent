import type {
  BridgeState,
  CommandStatus,
  Endianness,
  EventSource,
  McuFamily,
  NetworkMode,
  OtaStatus,
  PinMappingRow,
  ProtocolType,
  ServerMode,
  TemplateCategory,
} from '@sochiot/shared';

export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'MANAGER' | 'ENGINEER' | 'OPERATOR' | 'VIEWER' | string;

export interface AuthUser {
  userId: string;
  tenantId: string;
  email: string;
  name: string;
  role: UserRole;
}

export interface TenantSummary {
  id: string;
  name: string;
  code?: string;
}

export interface LocationSummary {
  id: string;
  code: string;
  name: string;
  siteType: string;
  city?: string | null;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
}

export interface I2cExpanderRecord {
  id?: string;
  chipAlias: string;
  chipType: 'PCF8574' | 'PCF8575' | 'ADS1115' | 'ADS1015';
  i2cBus: string;
  i2cHexAddr: string;
  intGpio?: number | null;
  pgaGain?: string | null;
  dataRateSps?: number | null;
  channelMapJson?: Record<string, string>;
}

export interface HardwareModelSummary {
  id: string;
  name: string;
  modelCode: string;
  mcuFamily: McuFamily | string;
  pcbRevision: string;
  description?: string | null;
  pinMapVersion: number;
  i2cFreqHz?: number;
  pinMappings?: PinMappingRow[];
  i2cExpanders?: I2cExpanderRecord[];
  gatewayConfigJson?: Record<string, unknown>;
  _count?: {
    clusters?: number;
  };
}

export interface MqttTopicConfig {
  event: string;
  bulk: string;
  health: string;
  status: string;
}

export type TopicStatus = 'ACTIVE' | 'INACTIVE';

export interface MqttTopicStatusConfig {
  event: TopicStatus;
  bulk: TopicStatus;
  health: TopicStatus;
  status: TopicStatus;
}

export interface CustomTopicsConfig {
  event?: string;
  bulk?: string;
  health?: string;
  status?: string;
  topicStatus?: Partial<MqttTopicStatusConfig> | null;
  mqttProfileId?: string;
  mqttProfileName?: string;
  mqttCredentials?: unknown;
  thirdPartyMqttConfigs?: Array<{
    id?: string;
    mqttProfileId?: string;
    topics?: Partial<MqttTopicConfig>;
    event?: string;
    bulk?: string;
    health?: string;
    status?: string;
    topicStatus?: Partial<MqttTopicStatusConfig> | null;
  }>;
  [key: string]: unknown;
}

export interface ClusterRecord {
  gatewayUuid: string;
  name: string;
  hwId: string;
  hardwareModelId: string;
  hardwareModel?: HardwareModelSummary;
  locationId: string;
  location?: LocationSummary;
  tenantId?: string;
  status: 'ONLINE' | 'OFFLINE' | 'PENDING_APPROVAL' | string;
  networkMode: NetworkMode | string;
  wifiSsid?: string | null;
  wifiPassword?: string | null;
  hasWifiPassword?: boolean;
  cellularApn?: string | null;
  ethernetStaticIp?: string | null;
  enabledProtocols: Array<ProtocolType | string>;
  maxSubDevices: number;
  mqttSaveIntervalSec: number;
  healthReportIntervalSec: number;
  enableOnboardIo: boolean;
  enableLocalRuleEngine: boolean;
  ioPollIntervalMs?: number;
  virtualDevices?: Array<{
    id: string;
    virtualType: 'onboard_io' | 'local_rule_engine';
    legacyVirtualId: 254 | 255;
    moduleId: number;
    name: string;
    enabled: boolean;
  }>;
  scheduledRestartTime?: string | null;
  isVirtualLocalServer?: boolean;
  settingsVersion: number;
  appliedSettingsVersion: number;
  pinMapVersion: number;
  appliedPinMapVersion: number;
  resyncRequired: boolean;
  pinmapResyncRequired: boolean;
  ipAddress?: string | null;
  lastSeenAt?: string | null;
  customTopicsJson?: CustomTopicsConfig;
  _count?: {
    devices?: number;
    localRules?: number;
  };
}

export interface TemplateFieldRecord {
  id: string;
  addressMode: string;
  registerOrKey: string;
  fieldName: string;
  displayName: string;
  unit?: string | null;
  isBoolean: boolean;
  byteSize: number;
  isIeeeFloat: boolean;
  isSigned: boolean;
  endianness: Endianness | string;
  bitSectionFlag: boolean;
  bitSectionsJson?: unknown[];
  multiplier: number;
  customFunction?: string | null;
  covThreshold: number;
  isCommand: boolean;
  commandOptionsJson?: Record<string, unknown> | null;
}

export interface TemplateModuleRecord {
  id: string;
  name: string;
  modNumber: number;
  moduleType: string;
  subType: string;
  pollIntervalSec: number;
  mqttPublishIntervalSec: number;
  fields?: TemplateFieldRecord[];
}

export interface DeviceTemplateRecord {
  id: string;
  name: string;
  category: TemplateCategory | string;
  protocol: ProtocolType | string;
  description?: string | null;
  version: number;
  isActive: boolean;
  updatedAt: string;
  modules?: TemplateModuleRecord[];
  _count?: {
    modules?: number;
    devices?: number;
  };
}

export interface SubDeviceRecord {
  deviceUuid: string;
  clusterUuid?: string;
  name: string;
  onboardingMode: 'NATIVE' | 'LAN_BMS' | 'THIRD_PARTY' | string;
  templateId: string;
  template?: DeviceTemplateRecord;
  hwId?: string | null;
  slaveId?: number | null;
  status: string;
  saveIntervalOverrideSec?: number | null;
  protocolBindingJson?: Record<string, unknown>;
  lastSeenAt?: string | null;
}

export interface LocalRuleRecord {
  id: string;
  name: string;
  active: boolean;
  holdDebounceSec: number;
  emitPriorityEvent: boolean;
  conditionTreeJson: Record<string, unknown>;
  consequencesJson: Array<Record<string, unknown>>;
  syncedToGateway?: boolean;
}

export interface CommandAuditRecord {
  id: string;
  createdAt: string;
  userEmail?: string | null;
  action: string;
  payloadJson?: unknown;
  status: CommandStatus | string;
  latencyMs?: number | null;
}

export interface OtaReleaseRecord {
  id: string;
  version: string;
  mcuArch: string;
  fileName?: string;
  fileSizeBytes: number;
  sha256Checksum: string;
  compatibleModelCodes?: string[];
  releaseNotes?: string | null;
  createdAt?: string;
}

export interface OtaDeploymentClusterStatus {
  clusterUuid: string;
  clusterName?: string;
  status: OtaStatus | string;
  progressPct?: number;
  errorMessage?: string | null;
}

export interface OtaDeploymentRecord {
  id: string;
  releaseId: string;
  release?: OtaReleaseRecord;
  batchSize: number;
  status: string;
  createdAt: string;
  targets?: OtaDeploymentClusterStatus[];
}

export interface DecodedEventRow {
  timestamp: string;
  deviceName: string;
  moduleId: number | string;
  field: string;
  displayName: string;
  value: unknown;
  rawValue: unknown;
  unit?: string | null;
  source: EventSource | string;
}

export interface RawEventDocument {
  _id?: string;
  batchId?: string | null;
  generatedAt: string;
  receivedAt: string;
  meta?: {
    deviceUuid?: string;
    moduleId?: number | string;
    source?: string;
  };
  [key: string]: unknown;
}

export interface DashboardOverviewResponse {
  serverStatus: {
    serverMode: ServerMode | string;
    bridgeState: BridgeState | string;
    activeMqttConnections: number;
    activeProtocolCollectors: number;
    lastRefreshAt: string;
  };
  kpis: {
    totalClusters: number;
    onlineClusters: number;
    offlineClusters: number;
    totalDevices: number;
    pendingResync: number;
    activeAlarms: number;
    sdBackfillQueue: number;
  };
  distributions: {
    gatewayStatus: Array<{ name: string; value: number }>;
    deviceByProtocol: Array<{ protocol: string; count: number }>;
  };
  deploymentMap?: {
    sites: Array<LocationSummary & { clusterCount: number; onlineClusterCount: number; deviceCount: number }>;
    markers: Array<{
      gatewayUuid: string;
      name: string;
      hwId: string;
      status: string;
      hardwareModel: string;
      networkMode: string;
      enabledProtocols: string[];
      locationId: string;
      locationName: string;
      locationCode: string;
      city?: string | null;
      siteType?: string;
      latitude?: number | null;
      longitude?: number | null;
      ipAddress?: string | null;
      signalRssiDbm?: number | null;
      lastSeenAt?: string | null;
      deviceCount: number;
      devices: Array<{ deviceUuid: string; name: string; protocol: string; status: string; hwId?: string | null }>;
    }>;
  };
  recentActivity: Array<{
    gatewayUuid: string;
    name: string;
    hwId: string;
    hardwareModel: string;
    location: string;
    status: string;
    lastSeenAt?: string | null;
  }>;
  pendingSyncList: Array<{
    gatewayUuid: string;
    name: string;
    hwId: string;
    settingsVersion: number;
    appliedSettingsVersion: number;
    pinMapVersion: number;
    appliedPinMapVersion: number;
    resyncRequired: boolean;
    pinmapResyncRequired: boolean;
  }>;
  recentAlarms: Array<{
    id: string;
    severity: string;
    message: string;
    source: string;
    acknowledged: boolean;
    createdAt: string;
    cluster?: { name: string };
  }>;
  latestHealthSummary: Array<{
    clusterUuid: string;
    internalDramFreeKb: number;
    sdFreeSpacePct?: number;
    sdFreeSpaceMb?: number;
    signalRssiDbm?: number;
    firmwareVersion?: string;
    appliedPinMapVersion?: number;
    cluster?: { name: string };
  }>;
}
