import React from 'react';
import type { LinuxGatewayConfig } from '@sochiot/shared';

export type LinuxStudioTab = 'INTERFACES' | 'EDGE' | 'CLOUD_SECURITY';

interface LinuxGatewayStudioProps {
  linuxTab: LinuxStudioTab;
  onTabChange: (tab: LinuxStudioTab) => void;
  gatewayConfig: LinuxGatewayConfig;
  onChange: (next: LinuxGatewayConfig) => void;
}

export function LinuxGatewayStudio({
  linuxTab,
  onTabChange,
  gatewayConfig,
  onChange,
}: LinuxGatewayStudioProps) {
  return (
    <div>
      <div className="sochiot-tabs">
        {[
          { key: 'INTERFACES' as const, label: '1. Gateway Ports & Environmental', icon: 'bi-hdd-network' },
          { key: 'EDGE' as const, label: '2. Edge Processing & Protocol Bridge', icon: 'bi-cpu' },
          { key: 'CLOUD_SECURITY' as const, label: '3. Multi-Cloud Connectors & Security', icon: 'bi-shield-lock' },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            className={`btn btn-link text-decoration-none sochiot-tab-link ${linuxTab === t.key ? 'active' : ''}`}
            onClick={() => onTabChange(t.key)}
          >
            <i className={`bi ${t.icon}`} />
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {linuxTab === 'INTERFACES' && (
        <div className="sochiot-card">
          <h2 className="section-heading mb-1">Industrial Gateway Interfaces &amp; Power Specifications</h2>
          <p className="text-label-xs mb-3">
            Configured according to HashStudioz Linux-Based Industrial IoT Gateway specifications (fixed appliance ports — no bare GPIO pin mapping).
          </p>

          <div className="row g-3">
            <div className="col-md-6">
              <div className="border rounded-3 p-3 h-100 bg-light">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="fw-bold" style={{ fontSize: 13 }}>
                    <i className="bi bi-usb-symbol me-2 text-primary" />
                    RS-485 Serial Interface
                  </span>
                  <div className="form-check form-switch mb-0">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={gatewayConfig.rs485Enabled}
                      onChange={(e) => onChange({ ...gatewayConfig, rs485Enabled: e.target.checked })}
                    />
                  </div>
                </div>
                <div className="row g-2">
                  <div className="col-6">
                    <label className="text-label-xs">Max Modbus Slaves (1–30)</label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      className="form-control form-control-sm bg-white"
                      value={gatewayConfig.rs485MaxSlaves}
                      onChange={(e) =>
                        onChange({
                          ...gatewayConfig,
                          rs485MaxSlaves: Math.min(30, Math.max(1, Number(e.target.value) || 30)),
                        })
                      }
                    />
                  </div>
                  <div className="col-6">
                    <label className="text-label-xs">Default Baud Rate</label>
                    <select
                      className="form-select form-select-sm bg-white"
                      value={gatewayConfig.rs485BaudRate}
                      onChange={(e) => onChange({ ...gatewayConfig, rs485BaudRate: Number(e.target.value) })}
                    >
                      {[4800, 9600, 19200, 38400, 57600, 115200].map((b) => (
                        <option key={b} value={b}>{b} bps</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="border rounded-3 p-3 h-100 bg-light">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="fw-bold" style={{ fontSize: 13 }}>
                    <i className="bi bi-reception-4 me-2 text-primary" />
                    4G LTE Cellular (Micro-SIM)
                  </span>
                  <div className="form-check form-switch mb-0">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={gatewayConfig.cellularLteEnabled}
                      onChange={(e) => onChange({ ...gatewayConfig, cellularLteEnabled: e.target.checked })}
                    />
                  </div>
                </div>
                <div className="row g-2 align-items-center">
                  <div className="col-6">
                    <label className="text-label-xs">Modem Category</label>
                    <select
                      className="form-select form-select-sm bg-white"
                      value={gatewayConfig.cellularCategory}
                      onChange={(e) => onChange({ ...gatewayConfig, cellularCategory: e.target.value as LinuxGatewayConfig['cellularCategory'] })}
                    >
                      <option value="CAT_1">4G LTE Cat 1</option>
                      <option value="CAT_4">4G LTE Cat 4</option>
                    </select>
                  </div>
                  <div className="col-6 pt-3">
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={gatewayConfig.cellularFailover}
                        onChange={(e) => onChange({ ...gatewayConfig, cellularFailover: e.target.checked })}
                      />
                      <label className="form-check-label" style={{ fontSize: 12 }}>Auto Failover</label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="border rounded-3 p-3 h-100 bg-light">
                <span className="fw-bold d-block mb-2" style={{ fontSize: 13 }}>
                  <i className="bi bi-ethernet me-2 text-primary" />
                  Ethernet (10/100 Mbps LAN/WAN) &amp; Wi-Fi
                </span>
                <div className="row g-2 align-items-center">
                  <div className="col-6">
                    <label className="text-label-xs">IP Assignment Mode</label>
                    <select
                      className="form-select form-select-sm bg-white"
                      value={gatewayConfig.ethernetMode}
                      onChange={(e) => onChange({ ...gatewayConfig, ethernetMode: e.target.value as LinuxGatewayConfig['ethernetMode'] })}
                    >
                      <option value="DHCP">DHCP Client</option>
                      <option value="STATIC_IP">Static LAN/WAN IP</option>
                    </select>
                  </div>
                  <div className="col-6 pt-3">
                    <div className="form-check form-switch">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={gatewayConfig.wifiEnabled}
                        onChange={(e) => onChange({ ...gatewayConfig, wifiEnabled: e.target.checked })}
                      />
                      <label className="form-check-label" style={{ fontSize: 12 }}>Wi-Fi Variant Enabled</label>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="border rounded-3 p-3 h-100 bg-light">
                <span className="fw-bold d-block mb-2" style={{ fontSize: 13 }}>
                  <i className="bi bi-lightning-charge me-2 text-primary" />
                  Power, Operating Temp &amp; Industrial Toughness
                </span>
                <div className="row g-2">
                  <div className="col-6">
                    <label className="text-label-xs">DC Input Range</label>
                    <input
                      className="form-control form-control-sm bg-white"
                      value={gatewayConfig.powerSupplyRange}
                      onChange={(e) => onChange({ ...gatewayConfig, powerSupplyRange: e.target.value })}
                    />
                  </div>
                  <div className="col-6">
                    <label className="text-label-xs">Operating Temp</label>
                    <input
                      className="form-control form-control-sm bg-white"
                      value={gatewayConfig.operatingTempRange}
                      onChange={(e) => onChange({ ...gatewayConfig, operatingTempRange: e.target.value })}
                    />
                  </div>
                  <div className="col-12">
                    <div className="form-check form-switch mt-1">
                      <input
                        className="form-check-input"
                        type="checkbox"
                        checked={gatewayConfig.esdSurgeProtection}
                        onChange={(e) => onChange({ ...gatewayConfig, esdSurgeProtection: e.target.checked })}
                      />
                      <label className="form-check-label" style={{ fontSize: 12 }}>Integrated ESD &amp; Surge Suppression</label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {linuxTab === 'EDGE' && (
        <div className="sochiot-card">
          <h2 className="section-heading mb-1">Edge Intelligence, Protocol Conversion &amp; Buffering</h2>
          <p className="text-label-xs mb-3">
            Embedded Linux / OpenWrt (128 MB RAM) edge telemetry normalization and custom script runtime.
          </p>

          <div className="row g-3">
            <div className="col-md-6">
              <div className="border rounded-3 p-3 h-100 bg-light">
                <div className="fw-bold mb-2" style={{ fontSize: 13 }}>Protocol Bridge &amp; Data Buffering</div>
                <div className="form-check form-switch mb-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={gatewayConfig.convertModbusToJson}
                    onChange={(e) => onChange({ ...gatewayConfig, convertModbusToJson: e.target.checked })}
                  />
                  <label className="form-check-label" style={{ fontSize: 12.5 }}>
                    Convert Modbus RTU / TCP Registers to JSON
                  </label>
                </div>
                <div className="form-check form-switch mb-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={gatewayConfig.offlineBuffering}
                    onChange={(e) => onChange({ ...gatewayConfig, offlineBuffering: e.target.checked })}
                  />
                  <label className="form-check-label" style={{ fontSize: 12.5 }}>
                    Offline Telemetry Buffering on Outage
                  </label>
                </div>
                <div className="form-check form-switch mb-0">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={gatewayConfig.edgeFiltering}
                    onChange={(e) => onChange({ ...gatewayConfig, edgeFiltering: e.target.checked })}
                  />
                  <label className="form-check-label" style={{ fontSize: 12.5 }}>
                    Local Edge Filtering &amp; Threshold Pre-Processing
                  </label>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="border rounded-3 p-3 h-100 bg-light">
                <div className="fw-bold mb-2" style={{ fontSize: 13 }}>Custom Edge Script Execution</div>
                <div className="mb-2">
                  <label className="text-label-xs">Runtime Language</label>
                  <select
                    className="form-select form-select-sm bg-white"
                    value={gatewayConfig.edgeScriptLanguage}
                    onChange={(e) => onChange({ ...gatewayConfig, edgeScriptLanguage: e.target.value as LinuxGatewayConfig['edgeScriptLanguage'] })}
                  >
                    <option value="PYTHON">Python (OpenWrt Edge SDK)</option>
                    <option value="CPP">C++ Native Daemon</option>
                    <option value="NONE">Disabled</option>
                  </select>
                </div>
                {gatewayConfig.edgeScriptLanguage !== 'NONE' && (
                  <div>
                    <label className="text-label-xs">Script Entrypoint Path</label>
                    <input
                      className="form-control form-control-sm font-monospace bg-white"
                      value={gatewayConfig.edgeScriptEntry}
                      onChange={(e) => onChange({ ...gatewayConfig, edgeScriptEntry: e.target.value })}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {linuxTab === 'CLOUD_SECURITY' && (
        <div className="sochiot-card">
          <h2 className="section-heading mb-1">Multi-Cloud Connectors, OpenVPN &amp; TLS 1.3 Security</h2>
          <p className="text-label-xs mb-3">
            Cloud integration profile and bi-directional secure remote PLC tunneling without a public static IP.
          </p>

          <div className="row g-3">
            <div className="col-md-6">
              <div className="border rounded-3 p-3 h-100 bg-light">
                <label className="fw-bold mb-2 d-block" style={{ fontSize: 13 }}>Primary Cloud Connector</label>
                <select
                  className="form-select bg-white mb-2"
                  value={gatewayConfig.cloudTarget}
                  onChange={(e) => onChange({ ...gatewayConfig, cloudTarget: e.target.value as LinuxGatewayConfig['cloudTarget'] })}
                >
                  <option value="SOCHIOT_MQTT">SochIoT Control Plane (MQTT)</option>
                  <option value="AWS_IOT_CORE">AWS IoT Core</option>
                  <option value="AZURE_IOT">Microsoft Azure IoT</option>
                  <option value="GOOGLE_CLOUD">Google Cloud IoT</option>
                  <option value="THINGSBOARD">ThingsBoard</option>
                  <option value="PRIVATE_MQTT">Private MQTT Broker</option>
                  <option value="HTTP_REST">HTTP / HTTPS REST API</option>
                </select>
                <div className="text-label-xs">
                  Supports standardized JSON payloads over MQTT or HTTPS endpoints.
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="border rounded-3 p-3 h-100 bg-light">
                <div className="fw-bold mb-2" style={{ fontSize: 13 }}>Security &amp; Remote Tunneling</div>
                <div className="form-check form-switch mb-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={gatewayConfig.openVpnEnabled}
                    onChange={(e) => onChange({ ...gatewayConfig, openVpnEnabled: e.target.checked })}
                  />
                  <label className="form-check-label" style={{ fontSize: 12.5 }}>
                    OpenVPN Client Tunnel (Remote PLC Programming, No Static IP)
                  </label>
                </div>
                <div className="form-check form-switch mb-2">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={gatewayConfig.tls13Enabled}
                    onChange={(e) => onChange({ ...gatewayConfig, tls13Enabled: e.target.checked })}
                  />
                  <label className="form-check-label" style={{ fontSize: 12.5 }}>
                    TLS 1.3 Transport Encryption
                  </label>
                </div>
                <div className="form-check form-switch mb-0">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={gatewayConfig.firewallEnabled}
                    onChange={(e) => onChange({ ...gatewayConfig, firewallEnabled: e.target.checked })}
                  />
                  <label className="form-check-label" style={{ fontSize: 12.5 }}>
                    Embedded Linux Firewall Protection
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
