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
import { AppSidebar } from '@/components/layout/AppShell';
import IsmartLocationsPage from '@/features/ismart/IsmartLocationsPage';
import IsmartDevicesModulesPage from '@/features/ismart/IsmartDevicesModulesPage';
import IsmartRuleEnginePage from '@/features/ismart/IsmartRuleEnginePage';
import IsmartReportsPage from '@/features/ismart/IsmartReportsPage';
import { useIsmartStore } from '@/features/ismart/ismartStore';
import UserManagementPage from '@/features/users/UserManagementPage';
import { extractRolePermissionCodes } from '@/features/users/userApi';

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
    await waitFor(() => expect(screen.getByRole('heading', { name: 'Rule Engine' })).toBeInTheDocument());
    expect(screen.getByRole('button', { name: /Create Rule & Notification/i })).toBeInTheDocument();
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

  it('renders AppSidebar with iSmartAccess BMS below Device & Assets and all iSmartAccess pages cleanly', () => {
    if (typeof globalThis.ResizeObserver === 'undefined') {
      globalThis.ResizeObserver = class {
        observe() {}
        unobserve() {}
        disconnect() {}
      } as any;
    }

    render(
      <MemoryRouter initialEntries={['/ismart/report-and-analytics']}>
        <AppSidebar />
      </MemoryRouter>
    );
    expect(screen.getByText('Dashboard')).toBeInTheDocument();
    expect(screen.getByText('User Management')).toBeInTheDocument();
    expect(screen.getByText('Device & Assets')).toBeInTheDocument();
    expect(screen.getByText('Report')).toBeInTheDocument();
    expect(screen.queryByText('iSmartAccess BMS')).not.toBeInTheDocument();
    expect(screen.getByText('Location')).toBeInTheDocument();
    expect(screen.getByText('Devices & Modules')).toBeInTheDocument();
    expect(screen.queryByText('Device Templates')).not.toBeInTheDocument();
    expect(screen.queryByText('Rule Engine')).not.toBeInTheDocument();
    expect(screen.getByText('Report & Analytics')).toBeInTheDocument();
    expect(screen.queryByText('Access Control')).not.toBeInTheDocument();
    expect(screen.queryByText('System User')).not.toBeInTheDocument();
    cleanup();

    const wrap = (node: React.ReactNode) => <MemoryRouter>{node}</MemoryRouter>;
    localStorage.removeItem('sochiot_ismart_bms_v1');

    // Starts cleanly with zero dummy seed data
    expect(useIsmartStore.getState().locations).toHaveLength(0);
    expect(useIsmartStore.getState().networkingGateways).toHaveLength(0);
    expect(useIsmartStore.getState().networkTemplates).toHaveLength(0);
    expect(useIsmartStore.getState().deviceEntities).toHaveLength(0);
    expect(useIsmartStore.getState().rules).toHaveLength(0);

    render(wrap(<IsmartLocationsPage />));
    expect(screen.getByRole('heading', { name: 'Locations' })).toBeInTheDocument();
    expect(screen.getByText('No Locations Added Yet')).toBeInTheDocument();
    // Create first Company from scratch
    fireEvent.click(screen.getAllByRole('button', { name: /Add Company/i })[0]);
    fireEvent.change(screen.getByPlaceholderText(/Enter Company name/i), {
      target: { value: 'Acme Corp' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Create Company/i }));
    expect(screen.getByRole('heading', { name: 'Acme Corp' })).toBeInTheDocument();
    fireEvent.click(screen.getByLabelText('Actions for Acme Corp'));
    expect(screen.getAllByText('Add Organization').length).toBeGreaterThan(0);
    expect(screen.getAllByText('View Details').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Scope').length).toBeGreaterThan(0);
    fireEvent.click(screen.getByLabelText('Show Map'));
    expect(screen.getByTestId('ismart-leaflet-map')).toBeInTheDocument();
    cleanup();

    render(wrap(<IsmartDevicesModulesPage />));
    expect(screen.getByRole('heading', { name: 'Entities' })).toBeInTheDocument();
    expect(screen.getByText(/No Networking Gateways added yet/i)).toBeInTheDocument();
    // Switch to Templates via Config Devices -> create Network Template from scratch
    fireEvent.click(screen.getByRole('button', { name: 'Config Devices' }));
    expect(screen.getByText('Device & Module Templates')).toBeInTheDocument();
    fireEvent.click(screen.getByText('Device & Module Templates'));
    expect(screen.getByText(/No Network Templates added yet/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Add Network Node Template/i }));
    expect(screen.getByText('Field Type')).toBeInTheDocument();
    expect(screen.getByText('Data Type')).toBeInTheDocument();
    const nameInputs = screen.getAllByPlaceholderText('Name');
    fireEvent.change(nameInputs[0], { target: { value: 'NET_TPL_1' } });
    fireEvent.change(screen.getByPlaceholderText('Display Name'), { target: { value: 'Baud Rate' } });
    fireEvent.change(nameInputs[1], { target: { value: 'baudrate' } });
    fireEvent.click(screen.getByRole('button', { name: /^Add$/i }));
    fireEvent.click(screen.getByRole('tab', { name: /Network Template/i }));
    expect(screen.getByText('NET_TPL_1')).toBeInTheDocument();
    fireEvent.click(screen.getByText('NET_TPL_1'));
    expect(screen.getByText('View Network Template')).toBeInTheDocument();
    expect(screen.getByText('Baud Rate')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Back to List/i }));
    fireEvent.click(screen.getByRole('button', { name: /Import Template/i }));
    expect(screen.getByText(/Upload Excel \/ CSV Template File/i)).toBeInTheDocument();
    expect(screen.queryByPlaceholderText(/\{"name": "SUNSTAR_V3"\}/i)).not.toBeInTheDocument();
    fireEvent.click(screen.getAllByRole('button', { name: 'Cancel' })[0]);
    // Switch back to Entities -> create Networking Hardware & open View Networking Hardware
    fireEvent.click(screen.getByRole('button', { name: 'Config Devices' }));
    fireEvent.click(screen.getByText('Digital Twin of your Hardware'));
    fireEvent.click(screen.getByRole('button', { name: /Create Networking Hardware/i }));
    expect(screen.getByRole('heading', { name: 'Create Networking Hardware' })).toBeInTheDocument();
    fireEvent.change(screen.getByPlaceholderText('Network Hardware'), { target: { value: 'GW-LIVE-01' } });
    fireEvent.click(screen.getByRole('button', { name: /^Create$/i }));
    fireEvent.click(screen.getByRole('tab', { name: /Networking Gateway/i }));
    expect(screen.getByText('GW-LIVE-01')).toBeInTheDocument();
    fireEvent.click(screen.getByText('GW-LIVE-01'));
    expect(screen.getByText('View Networking Hardware')).toBeInTheDocument();
    expect(screen.getByText('Network Fields')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Back to List/i }));
    cleanup();

    render(wrap(<IsmartRuleEnginePage />));
    expect(screen.getByRole('heading', { name: 'Rule Engine' })).toBeInTheDocument();
    expect(screen.getByText('No Data')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Create Rule & Notification/i }));
    fireEvent.click(screen.getByRole('button', { name: /Configure Push notifications/i }));
    expect(screen.getByText('Notification Settings')).toBeInTheDocument();
    const notifCancels = screen.getAllByRole('button', { name: 'Cancel' });
    fireEvent.click(notifCancels[notifCancels.length - 1]);
    fireEvent.click(screen.getByRole('button', { name: /Add Condition/i }));
    expect(screen.getByText('Create Condition')).toBeInTheDocument();
    const condCancels = screen.getAllByRole('button', { name: 'Cancel' });
    fireEvent.click(condCancels[condCancels.length - 1]);
    fireEvent.click(screen.getByRole('button', { name: /Add Consequence/i }));
    expect(screen.getByText('Create Consequence')).toBeInTheDocument();
    cleanup();

    render(wrap(<IsmartReportsPage />));
    expect(screen.getByRole('heading', { name: 'Reports' })).toBeInTheDocument();
    expect(screen.getByText('Total Buildings')).toBeInTheDocument();
    expect(screen.getByText('Linked Clusters')).toBeInTheDocument();
    expect(screen.getByText('Linked Panels')).toBeInTheDocument();
    expect(screen.getByText('Linked Devices')).toBeInTheDocument();
    expect(screen.getByText('Realtime Events')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /Audit Logs/i }));
    expect(screen.queryByText('Shashank')).not.toBeInTheDocument();
    expect(screen.getByText('Select Date Range')).toBeInTheDocument();
    cleanup();
  });

  it('supports Gateway Edit/Suspend, Pending Claims Approve/Reject, and Device Module Edit preserving siblings', async () => {
    localStorage.removeItem('sochiot_ismart_bms_v1');
    useIsmartStore.setState({
      gatewayClaims: [
        {
          id: 'claim-1',
          siteId: 1,
          locationPath: 'Main Site',
          hardwareId: 'HW-CLAIM-01',
          claimStatus: 'PENDING',
        },
        {
          id: 'claim-2',
          siteId: 1,
          locationPath: 'Main Site',
          hardwareId: 'HW-CLAIM-02',
          claimStatus: 'PENDING',
        },
      ],
      networkingGateways: [
        {
          id: 'gw-100',
          siteId: 1,
          name: 'GW-ALPHA',
          hardwareId: 'gw-alpha-id',
          hardwareMode: 'Online',
          locationPath: 'Main Site',
          hardwareType: 'Cluster',
          connectionType: 'Have Device Nodes',
          templateName: 'tpl-1',
          numberOfNodes: 1,
          icon: 'AccessPoint',
          mobilityType: 'Static',
          networkFields: [],
          lastUpdated: 'now',
          gatewayStatus: 'ONLINE',
          telemetryIntervalSec: 30,
          recoveryWindowSec: 30,
        },
      ],
      deviceEntities: [
        {
          id: 'dev-100',
          siteId: 1,
          name: 'METER-100',
          hardwareId: 'meter-100-sn',
          hardwareMode: 'Online',
          locationPath: 'Main Site',
          parentNode: 'GW-ALPHA',
          connectionType: 'Through Network Hardware',
          templateName: 'SUNSTAR',
          icon: 'Device',
          mobilityType: 'Static',
          modules: [
            {
              moduleName: 'READ',
              moduleNumber: '1',
              moduleType: 'general',
              moduleSubType: 'PARM',
              sochiotFieldName: 'voltage',
              dataType: 'FLOAT',
              unit: 'V',
            },
            {
              moduleName: 'WRITE',
              moduleNumber: '2',
              moduleType: 'general',
              moduleSubType: 'WRITE',
              sochiotFieldName: 'relay',
              dataType: 'BOOLEAN',
            },
          ],
          lastUpdated: 'now',
        },
      ],
    });

    render(
      <MemoryRouter>
        <IsmartDevicesModulesPage />
      </MemoryRouter>
    );

    // 1. Pending Gateway Claims Approve & Reject popups
    expect(screen.getByText('Pending Gateway Claims')).toBeInTheDocument();
    expect(screen.getByText('HW-CLAIM-01')).toBeInTheDocument();

    const approveBtns = screen.getAllByRole('button', { name: /Approve/i });
    fireEvent.click(approveBtns[0]);
    expect(screen.getByText('Approve Gateway Claim')).toBeInTheDocument();
    fireEvent.change(screen.getByPlaceholderText(/ec24d719/i), {
      target: { value: 'ec24d719-c74d-4b2c-bf5f-4787fbfb2537' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Confirm Approve/i }));
    await waitFor(() =>
      expect(
        useIsmartStore.getState().gatewayClaims.find((c) => c.id === 'claim-1')?.claimStatus
      ).toBe('APPROVED')
    );

    const rejectBtns = screen.getAllByRole('button', { name: /Reject/i });
    fireEvent.click(rejectBtns[0]);
    expect(screen.getByText('Reject Gateway Claim')).toBeInTheDocument();
    fireEvent.change(screen.getByPlaceholderText(/Explain why this hardware claim is rejected/i), {
      target: { value: 'Unauthorized serial' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Confirm Reject/i }));
    await waitFor(() =>
      expect(
        useIsmartStore.getState().gatewayClaims.find((c) => c.id === 'claim-2')?.claimStatus
      ).toBe('REJECTED')
    );

    // 2. Gateway Edit & Settings + Suspend
    fireEvent.click(screen.getByText('GW-ALPHA'));
    expect(screen.getByText('View Networking Hardware')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /^Edit$/i }));
    expect(screen.getByText('Gateway Settings')).toBeInTheDocument();
    fireEvent.change(screen.getByDisplayValue('GW-ALPHA'), {
      target: { value: 'GW-ALPHA-UPDATED' },
    });
    fireEvent.click(screen.getByRole('button', { name: /^Save$/i }));
    await waitFor(() =>
      expect(useIsmartStore.getState().networkingGateways[0].name).toBe('GW-ALPHA-UPDATED')
    );

    fireEvent.click(screen.getByRole('button', { name: /^Suspend$/i }));
    expect(screen.getByText(/Suspend Gateway — GW-ALPHA-UPDATED/i)).toBeInTheDocument();
    fireEvent.change(screen.getByPlaceholderText(/Enter reason \(1-240 characters\)/i), {
      target: { value: 'Maintenance window' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Confirm Suspend/i }));
    await waitFor(() =>
      expect(useIsmartStore.getState().networkingGateways[0].gatewayStatus).toBe('SUSPENDED')
    );
    fireEvent.click(screen.getByRole('button', { name: /Back to List/i }));

    // 3. Device Module Edit via Pencil preserving sibling modules
    fireEvent.click(screen.getByRole('tab', { name: /Devices/i }));
    fireEvent.click(screen.getByText('METER-100'));
    expect(screen.getByText('Module templates')).toBeInTheDocument();
    fireEvent.click(screen.getByTitle('Edit READ'));
    expect(screen.getByText('Edit Module Instance')).toBeInTheDocument();
    fireEvent.change(screen.getByDisplayValue('READ'), {
      target: { value: 'READ_VOLTAGE' },
    });
    fireEvent.click(screen.getByRole('button', { name: /^Save$/i }));
    await waitFor(() => {
      const mods = useIsmartStore.getState().deviceEntities[0].modules;
      expect(mods).toHaveLength(2);
      expect(mods[0].moduleName).toBe('READ_VOLTAGE');
      expect(mods[1].moduleName).toBe('WRITE');
    });
    cleanup();
  });

  it('renders UserManagementPage cleanly and supports creating users and switching to Roles tab', async () => {
    localStorage.removeItem('sochiot_demo_users_v1');
    localStorage.removeItem('sochiot_demo_roles_v1');
    const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });

    render(
      <QueryClientProvider client={qc}>
        <MemoryRouter initialEntries={['/users']}>
          <UserManagementPage />
        </MemoryRouter>
      </QueryClientProvider>
    );

    await waitFor(() => expect(screen.getByText('Platform Admin')).toBeInTheDocument());
    expect(screen.getByRole('heading', { name: 'User Management' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Add User/i }));
    expect(screen.getByText('Create New User')).toBeInTheDocument();
    const pwdToggle = screen.getByRole('button', { name: /Show password/i });
    fireEvent.click(pwdToggle);
    expect(screen.getByRole('button', { name: /Hide password/i })).toBeInTheDocument();
    fireEvent.change(screen.getByPlaceholderText(/Rajesh Padhi/i), {
      target: { value: 'Neha Sharma' },
    });
    fireEvent.change(screen.getByPlaceholderText(/rajesh@sochiot.com/i), {
      target: { value: 'neha@sochiot.com' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Create User/i }));
    await waitFor(() => expect(screen.getByText('Neha Sharma')).toBeInTheDocument());

    expect(
      extractRolePermissionCodes({
        id: 'r-str-1',
        name: 'String Perm Role',
        isPredefined: true,
        permissions: ['user:read', 'site:read'],
      })
    ).toEqual(['user:read', 'site:read']);
    fireEvent.click(screen.getByRole('tab', { name: /Roles & Permissions/i }));
    await waitFor(() => expect(screen.getByText('Site Administrator')).toBeInTheDocument());
    cleanup();
  });
});
