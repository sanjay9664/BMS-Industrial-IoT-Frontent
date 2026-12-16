import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

const BACKEND_GATEWAY = process.env.VITE_PROXY_TARGET || 'http://127.0.0.1:8080';

const sharedProxy = {
  '/api': {
    target: BACKEND_GATEWAY,
    changeOrigin: true,
  },
  '/nginx-health': {
    target: BACKEND_GATEWAY,
    changeOrigin: true,
  },
  '/swagger': {
    target: BACKEND_GATEWAY,
    changeOrigin: true,
  },
  '/socket.io': {
    target: BACKEND_GATEWAY.replace(/^http/, 'ws'),
    ws: true,
    changeOrigin: true,
  },
};

export default defineConfig({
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
    port: 3000,
    host: true,
    strictPort: false,
    proxy: sharedProxy,
  },
  preview: {
    port: 3000,
    host: true,
    proxy: sharedProxy,
  },
  optimizeDeps: {
    include: ['lucide-react', 'recharts', 'leaflet', 'react-router-dom'],
  },
});
