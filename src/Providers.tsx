import React, { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppShell } from '@/components/layout/AppShell';

class UiErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center p-4" style={{ backgroundColor: 'var(--sochiot-bg, #F3F6FA)' }}>
          <div className="sochiot-card p-4" style={{ maxWidth: 520, width: '100%' }}>
            <h5 className="fw-bold text-danger mb-2">Application Render Error</h5>
            <p className="text-secondary mb-3" style={{ fontSize: 13 }}>
              {this.state.error.message || 'An unexpected UI error occurred.'}
            </p>
            <div className="d-flex gap-2">
              <button
                type="button"
                className="btn btn-sm btn-sochiot-primary"
                onClick={() => window.location.reload()}
              >
                Reload Page
              </button>
              <button
                type="button"
                className="btn btn-sm btn-sochiot-outline"
                onClick={() => {
                  try {
                    window.localStorage.removeItem('sochiot_demo_db_v1');
                  } catch {
                    // ignore
                  }
                  window.location.reload();
                }}
              >
                Reset Demo Cache &amp; Reload
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60_000,
            gcTime: 10 * 60_000,
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      })
  );

  return (
    <UiErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AppShell>{children}</AppShell>
      </QueryClientProvider>
    </UiErrorBoundary>
  );
}
