import React, { useEffect, useMemo, useRef } from 'react';
import { Building, Eye, MapPin } from 'lucide-react';
import { StatusBadge } from '@/components/common/Primitives';
import type { IsmartLocationNode } from '../ismartStore';
import { formatLocationTypeLabel } from './locationHelpers';

interface LocationMapViewProps {
  locations: IsmartLocationNode[];
  height?: number;
  singleNode?: IsmartLocationNode | null;
  onSelectNode?: (node: IsmartLocationNode) => void;
  onViewNode?: (node: IsmartLocationNode) => void;
}

export function LocationMapView({
  locations,
  height = 460,
  singleNode = null,
  onSelectNode,
  onViewNode,
}: LocationMapViewProps) {
  const mapRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<any>(null);
  const layerGroupRef = useRef<any>(null);

  const geoNodes = useMemo(() => {
    const source = singleNode ? [singleNode] : locations;
    return source.filter(
      (loc) => typeof loc.latitude === 'number' && typeof loc.longitude === 'number'
    );
  }, [locations, singleNode]);

  useEffect(() => {
    if (!mapRef.current) return;
    if (typeof navigator !== 'undefined' && /jsdom/i.test(navigator.userAgent)) return;

    let cancelled = false;

    const initMap = async () => {
      try {
        const L = (await import('leaflet')).default;
        if (!document.getElementById('sochiot-leaflet-css')) {
          const link = document.createElement('link');
          link.id = 'sochiot-leaflet-css';
          link.rel = 'stylesheet';
          link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
          document.head.appendChild(link);
        }

        if (cancelled || !mapRef.current) return;

        const center: [number, number] = geoNodes[0]
          ? [geoNodes[0].latitude!, geoNodes[0].longitude!]
          : [28.59, 77.35];

        if (!leafletMapRef.current) {
          const map = L.map(mapRef.current, {
            center,
            zoom: singleNode ? 14 : 11,
            zoomControl: true,
            attributionControl: false,
          });
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(
            map
          );
          layerGroupRef.current = L.layerGroup().addTo(map);
          leafletMapRef.current = map;
        }

        const map = leafletMapRef.current;
        const group = layerGroupRef.current;
        group.clearLayers();

        const bounds: Array<[number, number]> = [];
        for (const loc of geoNodes) {
          const lat = loc.latitude!;
          const lng = loc.longitude!;
          bounds.push([lat, lng]);

          const marker = L.circleMarker([lat, lng], {
            radius: singleNode ? 10 : 8,
            color: '#FFFFFF',
            weight: 2,
            fillColor: '#0284C7',
            fillOpacity: 0.92,
          });

          marker.bindPopup(
            `<div style="min-width:170px;font-family:inherit">` +
              `<div style="font-weight:700;font-size:13px;margin-bottom:3px">${loc.name}</div>` +
              `<div style="font-size:11px;color:#475569">${formatLocationTypeLabel(loc.type)} · ${loc.code}</div>` +
              `<div style="font-size:11px;color:#64748B;margin-top:3px">${loc.city || ''} ${loc.state || ''}</div>` +
              `</div>`
          );

          marker.on('click', () => {
            onSelectNode?.(loc);
          });

          marker.addTo(group);
        }

        if (bounds.length > 1) {
          map.fitBounds(bounds, { padding: [32, 32], maxZoom: 13 });
        } else if (bounds.length === 1) {
          map.setView(bounds[0], singleNode ? 14 : 12);
        }
      } catch {
        // Ignore map rendering errors in headless / offline test environments
      }
    };

    initMap();

    return () => {
      cancelled = true;
    };
  }, [geoNodes, singleNode, onSelectNode]);

  useEffect(() => {
    return () => {
      if (leafletMapRef.current) {
        try {
          leafletMapRef.current.remove();
        } catch {
          // ignore
        }
        leafletMapRef.current = null;
        layerGroupRef.current = null;
      }
    };
  }, []);

  return (
    <div className={singleNode ? '' : 'sochiot-card'}>
      {!singleNode && (
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
          <div>
            <h2 className="section-heading mb-0">Geo-Located Sites / Buildings Map</h2>
            <div className="text-label-xs">
              Showing {geoNodes.length} geo-located Site / Building locations
            </div>
          </div>
        </div>
      )}

      <div
        ref={mapRef}
        data-testid="ismart-leaflet-map"
        className="rounded-3 border position-relative overflow-hidden"
        style={{
          height,
          borderColor: 'var(--sochiot-border)',
          background: 'linear-gradient(135deg, #F0F9FF 0%, #ECFEFF 100%)',
        }}
      >
        {geoNodes.length === 0 && (
          <div className="h-100 d-flex flex-column align-items-center justify-content-center text-muted gap-2 p-3">
            <MapPin size={24} />
            <div className="fw-semibold">No Latitude / Longitude coordinates configured</div>
          </div>
        )}
      </div>

      {!singleNode && geoNodes.length > 0 && (
        <div className="row g-2 mt-2">
          {geoNodes.map((loc) => (
            <div key={loc.id} className="col-md-6 col-xl-4">
              <div
                className="p-2 px-3 rounded-3 border d-flex justify-content-between align-items-center gap-2 h-100"
                style={{ borderColor: 'var(--sochiot-border)', backgroundColor: '#F8FAFC' }}
              >
                <div className="d-flex align-items-start gap-2 overflow-hidden">
                  <Building size={16} className="mt-1 flex-shrink-0 text-primary" />
                  <div className="overflow-hidden">
                    <div className="fw-semibold text-truncate" style={{ fontSize: 13 }}>
                      {loc.name}
                    </div>
                    <div className="text-label-xs text-truncate">
                      {loc.city || '--'} · <code>{loc.latitude?.toFixed(4)}, {loc.longitude?.toFixed(4)}</code>
                    </div>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-1 flex-shrink-0">
                  <StatusBadge status="INFO" label={formatLocationTypeLabel(loc.type)} />
                  {onViewNode && (
                    <button
                      type="button"
                      className="btn btn-sm btn-sochiot-outline py-1 px-2"
                      title="View Details"
                      onClick={() => onViewNode(loc)}
                    >
                      <Eye size={13} />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
