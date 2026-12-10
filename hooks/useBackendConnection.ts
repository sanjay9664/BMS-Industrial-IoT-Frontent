import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { checkAuthHealth } from '@/lib/auth';
import { useUiStore } from '@/stores/uiStore';

export function useBackendConnection() {
  const setBackendConnected = useUiStore((s) => s.setBackendConnected);

  const { data: isOnline = false } = useQuery({
    queryKey: ['backend-health', 'auth'],
    queryFn: checkAuthHealth,
    refetchInterval: 30_000,
    staleTime: 15_000,
    gcTime: 5 * 60_000,
    refetchOnReconnect: true,
    refetchIntervalInBackground: false,
    retry: 1,
  });

  useEffect(() => {
    setBackendConnected(isOnline);
  }, [isOnline, setBackendConnected]);

  return isOnline;
}
