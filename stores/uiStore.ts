import { create } from 'zustand';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
}

export interface AuthUser {
  userId: string;
  tenantId: string;
  email: string;
  name: string;
  role: 'ADMIN' | 'ENGINEER' | 'OPERATOR' | 'VIEWER';
}

export const DEFAULT_MQTT_PROFILE_ID = 'DEFAULT';

export interface MqttConfigData {
  name: string;
  brokerUrl: string;
  port: string;
  userId: string;
  password: string;
  subtopic: string;
  clientId: string;
  cycleDelaySec: string;
}

export interface MqttConfigProfile extends MqttConfigData {
  id: string;
  createdAt: string;
}

export type TopicStatus = 'ACTIVE' | 'INACTIVE';

export interface MqttTopicConfig {
  event: string;
  bulk: string;
  health: string;
  status: string;
}

export interface MqttTopicStatusConfig {
  event: TopicStatus;
  bulk: TopicStatus;
  health: TopicStatus;
  status: TopicStatus;
}

export const DEFAULT_MQTT_CONFIG: MqttConfigData = {
  name: '',
  brokerUrl: '',
  port: '1883',
  userId: '',
  password: '',
  subtopic: '',
  clientId: '',
  cycleDelaySec: '5',
};

export const DEFAULT_MQTT_TOPICS: MqttTopicConfig = {
  event: 'event/logging',
  bulk: 'event/bulk',
  health: 'device/health',
  status: 'hardware/status',
};

export const DEFAULT_MQTT_TOPIC_STATUS: MqttTopicStatusConfig = {
  event: 'ACTIVE',
  bulk: 'ACTIVE',
  health: 'ACTIVE',
  status: 'ACTIVE',
};

const MQTT_PROFILES_STORAGE_KEY = 'sochiot_mqtt_profiles';
const LEGACY_MQTT_CONFIG_STORAGE_KEY = 'sochiot_mqtt_config';

function saveStoredMqttProfiles(profiles: MqttConfigProfile[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MQTT_PROFILES_STORAGE_KEY, JSON.stringify(profiles));
  } catch {
    // Ignore storage quota errors in restricted contexts
  }
}

function loadStoredMqttProfiles(): MqttConfigProfile[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(MQTT_PROFILES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map((p: any) => ({
          id: String(p?.id || `mqtt-${Date.now()}`),
          name: String(p?.name || 'Unnamed MQTT Config'),
          brokerUrl: String(p?.brokerUrl ?? ''),
          port: String(p?.port ?? '1883'),
          userId: String(p?.userId ?? ''),
          password: String(p?.password ?? ''),
          subtopic: String(p?.subtopic ?? ''),
          clientId: String(p?.clientId ?? ''),
          cycleDelaySec: String(p?.cycleDelaySec ?? '5'),
          createdAt: String(p?.createdAt || new Date().toISOString()),
        }));
      }
    }
    const legacyRaw = window.localStorage.getItem(LEGACY_MQTT_CONFIG_STORAGE_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw);
      if (legacy && (legacy.brokerUrl || legacy.userId || legacy.clientId || legacy.subtopic)) {
        const migrated: MqttConfigProfile[] = [
          {
            id: 'mqtt-migrated-1',
            name: 'Saved MQTT Config',
            brokerUrl: String(legacy.brokerUrl ?? ''),
            port: String(legacy.port ?? '1883'),
            userId: String(legacy.userId ?? ''),
            password: String(legacy.password ?? ''),
            subtopic: String(legacy.subtopic ?? ''),
            clientId: String(legacy.clientId ?? ''),
            cycleDelaySec: String(legacy.cycleDelaySec ?? '5'),
            createdAt: new Date().toISOString(),
          },
        ];
        saveStoredMqttProfiles(migrated);
        return migrated;
      }
    }
    return [];
  } catch {
    return [];
  }
}

interface UiState {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebar: () => void;

  sidebarCollapsed: boolean;
  toggleSidebarCollapsed: () => void;

  user: AuthUser | null;
  setUser: (user: AuthUser | null) => void;

  wsConnected: boolean;
  setWsConnected: (connected: boolean) => void;
  lastWsEventAt: string | null;
  setLastWsEventAt: (ts: string) => void;

  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;

  pinMapDrawerClusterUuid: string | null;
  openPinMapDrawer: (clusterUuid: string | null) => void;

  mqttProfiles: MqttConfigProfile[];
  addMqttProfile: (profile: MqttConfigData) => MqttConfigProfile;
  updateMqttProfile: (id: string, profile: MqttConfigData) => void;
  deleteMqttProfile: (id: string) => void;
}

export const useUiStore = create<UiState>((set) => ({
  sidebarOpen: false,
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),

  sidebarCollapsed: false,
  toggleSidebarCollapsed: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),

  user: null,
  setUser: (user) => set({ user }),

  wsConnected: false,
  setWsConnected: (wsConnected) => set({ wsConnected }),
  lastWsEventAt: null,
  setLastWsEventAt: (lastWsEventAt) => set({ lastWsEventAt }),

  toasts: [],
  addToast: (toast) =>
    set((s) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setTimeout(() => {
        set((curr) => ({ toasts: curr.toasts.filter((t) => t.id !== id) }));
      }, 4500);
      return { toasts: [...s.toasts, { ...toast, id }] };
    }),
  removeToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

  pinMapDrawerClusterUuid: null,
  openPinMapDrawer: (pinMapDrawerClusterUuid) => set({ pinMapDrawerClusterUuid }),

  mqttProfiles: loadStoredMqttProfiles(),
  addMqttProfile: (profile) => {
    const created: MqttConfigProfile = {
      ...profile,
      id: `mqtt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: new Date().toISOString(),
    };
    set((s) => {
      const next = [created, ...s.mqttProfiles];
      saveStoredMqttProfiles(next);
      return { mqttProfiles: next };
    });
    return created;
  },
  updateMqttProfile: (id, profile) =>
    set((s) => {
      const next = s.mqttProfiles.map((p) => (p.id === id ? { ...p, ...profile } : p));
      saveStoredMqttProfiles(next);
      return { mqttProfiles: next };
    }),
  deleteMqttProfile: (id) =>
    set((s) => {
      const next = s.mqttProfiles.filter((p) => p.id !== id);
      saveStoredMqttProfiles(next);
      return { mqttProfiles: next };
    }),
}));
