import { defineConfig, loadEnv, type ProxyOptions } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env };

  const backendGateway = env.VITE_PROXY_TARGET?.trim() || '';
  const serverPort = env.FRONTEND_PORT ? Number(env.FRONTEND_PORT) : undefined;
  const serverHost = env.FRONTEND_HOST === 'true' ? true : env.FRONTEND_HOST || undefined;
  const swaggerPath = env.VITE_SWAGGER_URL?.trim() || '/swagger';
  const wsPath = env.VITE_WS_URL?.trim() || '/socket.io';

  const sharedProxy: Record<string, ProxyOptions> | undefined = backendGateway
    ? {
        '/api': {
          target: backendGateway,
          changeOrigin: true,
          configure: (proxy) => {
            proxy.on('proxyReq', (_proxyReq, req) => {
              console.log(`[BMS Proxy] ${req.method} ${req.url} -> ${backendGateway}`);
            });
          },
        },
        '/nginx-health': {
          target: backendGateway,
          changeOrigin: true,
        },
        [swaggerPath]: {
          target: backendGateway,
          changeOrigin: true,
        },
        [wsPath]: {
          target: backendGateway.replace(/^http/, 'ws'),
          ws: true,
          changeOrigin: true,
        },
      }
    : undefined;

  return {
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@sochiot/shared': path.resolve(__dirname, './src/shared/index.ts'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            'vendor-query': ['@tanstack/react-query', 'zustand', 'zod', 'react-hook-form'],
            'vendor-charts': ['recharts'],
            'vendor-maps': ['leaflet'],
            'vendor-icons': ['lucide-react'],
          },
        },
      },
    },
    server: {
      port: serverPort,
      host: serverHost,
      strictPort: false,
      proxy: sharedProxy,
    },
    preview: {
      port: serverPort,
      host: serverHost,
      proxy: sharedProxy,
    },
    optimizeDeps: {
      include: ['lucide-react', 'recharts', 'leaflet', 'react-router-dom'],
    },
  };
});
