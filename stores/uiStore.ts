import { create } from 'zustand';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message?: string;
}

export interface AuthUser {
  id?: string;
  userId?: string;
  tenantId?: string | null;
  email: string;
  name: string;
  role: string;
  permissions?: string[];
  scopeType?: string | null;
  scopeId?: string | null;
  accessibleSites?: any[];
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
  backendConnected: boolean;
  setBackendConnected: (connected: boolean) => void;
  lastWsEventAt: string | null;
  setLastWsEventAt: (ts: string) => void;

  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;

  pinMapDrawerClusterUuid: string | null;
  openPinMapDrawer: (clusterUuid: string | null) => void;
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
  backendConnected: false,
  setBackendConnected: (backendConnected) => set({ backendConnected }),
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
}));
