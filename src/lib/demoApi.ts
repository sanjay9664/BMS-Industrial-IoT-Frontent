import { buildHwPinMapPayload, MCU_DEFINITIONS, McuFamily } from '@sochiot/shared';

const STORAGE_KEY = 'sochiot_demo_db_v1';

interface DemoDb {
  tenants: any[];
  locations: any[];
  hardwareModels: any[];
  templates: any[];
  clusters: any[];
  devices: any[];
  opcuaEndpoints: any[];
  otaReleases: any[];
  otaDeployments: any[];
  alarms: any[];
  events: any[];
  commands: any[];
}

function makeDefaultPins(mcuFamily: McuFamily) {
  const def = MCU_DEFINITIONS[mcuFamily] || MCU_DEFINITIONS['ESP32-S3-WROOM'];
  if (!def || def.pins.length === 0) return [];
  return def.pins.map((p) => {
    const isRx = p.gpioNum === 16 || p.gpioNum === 18;
    const isTx = p.gpioNum === 17;
    const busFunction =
      p.gpioName === 'GND'
        ? 'GND'
        : p.gpioName === '3V3'
          ? '3V3'
          : p.gpioName === 'EN'
            ? 'RESET'
            : p.gpioNum === 17 || p.gpioNum === 18
              ? 'UART'
              : 'NOT USE';
    const logicalTag =
      p.gpioNum === 18
        ? 'MODBUS_RS485_RX'
        : p.gpioNum === 17
          ? 'MODBUS_RS485_TX'
          : p.gpioNum === 21
            ? 'MODBUS_DE_RE'
            : '';
    return {
      pinNumber: p.pinNumber,
      gpioName: p.gpioName,
      gpioNum: p.gpioNum,
      directionMode: p.inputOnly ? 'INPUT_ONLY' : isRx ? 'RX-2' : isTx ? 'TX-2' : 'PASSIVE',
      busFunction,
      dataType: busFunction === 'UART' ? 'UART' : 'PASSIVE',
      logicalTag,
      circuitUse: logicalTag ? `RS485 (${logicalTag})` : '',
      activeLogic: 'ACTIVE_HIGH',
      defaultState: 'FLOAT',
      notes: '',
    };
  });
}

function createInitialDb(): DemoDb {
  const now = Date.now();
  const iso = (offsetMin = 0) => new Date(now - offsetMin * 60_000).toISOString();

  const hw1Id = '11111111-1111-4111-8111-111111111101';
  const hw2Id = '11111111-1111-4111-8111-111111111102';

  const tpl1Id = '22222222-2222-4222-8222-222222222201';
  const tpl2Id = '22222222-2222-4222-8222-222222222202';
  const tpl3Id = '22222222-2222-4222-8222-222222222203';

  const cl1Id = '33333333-3333-4333-8333-333333333301';
  const cl2Id = '33333333-3333-4333-8333-333333333302';
  const cl3Id = '33333333-3333-4333-8333-333333333303';

  const dev1Id = '44444444-4444-4444-8444-444444444401';
  const dev2Id = '44444444-4444-4444-8444-444444444402';
  const dev3Id = '44444444-4444-4444-8444-444444444403';
  const dev4Id = '44444444-4444-4444-8444-444444444404';

  return {
    tenants: [
      { id: 'tenant-alpha', name: 'SochIoT Alpha Plant' },
      { id: 'tenant-beta', name: 'Beta Industrial Campus' },
    ],
    locations: [
      {
        id: 'loc-noida-01',
        tenantId: 'tenant-alpha',
        code: 'NOIDA-62',
        name: 'Noida Sector 62 Plant',
        siteType: 'PLANT',
        address: 'Plot B-24, Sector 62',
        city: 'Noida',
        latitude: 28.6279,
        longitude: 77.3649,
        timezone: 'Asia/Kolkata',
      },
      {
        id: 'loc-mumbai-02',
        tenantId: 'tenant-alpha',
        code: 'MUM-MIDC',
        name: 'Mumbai MIDC Substation',
        siteType: 'SUBSTATION',
        address: 'MIDC Phase II, Andheri East',
        city: 'Mumbai',
        latitude: 19.1136,
        longitude: 72.8697,
        timezone: 'Asia/Kolkata',
      },
      {
        id: 'loc-blr-03',
        tenantId: 'tenant-alpha',
        code: 'BLR-EC',
        name: 'Bengaluru Tech Campus',
        siteType: 'BUILDING',
        address: 'Electronic City Phase 1',
        city: 'Bengaluru',
        latitude: 12.8452,
        longitude: 77.6602,
        timezone: 'Asia/Kolkata',
      },
    ],
    hardwareModels: [
      {
        id: hw1Id,
        name: 'SochIoT CDI-4G-ETH Rev 1',
        modelCode: 'SOCHIOT_CDI_R1',
        mcuFamily: 'ESP32-S3-WROOM',
        pcbRevision: 'Rev 1.0',
        description: 'Industrial DIN-rail ESP32-S3 Gateway with Isolated RS485, Ethernet W5500 & 4G LTE',
        i2cFreqHz: 100000,
        pinMapVersion: 3,
        pinMappings: makeDefaultPins('ESP32-S3-WROOM'),
        i2cExpanders: [
          {
            id: 'exp-pcf-1',
            chipAlias: 'PCF_OUT_1',
            chipType: 'PCF8574',
            i2cBus: 0,
            i2cHexAddr: '0x20',
            intGpio: 15,
            channelMap: { P0: 'RELAY_CHILLER', P1: 'RELAY_AHU', P2: 'ALARM_BEACON' },
          },
        ],
        gatewayConfigJson: null,
        updatedAt: iso(120),
      },
      {
        id: hw2Id,
        name: 'SochIoT Edge Node WROOM-32',
        modelCode: 'SOCHIOT_EDGE_32',
        mcuFamily: 'ESP32-WROOM-32',
        pcbRevision: 'Rev 2.1',
        description: 'Compact RS485 + Wi-Fi Sub-Metering Controller',
        i2cFreqHz: 100000,
        pinMapVersion: 1,
        pinMappings: makeDefaultPins('ESP32-WROOM-32'),
        i2cExpanders: [],
        gatewayConfigJson: null,
        updatedAt: iso(480),
      },
    ],
    templates: [
      {
        id: tpl1Id,
        tenantId: 'tenant-alpha',
        name: 'Schneider EM6400 Energy Meter',
        category: 'Energy Meter',
        protocol: 'MODBUS_RTU',
        description: '3-Phase Multifunction Energy & Power Quality Meter',
        version: 2,
        isActive: true,
        modules: [
          {
            id: 'mod-em-1',
            templateId: tpl1Id,
            name: 'Electrical Telemetry',
            modNumber: 1,
            moduleType: 'MODBUS_RTU',
            subType: 'TELEMETRY',
            pollIntervalSec: 5,
            mqttPublishIntervalSec: 30,
            fields: [
              {
                id: 'fld-em-1',
                moduleId: 'mod-em-1',
                fieldName: 'avg_voltage_ll',
                displayName: 'Avg Line-Line Voltage',
                addressMode: 'FC3',
                registerOrKey: '3027',
                byteSize: 4,
                isSigned: false,
                isIeeeFloat: true,
                endianness: 'ABCD',
                multiplier: 1,
                unit: 'V',
                isCommand: false,
              },
              {
                id: 'fld-em-2',
                moduleId: 'mod-em-1',
                fieldName: 'active_power_kw',
                displayName: 'Total Active Power',
                addressMode: 'FC3',
                registerOrKey: '3059',
                byteSize: 4,
                isSigned: true,
                isIeeeFloat: true,
                endianness: 'ABCD',
                multiplier: 1,
                unit: 'kW',
                isCommand: false,
              },
              {
                id: 'fld-em-3',
                moduleId: 'mod-em-1',
                fieldName: 'total_kwh',
                displayName: 'Import Energy',
                addressMode: 'FC4',
                registerOrKey: '3203',
                byteSize: 4,
                isSigned: false,
                isIeeeFloat: false,
                endianness: 'ABCD',
                multiplier: 0.01,
                unit: 'kWh',
                isCommand: false,
              },
              {
                id: 'fld-em-4',
                moduleId: 'mod-em-1',
                fieldName: 'breaker_relay_cmd',
                displayName: 'Breaker Control',
                addressMode: 'FC5',
                registerOrKey: '100',
                byteSize: 2,
                isSigned: false,
                isIeeeFloat: false,
                endianness: 'ABCD',
                multiplier: 1,
                unit: '',
                isCommand: true,
                commandOptionsJson: {
                  profiles: [
                    {
                      id: 'cmd-p1',
                      kind: 'TEXT',
                      rows: [
                        { command: 'ON', commandText: 'CLOSE_BREAKER', mode: 'C', value: '1' },
                        { command: 'OFF', commandText: 'OPEN_BREAKER', mode: 'C', value: '0' },
                      ],
                    },
                  ],
                },
              },
            ],
          },
        ],
        updatedAt: iso(90),
      },
      {
        id: tpl2Id,
        tenantId: 'tenant-alpha',
        name: 'AHU BACnet Controller',
        category: 'AHU',
        protocol: 'BACNET_IP',
        description: 'Air Handling Unit BACnet/IP Telemetry & VFD Setpoint Template',
        version: 1,
        isActive: true,
        modules: [
          {
            id: 'mod-ahu-1',
            templateId: tpl2Id,
            name: 'AHU Sensors',
            modNumber: 1,
            moduleType: 'BACNET_IP',
            subType: 'TELEMETRY',
            pollIntervalSec: 10,
            mqttPublishIntervalSec: 30,
            fields: [
              {
                id: 'fld-ahu-1',
                moduleId: 'mod-ahu-1',
                fieldName: 'supply_air_temp',
                displayName: 'Supply Air Temp',
                addressMode: 'AI',
                registerOrKey: '1',
                byteSize: 4,
                isSigned: true,
                isIeeeFloat: true,
                endianness: 'ABCD',
                multiplier: 1,
                unit: '°C',
                isCommand: false,
              },
              {
                id: 'fld-ahu-2',
                moduleId: 'mod-ahu-1',
                fieldName: 'ahu_enable_cmd',
                displayName: 'AHU Enable',
                addressMode: 'BO',
                registerOrKey: '2',
                byteSize: 1,
                isSigned: false,
                isIeeeFloat: false,
                endianness: 'ABCD',
                multiplier: 1,
                unit: '',
                isCommand: true,
                commandOptionsJson: null,
              },
            ],
          },
        ],
        updatedAt: iso(240),
      },
      {
        id: tpl3Id,
        tenantId: 'tenant-alpha',
        name: 'Solar Inverter MQTT',
        category: 'Energy Meter',
        protocol: 'THIRD_PARTY',
        description: 'Third-Party JSON MQTT Inverter Schema',
        version: 1,
        isActive: true,
        modules: [
          {
            id: 'mod-tp-1',
            templateId: tpl3Id,
            name: 'Inverter Metrics',
            modNumber: 1,
            moduleType: 'THIRD_PARTY',
            subType: 'TELEMETRY',
            pollIntervalSec: 15,
            mqttPublishIntervalSec: 30,
            fields: [
              {
                id: 'fld-tp-1',
                moduleId: 'mod-tp-1',
                fieldName: 'avg_voltage_ll',
                displayName: 'Grid Voltage',
                addressMode: 'NS',
                registerOrKey: '$.telemetry.v_r',
                byteSize: 4,
                isSigned: false,
                isIeeeFloat: true,
                endianness: 'ABCD',
                multiplier: 1,
                unit: 'V',
                isCommand: false,
              },
            ],
          },
        ],
        updatedAt: iso(60),
      },
    ],
    clusters: [
      {
        gatewayUuid: cl1Id,
        name: 'Noida Chiller Plant GW-01',
        hwId: '20e7c8e7df3c',
        status: 'ONLINE',
        tenantId: 'tenant-alpha',
        locationId: 'loc-noida-01',
        hardwareModelId: hw1Id,
        networkMode: 'ETHERNET',
        wifiSsid: null,
        wifiPassword: null,
        cellularApn: 'airteliot.com',
        enabledProtocols: ['MODBUS_RTU', 'ONBOARD_IO'],
        maxSubDevices: 32,
        mqttSaveIntervalSec: 30,
        healthReportIntervalSec: 300,
        enableOnboardIo: true,
        enableLocalRuleEngine: true,
        scheduledRestartTime: '03:00',
        isVirtualLocalServer: false,
        customTopicsJson: {
          event: 'event/logging',
          bulk: 'event/bulk',
          health: 'device/health',
          status: 'hardware/status',
          topicStatus: { event: 'ACTIVE', bulk: 'ACTIVE', health: 'ACTIVE', status: 'ACTIVE' },
          mqttProfileId: 'DEFAULT',
          mqttProfileName: 'Default (Platform MQTT)',
          mqttCredentials: null,
          thirdPartyMqttConfigs: [],
        },
        pinMapVersion: 3,
        appliedPinMapVersion: 3,
        settingsVersion: 4,
        appliedSettingsVersion: 4,
        resyncRequired: false,
        pinmapResyncRequired: false,
        lastSeenAt: iso(1),
        commsProfiles: {
          MODBUS_RTU: {
            clusterUuid: cl1Id,
            protocolType: 'MODBUS_RTU',
            enabled: true,
            hwUartRef: 'RS485_1',
            configJson: {
              operatingMode: 'MASTER',
              localSlaveId: 1,
              baudRate: 9600,
              dataBits: 8,
              parity: 'NONE',
              stopBits: 1,
              responseTimeoutMs: 1000,
              interFrameDelayMs: 50,
              retries: 2,
              coalescingEnabled: true,
              maxRegisters: 60,
            },
          },
        },
        localRules: [
          {
            id: 'rule-1',
            name: 'High Chiller Load Shedding',
            active: true,
            holdDebounceSec: 5,
            emitPriorityEvent: true,
            combinator: 'AND',
            conditionTree: {
              combinator: 'AND',
              conditions: [
                { condition_type: 'INPUT_1', comparison_type: 'EQUAL', comparison_value: '1' },
              ],
            },
            consequences: [
              { consequence_type: 'OUTPUT_1', consequence_modbus: '', consequence_value: '1' },
            ],
          },
        ],
      },
      {
        gatewayUuid: cl2Id,
        name: 'Mumbai Substation GW-02',
        hwId: '84cca812f904',
        status: 'ONLINE',
        tenantId: 'tenant-alpha',
        locationId: 'loc-mumbai-02',
        hardwareModelId: hw1Id,
        networkMode: '4G_LTE',
        wifiSsid: null,
        wifiPassword: null,
        cellularApn: 'airteliot.com',
        enabledProtocols: ['MODBUS_TCP', 'ONBOARD_IO'],
        maxSubDevices: 32,
        mqttSaveIntervalSec: 30,
        healthReportIntervalSec: 300,
        enableOnboardIo: true,
        enableLocalRuleEngine: true,
        scheduledRestartTime: null,
        isVirtualLocalServer: false,
        customTopicsJson: {
          event: 'event/logging',
          bulk: 'event/bulk',
          health: 'device/health',
          status: 'hardware/status',
          topicStatus: { event: 'ACTIVE', bulk: 'ACTIVE', health: 'ACTIVE', status: 'ACTIVE' },
          mqttProfileId: 'DEFAULT',
          mqttProfileName: 'Default (Platform MQTT)',
          mqttCredentials: null,
          thirdPartyMqttConfigs: [],
        },
        pinMapVersion: 3,
        appliedPinMapVersion: 3,
        settingsVersion: 2,
        appliedSettingsVersion: 2,
        resyncRequired: false,
        pinmapResyncRequired: false,
        lastSeenAt: iso(2),
        commsProfiles: {
          MODBUS_TCP: {
            profile: {
              enabled: true,
              configJson: { pollIntervalMs: 3000, timeoutMs: 1200, bridgeAllowedCidrs: ['192.168.1.0/24'] },
            },
            targets: [
              { id: 'tcp-t1', targetName: 'Main PLC-01', hostIp: '192.168.1.50', tcpPort: 502, unitId: 1 },
            ],
          },
        },
        localRules: [],
      },
      {
        gatewayUuid: cl3Id,
        name: 'Bengaluru AHU Gateway GW-03',
        hwId: 'a0b1c2d3e4f5',
        status: 'OFFLINE',
        tenantId: 'tenant-alpha',
        locationId: 'loc-blr-03',
        hardwareModelId: hw2Id,
        networkMode: 'WIFI',
        wifiSsid: 'BLR_BMS_CORP',
        wifiPassword: '****',
        cellularApn: null,
        enabledProtocols: ['BACNET_IP', 'ONBOARD_IO'],
        maxSubDevices: 16,
        mqttSaveIntervalSec: 60,
        healthReportIntervalSec: 300,
        enableOnboardIo: true,
        enableLocalRuleEngine: false,
        scheduledRestartTime: null,
        isVirtualLocalServer: false,
        customTopicsJson: {
          event: 'event/logging',
          bulk: 'event/bulk',
          health: 'device/health',
          status: 'hardware/status',
          topicStatus: { event: 'ACTIVE', bulk: 'INACTIVE', health: 'ACTIVE', status: 'ACTIVE' },
          mqttProfileId: 'DEFAULT',
          mqttProfileName: 'Default (Platform MQTT)',
          mqttCredentials: null,
          thirdPartyMqttConfigs: [],
        },
        pinMapVersion: 1,
        appliedPinMapVersion: 1,
        settingsVersion: 2,
        appliedSettingsVersion: 1,
        resyncRequired: true,
        pinmapResyncRequired: false,
        lastSeenAt: iso(45),
        commsProfiles: {
          BACNET: {
            profile: { enabled: true, configJson: { udpPort: 47808, deviceInstance: 1000, broadcastAddress: '192.168.10.255' } },
            discoveredDevices: [],
          },
        },
        localRules: [],
      },
    ],
    devices: [
      {
        deviceUuid: dev1Id,
        clusterUuid: cl1Id,
        tenantId: 'tenant-alpha',
        templateId: tpl1Id,
        onboardingMode: 'NATIVE',
        name: 'Chiller Energy Meter 01',
        hwId: '20e7c8e7df3c1',
        moduleId: 1,
        saveIntervalOverrideSec: 30,
        protocolBindingJson: { port: 'RS485_1', slaveId: 1 },
        thirdPartyCreds: null,
        status: 'ACTIVE',
        lastSeenAt: iso(1),
        resyncRequired: false,
      },
      {
        deviceUuid: dev2Id,
        clusterUuid: cl1Id,
        tenantId: 'tenant-alpha',
        templateId: tpl1Id,
        onboardingMode: 'NATIVE',
        name: 'Main LT Panel Meter 02',
        hwId: '20e7c8e7df3c2',
        moduleId: 2,
        saveIntervalOverrideSec: 30,
        protocolBindingJson: { port: 'RS485_1', slaveId: 2 },
        thirdPartyCreds: null,
        status: 'ACTIVE',
        lastSeenAt: iso(2),
        resyncRequired: false,
      },
      {
        deviceUuid: dev3Id,
        clusterUuid: cl3Id,
        tenantId: 'tenant-alpha',
        templateId: tpl2Id,
        onboardingMode: 'LAN_BMS',
        name: 'AHU-01 BACnet Controller',
        hwId: null,
        moduleId: 1,
        saveIntervalOverrideSec: 60,
        protocolBindingJson: { deviceInstance: 1001, ip: '192.168.10.21' },
        thirdPartyCreds: null,
        status: 'ACTIVE',
        lastSeenAt: iso(45),
        resyncRequired: true,
      },
      {
        deviceUuid: dev4Id,
        clusterUuid: cl1Id,
        tenantId: 'tenant-alpha',
        templateId: tpl3Id,
        onboardingMode: 'THIRD_PARTY',
        name: 'Roof Solar Inverter MQTT',
        hwId: 'INV-ROOF-01',
        moduleId: 3,
        saveIntervalOverrideSec: 30,
        protocolBindingJson: { deviceId: 'INV-ROOF-01', payloadFormat: 'JSON' },
        thirdPartyCreds: {
          username: 'tp_44444444',
          topic: `ext/tenant-alpha/${dev4Id}/up`,
        },
        status: 'ACTIVE',
        lastSeenAt: iso(3),
        resyncRequired: false,
      },
    ],
    opcuaEndpoints: [
      {
        id: 'opc-ep-1',
        tenantId: 'tenant-alpha',
        clusterUuid: cl2Id,
        profileName: 'PLC Line-1 OPC Server',
        endpointUrl: 'opc.tcp://192.168.1.40:4840',
        securityPolicy: 'Basic256Sha256',
        securityMode: 'SignAndEncrypt',
        messageSecurityMode: 'SignAndEncrypt',
        sessionState: 'ACTIVE',
        notificationsPerSec: 12,
        certTrusted: true,
        serverCertTrusted: true,
        certThumbprint: 'A4:7B:21:9C:11:F0:48:9A',
        serverCertThumbprint: 'A4:7B:21:9C:11:F0:48:9A',
        subscriptions: [],
      },
    ],
    otaReleases: [
      {
        id: 'ota-rel-1',
        tenantId: 'tenant-alpha',
        version: '2.0.1',
        mcuArch: 'ESP32-S3',
        fileName: 'sochiot-ESP32-S3-2.0.1-e3b0c442.bin',
        fileSizeBytes: 1048576,
        sha256Checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        compatibleModelCodes: ['SOCHIOT_CDI_R1'],
        releaseNotes: 'MQTT 5 telemetry replay + RS485 bus watchdog stability patch',
        createdAt: iso(1440),
      },
    ],
    otaDeployments: [
      {
        id: 'ota-dep-1',
        tenantId: 'tenant-alpha',
        releaseId: 'ota-rel-1',
        batchSize: 10,
        status: 'COMPLETED',
        targets: [
          {
            id: 'ota-tgt-1',
            clusterUuid: cl1Id,
            currentVersion: '2.0.0',
            targetVersion: '2.0.1',
            status: 'INSTALLED',
            progressPct: 100,
            artifactUrl: '/ota-files/sochiot-ESP32-S3-2.0.1-e3b0c442.bin',
          },
        ],
        createdAt: iso(720),
      },
    ],
    alarms: [
      {
        id: 'alm-1',
        severity: 'WARNING',
        source: 'GATEWAY_HEARTBEAT',
        message: 'Gateway offline for >30m; buffering events on SD card',
        acknowledged: false,
        clusterUuid: cl3Id,
        cluster: { name: 'Bengaluru AHU Gateway GW-03' },
        createdAt: iso(35),
      },
      {
        id: 'alm-2',
        severity: 'INFO',
        source: 'CONFIG_SYNC',
        message: 'Pin Map v3 synchronized & verified by gateway',
        acknowledged: true,
        clusterUuid: cl1Id,
        cluster: { name: 'Noida Chiller Plant GW-01' },
        createdAt: iso(120),
      },
    ],
    events: [
      {
        _id: 'evt-1001',
        gatewayId: cl1Id,
        deviceId: dev1Id,
        moduleId: 1,
        eventAt: iso(1),
        receivedAt: iso(1),
        firstMode: 'live',
        points: [
          { key: 'avg_voltage_ll', tagKey: 'Avg Line-Line Voltage', rawValue: 4152, rawWords: [4152], normalizedValue: 415.2, unit: 'V' },
          { key: 'active_power_kw', tagKey: 'Total Active Power', rawValue: 1248, rawWords: [1248], normalizedValue: 124.8, unit: 'kW' },
          { key: 'total_kwh', tagKey: 'Import Energy', rawValue: 1842950, rawWords: [28, 7846], normalizedValue: 18429.5, unit: 'kWh' },
        ],
      },
      {
        _id: 'evt-1002',
        gatewayId: cl1Id,
        deviceId: dev2Id,
        moduleId: 2,
        eventAt: iso(2),
        receivedAt: iso(2),
        firstMode: 'live',
        points: [
          { key: 'avg_voltage_ll', tagKey: 'Avg Line-Line Voltage', rawValue: 4138, rawWords: [4138], normalizedValue: 413.8, unit: 'V' },
          { key: 'active_power_kw', tagKey: 'Total Active Power', rawValue: 894, rawWords: [894], normalizedValue: 89.4, unit: 'kW' },
        ],
      },
      {
        _id: 'evt-1003',
        gatewayId: cl3Id,
        deviceId: dev3Id,
        moduleId: 1,
        eventAt: iso(45),
        receivedAt: iso(40),
        firstMode: 'replay',
        eventSync: 1,
        points: [
          { key: 'supply_air_temp', tagKey: 'Supply Air Temp', rawValue: 146, rawWords: [146], normalizedValue: 14.6, unit: '°C' },
        ],
      },
      {
        _id: 'evt-1004',
        gatewayId: cl1Id,
        deviceId: dev4Id,
        moduleId: 3,
        eventAt: iso(3),
        receivedAt: iso(3),
        firstMode: 'live',
        points: [
          { key: 'avg_voltage_ll', tagKey: 'Grid Voltage', rawValue: 2314, rawWords: [2314], normalizedValue: 231.4, unit: 'V' },
        ],
      },
    ],
    commands: [
      {
        id: 'cmd-9001',
        clusterUuid: cl1Id,
        action: 'gateway.pinmap_sync',
        status: 'ACKED',
        createdAt: iso(120),
        feedback: 'Applied PinMap v3 cleanly',
      },
    ],
  };
}

function loadDb(): DemoDb {
  if (typeof window === 'undefined') return createInitialDb();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as DemoDb;
  } catch {
    // ignore corrupted storage
  }
  const seeded = createInitialDb();
  saveDb(seeded);
  return seeded;
}

function saveDb(db: DemoDb) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // ignore storage quota errors
  }
}

function parseBody(options?: RequestInit): any {
  if (!options?.body) return {};
  if (typeof options.body === 'string') {
    try {
      return JSON.parse(options.body);
    } catch {
      return {};
    }
  }
  return {};
}

function uuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `demo-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function enrichCluster(c: any, db: DemoDb) {
  const loc = db.locations.find((l) => l.id === c.locationId);
  const hw = db.hardwareModels.find((h) => h.id === c.hardwareModelId);
  const devCount = db.devices.filter((d) => d.clusterUuid === c.gatewayUuid).length;
  return {
    ...c,
    hasWifiPassword: Boolean(c.wifiPassword),
    location: loc || { id: c.locationId, code: c.locationId, name: c.locationId },
    hardwareModel: hw || { id: c.hardwareModelId, modelCode: 'SOCHIOT_GW', name: 'Gateway', pinMapVersion: 1, pinMappings: [] },
    _count: {
      devices: devCount,
      localRules: Array.isArray(c.localRules) ? c.localRules.length : 0,
    },
  };
}

function enrichHardwareModel(m: any, db: DemoDb) {
  return {
    ...m,
    _count: {
      clusters: db.clusters.filter((c) => c.hardwareModelId === m.id).length,
      pinMappings: Array.isArray(m.pinMappings) ? m.pinMappings.length : 0,
      i2cExpanders: Array.isArray(m.i2cExpanders) ? m.i2cExpanders.length : 0,
    },
  };
}

function enrichTemplate(t: any, db: DemoDb) {
  return {
    ...t,
    _count: {
      modules: Array.isArray(t.modules) ? t.modules.length : 0,
      devices: db.devices.filter((d) => d.templateId === t.id).length,
    },
  };
}

function buildDecodedEvents(db: DemoDb, params: URLSearchParams) {
  const clusterUuid = params.get('clusterUuid') || '';
  const deviceUuid = params.get('deviceUuid') || '';
  const moduleId = params.get('moduleId') || '';
  const source = params.get('source') || '';
  const page = Math.max(1, Number(params.get('page') || 1));
  const pageSize = Math.max(1, Number(params.get('pageSize') || 50));

  const filtered = db.events.filter((e) => {
    if (clusterUuid && e.gatewayId !== clusterUuid) return false;
    if (deviceUuid && e.deviceId !== deviceUuid) return false;
    if (moduleId && String(e.moduleId) !== moduleId) return false;
    const srcLabel = e.firstMode === 'replay' || e.eventSync === 1 ? 'SD_BULK' : 'LIVE';
    if (source && source !== 'ALL' && srcLabel !== source) return false;
    return true;
  });

  const decodedRows: any[] = [];
  const items = filtered.map((doc) => {
    const dev = db.devices.find((d) => d.deviceUuid === doc.deviceId);
    const src = doc.firstMode === 'replay' || doc.eventSync === 1 ? 'REPLAY' : 'LIVE';
    for (const pt of doc.points || []) {
      decodedRows.push({
        timestamp: doc.eventAt,
        receivedAt: doc.receivedAt,
        deviceUuid: doc.deviceId,
        deviceName: dev?.name || doc.deviceId,
        moduleId: doc.moduleId,
        field: pt.key,
        displayName: pt.tagKey || pt.key,
        value: pt.normalizedValue ?? pt.rawValue,
        rawValue: pt.rawValue ?? JSON.stringify(pt.rawWords || []),
        unit: pt.unit || '',
        source: src,
        batchId: null,
      });
    }
    return {
      _id: doc._id,
      generatedAt: doc.eventAt,
      receivedAt: doc.receivedAt,
      meta: {
        gatewayUuid: doc.gatewayId,
        deviceUuid: doc.deviceId,
        moduleId: doc.moduleId,
        source: src,
      },
      points: doc.points || [],
      raw: doc,
    };
  });

  return { items, decodedRows, rows: decodedRows, total: items.length, page, pageSize };
}

export function demoExportEventsCsv(queryStr: string): string {
  const db = loadDb();
  const params = new URLSearchParams(queryStr);
  const { decodedRows } = buildDecodedEvents(db, params);
  const header = 'Timestamp,Device,ModuleId,Field,DisplayName,Value,Unit,Source';
  const lines = decodedRows.map((r: any) =>
    [
      new Date(r.timestamp).toISOString(),
      `"${String(r.deviceName).replace(/"/g, '""')}"`,
      r.moduleId,
      r.field,
      `"${String(r.displayName).replace(/"/g, '""')}"`,
      r.value,
      r.unit,
      r.source,
    ].join(','),
  );
  return [header, ...lines].join('\n');
}

export async function demoApiFetch<T = any>(
  rawPath: string,
  options: RequestInit & { isMultipart?: boolean } = {},
): Promise<T> {
  const method = (options.method || 'GET').toUpperCase();
  const [pathname, qs = ''] = rawPath.split('?');
  const params = new URLSearchParams(qs);
  const db = loadDb();
  const body = parseBody(options);

  // Auth
  if (pathname === '/auth/login' && method === 'POST') {
    const email = String(body.email || 'admin@sochiot.com').trim();
    const user = {
      userId: 'usr-demo-admin',
      tenantId: 'tenant-alpha',
      email,
      name: email.split('@')[0] === 'admin' ? 'SochIoT Administrator' : email.split('@')[0],
      role: 'ADMIN' as const,
    };
    return { token: 'demo-jwt-token-sochiot', user } as T;
  }
  if (pathname === '/auth/me') {
    return {
      userId: 'usr-demo-admin',
      tenantId: 'tenant-alpha',
      email: 'admin@sochiot.com',
      name: 'SochIoT Administrator',
      role: 'ADMIN',
    } as T;
  }
  if (pathname === '/auth/tenants') {
    return db.tenants as T;
  }

  // Dashboard
  if (pathname === '/dashboard/overview') {
    const tenantId = params.get('tenantId') || '';
    const locationId = params.get('locationId') || '';
    const hardwareModelId = params.get('hardwareModelId') || '';
    const protocol = params.get('protocol') || '';
    const status = params.get('status') || '';
    const syncState = params.get('syncState') || '';

    const clusters = db.clusters.filter((c) => {
      if (tenantId && c.tenantId !== tenantId) return false;
      if (locationId && c.locationId !== locationId) return false;
      if (hardwareModelId && c.hardwareModelId !== hardwareModelId) return false;
      if (protocol && !(c.enabledProtocols || []).includes(protocol)) return false;
      if (status && c.status !== status) return false;
      if (syncState === 'SYNCED' && c.resyncRequired) return false;
      if (syncState === 'RESYNC_PENDING' && !c.resyncRequired) return false;
      return true;
    });
    const clusterIds = new Set(clusters.map((c) => c.gatewayUuid));
    const devices = db.devices.filter((d) => clusterIds.has(d.clusterUuid));
    const onlineClusters = clusters.filter((c) => c.status === 'ONLINE').length;
    const offlineClusters = clusters.length - onlineClusters;
    const pendingResync = clusters.filter((c) => c.resyncRequired || c.pinmapResyncRequired).length;
    const activeAlarms = db.alarms.filter((a) => !a.acknowledged).length;

    const protoCounts = new Map<string, number>();
    for (const d of devices) {
      const tpl = db.templates.find((t) => t.id === d.templateId);
      const p = tpl?.protocol || d.onboardingMode || 'MODBUS_RTU';
      protoCounts.set(p, (protoCounts.get(p) || 0) + 1);
    }

    return {
      serverStatus: {
        serverMode: 'CLOUD_HOSTED',
        bridgeState: 'CONNECTED',
        activeMqttConnections: onlineClusters,
        activeProtocolCollectors: devices.length,
        lastRefreshAt: new Date().toISOString(),
      },
      kpis: {
        totalClusters: clusters.length,
        onlineClusters,
        offlineClusters,
        totalDevices: devices.length,
        pendingResync,
        activeAlarms,
        sdBackfillQueue: 0,
      },
      distributions: {
        gatewayStatus: [
          { name: 'Online', value: onlineClusters },
          { name: 'Offline', value: offlineClusters },
        ],
        deviceByProtocol: Array.from(protoCounts.entries()).map(([k, count]) => ({ protocol: k, count })),
      },
      deploymentMap: {
        sites: db.locations.map((loc) => {
          const siteClusters = clusters.filter((c) => c.locationId === loc.id);
          const siteIds = new Set(siteClusters.map((c) => c.gatewayUuid));
          return {
            ...loc,
            clusterCount: siteClusters.length,
            onlineClusterCount: siteClusters.filter((c) => c.status === 'ONLINE').length,
            deviceCount: devices.filter((d) => siteIds.has(d.clusterUuid)).length,
          };
        }),
        markers: clusters.map((c) => {
          const loc = db.locations.find((l) => l.id === c.locationId);
          const hw = db.hardwareModels.find((h) => h.id === c.hardwareModelId);
          const markerDevices = devices
            .filter((d) => d.clusterUuid === c.gatewayUuid)
            .map((d) => ({
              deviceUuid: d.deviceUuid,
              name: d.name,
              protocol: db.templates.find((t) => t.id === d.templateId)?.protocol || d.onboardingMode || 'MODBUS_RTU',
              status: d.status || 'ACTIVE',
              hwId: d.hwId ?? null,
            }));
          return {
            gatewayUuid: c.gatewayUuid,
            name: c.name,
            hwId: c.hwId,
            status: c.status,
            latitude: loc?.latitude ?? 28.62,
            longitude: loc?.longitude ?? 77.36,
            locationId: c.locationId,
            locationName: loc?.name || c.locationId,
            locationCode: loc?.code || c.locationId,
            city: loc?.city ?? null,
            siteType: loc?.siteType || 'PLANT',
            hardwareModel: hw?.modelCode || 'SOCHIOT_GW',
            networkMode: c.networkMode || 'ETHERNET',
            enabledProtocols: Array.isArray(c.enabledProtocols) ? c.enabledProtocols : [],
            ipAddress: c.networkMode === 'ETHERNET' ? '192.168.1.101' : null,
            signalRssiDbm: c.networkMode === '4G_LTE' ? -71 : -58,
            lastSeenAt: c.lastSeenAt,
            deviceCount: markerDevices.length,
            devices: markerDevices,
          };
        }),
      },
      recentActivity: clusters.map((c) => ({
        gatewayUuid: c.gatewayUuid,
        name: c.name,
        hwId: c.hwId,
        hardwareModel: db.hardwareModels.find((h) => h.id === c.hardwareModelId)?.modelCode || 'SOCHIOT_GW',
        location: db.locations.find((l) => l.id === c.locationId)?.name || c.locationId,
        status: c.status,
        lastSeenAt: c.lastSeenAt,
      })),
      pendingSyncList: clusters
        .filter((c) => c.resyncRequired || c.pinmapResyncRequired)
        .map((c) => ({
          gatewayUuid: c.gatewayUuid,
          name: c.name,
          hwId: c.hwId,
          resyncRequired: c.resyncRequired,
          pinmapResyncRequired: c.pinmapResyncRequired,
          settingsVersion: c.settingsVersion,
          appliedSettingsVersion: c.appliedSettingsVersion,
          pinMapVersion: c.pinMapVersion,
          appliedPinMapVersion: c.appliedPinMapVersion,
        })),
      recentAlarms: db.alarms,
      latestHealthSummary: clusters.map((c) => ({
        clusterUuid: c.gatewayUuid,
        cluster: { name: c.name },
        internalDramFreeKb: c.status === 'ONLINE' ? 96 : 64,
        sdFreeSpacePct: 82.4,
        sdFreeSpaceMb: 3290,
        signalRssiDbm: c.networkMode === '4G_LTE' ? -71 : -58,
        firmwareVersion: '2.0.1',
        appliedPinMapVersion: c.appliedPinMapVersion,
      })),
    } as T;
  }

  if (pathname === '/alarms') return db.alarms as T;

  // Locations
  if (pathname === '/locations') {
    if (method === 'POST') {
      const created = { id: uuid(), tenantId: 'tenant-alpha', timezone: 'Asia/Kolkata', siteType: 'BUILDING', ...body };
      db.locations.push(created);
      saveDb(db);
      return created as T;
    }
    return db.locations as T;
  }

  // Hardware Models
  if (pathname === '/hardware-models') {
    if (method === 'POST') {
      const created = {
        id: uuid(),
        name: body.name || 'New Board',
        modelCode: body.modelCode || `BOARD_${Date.now()}`,
        mcuFamily: body.mcuFamily || 'ESP32-S3-WROOM',
        pcbRevision: body.pcbRevision || 'Rev 1.0',
        description: body.description || '',
        i2cFreqHz: body.i2cFreqHz || 100000,
        pinMapVersion: 1,
        pinMappings: body.pins?.length ? body.pins : makeDefaultPins(body.mcuFamily || 'ESP32-S3-WROOM'),
        i2cExpanders: body.expanders || [],
        gatewayConfigJson: body.gatewayConfig || null,
        updatedAt: new Date().toISOString(),
      };
      db.hardwareModels.unshift(created);
      saveDb(db);
      return enrichHardwareModel(created, db) as T;
    }
    return db.hardwareModels.map((m) => enrichHardwareModel(m, db)) as T;
  }
  if (pathname === '/hardware-models/import-csv' && method === 'POST') {
    const lines = String(body.csvText || '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const pins = lines.slice(1).map((line, idx) => {
      const [pinNumber, gpioName, gpioNum, directionMode, busFunction, dataType, logicalTag] = line.split(',').map((s) => s.trim());
      return {
        pinNumber: Number(pinNumber) || idx + 1,
        gpioName: gpioName || `GPIO${idx + 1}`,
        gpioNum: gpioNum ? Number(gpioNum) : null,
        directionMode: directionMode || 'PASSIVE',
        busFunction: busFunction || 'NOT USE',
        dataType: dataType || 'PASSIVE',
        logicalTag: logicalTag || '',
      };
    });
    return { pins } as T;
  }
  const hwCloneMatch = /^\/hardware-models\/([^/]+)\/clone$/.exec(pathname);
  if (hwCloneMatch && method === 'POST') {
    const src = db.hardwareModels.find((m) => m.id === hwCloneMatch[1]);
    if (src) {
      const cloned = {
        ...src,
        id: uuid(),
        name: body.name || `${src.name} Copy`,
        modelCode: body.modelCode || `${src.modelCode}_CLONE`,
        pinMapVersion: 1,
        updatedAt: new Date().toISOString(),
      };
      db.hardwareModels.unshift(cloned);
      saveDb(db);
      return enrichHardwareModel(cloned, db) as T;
    }
  }
  const hwMatch = /^\/hardware-models\/([^/]+)$/.exec(pathname);
  if (hwMatch) {
    const id = hwMatch[1];
    const idx = db.hardwareModels.findIndex((m) => m.id === id);
    if (method === 'GET') {
      return (idx >= 0 ? enrichHardwareModel(db.hardwareModels[idx], db) : null) as T;
    }
    if (method === 'PATCH' && idx >= 0) {
      const curr = db.hardwareModels[idx];
      const next = {
        ...curr,
        ...body,
        pinMappings: body.pins ?? curr.pinMappings,
        i2cExpanders: body.expanders ?? curr.i2cExpanders,
        gatewayConfigJson: body.gatewayConfig !== undefined ? body.gatewayConfig : curr.gatewayConfigJson,
        pinMapVersion: curr.pinMapVersion + 1,
        updatedAt: new Date().toISOString(),
      };
      db.hardwareModels[idx] = next;
      let markedClusters = 0;
      if (body.resyncLinkedClusters !== false) {
        db.clusters = db.clusters.map((c) => {
          if (c.hardwareModelId === id) {
            markedClusters++;
            return { ...c, pinMapVersion: next.pinMapVersion, pinmapResyncRequired: true };
          }
          return c;
        });
      }
      saveDb(db);
      return { model: enrichHardwareModel(next, db), markedClusters } as T;
    }
    if (method === 'DELETE') {
      db.hardwareModels = db.hardwareModels.filter((m) => m.id !== id);
      saveDb(db);
      return { success: true } as T;
    }
  }

  // Templates / Modules / Fields
  if (pathname === '/templates') {
    if (method === 'POST') {
      const created = {
        id: uuid(),
        tenantId: 'tenant-alpha',
        name: body.name || 'New Template',
        category: body.category || 'Energy Meter',
        protocol: body.protocol || 'MODBUS_RTU',
        description: body.description || '',
        version: 1,
        isActive: true,
        modules: [],
        updatedAt: new Date().toISOString(),
      };
      db.templates.unshift(created);
      saveDb(db);
      return enrichTemplate(created, db) as T;
    }
    return db.templates.map((t) => enrichTemplate(t, db)) as T;
  }
  const tplModMatch = /^\/templates\/([^/]+)\/modules$/.exec(pathname);
  if (tplModMatch && method === 'POST') {
    const tpl = db.templates.find((t) => t.id === tplModMatch[1]);
    if (tpl) {
      const mod = {
        id: uuid(),
        templateId: tpl.id,
        name: body.name || 'Module',
        modNumber: Number(body.modNumber || tpl.modules.length + 1),
        moduleType: body.moduleType || tpl.protocol,
        subType: body.subType || 'TELEMETRY',
        pollIntervalSec: Number(body.pollIntervalSec || 5),
        mqttPublishIntervalSec: Number(body.mqttPublishIntervalSec || 30),
        fields: [],
      };
      tpl.modules.push(mod);
      tpl.version += 1;
      saveDb(db);
      return mod as T;
    }
  }
  const tplMatch = /^\/templates\/([^/]+)$/.exec(pathname);
  if (tplMatch) {
    const id = tplMatch[1];
    const idx = db.templates.findIndex((t) => t.id === id);
    if (method === 'GET') return (idx >= 0 ? enrichTemplate(db.templates[idx], db) : null) as T;
    if (method === 'PATCH' && idx >= 0) {
      db.templates[idx] = { ...db.templates[idx], ...body, version: db.templates[idx].version + 1, updatedAt: new Date().toISOString() };
      saveDb(db);
      return enrichTemplate(db.templates[idx], db) as T;
    }
    if (method === 'DELETE') {
      db.templates = db.templates.filter((t) => t.id !== id);
      saveDb(db);
      return { success: true } as T;
    }
  }
  const modFieldMatch = /^\/modules\/([^/]+)\/fields$/.exec(pathname);
  if (modFieldMatch && method === 'POST') {
    for (const tpl of db.templates) {
      const mod = tpl.modules.find((m: any) => m.id === modFieldMatch[1]);
      if (mod) {
        const fld = { id: uuid(), moduleId: mod.id, ...body };
        mod.fields.push(fld);
        tpl.version += 1;
        saveDb(db);
        return fld as T;
      }
    }
  }
  const modMatch = /^\/modules\/([^/]+)$/.exec(pathname);
  if (modMatch) {
    for (const tpl of db.templates) {
      const idx = tpl.modules.findIndex((m: any) => m.id === modMatch[1]);
      if (idx >= 0) {
        if (method === 'PATCH') tpl.modules[idx] = { ...tpl.modules[idx], ...body };
        if (method === 'DELETE') tpl.modules.splice(idx, 1);
        tpl.version += 1;
        saveDb(db);
        return (method === 'DELETE' ? { success: true } : tpl.modules[idx]) as T;
      }
    }
  }
  const fldMatch = /^\/fields\/([^/]+)$/.exec(pathname);
  if (fldMatch) {
    for (const tpl of db.templates) {
      for (const mod of tpl.modules) {
        const idx = mod.fields.findIndex((f: any) => f.id === fldMatch[1]);
        if (idx >= 0) {
          if (method === 'PATCH') mod.fields[idx] = { ...mod.fields[idx], ...body };
          if (method === 'DELETE') mod.fields.splice(idx, 1);
          tpl.version += 1;
          saveDb(db);
          return (method === 'DELETE' ? { success: true } : mod.fields[idx]) as T;
        }
      }
    }
  }

  // Clusters
  if (pathname === '/clusters') {
    if (method === 'POST') {
      const created = {
        gatewayUuid: uuid(),
        name: body.name || 'New Cluster',
        hwId: body.hwId || `${Date.now().toString(16)}`,
        status: 'ONLINE',
        tenantId: 'tenant-alpha',
        locationId: body.locationId || db.locations[0]?.id || '',
        hardwareModelId: body.hardwareModelId || db.hardwareModels[0]?.id || '',
        networkMode: body.networkMode || 'ETHERNET',
        wifiSsid: body.wifiSsid || null,
        wifiPassword: body.wifiPassword || null,
        cellularApn: body.cellularApn || null,
        enabledProtocols: body.enabledProtocols || ['MODBUS_RTU', 'ONBOARD_IO'],
        maxSubDevices: Number(body.maxSubDevices || 32),
        mqttSaveIntervalSec: Number(body.mqttSaveIntervalSec || 30),
        healthReportIntervalSec: Number(body.healthReportIntervalSec || 300),
        enableOnboardIo: body.enableOnboardIo !== false,
        enableLocalRuleEngine: body.enableLocalRuleEngine !== false,
        scheduledRestartTime: body.scheduledRestartTime || null,
        isVirtualLocalServer: Boolean(body.isVirtualLocalServer),
        customTopicsJson: body.customTopics || {},
        pinMapVersion: 1,
        appliedPinMapVersion: 1,
        settingsVersion: 1,
        appliedSettingsVersion: 1,
        resyncRequired: false,
        pinmapResyncRequired: false,
        lastSeenAt: new Date().toISOString(),
        commsProfiles: {},
        localRules: [],
      };
      db.clusters.unshift(created);
      saveDb(db);
      return enrichCluster(created, db) as T;
    }
    const enriched = db.clusters.map((c) => enrichCluster(c, db));
    return { items: enriched, total: enriched.length, page: 1, pageSize: 100 } as T;
  }

  const clActionMatch = /^\/clusters\/([^/]+)\/(resync|restart|pinmap-payload)$/.exec(pathname);
  if (clActionMatch) {
    const [, clusterUuid, action] = clActionMatch;
    const cl = db.clusters.find((c) => c.gatewayUuid === clusterUuid);
    if (action === 'pinmap-payload') {
      const hw = db.hardwareModels.find((h) => h.id === cl?.hardwareModelId) || db.hardwareModels[0];
      return buildHwPinMapPayload({
        modelCode: hw?.modelCode || 'SOCHIOT_CDI_R1',
        pinMapVersion: hw?.pinMapVersion || 1,
        mcuFamily: (hw?.mcuFamily || 'ESP32-S3-WROOM') as McuFamily,
        pins: hw?.pinMappings || [],
        expanders: hw?.i2cExpanders || [],
        i2cFreqHz: hw?.i2cFreqHz || 100000,
      }) as T;
    }
    if (action === 'resync' && cl) {
      if (body.markOnly) {
        cl.resyncRequired = true;
      } else {
        cl.resyncRequired = false;
        cl.pinmapResyncRequired = false;
        cl.appliedSettingsVersion = cl.settingsVersion;
        cl.appliedPinMapVersion = cl.pinMapVersion;
      }
      saveDb(db);
      return {
        releaseId: uuid(),
        deploymentId: uuid(),
        messagesSent: [`bms/dev-installation-01/v1/gateways/${clusterUuid}/config/offer`],
      } as T;
    }
    if (action === 'restart') {
      const cmd = { id: uuid(), clusterUuid, action: 'gateway.restart', status: 'ACKED', createdAt: new Date().toISOString(), feedback: 'Restart acknowledged' };
      db.commands.unshift(cmd);
      saveDb(db);
      return cmd as T;
    }
  }

  const clMatch = /^\/clusters\/([^/]+)$/.exec(pathname);
  if (clMatch) {
    const id = clMatch[1];
    const idx = db.clusters.findIndex((c) => c.gatewayUuid === id);
    if (method === 'GET') return (idx >= 0 ? enrichCluster(db.clusters[idx], db) : null) as T;
    if (method === 'PATCH' && idx >= 0) {
      const curr = db.clusters[idx];
      const next = {
        ...curr,
        ...body,
        customTopicsJson: body.customTopics ?? curr.customTopicsJson,
        settingsVersion: curr.settingsVersion + 1,
        resyncRequired: true,
      };
      db.clusters[idx] = next;
      saveDb(db);
      return enrichCluster(next, db) as T;
    }
    if (method === 'DELETE') {
      db.clusters = db.clusters.filter((c) => c.gatewayUuid !== id);
      db.devices = db.devices.filter((d) => d.clusterUuid !== id);
      saveDb(db);
      return { success: true } as T;
    }
  }

  // Cluster Devices
  const clDevMatch = /^\/clusters\/([^/]+)\/devices$/.exec(pathname);
  if (clDevMatch) {
    const clusterUuid = clDevMatch[1];
    if (method === 'POST') {
      const devId = uuid();
      const isThirdParty = body.onboardingMode === 'THIRD_PARTY';
      const oneTimePassword = isThirdParty ? 'tp_demo_secret_9a8b7c' : undefined;
      const created = {
        deviceUuid: devId,
        clusterUuid,
        tenantId: 'tenant-alpha',
        templateId: body.templateId || db.templates[0]?.id,
        onboardingMode: body.onboardingMode || 'NATIVE',
        name: body.name || 'New Device',
        hwId: body.hwId || null,
        moduleId: db.devices.filter((d) => d.clusterUuid === clusterUuid).length + 1,
        saveIntervalOverrideSec: body.saveIntervalOverrideSec ?? null,
        protocolBindingJson: body.protocolBinding || {},
        thirdPartyCreds: isThirdParty
          ? {
              username: `tp_${devId.slice(0, 8)}`,
              topic: `ext/tenant-alpha/${devId}/up`,
              ingestionTopic: `ext/tenant-alpha/${devId}/up`,
              mqttUsername: `tp_${devId.slice(0, 8)}`,
            }
          : null,
        status: 'ACTIVE',
        lastSeenAt: new Date().toISOString(),
        resyncRequired: false,
      };
      db.devices.unshift(created);
      saveDb(db);
      const tpl = db.templates.find((t) => t.id === created.templateId);
      return {
        device: { ...created, template: tpl },
        ...(oneTimePassword ? { oneTimePassword } : {}),
      } as T;
    }
    return db.devices
      .filter((d) => d.clusterUuid === clusterUuid)
      .map((d) => ({
        ...d,
        template: db.templates.find((t) => t.id === d.templateId) || { id: d.templateId, name: 'Template', protocol: 'MODBUS_RTU', version: 1 },
      })) as T;
  }

  const devSubMatch = /^\/devices\/([^/]+)\/(third-party-creds|test-third-party-payload|commands)$/.exec(pathname);
  if (devSubMatch) {
    const [, devId, action] = devSubMatch;
    if (action === 'third-party-creds') {
      return { deviceUuid: devId, username: `tp_${devId.slice(0, 8)}`, topic: `ext/tenant-alpha/${devId}/up`, oneTimePassword: 'tp_demo_rotated_7x8y' } as T;
    }
    if (action === 'test-third-party-payload') {
      try {
        return { valid: true, extracted: JSON.parse(String(body.payload || '{}')) } as T;
      } catch (e: any) {
        return { valid: false, error: e?.message || 'Invalid JSON' } as T;
      }
    }
    if (action === 'commands') {
      const dev = db.devices.find((d) => d.deviceUuid === devId);
      const cmd = { id: uuid(), clusterUuid: dev?.clusterUuid || '', action: body.fieldName || 'WRITE_FIELD', status: 'ACKED', createdAt: new Date().toISOString() };
      db.commands.unshift(cmd);
      saveDb(db);
      return cmd as T;
    }
  }
  const devMatch = /^\/devices\/([^/]+)$/.exec(pathname);
  if (devMatch && method === 'DELETE') {
    db.devices = db.devices.filter((d) => d.deviceUuid !== devMatch[1]);
    saveDb(db);
    return { success: true } as T;
  }

  // Comms
  const rtuMatch = /^\/clusters\/([^/]+)\/comms\/modbus-rtu(\/scan)?$/.exec(pathname);
  if (rtuMatch) {
    const [, clId, isScan] = rtuMatch;
    const cl = db.clusters.find((c) => c.gatewayUuid === clId);
    if (isScan) {
      return { discoveredSlaves: [{ slaveId: 1, latencyMs: 18 }, { slaveId: 2, latencyMs: 22 }] } as T;
    }
    if (method === 'PUT' && cl) {
      cl.commsProfiles = { ...cl.commsProfiles, MODBUS_RTU: body };
      saveDb(db);
      return body as T;
    }
    return {
      profile: cl?.commsProfiles?.MODBUS_RTU || {
        clusterUuid: clId,
        protocolType: 'MODBUS_RTU',
        enabled: true,
        hwUartRef: 'RS485_1',
        configJson: { operatingMode: 'MASTER', localSlaveId: 1, baudRate: 9600, dataBits: 8, parity: 'NONE', stopBits: 1, responseTimeoutMs: 1000, interFrameDelayMs: 50, retries: 2, coalescingEnabled: true, maxRegisters: 60 },
      },
      hardwareUartPorts: [{ alias: 'RS485_1', uart: 'UART2', rxGpio: 18, txGpio: 17, deReGpio: 21 }],
      slaves: db.devices.filter((d) => d.clusterUuid === clId).map((d) => ({
        deviceUuid: d.deviceUuid,
        name: d.name,
        slaveId: d.protocolBindingJson?.slaveId ?? 1,
        templateName: db.templates.find((t) => t.id === d.templateId)?.name || 'Meter',
        lastPollLatencyMs: 21,
        crcErrorCount: 0,
        timeoutPct: 0,
        status: 'ACTIVE',
      })),
    } as T;
  }

  const tcpMatch = /^\/clusters\/([^/]+)\/comms\/modbus-tcp(?:\/([^/]+))?$/.exec(pathname);
  if (tcpMatch) {
    const [, clId, targetId] = tcpMatch;
    const cl = db.clusters.find((c) => c.gatewayUuid === clId);
    const curr = cl?.commsProfiles?.MODBUS_TCP || { profile: { enabled: true, configJson: {} }, targets: [] };
    if (method === 'POST' && cl) {
      const next = { ...curr, targets: [...(curr.targets || []), { id: uuid(), ...body }] };
      cl.commsProfiles.MODBUS_TCP = next;
      saveDb(db);
      return next as T;
    }
    if (method === 'PATCH' && cl) {
      const next = { ...curr, profile: { enabled: true, configJson: body } };
      cl.commsProfiles.MODBUS_TCP = next;
      saveDb(db);
      return next as T;
    }
    if (method === 'DELETE' && cl && targetId) {
      const next = { ...curr, targets: (curr.targets || []).filter((t: any) => t.id !== targetId) };
      cl.commsProfiles.MODBUS_TCP = next;
      saveDb(db);
      return next as T;
    }
    return curr as T;
  }
  if (pathname === '/comms/modbus-tcp/test-read') {
    return { ok: true, simulated: true, registers: [2314, 152, 4150, 1248], latencyMs: 14 } as T;
  }

  const bacMatch = /^\/clusters\/([^/]+)\/comms\/bacnet(?:\/(discover|objects))?$/.exec(pathname);
  if (bacMatch) {
    const [, clId, sub] = bacMatch;
    const cl = db.clusters.find((c) => c.gatewayUuid === clId);
    if (sub === 'discover') {
      return { simulated: true, devices: [{ deviceInstance: 1001, ip: '192.168.10.21', vendorName: 'Schneider Electric', modelName: 'AHU-Ctrl' }] } as T;
    }
    if (sub === 'objects') {
      return { deviceInstance: body.deviceInstance || 1001, objects: [{ objectType: 'AI', instance: 1, name: 'Supply_Air_Temp', presentValue: 14.6 }] } as T;
    }
    if (method === 'PUT' && cl) {
      cl.commsProfiles.BACNET = { ...(cl.commsProfiles.BACNET || {}), profile: { enabled: true, configJson: body } };
      saveDb(db);
      return cl.commsProfiles.BACNET.profile as T;
    }
    return (cl?.commsProfiles?.BACNET?.profile || { enabled: false, configJson: { udpPort: 47808, deviceInstance: 1000 } }) as T;
  }

  if (pathname === '/comms/opcua/endpoints') {
    if (method === 'POST') {
      const created = {
        id: uuid(),
        tenantId: 'tenant-alpha',
        sessionState: 'DISCONNECTED',
        notificationsPerSec: 0,
        certTrusted: false,
        serverCertTrusted: false,
        certThumbprint: 'B1:22:33:44:55:66',
        serverCertThumbprint: 'B1:22:33:44:55:66',
        subscriptions: [],
        ...body,
      };
      db.opcuaEndpoints.push(created);
      saveDb(db);
      return created as T;
    }
    const cu = params.get('clusterUuid') || '';
    return (cu ? db.opcuaEndpoints.filter((e) => e.clusterUuid === cu) : db.opcuaEndpoints) as T;
  }
  const opcActionMatch = /^\/comms\/opcua\/([^/]+)\/(trust-cert|browse|subscriptions)$/.exec(pathname);
  if (opcActionMatch) {
    const [, epId, action] = opcActionMatch;
    const ep = db.opcuaEndpoints.find((e) => e.id === epId);
    if (action === 'trust-cert' && ep) {
      ep.certTrusted = true;
      ep.serverCertTrusted = true;
      ep.sessionState = 'ACTIVE';
      saveDb(db);
      return ep as T;
    }
    if (action === 'browse') {
      if (ep) {
        ep.sessionState = ep.serverCertTrusted ? 'ACTIVE' : 'RECONNECTING';
        saveDb(db);
      }
      return {
        endpointId: epId,
        tree: [
          {
            nodeId: 'ns=2;s=Line1',
            displayName: 'Line1',
            children: [
              { nodeId: 'ns=2;s=Line1.PowerKW', displayName: 'PowerKW', dataType: 'Float', accessLevel: 'R', liveValue: 48.6, quality: 'Good' },
              { nodeId: 'ns=2;s=Line1.ValvePct', displayName: 'ValvePct', dataType: 'Float', accessLevel: 'R+W', liveValue: 64.0, quality: 'Good' },
            ],
          },
        ],
      } as T;
    }
    if (action === 'subscriptions' && ep) {
      ep.subscriptions = body.items || [];
      ep.notificationsPerSec = Math.max(2, ep.subscriptions.length * 2);
      saveDb(db);
      return ep as T;
    }
  }

  // Rules
  const ruleMatch = /^\/clusters\/([^/]+)\/rules(?:\/([^/]+))?$/.exec(pathname);
  if (ruleMatch) {
    const [, clId, ruleId] = ruleMatch;
    const cl = db.clusters.find((c) => c.gatewayUuid === clId);
    if (method === 'GET') {
      return {
        rules: cl?.localRules || [],
        ioOptions: { inputs: ['INPUT_1', 'INPUT_2', 'INPUT_3', 'INPUT_4'], outputs: ['OUTPUT_1', 'OUTPUT_2', 'OUTPUT_3', 'OUTPUT_4'], analogs: ['AI_1', 'AI_2'] },
      } as T;
    }
    if (method === 'POST' && cl) {
      const created = { id: uuid(), ...body };
      cl.localRules.push(created);
      cl.resyncRequired = true;
      saveDb(db);
      return created as T;
    }
    if (method === 'PATCH' && cl && ruleId) {
      const idx = cl.localRules.findIndex((r: any) => r.id === ruleId);
      if (idx >= 0) cl.localRules[idx] = { ...cl.localRules[idx], ...body };
      saveDb(db);
      return cl.localRules[idx] as T;
    }
    if (method === 'DELETE' && cl && ruleId) {
      cl.localRules = cl.localRules.filter((r: any) => r.id !== ruleId);
      saveDb(db);
      return { success: true } as T;
    }
  }

  // Health & Commands
  const healthMatch = /^\/clusters\/([^/]+)\/health(?:\/(history|trigger-bulk-sync))?$/.exec(pathname);
  if (healthMatch) {
    const [, clId, sub] = healthMatch;
    if (sub === 'history') {
      return Array.from({ length: 6 }, (_, i) => ({
        recordedAt: new Date(Date.now() - (5 - i) * 300_000).toISOString(),
        internalDramFreeKb: 92 + (i % 4) * 2,
        totalFreeRamKb: 176 + i,
        signalRssiDbm: -62 + (i % 3),
      })) as T;
    }
    if (sub === 'trigger-bulk-sync') {
      const cmd = { id: uuid(), clusterUuid: clId, action: 'sd.bulk_sync', status: 'ACKED', createdAt: new Date().toISOString() };
      db.commands.unshift(cmd);
      saveDb(db);
      return cmd as T;
    }
    const cl = db.clusters.find((c) => c.gatewayUuid === clId);
    const hw = db.hardwareModels.find((h) => h.id === cl?.hardwareModelId);
    const clDevs = db.devices.filter((d) => d.clusterUuid === clId);
    const commandControls = clDevs.flatMap((d) => {
      const tpl = db.templates.find((t) => t.id === d.templateId);
      return (tpl?.modules || []).flatMap((m: any) =>
        (m.fields || [])
          .filter((f: any) => f.isCommand)
          .map((f: any) => ({
            deviceUuid: d.deviceUuid,
            deviceName: d.name,
            moduleId: m.modNumber,
            fieldId: f.id,
            fieldName: f.fieldName,
            displayName: f.displayName,
            registerOrKey: f.registerOrKey,
            unit: f.unit,
            commandOptions: f.commandOptionsJson,
          })),
      );
    });
    return {
      health: {
        firmwareVersion: '2.0.1',
        hardwareModelCode: hw?.modelCode || 'SOCHIOT_CDI_R1',
        appliedPinMapVersion: cl?.appliedPinMapVersion ?? 1,
        totalFreeRamKb: 180,
        psramFreeKb: 2048,
        internalDramFreeKb: 96,
        sdCardMounted: true,
        sdFreeSpaceMb: 3290,
        sdFreeSpacePct: 82.4,
        eventsDbStatus: 'OK',
        pendingOfflineEvents: 0,
        batteryVoltageMv: 4120,
        batteryPct: 92,
        networkMode: cl?.networkMode || 'ETHERNET',
        signalRssiDbm: cl?.networkMode === '4G_LTE' ? -71 : -58,
        ipAddress: '192.168.1.101',
        i2cDetectedAddressesJson: ['0x20', '0x48'],
        uptimeSec: 172800,
        restartCounter: 1,
        updatedAt: new Date().toISOString(),
      },
      commandControls,
    } as T;
  }

  if (pathname === '/commands') {
    const cu = params.get('clusterUuid') || '';
    return (cu ? db.commands.filter((c) => c.clusterUuid === cu) : db.commands) as T;
  }

  // OTA
  if (pathname === '/ota/releases') {
    if (method === 'POST') {
      const fd = options.body instanceof FormData ? options.body : null;
      const version = String(fd?.get('version') || '2.0.2');
      const mcuArch = String(fd?.get('mcuArch') || 'ESP32-S3');
      const fileObj = fd?.get('firmware') as File | null;
      let compatibleModelCodes: string[] = [];
      try {
        compatibleModelCodes = JSON.parse(String(fd?.get('compatibleModelCodes') || '[]'));
      } catch {
        compatibleModelCodes = [];
      }
      const created = {
        id: uuid(),
        tenantId: 'tenant-alpha',
        version,
        mcuArch,
        fileName: fileObj?.name || `sochiot-${mcuArch}-${version}.bin`,
        fileSizeBytes: fileObj?.size || 524288,
        sha256Checksum: 'demo567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef',
        compatibleModelCodes,
        releaseNotes: String(fd?.get('releaseNotes') || ''),
        createdAt: new Date().toISOString(),
      };
      db.otaReleases.unshift(created);
      saveDb(db);
      return created as T;
    }
    return db.otaReleases as T;
  }
  if (pathname === '/ota/deployments') {
    if (method === 'POST') {
      const rel = db.otaReleases.find((r) => r.id === body.releaseId) || db.otaReleases[0];
      const clusterUuids: string[] = Array.isArray(body.clusterUuids) ? body.clusterUuids : [];
      const created = {
        id: uuid(),
        tenantId: 'tenant-alpha',
        releaseId: rel?.id || '',
        batchSize: Number(body.batchSize || 10),
        status: 'COMPLETED',
        targets: clusterUuids.map((cu) => ({
          id: uuid(),
          clusterUuid: cu,
          currentVersion: '2.0.0',
          targetVersion: rel?.version || '2.0.1',
          status: 'INSTALLED',
          progressPct: 100,
        })),
        createdAt: new Date().toISOString(),
      };
      db.otaDeployments.unshift(created);
      saveDb(db);
      return { ...created, release: rel } as T;
    }
    return db.otaDeployments.map((d) => ({
      ...d,
      release: db.otaReleases.find((r) => r.id === d.releaseId) || null,
      targets: (d.targets || []).map((t: any) => {
        const cl = db.clusters.find((c) => c.gatewayUuid === t.clusterUuid);
        return { ...t, cluster: { name: cl?.name || t.clusterUuid, hwId: cl?.hwId || '', status: cl?.status || 'ONLINE' } };
      }),
    })) as T;
  }
  const otaRetryMatch = /^\/ota\/deployments\/([^/]+)\/retry$/.exec(pathname);
  if (otaRetryMatch && method === 'POST') {
    return { retriedCount: 1 } as T;
  }

  // Events
  if (pathname === '/events') {
    return buildDecodedEvents(db, params) as T;
  }
  const devEvtMatch = /^\/devices\/([^/]+)\/events$/.exec(pathname);
  if (devEvtMatch) {
    params.set('deviceUuid', devEvtMatch[1]);
    return buildDecodedEvents(db, params) as T;
  }

  return {} as T;
}
