import React, { useState } from 'react';
import { Rocket, Settings } from 'lucide-react';
import { PageHeader } from '@/components/common/Primitives';
import { useUiStore } from '@/stores/uiStore';
import { ConfigDevicesModal } from './devices/ConfigDevicesModal';
import { TemplatesWorkspace } from './devices/TemplatesWorkspace';
import { EntitiesWorkspace } from './devices/EntitiesWorkspace';

type WorkspaceMode = 'ENTITIES' | 'TEMPLATES' | 'LAUNCHPAD';

export default function IsmartDevicesModulesPage() {
  const addToast = useUiStore((s) => s.addToast);
  const [mode, setMode] = useState<WorkspaceMode>('ENTITIES');
  const [configModalOpen, setConfigModalOpen] = useState(false);

  const pageMeta =
    mode === 'TEMPLATES'
      ? {
          title: 'Templates',
          subtitle: 'Define Network Templates, Module Types, Module Templates, and Device Templates',
        }
      : mode === 'LAUNCHPAD'
        ? {
            title: 'Launchpad',
            subtitle: 'Discover and onboard physical gateways & hardware nodes to SochIoT cloud',
          }
        : {
            title: 'Entities',
            subtitle: 'Digital twin hierarchy — Networking Gateway, Module Groups & Devices',
          };

  return (
    <div>
      <PageHeader
        title={pageMeta.title}
        subtitle={pageMeta.subtitle}
        breadcrumbs={[
          { label: 'iSmartAccess BMS', href: '/ismart/locations' },
          { label: 'Devices & Modules' },
          { label: pageMeta.title },
        ]}
        actions={
          <button
            type="button"
            className="btn btn-sm d-inline-flex align-items-center gap-2 fw-semibold px-3 py-2 rounded-3"
            style={{
              backgroundColor: '#EEF2FF',
              color: '#1D4ED8',
              border: '1px solid #C7D2FE',
              boxShadow: 'rgba(149, 157, 165, 0.2) 0px 8px 24px',
            }}
            onClick={() => setConfigModalOpen(true)}
          >
            <Settings size={15} />
            <span>Config Devices</span>
          </button>
        }
      />

      {mode === 'TEMPLATES' && <TemplatesWorkspace />}
      {mode === 'ENTITIES' && <EntitiesWorkspace />}
      {mode === 'LAUNCHPAD' && (
        <div className="sochiot-elevated-card p-5 text-center">
          <div
            className="d-inline-flex align-items-center justify-content-center rounded-4 mb-3"
            style={{ width: 72, height: 72, backgroundColor: '#F0FDFA', color: '#0D9488' }}
          >
            <Rocket size={34} />
          </div>
          <h5 className="fw-bold mb-1" style={{ color: '#0F172A' }}>
            Launchpad Hardware Onboarding
          </h5>
          <p className="text-muted mx-auto mb-4" style={{ maxWidth: 460, fontSize: 13.5 }}>
            Scan for online gateways and unlinked edge hardware ready to bind with your Entities.
          </p>
          <button
            type="button"
            className="btn btn-sochiot-primary px-4"
            onClick={() =>
              addToast({
                type: 'info',
                title: 'Launchpad Scan Started',
                message: 'Listening for unlinked hardware announcements.',
              })
            }
          >
            Discover Hardware
          </button>
        </div>
      )}

      <ConfigDevicesModal
        open={configModalOpen}
        activeMode={mode}
        onClose={() => setConfigModalOpen(false)}
        onSelect={(choice) => setMode(choice)}
      />
    </div>
  );
}
