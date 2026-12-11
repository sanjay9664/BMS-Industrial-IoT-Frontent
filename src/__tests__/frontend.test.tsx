import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom/vitest';
import {
  ProtocolTabs,
  StatusBadge,
  StatCard,
  SyncStatusIndicator,
  buildEnabledProtocolsList,
  getSelectedCommsProtocol,
} from '@/components/ui/Primitives';
import { createClusterSchema, eventFieldSchema } from '@sochiot/shared';
import { demoApiFetch, demoExportEventsCsv } from '@/lib/demoApi';

describe('SochIoT UI Components & Schemas', () => {
  it('renders StatCard and StatusBadge accurately', () => {
    render(
      <div>
        <StatCard label="Online Clusters" value={42} sublabel="Active MQTT" icon="bi-check" tone="success" />
        <StatusBadge status="ONLINE" />
        <SyncStatusIndicator label="Pin Map" inSync={true} version={3} />
      </div>
    );

    expect(screen.getByText('Online Clusters')).toBeInTheDocument();
    expect(screen.getByText('42')).toBeInTheDocument();
    expect(screen.getByText('ONLINE')).toBeInTheDocument();
    expect(screen.getByText('Pin Map: In Sync (v3)')).toBeInTheDocument();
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
  });

  it('supports standalone demo login, dashboard overview, and CSV export without backend', async () => {
    const login = await demoApiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: 'admin@sochiot.com', password: 'SochIoT@2026!' }),
    });
    expect(login.token).toBeTruthy();
    expect(login.user.email).toBe('admin@sochiot.com');

    const overview = await demoApiFetch('/dashboard/overview');
    expect(overview.kpis.totalClusters).toBeGreaterThan(0);
    expect(overview.kpis.totalDevices).toBeGreaterThan(0);
    expect(Array.isArray(overview.deploymentMap.markers[0].devices)).toBe(true);
    expect(typeof overview.deploymentMap.sites[0].clusterCount).toBe('number');

    const csv = demoExportEventsCsv('');
    expect(csv).toContain('Timestamp,Device,ModuleId,Field,DisplayName,Value,Unit,Source');
    expect(csv).toContain('Chiller Energy Meter 01');
  });
});


