import React, { useCallback, useEffect, useState } from 'react';
import { RefreshCw, Rocket, Settings } from 'lucide-react';
import { PageHeader } from '@/components/common/Primitives';
import { getStoredToken, isStandaloneMode } from '@/lib/api';
import { useUiStore } from '@/stores/uiStore';
import { ConfigDevicesModal } from './devices/ConfigDevicesModal';
import { TemplatesWorkspace } from './devices/TemplatesWorkspace';
import { EntitiesWorkspace } from './devices/EntitiesWorkspace';
import { apiJsonRequest, fetchDevicesAndModulesFromBackend } from './ismartApi';
import { useIsmartStore } from './ismartStore';

const CONFIG_API_BASE = import.meta.env.VITE_CONFIG_API_URL || '/api/config/v1';

type WorkspaceMode = 'ENTITIES' | 'TEMPLATES' | 'LAUNCHPAD';

export default function IsmartDevicesModulesPage() {
  const addToast = useUiStore((s) => s.addToast);
  const locations = useIsmartStore((s) => s.locations);
  const setLocations = useIsmartStore((s) => s.setLocations);
  const setNetworkTemplates = useIsmartStore((s) => s.setNetworkTemplates);
  const setModuleTypes = useIsmartStore((s) => s.setModuleTypes);
  const setModuleTemplates = useIsmartStore((s) => s.setModuleTemplates);
  const setDeviceTemplates = useIsmartStore((s) => s.setDeviceTemplates);
  const setNetworkingGateways = useIsmartStore((s) => s.setNetworkingGateways);
  const setGatewayClaims = useIsmartStore((s) => s.setGatewayClaims);
  const setModuleGroups = useIsmartStore((s) => s.setModuleGroups);
  const setDeviceEntities = useIsmartStore((s) => s.setDeviceEntities);

  const [mode, setMode] = useState<WorkspaceMode>('ENTITIES');
  const [configModalOpen, setConfigModalOpen] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const liveBackendEnabled = !isStandaloneMode();

  const syncAll = useCallback(async () => {
    if (!liveBackendEnabled) return;
    if (!getStoredToken()) {
      setSyncError('Not signed in to BMS Backend. Please sign in first to load Templates, Gateways & Devices.');
      return;
    }
    setSyncing(true);
    setSyncError(null);
    try {
      const data = await fetchDevicesAndModulesFromBackend();
      setLocations(data.locations);
      setNetworkTemplates(data.networkTemplates);
      setModuleTypes(data.moduleTypes);
      setModuleTemplates(data.moduleTemplates);
      setDeviceTemplates(data.deviceTemplates);
      setNetworkingGateways(data.networkingGateways);
      setGatewayClaims(data.gatewayClaims);
      setModuleGroups(data.moduleGroups);
      setDeviceEntities(data.deviceEntities);
    } catch (err) {
      setSyncError(err instanceof Error ? err.message : 'Failed to sync Devices & Modules from backend');
    } finally {
      setSyncing(false);
    }
  }, [
    liveBackendEnabled,
    setLocations,
    setNetworkTemplates,
    setModuleTypes,
    setModuleTemplates,
    setDeviceTemplates,
    setNetworkingGateways,
    setGatewayClaims,
    setModuleGroups,
    setDeviceEntities,
  ]);

  useEffect(() => {
    void syncAll();
  }, [syncAll]);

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
          <div className="d-flex flex-wrap align-items-center gap-2">
            {liveBackendEnabled && (
              <button
                type="button"
                className="btn btn-sm btn-sochiot-outline"
                disabled={syncing}
                onClick={() => void syncAll()}
              >
                <RefreshCw size={14} className={syncing ? 'spin' : ''} />
                <span>{syncing ? 'Syncing...' : 'Sync Backend'}</span>
              </button>
            )}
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
          </div>
        }
      />

      {syncError && (
        <div className="alert alert-warning py-2 px-3 small mb-3 d-flex justify-content-between align-items-center">
          <span>Backend sync warning: {syncError}</span>
          <button type="button" className="btn btn-sm btn-link p-0" onClick={() => void syncAll()}>
            Retry
          </button>
        </div>
      )}

      {mode === 'TEMPLATES' && <TemplatesWorkspace onSyncBackend={syncAll} />}
      {mode === 'ENTITIES' && <EntitiesWorkspace onSyncBackend={syncAll} />}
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
            onClick={async () => {
              if (liveBackendEnabled && getStoredToken()) {
                try {
                  const firstSite = locations.find(
                    (l) => l.type === 'SITE_BUILDING' && !Number.isNaN(Number(l.id))
                  );
                  const siteId = firstSite ? Number(firstSite.id) : 1;
                  await apiJsonRequest(CONFIG_API_BASE, `/sites/${siteId}/launchpad/discover`, {
                    method: 'POST',
                    body: '{}',
                  });
                  await syncAll();
                  addToast({
                    type: 'success',
                    title: 'Launchpad Discovery Complete',
                    message: `Scanned Site ${siteId} via Config Engine.`,
                  });
                } catch (err) {
                  addToast({
                    type: 'error',
                    title: 'Discovery Failed',
                    message: err instanceof Error ? err.message : 'Unable to reach Config Engine launchpad.',
                  });
                }
                return;
              }
              addToast({
                type: 'info',
                title: 'Launchpad Scan Started',
                message: 'Listening for unlinked hardware announcements.',
              });
            }}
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
