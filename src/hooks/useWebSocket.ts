import { useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useUiStore } from '@/stores/uiStore';
import { isStandaloneMode } from '@/lib/api';

const WS_URL =
  import.meta.env.VITE_WS_URL ||
  (typeof window !== 'undefined' && window.location?.host
    ? `${window.location.protocol === 'https:' ? 'wss:' : 'ws:'}//${window.location.host}/ws`
    : 'ws://localhost:8080/ws');

interface RealtimeMessage {
  type?: string;
  timestamp?: string;
  clusterUuid?: string;
  data?: {
    status?: string;
    action?: string;
    latencyMs?: number;
    message?: string;
  };
}

export function useRealtimeWebSocket() {
  const queryClient = useQueryClient();
  const setWsConnected = useUiStore((s) => s.setWsConnected);
  const setLastWsEventAt = useUiStore((s) => s.setLastWsEventAt);
  const addToast = useUiStore((s) => s.addToast);
  const wsRef = useRef<WebSocket | null>(null);
  const retryRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isStandaloneMode()) {
      setWsConnected(true);
      setLastWsEventAt(new Date().toISOString());
      return;
    }

    // When connected to sochiot-bms-infrastructure (Nginx + Socket.IO), probe gateway health cleanly
    if (WS_URL.includes('/socket.io')) {
      let active = true;
      const probeGateway = async () => {
        if (!active) return;
        try {
          const res = await fetch('/nginx-health');
          if (!active) return;
          setWsConnected(res.ok);
          if (res.ok) setLastWsEventAt(new Date().toISOString());
        } catch {
          if (active) setWsConnected(false);
        }
      };
      probeGateway();
      const timer = setInterval(probeGateway, 15000);
      return () => {
        active = false;
        clearInterval(timer);
      };
    }

    let active = true;

    const connect = () => {
      if (!active) return;
      try {
        const ws = new WebSocket(WS_URL);
        wsRef.current = ws;

        ws.onopen = () => {
          if (!active) return;
          setWsConnected(true);
        };

        ws.onclose = () => {
          if (!active) return;
          setWsConnected(false);
          retryRef.current = setTimeout(connect, 3000);
        };

        ws.onerror = () => {
          ws.close();
        };

        ws.onmessage = (evt) => {
          try {
            const msg = JSON.parse(String(evt.data)) as RealtimeMessage;
            setLastWsEventAt(msg.timestamp || new Date().toISOString());

            if (msg.type === 'CLUSTER_STATUS') {
              queryClient.invalidateQueries({ queryKey: ['clusters'] });
              queryClient.invalidateQueries({ queryKey: ['dashboard'] });
              if (msg.clusterUuid) {
                queryClient.invalidateQueries({ queryKey: ['cluster', msg.clusterUuid] });
              }
            } else if (msg.type === 'HEALTH_UPDATE' && msg.clusterUuid) {
              queryClient.invalidateQueries({ queryKey: ['cluster-health', msg.clusterUuid] });
            } else if (msg.type === 'COMMAND_ACK') {
              queryClient.invalidateQueries({ queryKey: ['commands'] });
              addToast({
                type: msg.data?.status === 'ACKED' ? 'success' : 'warning',
                title: `Command ${msg.data?.status || 'Updated'}`,
                message: `Action ${msg.data?.action || ''} (${msg.data?.latencyMs ?? 0} ms)`,
              });
            } else if (msg.type === 'OTA_PROGRESS') {
              queryClient.invalidateQueries({ queryKey: ['ota-deployments'] });
            } else if (msg.type === 'ALARM') {
              queryClient.invalidateQueries({ queryKey: ['dashboard'] });
              addToast({
                type: 'warning',
                title: 'Hardware / BMS Alarm',
                message: msg.data?.message || 'New alarm reported',
              });
            }

            window.dispatchEvent(new CustomEvent('sochiot:ws', { detail: msg }));
          } catch {
            // ignore non-json frames
          }
        };
      } catch {
        retryRef.current = setTimeout(connect, 4000);
      }
    };

    connect();

    return () => {
      active = false;
      if (retryRef.current) clearTimeout(retryRef.current);
      wsRef.current?.close();
    };
  }, [queryClient, setWsConnected, setLastWsEventAt, addToast]);
}
