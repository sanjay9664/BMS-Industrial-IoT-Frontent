import { create } from 'zustand';
import type {
  AuthUser,
  MqttTopicConfig,
  MqttTopicStatusConfig,
  TopicStatus,
} from '@/types/domain';

export type { AuthUser, MqttTopicConfig, MqttTopicStatusConfig, TopicStatus };

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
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
const toastTimers = new Map<string, ReturnType<typeof setTimeout>>();

function saveStoredMqttProfiles(profiles: MqttConfigProfile[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(MQTT_PROFILES_STORAGE_KEY, JSON.stringify(profiles));
  } catch {
    // Ignore storage quota errors in restricted contexts
  }
}

function normalizeStoredProfile(raw: Record<string, unknown>, fallbackId: string, fallbackName: string): MqttConfigProfile {
  return {
    id: String(raw?.id || fallbackId),
    name: String(raw?.name || fallbackName),
    brokerUrl: String(raw?.brokerUrl ?? ''),
    port: String(raw?.port ?? '1883'),
    userId: String(raw?.userId ?? ''),
    password: String(raw?.password ?? ''),
    subtopic: String(raw?.subtopic ?? ''),
    clientId: String(raw?.clientId ?? ''),
    cycleDelaySec: String(raw?.cycleDelaySec ?? '5'),
    createdAt: String(raw?.createdAt || new Date().toISOString()),
  };
}

function loadStoredMqttProfiles(): MqttConfigProfile[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(MQTT_PROFILES_STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.map((p, idx) =>
          normalizeStoredProfile((p as Record<string, unknown>) || {}, `mqtt-${Date.now()}-${idx}`, 'Unnamed MQTT Config')
        );
      }
    }
    const legacyRaw = window.localStorage.getItem(LEGACY_MQTT_CONFIG_STORAGE_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as Record<string, unknown> | null;
      if (legacy && (legacy.brokerUrl || legacy.userId || legacy.clientId || legacy.subtopic)) {
        const migrated: MqttConfigProfile[] = [
          normalizeStoredProfile(legacy, 'mqtt-migrated-1', 'Saved MQTT Config'),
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
      const timer = setTimeout(() => {
        toastTimers.delete(id);
        set((curr) => ({ toasts: curr.toasts.filter((t) => t.id !== id) }));
      }, 4500);
      toastTimers.set(id, timer);
      return { toasts: [...s.toasts, { ...toast, id }] };
    }),
  removeToast: (id) =>
    set((s) => {
      const timer = toastTimers.get(id);
      if (timer) {
        clearTimeout(timer);
        toastTimers.delete(id);
      }
      return { toasts: s.toasts.filter((t) => t.id !== id) };
    }),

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
