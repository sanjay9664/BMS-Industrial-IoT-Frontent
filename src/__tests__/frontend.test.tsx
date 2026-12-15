import React from 'react';
import { describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import '@testing-library/jest-dom/vitest';
import {
  ProtocolTabs,
  StatusBadge,
  StatCard,
  SyncStatusIndicator,
  buildEnabledProtocolsList,
  getSelectedCommsProtocol,
} from '@/components/common/Primitives';
import { DataTable } from '@/components/common/DataTable';
import { NotFoundPage } from '@/components/layout/NotFoundPage';
import { LoginPage } from '@/features/auth/LoginPage';
import { createClusterSchema, eventFieldSchema } from '@sochiot/shared';
import { demoApiFetch, demoExportEventsCsv } from '@/lib/demoApi';
import { buildXlsxBytes, parseSpreadsheetFileToCsv } from '@/lib/spreadsheet';
import DashboardPage from '@/features/dashboard/DashboardPage';
import ClustersPage from '@/features/clusters/ClustersPage';
import HardwareModelsPage from '@/features/hardware-models/HardwareModelsPage';
import HardwareModelStudioPage from '@/features/hardware-models/HardwareModelStudioPage';
import TemplatesPage from '@/features/templates/TemplatesPage';
import TemplateDetailPage from '@/features/templates/TemplateBuilderPage';
import OtaFirmwarePage from '@/features/ota/OtaFirmwarePage';
import EventExplorerPage from '@/features/events/EventExplorerPage';
import MqttConfigPage from '@/features/mqtt/MqttConfigPage';
import ClusterSettingsPage from '@/features/clusters/ClusterSettingsPage';
import ClusterDevicesPage from '@/features/clusters/ClusterDevicesPage';
import ClusterHealthPage from '@/features/clusters/ClusterHealthPage';
import ClusterRulesPage from '@/features/clusters/ClusterRulesPage';
import BacnetCommsPage from '@/features/clusters/comms/BacnetCommsPage';
import OpcUaCommsPage from '@/features/clusters/comms/OpcUaCommsPage';

describe('SochIoT UI Components & Schemas', () => {
  it('renders StatCard, StatusBadge, and NotFoundPage accurately', () => {
    render(
      <MemoryRouter>
        <div>
          <StatCard label="Online Clusters" value={42} sublabel="Active MQTT" icon="bi-check" tone="success" />
          <StatusBadge status="ONLINE" />
          <SyncStatusIndicator label="Pin Map" inSync={true} version={3} />
          <NotFoundPage />
        </div>
      </MemoryRouter>
    );

    expect(screen.getByText('Online Clusters')).toBeInTheDocument();
    expect(screen.getByText('42')).toBeInTheDocument();
    expect(screen.getByText('ONLINE')).toBeInTheDocument();
    expect(screen.getByText('Pin Map: In Sync (v3)')).toBeInTheDocument();
    expect(screen.getByText('Page Not Found')).toBeInTheDocument();
    cleanup();
  });

  it('validates Cluster onboarding schema rules', () => {
    const bad = createClusterSchema.safeParse({
      name: 'A',
      hwId: 'bad',
      hardwareModelId: 'not-a-uuid',
      locationId: '',
      networkMode: 'ETHERNET',
      enabledProtocols: [],
    });
    expect(bad.success).toBe(false);

    const good = createClusterSchema.safeParse({
      name: 'MN309-Plant',
      hwId: '20e7c8e7df3c',
      hardwareModelId: '44444444-4444-4444-8444-444444444401',
      locationId: 'loc-1',
      networkMode: 'ETHERNET',
      enabledProtocols: ['MODBUS_RTU'],
    });
    expect(good.success).toBe(true);
  });

  it('validates Event Field snake_case and byteSize constraints', () => {
    const badField = eventFieldSchema.safeParse({
      addressMode: 'FC3',
      registerOrKey: '3,4196',
      fieldName: 'InvalidCamelCase',
      displayName: 'Voltage',
      byteSize: 3,
    });
    expect(badField.success).toBe(false);
  });

  it('filters DataTable safely without exposing password fields', () => {
    const rows = [
      { id: '1', name: 'Gateway Alpha', wifiPassword: 'secret-token-value' },
      { id: '2', name: 'Gateway Beta', wifiPassword: 'another-password' },
    ];
    render(
      <DataTable
        data={rows}
        columns={[{ key: 'name', header: 'Name', sortable: true }]}
      />
    );

    const input = screen.getByPlaceholderText('Filter table...');
    fireEvent.change(input, { target: { value: 'secret-token-value' } });
    expect(screen.getByText('No records found')).toBeInTheDocument();

    fireEvent.change(input, { target: { value: 'Beta' } });
    expect(screen.getByText('Gateway Beta')).toBeInTheDocument();
    expect(screen.queryByText('Gateway Alpha')).not.toBeInTheDocument();
    cleanup();
  });

  it('keeps only the selected protocol open in ProtocolTabs and disables the rest', () => {
    const enabledProtocols = buildEnabledProtocolsList('MODBUS_TCP', true);
    expect(enabledProtocols).toEqual(['MODBUS_TCP', 'ONBOARD_IO']);
    expect(getSelectedCommsProtocol(enabledProtocols)).toBe('MODBUS_TCP');

    render(
      <MemoryRouter>
        <ProtocolTabs
          clusterUuid="aba9bae9-7e31-4f50-9c7a-7dca5ecf738b"
          enabledProtocols={enabledProtocols}
          activeProtocol="MODBUS_TCP"
        />
      </MemoryRouter>
    );

    const tcpLink = screen.getByRole('link', { name: /Modbus TCP/i });
    expect(tcpLink).toHaveAttribute('href', '/clusters/aba9bae9-7e31-4f50-9c7a-7dca5ecf738b/comms/modbus-tcp');

    expect(screen.getByRole('button', { name: /Modbus RTU/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /BACnet/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /OPC UA/i })).toBeDisabled();
    cleanup();
  });

  it('renders LoginPage in standalone mode with demo credential helper', () => {
    render(<LoginPage />);
    expect(screen.getByText('Welcome Back')).toBeInTheDocument();
    expect(screen.getByText(/admin@sochiot\.com/)).toBeInTheDocument();
    cleanup();
  });

  it('supports standalone demo login, dashboard overview, and CSV export without backend', async () => {
    const login = await demoApiFetch<{ token: string; user: { email: string } }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: 'admin@sochiot.com', password: 'SochIoT@2026!' }),
    });
    expect(login.token).toBeTruthy();
    expect(login.user.email).toBe('admin@sochiot.com');

    const overview = await demoApiFetch<any>('/dashboard/overview');
    expect(overview.kpis.totalClusters).toBeGreaterThan(0);
    expect(overview.kpis.totalDevices).toBeGreaterThan(0);
    expect(Array.isArray(overview.deploymentMap.markers[0].devices)).toBe(true);
    expect(typeof overview.deploymentMap.sites[0].clusterCount).toBe('number');

    const csv = demoExportEventsCsv('');
    expect(csv).toContain('Timestamp,Device,ModuleId,Field,DisplayName,Value,Unit,Source');
    expect(csv).toContain('Chiller Energy Meter 01');
  });

  it('renders all main portal pages cleanly in standalone mode without crashing', async () => {
    if (typeof globalThis.ResizeObserver === 'undefined') {
      globalThis.ResizeObserver = class {
        observe() {}
        unobserve() {}
        disconnect() {}
      } as any;
    }
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const wrap = (node: React.ReactNode, initialPath = '/') => (
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={[initialPath]}>{node}</MemoryRouter>
      </QueryClientProvider>
    );

    render(wrap(<DashboardPage />));
    await waitFor(() => expect(screen.getAllByText('Noida Chiller Plant GW-01').length).toBeGreaterThan(0));
    cleanup();

    render(wrap(<ClustersPage />));
    await waitFor(() => expect(screen.getAllByText('Noida Chiller Plant GW-01').length).toBeGreaterThan(0));
    cleanup();

    render(wrap(<HardwareModelsPage />));
    await waitFor(() => expect(screen.getByText('SochIoT CDI-4G-ETH Rev 1')).toBeInTheDocument());
    cleanup();

    render(wrap(<TemplatesPage />));
    await waitFor(() => expect(screen.getByText('Schneider EM6400 Energy Meter')).toBeInTheDocument());
    cleanup();

    const tpls = await demoApiFetch<any[]>('/templates');
    if (tpls[0]?.id) {
      render(
        <QueryClientProvider client={qc}>
          <MemoryRouter initialEntries={[`/templates/${tpls[0].id}`]}>
            <Routes>
              <Route path="/templates/:id" element={<TemplateDetailPage />} />
            </Routes>
          </MemoryRouter>
        </QueryClientProvider>
      );
      await waitFor(() => expect(screen.getByText('Bulk Import Excel / CSV')).toBeInTheDocument());
      cleanup();
    }

    render(wrap(<OtaFirmwarePage />));
    await waitFor(() => expect(screen.getByText('Signed Firmware Releases')).toBeInTheDocument());
    cleanup();

    render(wrap(<EventExplorerPage />));
    await waitFor(() => expect(screen.getByText('Raw Event Explorer & Bulk Dump Monitor')).toBeInTheDocument());
    cleanup();

    render(wrap(<MqttConfigPage />));
    expect(screen.getAllByText('Create MQTT Config').length).toBeGreaterThan(0);
    cleanup();

    const clusterId = '33333333-3333-4333-8333-333333333301';
    render(
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={[`/clusters/${clusterId}/settings`]}>
          <Routes>
            <Route path="/clusters/:uuid/settings" element={<ClusterSettingsPage />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    );
    await waitFor(() => expect(screen.getByText('MQTT Topic Configuration')).toBeInTheDocument());
    cleanup();

    render(
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={[`/clusters/${clusterId}/devices`]}>
          <Routes>
            <Route path="/clusters/:uuid/devices" element={<ClusterDevicesPage />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    );
    await waitFor(() => expect(screen.getByText('Add Third Party')).toBeInTheDocument());
    cleanup();

    render(
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={[`/clusters/${clusterId}/health`]}>
          <Routes>
            <Route path="/clusters/:uuid/health" element={<ClusterHealthPage />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    );
    await waitFor(() => expect(screen.getByText('Remote Gateway Actions')).toBeInTheDocument());
    cleanup();

    render(
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={[`/clusters/${clusterId}/rules`]}>
          <Routes>
            <Route path="/clusters/:uuid/rules" element={<ClusterRulesPage />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    );
    await waitFor(() => expect(screen.getByText('High Chiller Load Shedding')).toBeInTheDocument());
    cleanup();

    const hwModels = await demoApiFetch<any[]>('/hardware-models');
    if (hwModels[0]?.id) {
      render(
        <QueryClientProvider client={qc}>
          <MemoryRouter initialEntries={[`/hardware-models/${hwModels[0].id}`]}>
            <Routes>
              <Route path="/hardware-models/:id" element={<HardwareModelStudioPage />} />
            </Routes>
          </MemoryRouter>
        </QueryClientProvider>
      );
      await waitFor(() => expect(screen.getByText('Clone Model')).toBeInTheDocument());
      expect(screen.getByText('Import Excel / CSV')).toBeInTheDocument();
      cleanup();
    }

    render(
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={[`/clusters/${clusterId}/comms/bacnet`]}>
          <Routes>
            <Route path="/clusters/:uuid/comms/bacnet" element={<BacnetCommsPage />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    );
    await waitFor(() => expect(screen.getByText(/BACnet Object Browser/i)).toBeInTheDocument());
    cleanup();

    render(
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={[`/clusters/${clusterId}/comms/opcua`]}>
          <Routes>
            <Route path="/clusters/:uuid/comms/opcua" element={<OpcUaCommsPage />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    );
    await waitFor(() => expect(screen.getByText('Notifications / sec')).toBeInTheDocument());
    expect(screen.getByText('OPC UA Quality Status Code Alerts')).toBeInTheDocument();
    cleanup();
  });

  it('builds and round-trip parses .xlsx Excel workbooks without external dependencies', async () => {
    const bytes = buildXlsxBytes(
      ['PIN', 'GPIO', 'INPUT/OUTPUT', 'FUNCTION', 'DATA TYPE', 'USE IN CIRCUIT'],
      [[4, 36, 'INPUT_ONLY', 'ANALOG INPUT', 'ANALOG', 'AI_1 — 4-20mA']],
      'PinMap',
    );
    const file = {
      name: 'pinmap.xlsx',
      arrayBuffer: async () => bytes.buffer,
      text: async () => '',
    } as unknown as File;

    const csv = await parseSpreadsheetFileToCsv(file);
    expect(csv).toContain('PIN,GPIO,INPUT/OUTPUT,FUNCTION,DATA TYPE,USE IN CIRCUIT');
    expect(csv).toContain('4,36,INPUT_ONLY,ANALOG INPUT,ANALOG,AI_1 — 4-20mA');
  });
});
