import React from 'react';
import { Box, Layers, Rocket } from 'lucide-react';
import { Modal } from '@/components/common/Primitives';

interface ConfigDevicesModalProps {
  open: boolean;
  activeMode?: 'TEMPLATES' | 'ENTITIES' | 'LAUNCHPAD';
  onClose: () => void;
  onSelect: (choice: 'TEMPLATES' | 'ENTITIES' | 'LAUNCHPAD') => void;
}

export function ConfigDevicesModal({
  open,
  activeMode,
  onClose,
  onSelect,
}: ConfigDevicesModalProps) {
  const cards = [
    {
      key: 'TEMPLATES' as const,
      title: 'Templates',
      subtitle: 'Device & Module Templates',
      accent: '#2563EB',
      softBg: '#EFF6FF',
      Icon: Layers,
    },
    {
      key: 'ENTITIES' as const,
      title: 'Entities',
      subtitle: 'Digital Twin of your Hardware',
      accent: '#0891B2',
      softBg: '#ECFEFF',
      Icon: Box,
    },
    {
      key: 'LAUNCHPAD' as const,
      title: 'Launchpad',
      subtitle: 'Connect your hardware to sochiot cloud',
      accent: '#0D9488',
      softBg: '#F0FDFA',
      Icon: Rocket,
    },
  ];

  return (
    <Modal open={open} size="lg" title="Config Devices" onClose={onClose}>
      <div className="row g-3 py-2">
        {cards.map(({ key, title, subtitle, accent, softBg, Icon }) => {
          const isCurrent = activeMode === key;
          return (
            <div key={key} className="col-md-4">
              <button
                type="button"
                className="w-100 h-100 text-center p-4 d-flex flex-column align-items-center position-relative ismart-config-card"
                style={{
                  borderColor: isCurrent ? accent : '#E2E8F0',
                  borderWidth: isCurrent ? 1.5 : 1,
                }}
                onClick={() => {
                  onClose();
                  onSelect(key);
                }}
              >
                {isCurrent && (
                  <span
                    className="badge rounded-pill position-absolute top-0 end-0 m-2"
                    style={{ fontSize: 10, backgroundColor: softBg, color: accent }}
                  >
                    Active
                  </span>
                )}
                <div
                  className="d-flex align-items-center justify-content-center rounded-4 mb-3"
                  style={{
                    width: 96,
                    height: 96,
                    border: `1.5px dashed ${isCurrent ? accent : '#CBD5E1'}`,
                    backgroundColor: softBg,
                  }}
                >
                  <Icon size={40} strokeWidth={1.6} color={accent} />
                </div>
                <div className="fw-bold mb-1" style={{ fontSize: 17, color: '#0F172A' }}>
                  {title}
                </div>
                <div className="text-muted" style={{ fontSize: 12.5, maxWidth: 185 }}>
                  {subtitle}
                </div>
              </button>
            </div>
          );
        })}
      </div>

      <div className="text-center text-muted pt-3 mt-2 border-top" style={{ fontSize: 13 }}>
        Entities are required to connect hardware to sochiot cloud
      </div>
    </Modal>
  );
}
