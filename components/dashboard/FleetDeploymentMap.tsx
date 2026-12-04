'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Activity,
  Building2,
  Cpu,
  ExternalLink,
  Factory,
  Globe,
  Grid,
  Layers,
  MapPin,
  Radio,
  Satellite,
  Server,
  Wifi,
} from 'lucide-react';
import { EmptyState, StatusBadge } from '@/components/ui/Primitives';

export interface MapSite {
  id: string;
  code: string;
  name: string;
  siteType: string;
  city?: string | null;
  address?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  clusterCount: number;
  onlineClusterCount: number;
  deviceCount: number;
}

export interface MapDevice {
  deviceUuid: string;
  name: string;
  protocol: string;
  status: string;
  hwId?: string | null;
}

export interface MapMarker {
  gatewayUuid: string;
  name: string;
  hwId: string;
  status: string;
  hardwareModel: string;
  networkMode: string;
  enabledProtocols: string[];
  locationId: string;
  locationName: string;
  locationCode: string;
  city?: string | null;
  siteType?: string;
  latitude?: number | null;
  longitude?: number | null;
  ipAddress?: string | null;
  signalRssiDbm?: number | null;
  lastSeenAt?: string | null;
  deviceCount: number;
  devices: MapDevice[];
}

type MapLayerMode = 'STREET' | 'SATELLITE' | 'OSM' | 'OFFLINE_GRID';

const TILE_LAYERS: Record<Exclude<MapLayerMode, 'OFFLINE_GRID'>, { url: string; maxZoom: number }> = {
  STREET: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    maxZoom: 19,
  },
  SATELLITE: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    maxZoom: 19,
  },
  OSM: {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    maxZoom: 19,
  },
};

export function FleetDeploymentMap({
  sites,
  markers,
}: {
  sites: MapSite[];
  markers: MapMarker[];
}) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);
  const markerLayerRef = useRef<any>(null);

  const [viewMode, setViewMode] = useState<MapLayerMode>('STREET');
  const [selectedGatewayUuid, setSelectedGatewayUuid] = useState<string | null>(
    markers[0]?.gatewayUuid || null
  );
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>(
    markers[0]?.locationId || sites[0]?.id || null
  );

  useEffect(() => {
    if (!selectedGatewayUuid && markers.length > 0) {
      setSelectedGatewayUuid(markers[0].gatewayUuid);
      setSelectedSiteId(markers[0].locationId);
    }
  }, [markers, selectedGatewayUuid]);

  const geoPoints = useMemo(() => {
    const pts: Array<{ lat: number; lng: number }> = [];
    for (const s of sites) {
      if (typeof s.latitude === 'number' && typeof s.longitude === 'number') {
        pts.push({ lat: s.latitude, lng: s.longitude });
      }
    }
    for (const m of markers) {
      if (typeof m.latitude === 'number' && typeof m.longitude === 'number') {
        pts.push({ lat: m.latitude, lng: m.longitude });
      }
    }
    return pts;
  }, [sites, markers]);

  // Initialize & update Leaflet Geo Map with keyless realistic tiles (Esri Street / Satellite / OSM)
  useEffect(() => {
    if (viewMode === 'OFFLINE_GRID' || !mapContainerRef.current) {
      if (viewMode === 'OFFLINE_GRID' && mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        tileLayerRef.current = null;
        markerLayerRef.current = null;
      }
      return;
    }

    let cancelled = false;

    const init = async () => {
      const L = (await import('leaflet')).default;
      if (!document.getElementById('sochiot-leaflet-css')) {
        const link = document.createElement('link');
        link.id = 'sochiot-leaflet-css';
        link.rel = 'stylesheet';
        link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
        document.head.appendChild(link);
      }

      if (cancelled || !mapContainerRef.current) return;

      if (!mapInstanceRef.current) {
        const map = L.map(mapContainerRef.current, {
          center: geoPoints[0] ? [geoPoints[0].lat, geoPoints[0].lng] : [18.7606, 73.8636],
          zoom: 6,
          zoomControl: true,
          attributionControl: false,
        });

        markerLayerRef.current = L.layerGroup().addTo(map);
        mapInstanceRef.current = map;
      }

      const map = mapInstanceRef.current;

      // Switch tile layer cleanly
      const layerCfg = TILE_LAYERS[viewMode];
      if (tileLayerRef.current) {
        map.removeLayer(tileLayerRef.current);
      }
      tileLayerRef.current = L.tileLayer(layerCfg.url, {
        maxZoom: layerCfg.maxZoom,
      }).addTo(map);

      const group = markerLayerRef.current;
      group.clearLayers();

      // Plot Site Footprint Markers
      for (const s of sites) {
        if (typeof s.latitude !== 'number' || typeof s.longitude !== 'number') continue;

        const hasOnline = s.onlineClusterCount > 0;
        const badgeBg = hasOnline ? '#061A33' : '#334155';
        const siteIcon = L.divIcon({
          className: '',
          html: `<div style="transform:translate(-50%,-50%);width:max-content;display:inline-flex;align-items:center;gap:6px;padding:4px 9px;border-radius:8px;background:${badgeBg};color:#fff;border:2px solid #fff;box-shadow:0 4px 14px rgba(6,26,51,0.35);font-family:Inter,sans-serif;font-size:11px;font-weight:600;white-space:nowrap;">
            <span style="width:7px;height:7px;border-radius:2px;background:#06C7F5;display:inline-block;"></span>
            <span>${s.city || s.code}</span>
            <span style="background:rgba(255,255,255,0.18);padding:1px 6px;border-radius:999px;font-size:10px;">${s.clusterCount} GW</span>
          </div>`,
          iconSize: [0, 0],
          iconAnchor: [0, 0],
        });

        const siteMarker = L.marker([s.latitude, s.longitude], { icon: siteIcon, zIndexOffset: 100 });
        siteMarker.bindPopup(
          `<div style="font-family:Inter,sans-serif;min-width:200px;">
            <div style="font-weight:700;color:#061A33;font-size:13px;">${s.name}</div>
            <div style="font-size:11px;color:#64748B;margin-bottom:6px;">${s.code} · ${s.address || s.city || s.siteType}</div>
            <div style="font-size:12px;"><strong>${s.clusterCount}</strong> Gateway(s) · <strong>${s.deviceCount}</strong> Sub-Device(s)</div>
          </div>`
        );
        siteMarker.on('click', () => {
          setSelectedSiteId(s.id);
          const firstCluster = markers.find((m) => m.locationId === s.id);
          setSelectedGatewayUuid(firstCluster?.gatewayUuid || null);
        });
        siteMarker.addTo(group);
      }

      // Plot Gateway Cluster Pins slightly above site badge with pointer stem
      markers.forEach((m, idx) => {
        if (typeof m.latitude !== 'number' || typeof m.longitude !== 'number') return;
        const color =
          m.status === 'ONLINE'
            ? '#16A36A'
            : m.status === 'PENDING_APPROVAL'
              ? '#E9A23B'
              : '#DC4545';
        const isSelected = m.gatewayUuid === selectedGatewayUuid;
        const latOffset = 0.08 + idx * 0.03;

        const gwIcon = L.divIcon({
          className: '',
          html: `<div style="transform:translate(-50%,-100%);width:max-content;display:flex;flex-direction:column;align-items:center;">
            <div style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:${color};color:#fff;border:2px solid ${isSelected ? '#061A33' : '#fff'};box-shadow:0 6px 18px rgba(0,0,0,0.28);font-family:Inter,sans-serif;font-size:11.5px;font-weight:700;white-space:nowrap;">
              <span style="width:7px;height:7px;border-radius:50%;background:#fff;display:inline-block;"></span>
              <span>${m.name}</span>
              <span style="background:rgba(6,26,51,0.32);padding:1px 6px;border-radius:999px;font-size:10.5px;">${m.deviceCount} Dev</span>
            </div>
            <div style="width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:7px solid ${isSelected ? '#061A33' : color};margin-top:-1px;"></div>
          </div>`,
          iconSize: [0, 0],
          iconAnchor: [0, 0],
        });

        const gwMarker = L.marker([m.latitude + latOffset, m.longitude], {
          icon: gwIcon,
          zIndexOffset: isSelected ? 500 : 300,
        });
        gwMarker.bindPopup(
          `<div style="font-family:Inter,sans-serif;min-width:220px;">
            <div style="font-weight:700;color:#061A33;font-size:13px;">${m.name}</div>
            <div style="font-size:11px;color:#64748B;margin-bottom:6px;">HW ID: <code>${m.hwId}</code> · ${m.hardwareModel}</div>
            <div style="font-size:12px;margin-bottom:4px;">Location: <strong>${m.locationName}</strong></div>
            <div style="font-size:12px;margin-bottom:4px;">Status: <strong style="color:${color};">${m.status}</strong> · Sub-Devices: <strong>${m.deviceCount}</strong></div>
            ${m.ipAddress ? `<div style="font-size:11px;color:#64748B;">IP: ${m.ipAddress} · RSSI: ${m.signalRssiDbm ?? '—'} dBm</div>` : ''}
          </div>`
        );
        gwMarker.on('click', () => {
          setSelectedGatewayUuid(m.gatewayUuid);
          setSelectedSiteId(m.locationId);
        });
        gwMarker.addTo(group);
      });

      if (geoPoints.length > 1) {
        const bounds = L.latLngBounds(geoPoints.map((p) => [p.lat, p.lng]));
        map.fitBounds(bounds, { padding: [60, 60], maxZoom: 12 });
      } else if (geoPoints.length === 1) {
        map.setView([geoPoints[0].lat, geoPoints[0].lng], 11);
      }

      setTimeout(() => map.invalidateSize(), 150);
    };

    void init();

    return () => {
      cancelled = true;
    };
  }, [viewMode, sites, markers, geoPoints, selectedGatewayUuid]);

  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const focusCoordinates = (lat?: number | null, lng?: number | null) => {
    if (
      viewMode !== 'OFFLINE_GRID' &&
      mapInstanceRef.current &&
      typeof lat === 'number' &&
      typeof lng === 'number'
    ) {
      mapInstanceRef.current.flyTo([lat, lng], 12, { duration: 0.6 });
    }
  };

  const selectedMarker = markers.find((m) => m.gatewayUuid === selectedGatewayUuid) || null;
  const selectedSite = sites.find((s) => s.id === selectedSiteId) || null;
  const totalDevicesCount = markers.reduce((sum, m) => sum + m.deviceCount, 0);

  // Offline SVG Grid coordinate projection helper
  const offlineBounds = useMemo(() => {
    if (geoPoints.length === 0) {
      return { minLat: 8, maxLat: 30, minLng: 68, maxLng: 90 };
    }
    const lats = geoPoints.map((p) => p.lat);
    const lngs = geoPoints.map((p) => p.lng);
    const padLat = Math.max(1.5, (Math.max(...lats) - Math.min(...lats)) * 0.25);
    const padLng = Math.max(1.5, (Math.max(...lngs) - Math.min(...lngs)) * 0.25);
    return {
      minLat: Math.min(...lats) - padLat,
      maxLat: Math.max(...lats) + padLat,
      minLng: Math.min(...lngs) - padLng,
      maxLng: Math.max(...lngs) + padLng,
    };
  }, [geoPoints]);

  const projectPoint = (lat: number, lng: number) => {
    const xPct =
      ((lng - offlineBounds.minLng) / Math.max(0.01, offlineBounds.maxLng - offlineBounds.minLng)) *
      100;
    const yPct =
      100 -
      ((lat - offlineBounds.minLat) / Math.max(0.01, offlineBounds.maxLat - offlineBounds.minLat)) *
        100;
    return {
      x: Math.min(88, Math.max(12, xPct)),
      y: Math.min(84, Math.max(16, yPct)),
    };
  };

  return (
    <div className="sochiot-card mb-4">
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
        <div className="d-flex align-items-center gap-2">
          <MapPin size={17} color="#069FF0" />
          <div>
            <h2 className="section-heading">Site &amp; Device Deployment Map</h2>
            <div className="text-label-xs">
              Live geographic overview of installed Gateways, Sites, and connected BMS Sub-Devices
            </div>
          </div>
        </div>

        <div className="d-flex flex-wrap align-items-center gap-2">
          <span
            className="d-inline-flex align-items-center gap-1 px-2 py-1 rounded-pill border bg-light fw-medium"
            style={{ fontSize: 11.5, borderColor: 'var(--sochiot-border)' }}
          >
            <Building2 size={12} color="#061A33" />
            <span>{sites.length} Site(s)</span>
          </span>
          <span
            className="d-inline-flex align-items-center gap-1 px-2 py-1 rounded-pill border bg-light fw-medium"
            style={{ fontSize: 11.5, borderColor: 'var(--sochiot-border)' }}
          >
            <Server size={12} color="#16A36A" />
            <span>{markers.length} Gateway(s)</span>
          </span>
          <span
            className="d-inline-flex align-items-center gap-1 px-2 py-1 rounded-pill border bg-light fw-medium"
            style={{ fontSize: 11.5, borderColor: 'var(--sochiot-border)' }}
          >
            <Cpu size={12} color="#069FF0" />
            <span>{totalDevicesCount} Sub-Device(s)</span>
          </span>

          <div className="btn-group btn-group-sm">
            <button
              type="button"
              className={`btn ${viewMode === 'STREET' ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
              onClick={() => setViewMode('STREET')}
            >
              <Globe size={13} />
              <span>Street</span>
            </button>
            <button
              type="button"
              className={`btn ${viewMode === 'SATELLITE' ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
              onClick={() => setViewMode('SATELLITE')}
            >
              <Satellite size={13} />
              <span>Satellite</span>
            </button>
            <button
              type="button"
              className={`btn ${viewMode === 'OSM' ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
              onClick={() => setViewMode('OSM')}
            >
              <Layers size={13} />
              <span>OSM</span>
            </button>
            <button
              type="button"
              className={`btn ${viewMode === 'OFFLINE_GRID' ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`}
              onClick={() => setViewMode('OFFLINE_GRID')}
            >
              <Grid size={13} />
              <span>Offline</span>
            </button>
          </div>
        </div>
      </div>

      {sites.length === 0 && markers.length === 0 ? (
        <EmptyState
          icon={<MapPin size={20} />}
          title="No Site Locations Configured"
          message="Add Locations and onboard Clusters to visualize device deployment on the map."
        />
      ) : (
        <div className="row g-3">
          {/* Map Canvas */}
          <div className="col-12 col-xl-8">
            <div
              className="position-relative rounded-3 border overflow-hidden"
              style={{
                height: 410,
                borderColor: 'var(--sochiot-border)',
                backgroundColor: '#E8EFF7',
              }}
            >
              {viewMode !== 'OFFLINE_GRID' ? (
                <div ref={mapContainerRef} style={{ width: '100%', height: '100%' }} />
              ) : (
                <div
                  className="w-100 h-100 position-relative"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, #DCE6F2 1px, transparent 1px), linear-gradient(to bottom, #DCE6F2 1px, transparent 1px)',
                    backgroundSize: '36px 36px',
                    backgroundColor: '#F8FBFF',
                  }}
                >
                  <div className="position-absolute top-0 start-0 p-2 px-3 text-label-xs fw-semibold">
                    Offline Local Coordinate Grid (Zero-Internet Local On-Prem Mode)
                  </div>

                  {sites.map((s) => {
                    if (typeof s.latitude !== 'number' || typeof s.longitude !== 'number') return null;
                    const pt = projectPoint(s.latitude, s.longitude);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setSelectedSiteId(s.id);
                          const gw = markers.find((m) => m.locationId === s.id);
                          setSelectedGatewayUuid(gw?.gatewayUuid || null);
                        }}
                        className="btn p-0 border-0 position-absolute translate-middle text-start"
                        style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                      >
                        <div
                          className="px-2 py-1 rounded-3 border bg-white d-flex align-items-center gap-2"
                          style={{
                            borderColor: selectedSiteId === s.id ? '#069FF0' : '#CBD5E1',
                            boxShadow: 'var(--sochiot-shadow)',
                          }}
                        >
                          <span
                            className="d-inline-flex align-items-center justify-content-center rounded-2"
                            style={{
                              width: 24,
                              height: 24,
                              backgroundColor: s.onlineClusterCount > 0 ? '#16A36A' : '#061A33',
                              color: '#fff',
                            }}
                          >
                            {s.siteType === 'PLANT' ? <Factory size={13} /> : <Building2 size={13} />}
                          </span>
                          <div>
                            <div className="fw-bold" style={{ fontSize: 11.5, color: '#061A33' }}>
                              {s.city || s.code}
                            </div>
                            <div className="text-label-xs" style={{ fontSize: 10 }}>
                              {s.clusterCount} GW · {s.deviceCount} Dev
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Map Legend Overlay */}
              <div
                className="position-absolute bottom-0 start-0 m-2 px-2 py-1 rounded-3 border bg-white d-flex flex-wrap align-items-center gap-3"
                style={{
                  zIndex: 500,
                  fontSize: 11,
                  borderColor: 'var(--sochiot-border)',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
                }}
              >
                <span className="d-inline-flex align-items-center gap-1">
                  <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#16A36A' }} />
                  Online Gateway
                </span>
                <span className="d-inline-flex align-items-center gap-1">
                  <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#DC4545' }} />
                  Offline
                </span>
                <span className="d-inline-flex align-items-center gap-1">
                  <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#E9A23B' }} />
                  Pending
                </span>
                <span className="d-inline-flex align-items-center gap-1">
                  <span style={{ width: 9, height: 9, borderRadius: 3, backgroundColor: '#061A33' }} />
                  Site Location
                </span>
              </div>
            </div>
          </div>

          {/* Right Deployment Inspector Panel */}
          <div
            className="col-12 col-xl-4 d-flex flex-column gap-2"
            style={{ maxHeight: 410, overflowY: 'auto' }}
          >
            <div className="border rounded-3 p-2 bg-light" style={{ borderColor: 'var(--sochiot-border)' }}>
              <div className="text-label-xs fw-semibold text-uppercase px-1 mb-1">
                Installed Locations &amp; Gateways
              </div>
              <div className="d-flex flex-column gap-1">
                {sites.map((s) => {
                  const siteClusters = markers.filter((m) => m.locationId === s.id);
                  const isSiteActive = selectedSiteId === s.id;
                  return (
                    <div
                      key={s.id}
                      role="button"
                      onClick={() => {
                        setSelectedSiteId(s.id);
                        setSelectedGatewayUuid(siteClusters[0]?.gatewayUuid || null);
                        focusCoordinates(s.latitude, s.longitude);
                      }}
                      className={`p-2 rounded-2 border bg-white ${isSiteActive ? 'border-primary' : ''}`}
                      style={{ cursor: 'pointer' }}
                    >
                      <div className="d-flex justify-content-between align-items-center gap-2">
                        <div className="d-flex align-items-center gap-2 min-w-0">
                          {s.siteType === 'PLANT' ? (
                            <Factory size={14} color="#061A33" />
                          ) : (
                            <Building2 size={14} color="#069FF0" />
                          )}
                          <div className="text-truncate fw-semibold" style={{ fontSize: 12.5, color: 'var(--sochiot-navy)' }}>
                            {s.name}
                          </div>
                        </div>
                        <StatusBadge
                          status={s.onlineClusterCount > 0 ? 'ONLINE' : s.clusterCount > 0 ? 'OFFLINE' : 'INFO'}
                          label={`${s.clusterCount} GW · ${s.deviceCount} Dev`}
                        />
                      </div>
                      <div className="text-label-xs mt-1 d-flex justify-content-between">
                        <span>{s.city || s.siteType} ({s.code})</span>
                        {typeof s.latitude === 'number' && typeof s.longitude === 'number' && (
                          <span>{s.latitude.toFixed(2)}°N, {s.longitude.toFixed(2)}°E</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {selectedMarker ? (
              <div className="border rounded-3 p-3 bg-white flex-grow-1" style={{ borderColor: 'var(--sochiot-border)' }}>
                <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                  <div>
                    <div className="fw-bold" style={{ fontSize: 13.5, color: 'var(--sochiot-navy)' }}>
                      {selectedMarker.name}
                    </div>
                    <div className="text-label-xs">
                      <code>{selectedMarker.hwId}</code> · {selectedMarker.hardwareModel}
                    </div>
                  </div>
                  <StatusBadge status={selectedMarker.status} />
                </div>

                <div className="d-flex flex-wrap gap-2 mb-2 text-label-xs">
                  <span className="d-inline-flex align-items-center gap-1">
                    <Wifi size={12} color="#069FF0" />
                    {selectedMarker.networkMode} {selectedMarker.ipAddress ? `(${selectedMarker.ipAddress})` : ''}
                  </span>
                  {selectedMarker.signalRssiDbm !== null && selectedMarker.signalRssiDbm !== undefined && (
                    <span className="d-inline-flex align-items-center gap-1">
                      <Radio size={12} color="#16A36A" />
                      {selectedMarker.signalRssiDbm} dBm
                    </span>
                  )}
                </div>

                <div className="text-label-xs fw-semibold text-uppercase mb-1">
                  Connected Sub-Devices ({selectedMarker.devices.length})
                </div>
                {selectedMarker.devices.length > 0 ? (
                  <div className="d-flex flex-column gap-1 mb-2">
                    {selectedMarker.devices.map((d) => (
                      <div
                        key={d.deviceUuid}
                        className="px-2 py-1 rounded-2 border d-flex justify-content-between align-items-center"
                        style={{ fontSize: 12, borderColor: 'var(--sochiot-border)', backgroundColor: '#F8FAFC' }}
                      >
                        <div className="d-flex align-items-center gap-1 text-truncate">
                          <Cpu size={12} color="#069FF0" />
                          <span className="fw-medium text-truncate">{d.name}</span>
                        </div>
                        <div className="d-flex align-items-center gap-1 flex-shrink-0">
                          <code style={{ fontSize: 10.5 }}>{d.protocol}</code>
                          <StatusBadge status={d.status} />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-label-xs mb-2">No sub-devices attached to this gateway yet.</div>
                )}

                <div className="d-flex flex-wrap gap-2 pt-1">
                  <Link
                    href={`/clusters/${selectedMarker.gatewayUuid}/settings`}
                    className="btn btn-sm btn-sochiot-primary"
                    style={{ fontSize: 11.5 }}
                  >
                    <ExternalLink size={12} />
                    <span>Open Workspace</span>
                  </Link>
                  <Link
                    href={`/events?clusterUuid=${selectedMarker.gatewayUuid}`}
                    className="btn btn-sm btn-sochiot-outline"
                    style={{ fontSize: 11.5 }}
                  >
                    <Activity size={12} />
                    <span>Live Events</span>
                  </Link>
                </div>
              </div>
            ) : selectedSite ? (
              <div className="border rounded-3 p-3 bg-white flex-grow-1" style={{ borderColor: 'var(--sochiot-border)' }}>
                <div className="fw-bold mb-1" style={{ fontSize: 13.5, color: 'var(--sochiot-navy)' }}>
                  {selectedSite.name}
                </div>
                <div className="text-label-xs mb-2">
                  {selectedSite.address || selectedSite.city || selectedSite.siteType}
                </div>
                <div className="text-label-xs mb-2">
                  No gateways deployed at this site yet.
                </div>
                <Link href="/clusters" className="btn btn-sm btn-sochiot-outline" style={{ fontSize: 11.5 }}>
                  + Provision Cluster Here
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
