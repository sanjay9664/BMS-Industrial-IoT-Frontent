(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/shared/dist/constants/protocols.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.MODBUS_EXCEPTION_CODES = exports.PIN_DATA_TYPES = exports.BUS_FUNCTIONS = exports.DIRECTION_MODES = exports.MCU_FAMILIES = exports.OTA_STATUSES = exports.COMMAND_STATUSES = exports.EVENT_SOURCES = exports.ENDIANNESS_OPTIONS = exports.TEMPLATE_CATEGORIES = exports.PROTOCOL_TYPES = exports.NETWORK_MODES = exports.BRIDGE_STATES = exports.SERVER_MODES = void 0;
exports.SERVER_MODES = [
    'CLOUD_HOSTED',
    'LOCAL_ON_PREM_ONLINE',
    'LOCAL_ON_PREM_OFFLINE'
];
exports.BRIDGE_STATES = [
    'CONNECTED',
    'BUFFERING',
    'DISCONNECTED'
];
exports.NETWORK_MODES = [
    'WIFI',
    '4G_LTE',
    'ETHERNET'
];
exports.PROTOCOL_TYPES = [
    'MODBUS_RTU',
    'MODBUS_TCP',
    'BACNET_IP',
    'BACNET_MSTP',
    'OPC_UA',
    'ONBOARD_IO',
    'THIRD_PARTY'
];
exports.TEMPLATE_CATEGORIES = [
    'Energy Meter',
    'AHU',
    'Chiller',
    'DG Set',
    'IO Controller',
    'PLC / Production Machine'
];
exports.ENDIANNESS_OPTIONS = [
    'ABCD',
    'DCBA',
    'BADC',
    'CDAB'
];
exports.EVENT_SOURCES = [
    'LIVE',
    'SD_BULK',
    'THIRD_PARTY',
    'MODBUS_TCP',
    'BACNET',
    'OPC_UA'
];
exports.COMMAND_STATUSES = [
    'QUEUED',
    'SENT',
    'ACKED',
    'TIMEOUT'
];
exports.OTA_STATUSES = [
    'PENDING',
    'DOWNLOADING',
    'INSTALLED',
    'ROLLED_BACK',
    'FAILED'
];
exports.MCU_FAMILIES = [
    'ESP32-WROOM-32',
    'ESP32-WROVER',
    'ESP32-S3-WROOM',
    'ESP32-C6',
    'Linux-Based Industrial IoT Gateway'
];
exports.DIRECTION_MODES = [
    'PASSIVE',
    'INPUT_ONLY',
    'INPUT',
    'INPUT_PULLUP',
    'INPUT_PULLDOWN',
    'OUTPUT',
    'INPUT/OUTPUT',
    'I/O',
    'RX-0',
    'TX-0',
    'RX-2',
    'TX-2',
    'SDA',
    'SCL'
];
exports.BUS_FUNCTIONS = [
    'GND',
    '3V3',
    'RESET',
    'ANALOG INPUT',
    '0/1',
    'UART',
    'I2C',
    'SPI',
    'PWM',
    'NOT USE'
];
exports.PIN_DATA_TYPES = [
    'PASSIVE',
    'ANALOG',
    'DIGITAL',
    'UART',
    'I2C',
    'SPI',
    '0'
];
exports.MODBUS_EXCEPTION_CODES = {
    0x01: 'Illegal Function',
    0x02: 'Illegal Data Address',
    0x03: 'Illegal Data Value',
    0x04: 'Server Device Failure',
    0x05: 'Acknowledge',
    0x06: 'Server Device Busy',
    0x08: 'Memory Parity Error',
    0x0a: 'Gateway Path Unavailable',
    0x0b: 'Gateway Target Device Failed to Respond'
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/shared/dist/constants/mcuDefinitions.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.REFERENCE_SOCHIOT_CDI_R21_PINS = exports.MCU_DEFINITIONS = exports.DEFAULT_LINUX_GATEWAY_CONFIG = void 0;
exports.DEFAULT_LINUX_GATEWAY_CONFIG = {
    rs485Enabled: true,
    rs485MaxSlaves: 30,
    rs485BaudRate: 9600,
    ethernetSpeed: '10/100 Mbps LAN/WAN',
    ethernetMode: 'DHCP',
    cellularLteEnabled: true,
    cellularCategory: 'CAT_1',
    cellularFailover: true,
    wifiEnabled: true,
    convertModbusToJson: true,
    offlineBuffering: true,
    edgeFiltering: true,
    edgeScriptLanguage: 'PYTHON',
    edgeScriptEntry: '/opt/edge/telemetry_filter.py',
    cloudTarget: 'SOCHIOT_MQTT',
    openVpnEnabled: true,
    tls13Enabled: true,
    firewallEnabled: true,
    powerSupplyRange: '5V – 24V DC',
    operatingTempRange: '-6°C to +60°C',
    esdSurgeProtection: true
};
const ESP32_WROOM_32_PINS = [
    {
        pinNumber: 1,
        gpioName: 'GND',
        gpioNum: null,
        inputOnly: false,
        strapping: false
    },
    {
        pinNumber: 2,
        gpioName: '3V3',
        gpioNum: null,
        inputOnly: false,
        strapping: false
    },
    {
        pinNumber: 3,
        gpioName: 'EN',
        gpioNum: null,
        inputOnly: true,
        strapping: false
    },
    {
        pinNumber: 4,
        gpioName: '36',
        gpioNum: 36,
        inputOnly: true,
        strapping: false,
        adcCapable: true
    },
    {
        pinNumber: 5,
        gpioName: '39',
        gpioNum: 39,
        inputOnly: true,
        strapping: false,
        adcCapable: true
    },
    {
        pinNumber: 6,
        gpioName: '34',
        gpioNum: 34,
        inputOnly: true,
        strapping: false,
        adcCapable: true
    },
    {
        pinNumber: 7,
        gpioName: '35',
        gpioNum: 35,
        inputOnly: true,
        strapping: false,
        adcCapable: true
    },
    {
        pinNumber: 8,
        gpioName: '32',
        gpioNum: 32,
        inputOnly: false,
        strapping: false,
        adcCapable: true
    },
    {
        pinNumber: 9,
        gpioName: '33',
        gpioNum: 33,
        inputOnly: false,
        strapping: false,
        adcCapable: true
    },
    {
        pinNumber: 10,
        gpioName: '25',
        gpioNum: 25,
        inputOnly: false,
        strapping: false,
        adcCapable: true
    },
    {
        pinNumber: 11,
        gpioName: '26',
        gpioNum: 26,
        inputOnly: false,
        strapping: false,
        adcCapable: true
    },
    {
        pinNumber: 12,
        gpioName: '27',
        gpioNum: 27,
        inputOnly: false,
        strapping: false,
        adcCapable: true
    },
    {
        pinNumber: 13,
        gpioName: '14',
        gpioNum: 14,
        inputOnly: false,
        strapping: false,
        adcCapable: true
    },
    {
        pinNumber: 14,
        gpioName: '12',
        gpioNum: 12,
        inputOnly: false,
        strapping: true,
        adcCapable: true
    },
    {
        pinNumber: 15,
        gpioName: 'GND',
        gpioNum: null,
        inputOnly: false,
        strapping: false
    },
    {
        pinNumber: 16,
        gpioName: '13',
        gpioNum: 13,
        inputOnly: false,
        strapping: false,
        adcCapable: true
    },
    {
        pinNumber: 17,
        gpioName: '9',
        gpioNum: 9,
        inputOnly: false,
        strapping: false,
        flashSpiRestricted: true
    },
    {
        pinNumber: 18,
        gpioName: '10',
        gpioNum: 10,
        inputOnly: false,
        strapping: false,
        flashSpiRestricted: true
    },
    {
        pinNumber: 19,
        gpioName: '11',
        gpioNum: 11,
        inputOnly: false,
        strapping: false,
        flashSpiRestricted: true
    },
    {
        pinNumber: 20,
        gpioName: '6',
        gpioNum: 6,
        inputOnly: false,
        strapping: false,
        flashSpiRestricted: true
    },
    {
        pinNumber: 21,
        gpioName: '7',
        gpioNum: 7,
        inputOnly: false,
        strapping: false,
        flashSpiRestricted: true
    },
    {
        pinNumber: 22,
        gpioName: '8',
        gpioNum: 8,
        inputOnly: false,
        strapping: false,
        flashSpiRestricted: true
    },
    {
        pinNumber: 23,
        gpioName: '15',
        gpioNum: 15,
        inputOnly: false,
        strapping: true,
        adcCapable: true
    },
    {
        pinNumber: 24,
        gpioName: '2',
        gpioNum: 2,
        inputOnly: false,
        strapping: true,
        adcCapable: true
    },
    {
        pinNumber: 25,
        gpioName: '0',
        gpioNum: 0,
        inputOnly: false,
        strapping: true,
        adcCapable: true
    },
    {
        pinNumber: 26,
        gpioName: '4',
        gpioNum: 4,
        inputOnly: false,
        strapping: false,
        adcCapable: true
    },
    {
        pinNumber: 27,
        gpioName: '16',
        gpioNum: 16,
        inputOnly: false,
        strapping: false
    },
    {
        pinNumber: 28,
        gpioName: '17',
        gpioNum: 17,
        inputOnly: false,
        strapping: false
    },
    {
        pinNumber: 29,
        gpioName: '5',
        gpioNum: 5,
        inputOnly: false,
        strapping: true
    },
    {
        pinNumber: 30,
        gpioName: '18',
        gpioNum: 18,
        inputOnly: false,
        strapping: false
    },
    {
        pinNumber: 31,
        gpioName: '19',
        gpioNum: 19,
        inputOnly: false,
        strapping: false
    },
    {
        pinNumber: 32,
        gpioName: 'NC',
        gpioNum: null,
        inputOnly: false,
        strapping: false
    },
    {
        pinNumber: 33,
        gpioName: '21',
        gpioNum: 21,
        inputOnly: false,
        strapping: false
    },
    {
        pinNumber: 34,
        gpioName: 'RXD0',
        gpioNum: 3,
        inputOnly: false,
        strapping: false
    },
    {
        pinNumber: 35,
        gpioName: 'TXD0',
        gpioNum: 1,
        inputOnly: false,
        strapping: false
    },
    {
        pinNumber: 36,
        gpioName: '22',
        gpioNum: 22,
        inputOnly: false,
        strapping: false
    },
    {
        pinNumber: 37,
        gpioName: '23',
        gpioNum: 23,
        inputOnly: false,
        strapping: false
    },
    {
        pinNumber: 38,
        gpioName: 'GND',
        gpioNum: null,
        inputOnly: false,
        strapping: false
    }
];
exports.MCU_DEFINITIONS = {
    'ESP32-WROOM-32': {
        family: 'ESP32-WROOM-32',
        displayName: 'ESP32-WROOM-32 (38-Pin)',
        totalPins: 38,
        inputOnlyGpios: [
            34,
            35,
            36,
            39
        ],
        strappingGpios: [
            0,
            2,
            5,
            12,
            15
        ],
        pins: ESP32_WROOM_32_PINS
    },
    'ESP32-WROVER': {
        family: 'ESP32-WROVER',
        displayName: 'ESP32-WROVER (PSRAM 38-Pin)',
        totalPins: 38,
        inputOnlyGpios: [
            34,
            35,
            36,
            39
        ],
        strappingGpios: [
            0,
            2,
            5,
            12,
            15
        ],
        pins: ESP32_WROOM_32_PINS
    },
    'ESP32-S3-WROOM': {
        family: 'ESP32-S3-WROOM',
        displayName: 'ESP32-S3-WROOM (44-Pin)',
        totalPins: 44,
        inputOnlyGpios: [],
        strappingGpios: [
            0,
            3,
            45,
            46
        ],
        pins: [
            {
                pinNumber: 1,
                gpioName: 'GND',
                gpioNum: null,
                inputOnly: false,
                strapping: false
            },
            {
                pinNumber: 2,
                gpioName: '3V3',
                gpioNum: null,
                inputOnly: false,
                strapping: false
            },
            {
                pinNumber: 3,
                gpioName: 'EN',
                gpioNum: null,
                inputOnly: true,
                strapping: false
            },
            ...[
                4,
                5,
                6,
                7,
                15,
                16,
                17,
                18,
                8,
                3,
                46,
                9,
                10,
                11,
                12,
                13,
                14,
                21,
                47,
                48,
                45,
                0,
                35,
                36,
                37,
                38,
                39,
                40,
                41,
                42,
                44,
                43,
                2,
                1
            ].map((g, i)=>({
                    pinNumber: i + 4,
                    gpioName: String(g),
                    gpioNum: g,
                    inputOnly: false,
                    strapping: [
                        0,
                        3,
                        45,
                        46
                    ].includes(g),
                    adcCapable: g <= 20
                }))
        ]
    },
    'ESP32-C6': {
        family: 'ESP32-C6',
        displayName: 'ESP32-C6-WROOM (RISC-V)',
        totalPins: 32,
        inputOnlyGpios: [],
        strappingGpios: [
            4,
            5,
            8,
            9,
            15
        ],
        pins: [
            {
                pinNumber: 1,
                gpioName: 'GND',
                gpioNum: null,
                inputOnly: false,
                strapping: false
            },
            {
                pinNumber: 2,
                gpioName: '3V3',
                gpioNum: null,
                inputOnly: false,
                strapping: false
            },
            {
                pinNumber: 3,
                gpioName: 'EN',
                gpioNum: null,
                inputOnly: true,
                strapping: false
            },
            ...[
                0,
                1,
                2,
                3,
                4,
                5,
                6,
                7,
                8,
                9,
                10,
                11,
                12,
                13,
                14,
                15,
                18,
                19,
                20,
                21,
                22,
                23
            ].map((g, i)=>({
                    pinNumber: i + 4,
                    gpioName: String(g),
                    gpioNum: g,
                    inputOnly: false,
                    strapping: [
                        4,
                        5,
                        8,
                        9,
                        15
                    ].includes(g),
                    adcCapable: g <= 6
                }))
        ]
    },
    'Linux-Based Industrial IoT Gateway': {
        family: 'Linux-Based Industrial IoT Gateway',
        displayName: 'Linux-Based Industrial IoT Gateway (OpenWrt)',
        hasPinMatrix: false,
        totalPins: 0,
        inputOnlyGpios: [],
        strappingGpios: [],
        pins: [],
        defaultPins: [],
        specs: {
            soc: 'Embedded Linux Processor (OpenWrt Architecture)',
            os: 'Embedded Linux / OpenWrt (Python & C++ Edge Scripting)',
            memory: '128 MB RAM (Offline Buffering & Edge Filtering)',
            storage: 'On-Board Flash Storage',
            powerInput: 'DC 5V – 24V · Temp: -6°C to +60°C · Integrated ESD / Surge Protection',
            connectivity: [
                '4G LTE (Cat 1 / Cat 4 · Micro-SIM)',
                '10/100 Mbps Ethernet (LAN / WAN)',
                'RS-485 Serial (Up to 30 Modbus Slaves)',
                'Wi-Fi (Variant)'
            ],
            protocols: [
                'Modbus RTU → JSON',
                'Modbus TCP/IP',
                'MQTT (AWS / Azure / GCP / ThingsBoard / Private)',
                'HTTP / HTTPS REST',
                'OpenVPN & TLS 1.3'
            ],
            referenceUrl: 'https://www.hashstudioz.com/linux-based-industrial-iot-gateway.html'
        }
    }
};
/**
 * Reference Seed Hardware Model (PRD Section 10D)
 */ exports.REFERENCE_SOCHIOT_CDI_R21_PINS = [
    {
        pinNumber: 1,
        gpioName: 'GND',
        gpioNum: null,
        directionMode: 'PASSIVE',
        busFunction: 'GND',
        dataType: 'PASSIVE',
        logicalTag: '',
        circuitUse: 'Ground Reference',
        activeLogic: 'N/A',
        defaultState: 'N/A'
    },
    {
        pinNumber: 2,
        gpioName: '3V3',
        gpioNum: null,
        directionMode: 'PASSIVE',
        busFunction: '3V3',
        dataType: 'PASSIVE',
        logicalTag: '',
        circuitUse: '3.3V Regulated Power Supply',
        activeLogic: 'N/A',
        defaultState: 'N/A'
    },
    {
        pinNumber: 3,
        gpioName: 'EN',
        gpioNum: null,
        directionMode: 'PASSIVE',
        busFunction: 'RESET',
        dataType: '0',
        logicalTag: '',
        circuitUse: 'Chip Enable / Hardware Reset',
        activeLogic: 'ACTIVE_LOW',
        defaultState: 'HIGH'
    },
    {
        pinNumber: 4,
        gpioName: '36',
        gpioNum: 36,
        directionMode: 'INPUT_ONLY',
        busFunction: 'ANALOG INPUT',
        dataType: 'ANALOG',
        logicalTag: 'AI_1',
        circuitUse: 'AI_1 — For 4–20 mA / 0–10V',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'FLOAT'
    },
    {
        pinNumber: 5,
        gpioName: '39',
        gpioNum: 39,
        directionMode: 'INPUT_ONLY',
        busFunction: 'ANALOG INPUT',
        dataType: 'ANALOG',
        logicalTag: 'AI_2',
        circuitUse: 'AI_2 — For 4–20 mA / 0–10V',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'FLOAT'
    },
    {
        pinNumber: 6,
        gpioName: '34',
        gpioNum: 34,
        directionMode: 'INPUT_ONLY',
        busFunction: 'NOT USE',
        dataType: 'PASSIVE',
        logicalTag: '',
        circuitUse: 'Reserved / Unused',
        activeLogic: 'N/A',
        defaultState: 'FLOAT'
    },
    {
        pinNumber: 7,
        gpioName: '35',
        gpioNum: 35,
        directionMode: 'INPUT_ONLY',
        busFunction: 'NOT USE',
        dataType: 'PASSIVE',
        logicalTag: '',
        circuitUse: 'Reserved / Unused',
        activeLogic: 'N/A',
        defaultState: 'FLOAT'
    },
    {
        pinNumber: 8,
        gpioName: '26',
        gpioNum: 26,
        directionMode: 'RX-2',
        busFunction: 'UART',
        dataType: 'UART',
        logicalTag: 'MODBUS_RS485_RX',
        circuitUse: 'For Modbus RS485 (UART2 RX)',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'FLOAT'
    },
    {
        pinNumber: 9,
        gpioName: '27',
        gpioNum: 27,
        directionMode: 'TX-2',
        busFunction: 'UART',
        dataType: 'UART',
        logicalTag: 'MODBUS_RS485_TX',
        circuitUse: 'For Modbus RS485 (UART2 TX)',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'HIGH'
    },
    {
        pinNumber: 10,
        gpioName: '25',
        gpioNum: 25,
        directionMode: 'OUTPUT',
        busFunction: '0/1',
        dataType: 'DIGITAL',
        logicalTag: 'HWDT_PULSE',
        circuitUse: 'For HWDT Pulse (External Watchdog)',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'LOW'
    },
    {
        pinNumber: 11,
        gpioName: '32',
        gpioNum: 32,
        directionMode: 'OUTPUT',
        busFunction: '0/1',
        dataType: 'DIGITAL',
        logicalTag: 'LTE_PWR_KEY',
        circuitUse: 'For LTE Power Key',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'LOW'
    },
    {
        pinNumber: 12,
        gpioName: '33',
        gpioNum: 33,
        directionMode: 'OUTPUT',
        busFunction: '0/1',
        dataType: 'DIGITAL',
        logicalTag: 'LTE_RST_KEY',
        circuitUse: 'For LTE Reset Key',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'LOW'
    },
    {
        pinNumber: 13,
        gpioName: '14',
        gpioNum: 14,
        directionMode: 'OUTPUT',
        busFunction: '0/1',
        dataType: 'DIGITAL',
        logicalTag: 'DO_1',
        circuitUse: 'DO_1 (Digital Output 1)',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'LOW'
    },
    {
        pinNumber: 14,
        gpioName: '12',
        gpioNum: 12,
        directionMode: 'INPUT_PULLUP',
        busFunction: '0/1',
        dataType: 'DIGITAL',
        logicalTag: 'DI_1',
        circuitUse: 'DI_1 (Digital Input 1)',
        activeLogic: 'ACTIVE_LOW',
        defaultState: 'FLOAT'
    },
    {
        pinNumber: 16,
        gpioName: '13',
        gpioNum: 13,
        directionMode: 'INPUT_PULLUP',
        busFunction: '0/1',
        dataType: 'DIGITAL',
        logicalTag: 'DI_2',
        circuitUse: 'DI_2 (Digital Input 2)',
        activeLogic: 'ACTIVE_LOW',
        defaultState: 'FLOAT'
    },
    {
        pinNumber: 23,
        gpioName: '15',
        gpioNum: 15,
        directionMode: 'OUTPUT',
        busFunction: '0/1',
        dataType: 'DIGITAL',
        logicalTag: 'DO_2',
        circuitUse: 'DO_2 (Digital Output 2)',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'LOW'
    },
    {
        pinNumber: 24,
        gpioName: '2',
        gpioNum: 2,
        directionMode: 'OUTPUT',
        busFunction: '0/1',
        dataType: 'DIGITAL',
        logicalTag: 'STATUS_LED',
        circuitUse: 'LED for Status / Network Indication',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'LOW'
    },
    {
        pinNumber: 26,
        gpioName: '4',
        gpioNum: 4,
        directionMode: 'INPUT/OUTPUT',
        busFunction: '0/1',
        dataType: 'DIGITAL',
        logicalTag: 'MODBUS_DE_RE',
        circuitUse: 'For Modbus Master & Slave (RS485 DE/RE Control)',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'LOW'
    },
    {
        pinNumber: 29,
        gpioName: '5',
        gpioNum: 5,
        directionMode: 'I/O',
        busFunction: 'SPI',
        dataType: 'SPI',
        logicalTag: 'ETH_CS',
        circuitUse: 'For Ethernet Pin (CS)',
        activeLogic: 'ACTIVE_LOW',
        defaultState: 'HIGH'
    },
    {
        pinNumber: 30,
        gpioName: '18',
        gpioNum: 18,
        directionMode: 'I/O',
        busFunction: 'SPI',
        dataType: 'SPI',
        logicalTag: 'ETH_SCK',
        circuitUse: 'For Ethernet Pin (SCK)',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'LOW'
    },
    {
        pinNumber: 31,
        gpioName: '19',
        gpioNum: 19,
        directionMode: 'I/O',
        busFunction: 'SPI',
        dataType: 'SPI',
        logicalTag: 'ETH_MISO',
        circuitUse: 'For Ethernet Pin (MISO)',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'FLOAT'
    },
    {
        pinNumber: 33,
        gpioName: '21',
        gpioNum: 21,
        directionMode: 'SDA',
        busFunction: 'I2C',
        dataType: 'I2C',
        logicalTag: 'I2C_SDA',
        circuitUse: 'For I2C Communication (PCF / ADS / RTC Bus)',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'FLOAT'
    },
    {
        pinNumber: 34,
        gpioName: 'RXD0',
        gpioNum: 3,
        directionMode: 'RX-0',
        busFunction: 'UART',
        dataType: 'UART',
        logicalTag: 'MAIN_UART_RX',
        circuitUse: 'Main UART (Debug / Flashing)',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'FLOAT'
    },
    {
        pinNumber: 35,
        gpioName: 'TXD0',
        gpioNum: 1,
        directionMode: 'TX-0',
        busFunction: 'UART',
        dataType: 'UART',
        logicalTag: 'MAIN_UART_TX',
        circuitUse: 'Main UART (Debug / Flashing)',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'HIGH'
    },
    {
        pinNumber: 36,
        gpioName: '22',
        gpioNum: 22,
        directionMode: 'SCL',
        busFunction: 'I2C',
        dataType: 'I2C',
        logicalTag: 'I2C_SCL',
        circuitUse: 'For I2C Communication (PCF / ADS / RTC Bus)',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'FLOAT'
    },
    {
        pinNumber: 37,
        gpioName: '23',
        gpioNum: 23,
        directionMode: 'I/O',
        busFunction: 'SPI',
        dataType: 'SPI',
        logicalTag: 'ETH_MOSI',
        circuitUse: 'For Ethernet Pin (MOSI)',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'LOW'
    }
];
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/shared/dist/utils/safeMath.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var _define_property = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_define_property.cjs [app-client] (ecmascript)");
/**
 * Sandboxed Recursive-Descent Mathematical Expression Evaluator
 * Zero eval() / Zero Function() / Zero arbitrary JS execution.
 * Supports variable `x`, numeric literals, +, -, *, /, %, ^, parentheses,
 * and safe whitelisted math functions: abs, round, floor, ceil, min, max, sqrt, pow.
 */ Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.validateMathExpression = validateMathExpression;
exports.safeEvaluateExpression = safeEvaluateExpression;
const ALLOWED_FUNCTIONS = {
    abs: Math.abs,
    round: Math.round,
    floor: Math.floor,
    ceil: Math.ceil,
    min: Math.min,
    max: Math.max,
    sqrt: Math.sqrt,
    pow: Math.pow
};
function tokenize(expr) {
    const tokens = [];
    let i = 0;
    while(i < expr.length){
        const ch = expr[i];
        if (/\s/.test(ch)) {
            i++;
            continue;
        }
        if (/[0-9.]/.test(ch)) {
            let numStr = '';
            let dotCount = 0;
            while(i < expr.length && /[0-9.]/.test(expr[i])){
                if (expr[i] === '.') dotCount++;
                if (dotCount > 1) throw new Error('Invalid number literal near "'.concat(numStr, '"'));
                numStr += expr[i++];
            }
            const val = Number(numStr);
            if (!Number.isFinite(val)) throw new Error('Invalid numeric value "'.concat(numStr, '"'));
            tokens.push({
                type: 'NUM',
                value: val
            });
            continue;
        }
        if (/[a-zA-Z_]/.test(ch)) {
            let ident = '';
            while(i < expr.length && /[a-zA-Z0-9_]/.test(expr[i])){
                ident += expr[i++];
            }
            tokens.push({
                type: 'IDENT',
                value: ident
            });
            continue;
        }
        if (ch === '(') {
            tokens.push({
                type: 'LPAREN'
            });
            i++;
            continue;
        }
        if (ch === ')') {
            tokens.push({
                type: 'RPAREN'
            });
            i++;
            continue;
        }
        if (ch === ',') {
            tokens.push({
                type: 'COMMA'
            });
            i++;
            continue;
        }
        if ([
            '+',
            '-',
            '*',
            '/',
            '%',
            '^'
        ].includes(ch)) {
            tokens.push({
                type: 'OP',
                value: ch
            });
            i++;
            continue;
        }
        throw new Error('Unsupported character "'.concat(ch, '" in expression'));
    }
    return tokens;
}
class ExpressionParser {
    parse() {
        const result = this.parseAddSub();
        if (this.pos < this.tokens.length) {
            throw new Error('Unexpected trailing token in expression');
        }
        return result;
    }
    peek() {
        return this.tokens[this.pos];
    }
    consume() {
        return this.tokens[this.pos++];
    }
    parseAddSub() {
        let left = this.parseMulDiv();
        while(true){
            const tok = this.peek();
            if ((tok === null || tok === void 0 ? void 0 : tok.type) === 'OP' && (tok.value === '+' || tok.value === '-')) {
                this.consume();
                const right = this.parseMulDiv();
                left = tok.value === '+' ? left + right : left - right;
            } else {
                break;
            }
        }
        return left;
    }
    parseMulDiv() {
        let left = this.parsePower();
        while(true){
            const tok = this.peek();
            if ((tok === null || tok === void 0 ? void 0 : tok.type) === 'OP' && (tok.value === '*' || tok.value === '/' || tok.value === '%')) {
                this.consume();
                const right = this.parsePower();
                if ((tok.value === '/' || tok.value === '%') && right === 0) {
                    throw new Error('Division by zero');
                }
                if (tok.value === '*') left *= right;
                else if (tok.value === '/') left /= right;
                else left %= right;
            } else {
                break;
            }
        }
        return left;
    }
    parsePower() {
        const base = this.parseUnary();
        const tok = this.peek();
        if ((tok === null || tok === void 0 ? void 0 : tok.type) === 'OP' && tok.value === '^') {
            this.consume();
            const exp = this.parsePower();
            return Math.pow(base, exp);
        }
        return base;
    }
    parseUnary() {
        const tok = this.peek();
        if ((tok === null || tok === void 0 ? void 0 : tok.type) === 'OP' && (tok.value === '+' || tok.value === '-')) {
            this.consume();
            const val = this.parseUnary();
            return tok.value === '-' ? -val : val;
        }
        return this.parsePrimary();
    }
    parsePrimary() {
        const tok = this.peek();
        if (!tok) throw new Error('Unexpected end of expression');
        if (tok.type === 'NUM') {
            this.consume();
            return tok.value;
        }
        if (tok.type === 'LPAREN') {
            this.consume();
            const val = this.parseAddSub();
            const close = this.peek();
            if ((close === null || close === void 0 ? void 0 : close.type) !== 'RPAREN') throw new Error('Missing closing parenthesis');
            this.consume();
            return val;
        }
        if (tok.type === 'IDENT') {
            this.consume();
            const next = this.peek();
            if ((next === null || next === void 0 ? void 0 : next.type) === 'LPAREN') {
                var _this_peek, _this_peek1;
                const fn = ALLOWED_FUNCTIONS[tok.value];
                if (!fn) throw new Error('Function "'.concat(tok.value, '" is not permitted'));
                this.consume(); // '('
                const args = [];
                if (((_this_peek = this.peek()) === null || _this_peek === void 0 ? void 0 : _this_peek.type) !== 'RPAREN') {
                    var _this_peek2;
                    args.push(this.parseAddSub());
                    while(((_this_peek2 = this.peek()) === null || _this_peek2 === void 0 ? void 0 : _this_peek2.type) === 'COMMA'){
                        this.consume();
                        args.push(this.parseAddSub());
                    }
                }
                if (((_this_peek1 = this.peek()) === null || _this_peek1 === void 0 ? void 0 : _this_peek1.type) !== 'RPAREN') throw new Error("Missing closing parenthesis for ".concat(tok.value, "()"));
                this.consume();
                return fn(...args);
            }
            if (tok.value === 'x') return this.xVal;
            if (tok.value === 'PI') return Math.PI;
            throw new Error('Unknown identifier "'.concat(tok.value, '". Only variable "x" is allowed.'));
        }
        throw new Error('Unexpected syntax in expression');
    }
    constructor(tokens, xVal){
        _define_property._(this, "tokens", void 0);
        _define_property._(this, "xVal", void 0);
        _define_property._(this, "pos", 0);
        this.tokens = tokens;
        this.xVal = xVal;
    }
}
function validateMathExpression(expr) {
    const trimmed = expr.trim();
    if (!trimmed) return {
        valid: true
    };
    if (trimmed.length > 256) return {
        valid: false,
        error: 'Expression exceeds 256 character limit'
    };
    try {
        const tokens = tokenize(trimmed);
        const parser = new ExpressionParser(tokens, 1);
        parser.parse();
        return {
            valid: true
        };
    } catch (err) {
        return {
            valid: false,
            error: (err === null || err === void 0 ? void 0 : err.message) || 'Invalid math expression'
        };
    }
}
function safeEvaluateExpression(expr, x) {
    const trimmed = expr.trim();
    if (!trimmed) return x;
    const tokens = tokenize(trimmed);
    const parser = new ExpressionParser(tokens, x);
    const result = parser.parse();
    if (!Number.isFinite(result)) {
        throw new Error('Expression evaluated to non-finite result');
    }
    return result;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/shared/dist/utils/eventDecoder.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.validateBitSections = validateBitSections;
exports.decodeEventField = decodeEventField;
const safeMath_1 = __turbopack_context__.r("[project]/shared/dist/utils/safeMath.js [app-client] (ecmascript)");
function reorderBytes(bytes, endianness) {
    const len = bytes.length;
    if (len === 1) return bytes;
    if (len === 2) {
        // 16-bit: ABCD / BADC (big endian) vs DCBA / CDAB (byte-swapped little endian)
        if (endianness === 'DCBA' || endianness === 'BADC') {
            return new Uint8Array([
                bytes[1],
                bytes[0]
            ]);
        }
        return new Uint8Array([
            bytes[0],
            bytes[1]
        ]);
    }
    if (len === 4) {
        const [a, b, c, d] = bytes;
        switch(endianness){
            case 'ABCD':
                return new Uint8Array([
                    a,
                    b,
                    c,
                    d
                ]);
            case 'DCBA':
                return new Uint8Array([
                    d,
                    c,
                    b,
                    a
                ]);
            case 'BADC':
                return new Uint8Array([
                    b,
                    a,
                    d,
                    c
                ]);
            case 'CDAB':
                return new Uint8Array([
                    c,
                    d,
                    a,
                    b
                ]);
        }
    }
    if (len === 8) {
        if (endianness === 'DCBA') {
            return new Uint8Array([
                ...bytes
            ].reverse());
        }
        return bytes;
    }
    return bytes;
}
function rawValueToBigEndianBytes(raw, byteSize) {
    const buf = new Uint8Array(byteSize);
    let val = typeof raw === 'bigint' ? raw : BigInt(Math.trunc(raw));
    for(let i = byteSize - 1; i >= 0; i--){
        buf[i] = Number(val & 0xffn);
        val >>= 8n;
    }
    return buf;
}
/**
 * Validates bit sections to guarantee no overlaps and no range exceeding byteSize * 8.
 */ function validateBitSections(sections, byteSize) {
    const maxBits = byteSize * 8;
    const usedBits = new Set();
    for (const sec of sections){
        if (sec.startBit < 0 || sec.bitLength < 1) {
            return {
                valid: false,
                error: 'Section "'.concat(sec.fieldName, '" has invalid bit bounds')
            };
        }
        if (sec.startBit + sec.bitLength > maxBits) {
            return {
                valid: false,
                error: 'Section "'.concat(sec.fieldName, '" exceeds ').concat(maxBits, "-bit boundary (").concat(byteSize, " bytes)")
            };
        }
        for(let b = sec.startBit; b < sec.startBit + sec.bitLength; b++){
            if (usedBits.has(b)) {
                return {
                    valid: false,
                    error: "Bit ".concat(b, " overlaps across multiple bit sections")
                };
            }
            usedBits.add(b);
        }
    }
    return {
        valid: true
    };
}
/**
 * PRD Section 3.3 & 20 Strict Read-Time Event Field Decoding Engine.
 *
 * Precedence:
 * 1. is_boolean == true: Ignore all parsing flags except byte_size. Return raw !== 0.
 * 2. Else if bit_section_flag == true: Split raw via (raw >> startBit) & ((1 << bitLength) - 1).
 * 3. Else if is_ieee_float == true: Enforce byte_size = 4, apply endianness, decode IEEE-754 float,
 *    apply multiplier, then evaluate custom_function safely.
 * 4. Else: Decode integer using byte_size, endianness, is_signed, apply multiplier and custom_function.
 */ function decodeEventField(rawInput, field) {
    const numericRaw = typeof rawInput === 'boolean' ? rawInput ? 1 : 0 : typeof rawInput === 'string' ? Number(rawInput) : rawInput;
    // 1. Boolean Master Override
    if (field.isBoolean) {
        const mask = field.byteSize === 1 ? 0xff : field.byteSize === 2 ? 0xffff : field.byteSize === 4 ? 0xffffffff : Number.MAX_SAFE_INTEGER;
        const masked = field.byteSize <= 4 ? (Math.trunc(numericRaw) & mask) !== 0 : numericRaw !== 0;
        return {
            fieldName: field.fieldName,
            displayName: field.displayName,
            unit: field.unit,
            value: masked,
            mode: 'BOOLEAN'
        };
    }
    // 2. Bit Section Split
    if (field.bitSectionFlag) {
        const rawBig = BigInt(Math.trunc(numericRaw));
        const sections = (field.bitSections || []).map((sec)=>{
            var _sec_stateLabels;
            const mask = (1n << BigInt(sec.bitLength)) - 1n;
            const extracted = Number(rawBig >> BigInt(sec.startBit) & mask);
            const label = (_sec_stateLabels = sec.stateLabels) === null || _sec_stateLabels === void 0 ? void 0 : _sec_stateLabels[String(extracted)];
            return {
                fieldName: sec.fieldName,
                displayName: sec.displayName,
                value: extracted,
                label
            };
        });
        const sectionMap = {};
        for (const s of sections)sectionMap[s.fieldName] = s;
        return {
            fieldName: field.fieldName,
            displayName: field.displayName,
            unit: field.unit,
            value: sectionMap,
            mode: 'BIT_SPLIT',
            sections
        };
    }
    // 3. IEEE-754 Float (enforces byteSize = 4)
    if (field.isIeeeFloat) {
        const bytes = rawValueToBigEndianBytes(numericRaw, 4);
        const ordered = reorderBytes(bytes, field.endianness);
        const view = new DataView(ordered.buffer, ordered.byteOffset, 4);
        let val = view.getFloat32(0, false); // big-endian after reordering
        var _field_multiplier;
        val = val * ((_field_multiplier = field.multiplier) !== null && _field_multiplier !== void 0 ? _field_multiplier : 1);
        if (field.customFunction && field.customFunction.trim()) {
            val = (0, safeMath_1.safeEvaluateExpression)(field.customFunction, val);
        }
        return {
            fieldName: field.fieldName,
            displayName: field.displayName,
            unit: field.unit,
            value: Number(val.toFixed(6)),
            mode: 'IEEE_FLOAT'
        };
    }
    // 4. Integer Mode
    const byteSize = [
        1,
        2,
        4,
        8
    ].includes(field.byteSize) ? field.byteSize : 2;
    const bytes = rawValueToBigEndianBytes(numericRaw, byteSize);
    const ordered = reorderBytes(bytes, field.endianness);
    const view = new DataView(ordered.buffer, ordered.byteOffset, byteSize);
    let decodedNum;
    if (byteSize === 1) {
        decodedNum = field.isSigned ? view.getInt8(0) : view.getUint8(0);
    } else if (byteSize === 2) {
        decodedNum = field.isSigned ? view.getInt16(0, false) : view.getUint16(0, false);
    } else if (byteSize === 4) {
        decodedNum = field.isSigned ? view.getInt32(0, false) : view.getUint32(0, false);
    } else {
        decodedNum = field.isSigned ? Number(view.getBigInt64(0, false)) : Number(view.getBigUint64(0, false));
    }
    var _field_multiplier1;
    decodedNum = decodedNum * ((_field_multiplier1 = field.multiplier) !== null && _field_multiplier1 !== void 0 ? _field_multiplier1 : 1);
    if (field.customFunction && field.customFunction.trim()) {
        decodedNum = (0, safeMath_1.safeEvaluateExpression)(field.customFunction, decodedNum);
    }
    return {
        fieldName: field.fieldName,
        displayName: field.displayName,
        unit: field.unit,
        value: Number(decodedNum.toFixed(6)),
        mode: 'INTEGER'
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/shared/dist/utils/pinValidator.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.validateHardwarePinMap = validateHardwarePinMap;
exports.buildHwPinMapPayload = buildHwPinMapPayload;
const mcuDefinitions_1 = __turbopack_context__.r("[project]/shared/dist/constants/mcuDefinitions.js [app-client] (ecmascript)");
const INPUT_ONLY_DISALLOWED_DIRECTIONS = new Set([
    'OUTPUT',
    'INPUT_PULLUP',
    'INPUT_PULLDOWN',
    'INPUT/OUTPUT',
    'I/O',
    'TX-0',
    'TX-2',
    'SCL'
]);
function validateHardwarePinMap(mcuFamily, pins) {
    let expanders = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [];
    const mcuDef = mcuDefinitions_1.MCU_DEFINITIONS[mcuFamily];
    const errors = [];
    const warnings = [];
    const activeGpioAssignments = new Map();
    const activeLogicalTags = new Map();
    let hasI2cSda = false;
    let hasI2cScl = false;
    let hasUart2Rx = false;
    let hasUart2Tx = false;
    let hasSpiSck = false;
    let hasSpiMiso = false;
    let hasSpiMosi = false;
    let hasSpiCs = false;
    for (const row of pins){
        const isUnused = row.busFunction === 'NOT USE' || row.busFunction === 'GND' || row.busFunction === '3V3' || row.busFunction === 'RESET';
        if (!isUnused && row.gpioNum !== null && row.gpioNum !== undefined) {
            // 1. Duplicate GPIO guard
            const existing = activeGpioAssignments.get(row.gpioNum);
            if (existing) {
                errors.push({
                    severity: 'ERROR',
                    pinNumber: row.pinNumber,
                    gpioNum: row.gpioNum,
                    code: 'DUPLICATE_GPIO',
                    message: "GPIO ".concat(row.gpioNum, " is assigned twice (Pin ").concat(existing.pinNumber, ' "').concat(existing.logicalTag || existing.busFunction, '" and Pin ').concat(row.pinNumber, ' "').concat(row.logicalTag || row.busFunction, '").')
                });
            } else {
                activeGpioAssignments.set(row.gpioNum, row);
            }
            // 2. MCU-specific Input-Only Pin Guardrail (GPIO 34, 35, 36, 39)
            if (mcuDef && mcuDef.inputOnlyGpios.includes(row.gpioNum)) {
                if (INPUT_ONLY_DISALLOWED_DIRECTIONS.has(row.directionMode)) {
                    errors.push({
                        severity: 'ERROR',
                        pinNumber: row.pinNumber,
                        gpioNum: row.gpioNum,
                        code: 'INPUT_ONLY_VIOLATION',
                        message: "GPIO ".concat(row.gpioNum, " on ").concat(mcuFamily, ' is hardware input-only; "').concat(row.directionMode, '" is not supported.')
                    });
                }
                if ([
                    'I2C',
                    'SPI',
                    'PWM'
                ].includes(row.busFunction)) {
                    errors.push({
                        severity: 'ERROR',
                        pinNumber: row.pinNumber,
                        gpioNum: row.gpioNum,
                        code: 'INPUT_ONLY_BUS_VIOLATION',
                        message: "GPIO ".concat(row.gpioNum, " cannot drive ").concat(row.busFunction, " output clocks/lines.")
                    });
                }
            }
            // 3. Integrated SPI Flash pins on ESP32-WROOM-32/WROVER (GPIO 6..11)
            const descriptor = mcuDef === null || mcuDef === void 0 ? void 0 : mcuDef.pins.find((p)=>p.gpioNum === row.gpioNum);
            if (descriptor === null || descriptor === void 0 ? void 0 : descriptor.flashSpiRestricted) {
                errors.push({
                    severity: 'ERROR',
                    pinNumber: row.pinNumber,
                    gpioNum: row.gpioNum,
                    code: 'FLASH_SPI_RESTRICTED',
                    message: "GPIO ".concat(row.gpioNum, " is connected to internal SPI flash on ").concat(mcuFamily, " and must remain unused.")
                });
            }
            // 4. Boot-sensitive strapping pin warning (non-blocking)
            if (mcuDef && mcuDef.strappingGpios.includes(row.gpioNum)) {
                warnings.push({
                    severity: 'WARNING',
                    pinNumber: row.pinNumber,
                    gpioNum: row.gpioNum,
                    code: 'STRAPPING_PIN_ADVISORY',
                    message: "GPIO ".concat(row.gpioNum, " is a boot strapping pin on ").concat(mcuFamily, "; verify external pull resistors do not alter boot mode.")
                });
            }
        }
        // 5. Logical tag uniqueness
        const tag = (row.logicalTag || '').trim();
        if (!isUnused && tag) {
            if (activeLogicalTags.has(tag)) {
                errors.push({
                    severity: 'ERROR',
                    pinNumber: row.pinNumber,
                    gpioNum: row.gpioNum,
                    code: 'DUPLICATE_LOGICAL_TAG',
                    message: 'Logical role "'.concat(tag, '" is already assigned on Pin ').concat(activeLogicalTags.get(tag), ".")
                });
            } else {
                activeLogicalTags.set(tag, row.pinNumber);
            }
        }
        // 6. Track bus pairs
        if (row.busFunction === 'I2C') {
            if (row.directionMode === 'SDA' || tag === 'I2C_SDA') hasI2cSda = true;
            if (row.directionMode === 'SCL' || tag === 'I2C_SCL') hasI2cScl = true;
        }
        if (row.busFunction === 'UART' && (row.directionMode === 'RX-2' || tag.includes('RS485_RX'))) {
            hasUart2Rx = true;
        }
        if (row.busFunction === 'UART' && (row.directionMode === 'TX-2' || tag.includes('RS485_TX'))) {
            hasUart2Tx = true;
        }
        if (row.busFunction === 'SPI') {
            if (tag.includes('SCK')) hasSpiSck = true;
            if (tag.includes('MISO')) hasSpiMiso = true;
            if (tag.includes('MOSI')) hasSpiMosi = true;
            if (tag.includes('CS')) hasSpiCs = true;
        }
    }
    // Pair completeness validation
    if (hasI2cSda !== hasI2cScl) {
        errors.push({
            severity: 'ERROR',
            code: 'INCOMPLETE_I2C_PAIR',
            message: 'I2C bus requires both SDA and SCL pins to be assigned.'
        });
    }
    if (hasUart2Rx !== hasUart2Tx) {
        errors.push({
            severity: 'ERROR',
            code: 'INCOMPLETE_UART_PAIR',
            message: 'RS485 / UART2 requires both RX and TX pins to be assigned.'
        });
    }
    if ((hasSpiSck || hasSpiMiso || hasSpiMosi || hasSpiCs) && !(hasSpiSck && hasSpiMiso && hasSpiMosi && hasSpiCs)) {
        errors.push({
            severity: 'ERROR',
            code: 'INCOMPLETE_SPI_BUS',
            message: 'SPI peripheral bus requires SCK, MISO, MOSI, and at least one CS pin.'
        });
    }
    // 7. I2C Expander Address collision check
    const busAddrSet = new Set();
    for (const exp of expanders){
        const key = "".concat(exp.i2cBus, ":").concat(exp.i2cHexAddr.toLowerCase());
        if (busAddrSet.has(key)) {
            errors.push({
                severity: 'ERROR',
                code: 'DUPLICATE_I2C_ADDRESS',
                message: "Duplicate I2C address ".concat(exp.i2cHexAddr, " on I2C Bus ").concat(exp.i2cBus, " (").concat(exp.chipAlias, ").")
            });
        } else {
            busAddrSet.add(key);
        }
        if (!hasI2cSda || !hasI2cScl) {
            errors.push({
                severity: 'ERROR',
                code: 'MISSING_I2C_BUS_FOR_EXPANDER',
                message: 'I2C expander "'.concat(exp.chipAlias, '" configured, but I2C SDA/SCL pins are not mapped on MCU.')
            });
        }
    }
    return {
        valid: errors.length === 0,
        errors,
        warnings
    };
}
/**
 * Generates the exact firmware payload contract (`msgType: "hw_pinmap"`) per PRD Section 10E.
 */ function buildHwPinMapPayload(params) {
    const { modelCode, pinMapVersion, mcuFamily, pins, expanders, i2cFreqHz = 100000 } = params;
    const di = pins.filter((p)=>p.logicalTag.startsWith('DI_') && p.gpioNum !== null).map((p)=>({
            tag: p.logicalTag,
            gpio: p.gpioNum,
            mode: p.directionMode,
            debounceMs: 50
        }));
    const doPins = pins.filter((p)=>p.logicalTag.startsWith('DO_') && p.gpioNum !== null).map((p)=>({
            tag: p.logicalTag,
            gpio: p.gpioNum,
            default: p.defaultState === 'HIGH' ? 1 : 0
        }));
    const ai = pins.filter((p)=>p.logicalTag.startsWith('AI_') && p.gpioNum !== null).map((p)=>({
            tag: p.logicalTag,
            gpio: p.gpioNum,
            type: p.circuitUse.includes('0–10V') || p.circuitUse.includes('0-10V') ? '0_10V' : '4_20MA'
        }));
    const findGpio = (tag)=>{
        var _pins_find;
        var _pins_find_gpioNum;
        return (_pins_find_gpioNum = (_pins_find = pins.find((p)=>p.logicalTag === tag)) === null || _pins_find === void 0 ? void 0 : _pins_find.gpioNum) !== null && _pins_find_gpioNum !== void 0 ? _pins_find_gpioNum : null;
    };
    const rs485Rx = findGpio('MODBUS_RS485_RX');
    const rs485Tx = findGpio('MODBUS_RS485_TX');
    const rs485DeRe = findGpio('MODBUS_DE_RE');
    var _findGpio;
    const spiSck = (_findGpio = findGpio('ETH_SCK')) !== null && _findGpio !== void 0 ? _findGpio : findGpio('SPI_SCK');
    var _findGpio1;
    const spiMiso = (_findGpio1 = findGpio('ETH_MISO')) !== null && _findGpio1 !== void 0 ? _findGpio1 : findGpio('SPI_MISO');
    var _findGpio2;
    const spiMosi = (_findGpio2 = findGpio('ETH_MOSI')) !== null && _findGpio2 !== void 0 ? _findGpio2 : findGpio('SPI_MOSI');
    const ethCs = findGpio('ETH_CS');
    const sdCs = findGpio('SD_CS');
    const spiDevices = [];
    if (ethCs !== null) spiDevices.push({
        type: 'ETHERNET_W5500',
        cs: ethCs
    });
    if (sdCs !== null) spiDevices.push({
        type: 'SD_CARD',
        cs: sdCs
    });
    const sda = findGpio('I2C_SDA');
    const scl = findGpio('I2C_SCL');
    const pcf = expanders.filter((e)=>e.chipType.startsWith('PCF')).map((e)=>{
        var _e_intGpio;
        return {
            alias: e.chipAlias,
            chip: e.chipType,
            addr: e.i2cHexAddr,
            intGpio: (_e_intGpio = e.intGpio) !== null && _e_intGpio !== void 0 ? _e_intGpio : undefined,
            pins: e.channelMap
        };
    });
    const ads = expanders.filter((e)=>e.chipType.startsWith('ADS')).map((e)=>({
            alias: e.chipAlias,
            chip: e.chipType,
            addr: e.i2cHexAddr,
            pga: e.pgaGain || '4.096V',
            sps: e.dataRateSps || 128,
            channels: e.channelMap
        }));
    return {
        msgType: 'hw_pinmap',
        hardwareModelCode: modelCode,
        pinMapVersion,
        mcu: mcuFamily,
        directGpio: {
            di,
            do: doPins,
            ai,
            system: {
                hwdtPulse: findGpio('HWDT_PULSE'),
                ltePwrKey: findGpio('LTE_PWR_KEY'),
                lteRstKey: findGpio('LTE_RST_KEY'),
                statusLed: findGpio('STATUS_LED')
            }
        },
        rs485: rs485Rx !== null && rs485Tx !== null ? [
            {
                port: 'UART2',
                alias: 'RS485_1',
                rx: rs485Rx,
                tx: rs485Tx,
                deRe: rs485DeRe,
                role: 'MODBUS_RTU_MASTER'
            }
        ] : [],
        spi: spiSck !== null && spiMiso !== null && spiMosi !== null ? {
            bus: 'VSPI',
            sck: spiSck,
            miso: spiMiso,
            mosi: spiMosi,
            devices: spiDevices
        } : null,
        i2c: sda !== null && scl !== null ? {
            bus: 0,
            sda,
            scl,
            freqHz: i2cFreqHz,
            pcf,
            ads
        } : null
    };
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/shared/dist/schemas/index.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.createHardwareModelSchema = exports.eventFieldSchema = exports.createTemplateSchema = exports.createClusterSchema = void 0;
const zod_1 = __turbopack_context__.r("[project]/node_modules/zod/index.cjs [app-client] (ecmascript)");
const protocols_1 = __turbopack_context__.r("[project]/shared/dist/constants/protocols.js [app-client] (ecmascript)");
exports.createClusterSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(120),
    hwId: zod_1.z.string().trim().regex(/^[A-Za-z0-9_-]{6,32}$/, 'Hardware ID must be 6-32 alphanumeric characters (12-char MAC signature standard)'),
    hardwareModelId: zod_1.z.string().uuid(),
    locationId: zod_1.z.string().min(1),
    networkMode: zod_1.z.enum(protocols_1.NETWORK_MODES),
    wifiSsid: zod_1.z.string().optional().nullable(),
    wifiPassword: zod_1.z.string().optional().nullable(),
    cellularApn: zod_1.z.string().optional().nullable(),
    enabledProtocols: zod_1.z.array(zod_1.z.enum(protocols_1.PROTOCOL_TYPES)).min(1),
    maxSubDevices: zod_1.z.number().int().min(1).max(256).default(32),
    mqttSaveIntervalSec: zod_1.z.number().int().min(1).max(86400).default(30),
    healthReportIntervalSec: zod_1.z.number().int().min(10).max(86400).default(300),
    enableOnboardIo: zod_1.z.boolean().default(true),
    enableLocalRuleEngine: zod_1.z.boolean().default(true),
    scheduledRestartTime: zod_1.z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Expected HH:MM').optional().nullable(),
    customTopics: zod_1.z.object({
        event: zod_1.z.string().optional(),
        bulk: zod_1.z.string().optional(),
        health: zod_1.z.string().optional(),
        status: zod_1.z.string().optional()
    }).optional(),
    isVirtualLocalServer: zod_1.z.boolean().default(false)
});
exports.createTemplateSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(120),
    category: zod_1.z.enum(protocols_1.TEMPLATE_CATEGORIES),
    protocol: zod_1.z.enum(protocols_1.PROTOCOL_TYPES),
    description: zod_1.z.string().max(500).optional().nullable()
});
exports.eventFieldSchema = zod_1.z.object({
    addressMode: zod_1.z.string().min(1),
    registerOrKey: zod_1.z.string().min(1),
    fieldName: zod_1.z.string().min(1).regex(/^[a-z][a-z0-9_]*$/, 'Field name must be snake_case'),
    displayName: zod_1.z.string().min(1),
    unit: zod_1.z.string().optional().nullable(),
    isBoolean: zod_1.z.boolean().default(false),
    byteSize: zod_1.z.number().int().refine((v)=>[
            1,
            2,
            4,
            8
        ].includes(v), 'Byte size must be 1, 2, 4, or 8').default(2),
    isIeeeFloat: zod_1.z.boolean().default(false),
    isSigned: zod_1.z.boolean().default(false),
    endianness: zod_1.z.enum(protocols_1.ENDIANNESS_OPTIONS).default('ABCD'),
    bitSectionFlag: zod_1.z.boolean().default(false),
    bitSections: zod_1.z.array(zod_1.z.object({
        startBit: zod_1.z.number().int().min(0).max(63),
        bitLength: zod_1.z.number().int().min(1).max(32),
        fieldName: zod_1.z.string().min(1),
        displayName: zod_1.z.string().min(1),
        stateLabels: zod_1.z.record(zod_1.z.string()).optional()
    })).optional().default([]),
    multiplier: zod_1.z.number().default(1),
    customFunction: zod_1.z.string().optional().nullable(),
    covThreshold: zod_1.z.number().min(0).default(0),
    isCommand: zod_1.z.boolean().default(false),
    commandOptions: zod_1.z.object({
        inputType: zod_1.z.enum([
            'TOGGLE',
            'ENUM',
            'RANGE'
        ]),
        enumOptions: zod_1.z.array(zod_1.z.object({
            label: zod_1.z.string(),
            value: zod_1.z.number()
        })).optional(),
        min: zod_1.z.number().optional(),
        max: zod_1.z.number().optional(),
        step: zod_1.z.number().optional(),
        bacnetPriority: zod_1.z.number().int().min(1).max(16).optional(),
        bacnetRelinquish: zod_1.z.boolean().optional(),
        requireConfirmation: zod_1.z.boolean().default(false),
        commandProfiles: zod_1.z.array(zod_1.z.object({
            id: zod_1.z.string().min(1),
            kind: zod_1.z.enum([
                'TEXT',
                'MIXED_TEXT'
            ]).default('TEXT'),
            title: zod_1.z.string().optional(),
            rows: zod_1.z.array(zod_1.z.object({
                command: zod_1.z.enum([
                    'ON',
                    'OFF',
                    'AUTO',
                    'MANUAL'
                ]),
                commandText: zod_1.z.string().default(''),
                mode: zod_1.z.enum([
                    'C',
                    'P'
                ]).default('C'),
                value: zod_1.z.string().default('')
            }))
        })).optional()
    }).optional().nullable()
});
exports.createHardwareModelSchema = zod_1.z.object({
    name: zod_1.z.string().min(2).max(150),
    modelCode: zod_1.z.string().min(2).max(64).regex(/^[A-Z0-9_]+$/, 'Model code must be uppercase alphanumeric with underscores'),
    mcuFamily: zod_1.z.enum(protocols_1.MCU_FAMILIES),
    pcbRevision: zod_1.z.string().min(1).max(40),
    description: zod_1.z.string().max(1000).optional().nullable()
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/shared/dist/index.js [app-client] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

var __createBinding = /*TURBOPACK member replacement*/ __turbopack_context__.e && /*TURBOPACK member replacement*/ __turbopack_context__.e.__createBinding || (Object.create ? function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = {
            enumerable: true,
            get: function() {
                return m[k];
            }
        };
    }
    Object.defineProperty(o, k2, desc);
} : function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
});
var __exportStar = /*TURBOPACK member replacement*/ __turbopack_context__.e && /*TURBOPACK member replacement*/ __turbopack_context__.e.__exportStar || function(m, exports1) {
    for(var p in m)if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports1, p)) __createBinding(exports1, m, p);
};
Object.defineProperty(exports, "__esModule", {
    value: true
});
__exportStar(__turbopack_context__.r("[project]/shared/dist/constants/protocols.js [app-client] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/shared/dist/constants/mcuDefinitions.js [app-client] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/shared/dist/utils/safeMath.js [app-client] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/shared/dist/utils/eventDecoder.js [app-client] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/shared/dist/utils/pinValidator.js [app-client] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/shared/dist/schemas/index.js [app-client] (ecmascript)"), exports);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/frontend/app/events/page.tsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>EventExplorerPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/shared/dist/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/api.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/components/ui/Primitives.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
'use client';
;
;
;
;
;
;
function EventExplorerPage() {
    var _data_decodedRows, _data_items;
    _s();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const [clusterUuid, setClusterUuid] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(searchParams.get('clusterUuid') || '');
    const [deviceUuid, setDeviceUuid] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(searchParams.get('deviceUuid') || '');
    const [moduleId, setModuleId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [source, setSource] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('ALL');
    const [from, setFrom] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [to, setTo] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('');
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const [viewMode, setViewMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])('DECODED');
    const [expandedJsonIdx, setExpandedJsonIdx] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(0);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "EventExplorerPage.useEffect": ()=>{
            const cu = searchParams.get('clusterUuid');
            const du = searchParams.get('deviceUuid');
            if (cu !== null) setClusterUuid(cu);
            if (du !== null) setDeviceUuid(du);
        }
    }["EventExplorerPage.useEffect"], [
        searchParams
    ]);
    const { data: clustersData } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'clusters-filter'
        ],
        queryFn: {
            "EventExplorerPage.useQuery": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiFetch"])('/clusters?pageSize=200')
        }["EventExplorerPage.useQuery"]
    });
    const { data: devices = [] } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'cluster-devices-filter',
            clusterUuid
        ],
        queryFn: {
            "EventExplorerPage.useQuery": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiFetch"])("/clusters/".concat(clusterUuid, "/devices"))
        }["EventExplorerPage.useQuery"],
        enabled: Boolean(clusterUuid)
    });
    const queryParams = new URLSearchParams({
        page: String(page),
        pageSize: '50',
        ...clusterUuid ? {
            clusterUuid
        } : {},
        ...deviceUuid ? {
            deviceUuid
        } : {},
        ...moduleId ? {
            moduleId
        } : {},
        ...source !== 'ALL' ? {
            source
        } : {},
        ...from ? {
            from: new Date(from).toISOString()
        } : {},
        ...to ? {
            to: new Date(to).toISOString()
        } : {}
    }).toString();
    const { data, isLoading, error, refetch } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'events',
            queryParams
        ],
        queryFn: {
            "EventExplorerPage.useQuery": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiFetch"])("/events?".concat(queryParams))
        }["EventExplorerPage.useQuery"]
    });
    const handleExport = async (format)=>{
        const token = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getStoredToken"])();
        const res = await fetch("".concat((0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getApiBaseUrl"])(), "/events/export?format=").concat(format, "&").concat(queryParams), {
            headers: token ? {
                Authorization: "Bearer ".concat(token)
            } : {}
        });
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = "sochiot-events.".concat(format);
        a.click();
        URL.revokeObjectURL(url);
    };
    const clusters = (clustersData === null || clustersData === void 0 ? void 0 : clustersData.items) || [];
    const total = (data === null || data === void 0 ? void 0 : data.total) || 0;
    const totalPages = Math.max(1, Math.ceil(total / 50));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PageHeader"], {
                title: "Raw Event Explorer & Bulk Dump Monitor",
                subtitle: "Inspect immutable MongoDB Time-Series telemetry packets alongside live read-time Template decoding",
                actions: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "d-flex flex-wrap gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "btn-group btn-group-sm",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "btn ".concat(viewMode === 'DECODED' ? 'btn-sochiot-primary' : 'btn-sochiot-outline'),
                                    onClick: ()=>setViewMode('DECODED'),
                                    children: "Decoded Table View"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/events/page.tsx",
                                    lineNumber: 90,
                                    columnNumber: 15
                                }, void 0),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "btn ".concat(viewMode === 'RAW' ? 'btn-sochiot-primary' : 'btn-sochiot-outline'),
                                    onClick: ()=>setViewMode('RAW'),
                                    children: "Raw MongoDB JSON View"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/events/page.tsx",
                                    lineNumber: 97,
                                    columnNumber: 15
                                }, void 0)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/events/page.tsx",
                            lineNumber: 89,
                            columnNumber: 13
                        }, void 0),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "btn btn-sm btn-sochiot-outline",
                            onClick: ()=>handleExport('csv'),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "bi bi-filetype-csv me-1"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/events/page.tsx",
                                    lineNumber: 106,
                                    columnNumber: 15
                                }, void 0),
                                "Export CSV"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/events/page.tsx",
                            lineNumber: 105,
                            columnNumber: 13
                        }, void 0),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "btn btn-sm btn-sochiot-outline",
                            onClick: ()=>handleExport('xlsx'),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "bi bi-file-earmark-excel me-1"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/events/page.tsx",
                                    lineNumber: 110,
                                    columnNumber: 15
                                }, void 0),
                                "Export XLSX"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/events/page.tsx",
                            lineNumber: 109,
                            columnNumber: 13
                        }, void 0)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/app/events/page.tsx",
                    lineNumber: 88,
                    columnNumber: 11
                }, void 0)
            }, void 0, false, {
                fileName: "[project]/frontend/app/events/page.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sochiot-card-compact mb-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "d-flex flex-wrap align-items-end gap-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                minWidth: 180
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "text-label-xs mb-1 d-block",
                                    children: "Cluster"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/events/page.tsx",
                                    lineNumber: 121,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    className: "form-select form-select-sm",
                                    value: clusterUuid,
                                    onChange: (e)=>{
                                        setClusterUuid(e.target.value);
                                        setDeviceUuid('');
                                        setPage(1);
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "",
                                            children: "All Clusters"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/events/page.tsx",
                                            lineNumber: 131,
                                            columnNumber: 15
                                        }, this),
                                        clusters.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: c.gatewayUuid,
                                                children: [
                                                    c.name,
                                                    " (",
                                                    c.hwId,
                                                    ")"
                                                ]
                                            }, c.gatewayUuid, true, {
                                                fileName: "[project]/frontend/app/events/page.tsx",
                                                lineNumber: 133,
                                                columnNumber: 17
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/events/page.tsx",
                                    lineNumber: 122,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/events/page.tsx",
                            lineNumber: 120,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                minWidth: 180
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "text-label-xs mb-1 d-block",
                                    children: "Device"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/events/page.tsx",
                                    lineNumber: 139,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    className: "form-select form-select-sm",
                                    value: deviceUuid,
                                    onChange: (e)=>{
                                        setDeviceUuid(e.target.value);
                                        setPage(1);
                                    },
                                    disabled: !clusterUuid,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "",
                                            children: "All Devices"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/events/page.tsx",
                                            lineNumber: 149,
                                            columnNumber: 15
                                        }, this),
                                        devices.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: d.deviceUuid,
                                                children: d.name
                                            }, d.deviceUuid, false, {
                                                fileName: "[project]/frontend/app/events/page.tsx",
                                                lineNumber: 151,
                                                columnNumber: 17
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/events/page.tsx",
                                    lineNumber: 140,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/events/page.tsx",
                            lineNumber: 138,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                width: 100
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "text-label-xs mb-1 d-block",
                                    children: "Module #"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/events/page.tsx",
                                    lineNumber: 157,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    type: "number",
                                    className: "form-control form-control-sm",
                                    value: moduleId,
                                    onChange: (e)=>setModuleId(e.target.value),
                                    placeholder: "Any"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/events/page.tsx",
                                    lineNumber: 158,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/events/page.tsx",
                            lineNumber: 156,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                minWidth: 135
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "text-label-xs mb-1 d-block",
                                    children: "Source"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/events/page.tsx",
                                    lineNumber: 168,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                    className: "form-select form-select-sm",
                                    value: source,
                                    onChange: (e)=>setSource(e.target.value),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                            value: "ALL",
                                            children: "ALL"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/events/page.tsx",
                                            lineNumber: 170,
                                            columnNumber: 15
                                        }, this),
                                        __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EVENT_SOURCES"].map((s)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: s,
                                                children: s
                                            }, s, false, {
                                                fileName: "[project]/frontend/app/events/page.tsx",
                                                lineNumber: 171,
                                                columnNumber: 41
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/events/page.tsx",
                                    lineNumber: 169,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/events/page.tsx",
                            lineNumber: 167,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["DateRangePicker"], {
                            from: from,
                            to: to,
                            onFromChange: setFrom,
                            onToChange: setTo
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/events/page.tsx",
                            lineNumber: 175,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "btn btn-sm btn-sochiot-primary",
                            onClick: ()=>refetch(),
                            children: "Query"
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/events/page.tsx",
                            lineNumber: 177,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/app/events/page.tsx",
                    lineNumber: 119,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/app/events/page.tsx",
                lineNumber: 118,
                columnNumber: 7
            }, this),
            error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ErrorState"], {
                message: error.message,
                onRetry: ()=>refetch()
            }, void 0, false, {
                fileName: "[project]/frontend/app/events/page.tsx",
                lineNumber: 183,
                columnNumber: 17
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sochiot-card",
                children: [
                    isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["LoadingSkeleton"], {
                        rows: 6
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/events/page.tsx",
                        lineNumber: 187,
                        columnNumber: 11
                    }, this) : viewMode === 'DECODED' ? !(data === null || data === void 0 ? void 0 : (_data_decodedRows = data.decodedRows) === null || _data_decodedRows === void 0 ? void 0 : _data_decodedRows.length) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyState"], {
                        title: "No Telemetry Events Found",
                        message: "Raw events ingested from MQTT, SD bulk dumps, or protocol collectors will appear here.",
                        icon: "bi-activity"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/events/page.tsx",
                        lineNumber: 190,
                        columnNumber: 13
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "table-responsive",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                            className: "table sochiot-table",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Timestamp"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/events/page.tsx",
                                                lineNumber: 196,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Device"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/events/page.tsx",
                                                lineNumber: 197,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Module"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/events/page.tsx",
                                                lineNumber: 198,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Field"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/events/page.tsx",
                                                lineNumber: 199,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Display Name"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/events/page.tsx",
                                                lineNumber: 200,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Decoded Value"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/events/page.tsx",
                                                lineNumber: 201,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Raw"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/events/page.tsx",
                                                lineNumber: 202,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Unit"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/events/page.tsx",
                                                lineNumber: 203,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                children: "Source"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/events/page.tsx",
                                                lineNumber: 204,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/events/page.tsx",
                                        lineNumber: 195,
                                        columnNumber: 19
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/events/page.tsx",
                                    lineNumber: 194,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                    children: data.decodedRows.map((r, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    children: new Date(r.timestamp).toLocaleString()
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/events/page.tsx",
                                                    lineNumber: 210,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    children: r.deviceName
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/events/page.tsx",
                                                    lineNumber: 211,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    children: r.moduleId
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/events/page.tsx",
                                                    lineNumber: 212,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                        children: r.field
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/events/page.tsx",
                                                        lineNumber: 213,
                                                        columnNumber: 27
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/events/page.tsx",
                                                    lineNumber: 213,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    children: r.displayName
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/events/page.tsx",
                                                    lineNumber: 214,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    className: "fw-bold",
                                                    children: String(r.value)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/events/page.tsx",
                                                    lineNumber: 215,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                        children: String(r.rawValue)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/events/page.tsx",
                                                        lineNumber: 216,
                                                        columnNumber: 27
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/events/page.tsx",
                                                    lineNumber: 216,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    children: r.unit || '—'
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/events/page.tsx",
                                                    lineNumber: 217,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatusBadge"], {
                                                        status: "INFO",
                                                        label: r.source
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/events/page.tsx",
                                                        lineNumber: 218,
                                                        columnNumber: 27
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/events/page.tsx",
                                                    lineNumber: 218,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, idx, true, {
                                            fileName: "[project]/frontend/app/events/page.tsx",
                                            lineNumber: 209,
                                            columnNumber: 21
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/events/page.tsx",
                                    lineNumber: 207,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/events/page.tsx",
                            lineNumber: 193,
                            columnNumber: 15
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/events/page.tsx",
                        lineNumber: 192,
                        columnNumber: 13
                    }, this) : !(data === null || data === void 0 ? void 0 : (_data_items = data.items) === null || _data_items === void 0 ? void 0 : _data_items.length) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["EmptyState"], {
                        title: "No Raw MongoDB Documents",
                        message: "Adjust filters or send telemetry events.",
                        icon: "bi-braces"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/events/page.tsx",
                        lineNumber: 226,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "d-flex flex-column gap-2",
                        children: data.items.map((doc, idx)=>{
                            var _doc_meta, _doc_meta1, _doc_meta2;
                            const expanded = expandedJsonIdx === idx;
                            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border rounded-3 p-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        role: "button",
                                        className: "d-flex flex-wrap justify-content-between align-items-center gap-2",
                                        onClick: ()=>setExpandedJsonIdx(expanded ? null : idx),
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "d-flex align-items-center gap-2",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                        className: "bi bi-chevron-".concat(expanded ? 'down' : 'right')
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/events/page.tsx",
                                                        lineNumber: 239,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StatusBadge"], {
                                                        status: "INFO",
                                                        label: ((_doc_meta = doc.meta) === null || _doc_meta === void 0 ? void 0 : _doc_meta.source) || 'LIVE'
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/events/page.tsx",
                                                        lineNumber: 240,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                        children: (_doc_meta1 = doc.meta) === null || _doc_meta1 === void 0 ? void 0 : _doc_meta1.deviceUuid
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/events/page.tsx",
                                                        lineNumber: 241,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-label-xs",
                                                        children: [
                                                            "Mod #",
                                                            (_doc_meta2 = doc.meta) === null || _doc_meta2 === void 0 ? void 0 : _doc_meta2.moduleId
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontend/app/events/page.tsx",
                                                        lineNumber: 242,
                                                        columnNumber: 23
                                                    }, this),
                                                    doc.batchId && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "badge bg-warning-subtle text-dark",
                                                        children: [
                                                            "Batch: ",
                                                            doc.batchId
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontend/app/events/page.tsx",
                                                        lineNumber: 243,
                                                        columnNumber: 39
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/events/page.tsx",
                                                lineNumber: 238,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-label-xs",
                                                children: [
                                                    "Gen: ",
                                                    new Date(doc.generatedAt).toLocaleString(),
                                                    " · Recv: ",
                                                    new Date(doc.receivedAt).toLocaleTimeString()
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/events/page.tsx",
                                                lineNumber: 245,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/events/page.tsx",
                                        lineNumber: 233,
                                        columnNumber: 19
                                    }, this),
                                    expanded && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-2",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["JsonViewer"], {
                                            data: doc
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/events/page.tsx",
                                            lineNumber: 251,
                                            columnNumber: 23
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/events/page.tsx",
                                        lineNumber: 250,
                                        columnNumber: 21
                                    }, this)
                                ]
                            }, doc._id || idx, true, {
                                fileName: "[project]/frontend/app/events/page.tsx",
                                lineNumber: 232,
                                columnNumber: 17
                            }, this);
                        })
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/events/page.tsx",
                        lineNumber: 228,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "d-flex justify-content-between align-items-center mt-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "text-label-xs",
                                children: [
                                    "Total Raw Packets: ",
                                    total
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/events/page.tsx",
                                lineNumber: 262,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "btn-group btn-group-sm",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn btn-sochiot-outline",
                                        disabled: page <= 1,
                                        onClick: ()=>setPage((p)=>p - 1),
                                        children: "Prev"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/events/page.tsx",
                                        lineNumber: 264,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn btn-sochiot-outline",
                                        disabled: true,
                                        children: [
                                            "Page ",
                                            page,
                                            " / ",
                                            totalPages
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/events/page.tsx",
                                        lineNumber: 267,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn btn-sochiot-outline",
                                        disabled: page >= totalPages,
                                        onClick: ()=>setPage((p)=>p + 1),
                                        children: "Next"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/events/page.tsx",
                                        lineNumber: 270,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/events/page.tsx",
                                lineNumber: 263,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/events/page.tsx",
                        lineNumber: 261,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/events/page.tsx",
                lineNumber: 185,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/events/page.tsx",
        lineNumber: 83,
        columnNumber: 5
    }, this);
}
_s(EventExplorerPage, "7HbKNvgE842pKcwvOebAzwOe3ig=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"]
    ];
});
_c = EventExplorerPage;
var _c;
__turbopack_context__.k.register(_c, "EventExplorerPage");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=_f35a8a86._.js.map