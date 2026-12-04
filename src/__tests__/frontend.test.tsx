import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { StatusBadge, StatCard, SyncStatusIndicator } from '@/components/ui/Primitives';
import { createClusterSchema, eventFieldSchema } from '@sochiot/shared';

vi.mock('next/navigation', () => ({
  usePathname: () => '/dashboard',
}));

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
});
