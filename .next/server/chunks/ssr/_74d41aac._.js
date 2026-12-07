module.exports = [
"[project]/shared/dist/constants/protocols.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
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
}),
"[project]/shared/dist/constants/mcuDefinitions.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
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
}),
"[project]/shared/dist/utils/safeMath.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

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
                if (dotCount > 1) throw new Error(`Invalid number literal near "${numStr}"`);
                numStr += expr[i++];
            }
            const val = Number(numStr);
            if (!Number.isFinite(val)) throw new Error(`Invalid numeric value "${numStr}"`);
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
        throw new Error(`Unsupported character "${ch}" in expression`);
    }
    return tokens;
}
class ExpressionParser {
    tokens;
    xVal;
    pos = 0;
    constructor(tokens, xVal){
        this.tokens = tokens;
        this.xVal = xVal;
    }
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
            if (tok?.type === 'OP' && (tok.value === '+' || tok.value === '-')) {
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
            if (tok?.type === 'OP' && (tok.value === '*' || tok.value === '/' || tok.value === '%')) {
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
        if (tok?.type === 'OP' && tok.value === '^') {
            this.consume();
            const exp = this.parsePower();
            return Math.pow(base, exp);
        }
        return base;
    }
    parseUnary() {
        const tok = this.peek();
        if (tok?.type === 'OP' && (tok.value === '+' || tok.value === '-')) {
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
            if (close?.type !== 'RPAREN') throw new Error('Missing closing parenthesis');
            this.consume();
            return val;
        }
        if (tok.type === 'IDENT') {
            this.consume();
            const next = this.peek();
            if (next?.type === 'LPAREN') {
                const fn = ALLOWED_FUNCTIONS[tok.value];
                if (!fn) throw new Error(`Function "${tok.value}" is not permitted`);
                this.consume(); // '('
                const args = [];
                if (this.peek()?.type !== 'RPAREN') {
                    args.push(this.parseAddSub());
                    while(this.peek()?.type === 'COMMA'){
                        this.consume();
                        args.push(this.parseAddSub());
                    }
                }
                if (this.peek()?.type !== 'RPAREN') throw new Error(`Missing closing parenthesis for ${tok.value}()`);
                this.consume();
                return fn(...args);
            }
            if (tok.value === 'x') return this.xVal;
            if (tok.value === 'PI') return Math.PI;
            throw new Error(`Unknown identifier "${tok.value}". Only variable "x" is allowed.`);
        }
        throw new Error('Unexpected syntax in expression');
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
            error: err?.message || 'Invalid math expression'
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
}),
"[project]/shared/dist/utils/eventDecoder.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.validateBitSections = validateBitSections;
exports.decodeEventField = decodeEventField;
const safeMath_1 = __turbopack_context__.r("[project]/shared/dist/utils/safeMath.js [app-ssr] (ecmascript)");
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
                error: `Section "${sec.fieldName}" has invalid bit bounds`
            };
        }
        if (sec.startBit + sec.bitLength > maxBits) {
            return {
                valid: false,
                error: `Section "${sec.fieldName}" exceeds ${maxBits}-bit boundary (${byteSize} bytes)`
            };
        }
        for(let b = sec.startBit; b < sec.startBit + sec.bitLength; b++){
            if (usedBits.has(b)) {
                return {
                    valid: false,
                    error: `Bit ${b} overlaps across multiple bit sections`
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
            const mask = (1n << BigInt(sec.bitLength)) - 1n;
            const extracted = Number(rawBig >> BigInt(sec.startBit) & mask);
            const label = sec.stateLabels?.[String(extracted)];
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
        val = val * (field.multiplier ?? 1);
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
    decodedNum = decodedNum * (field.multiplier ?? 1);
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
}),
"[project]/shared/dist/utils/pinValidator.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.validateHardwarePinMap = validateHardwarePinMap;
exports.buildHwPinMapPayload = buildHwPinMapPayload;
const mcuDefinitions_1 = __turbopack_context__.r("[project]/shared/dist/constants/mcuDefinitions.js [app-ssr] (ecmascript)");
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
function validateHardwarePinMap(mcuFamily, pins, expanders = []) {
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
                    message: `GPIO ${row.gpioNum} is assigned twice (Pin ${existing.pinNumber} "${existing.logicalTag || existing.busFunction}" and Pin ${row.pinNumber} "${row.logicalTag || row.busFunction}").`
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
                        message: `GPIO ${row.gpioNum} on ${mcuFamily} is hardware input-only; "${row.directionMode}" is not supported.`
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
                        message: `GPIO ${row.gpioNum} cannot drive ${row.busFunction} output clocks/lines.`
                    });
                }
            }
            // 3. Integrated SPI Flash pins on ESP32-WROOM-32/WROVER (GPIO 6..11)
            const descriptor = mcuDef?.pins.find((p)=>p.gpioNum === row.gpioNum);
            if (descriptor?.flashSpiRestricted) {
                errors.push({
                    severity: 'ERROR',
                    pinNumber: row.pinNumber,
                    gpioNum: row.gpioNum,
                    code: 'FLASH_SPI_RESTRICTED',
                    message: `GPIO ${row.gpioNum} is connected to internal SPI flash on ${mcuFamily} and must remain unused.`
                });
            }
            // 4. Boot-sensitive strapping pin warning (non-blocking)
            if (mcuDef && mcuDef.strappingGpios.includes(row.gpioNum)) {
                warnings.push({
                    severity: 'WARNING',
                    pinNumber: row.pinNumber,
                    gpioNum: row.gpioNum,
                    code: 'STRAPPING_PIN_ADVISORY',
                    message: `GPIO ${row.gpioNum} is a boot strapping pin on ${mcuFamily}; verify external pull resistors do not alter boot mode.`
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
                    message: `Logical role "${tag}" is already assigned on Pin ${activeLogicalTags.get(tag)}.`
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
        const key = `${exp.i2cBus}:${exp.i2cHexAddr.toLowerCase()}`;
        if (busAddrSet.has(key)) {
            errors.push({
                severity: 'ERROR',
                code: 'DUPLICATE_I2C_ADDRESS',
                message: `Duplicate I2C address ${exp.i2cHexAddr} on I2C Bus ${exp.i2cBus} (${exp.chipAlias}).`
            });
        } else {
            busAddrSet.add(key);
        }
        if (!hasI2cSda || !hasI2cScl) {
            errors.push({
                severity: 'ERROR',
                code: 'MISSING_I2C_BUS_FOR_EXPANDER',
                message: `I2C expander "${exp.chipAlias}" configured, but I2C SDA/SCL pins are not mapped on MCU.`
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
    const findGpio = (tag)=>pins.find((p)=>p.logicalTag === tag)?.gpioNum ?? null;
    const rs485Rx = findGpio('MODBUS_RS485_RX');
    const rs485Tx = findGpio('MODBUS_RS485_TX');
    const rs485DeRe = findGpio('MODBUS_DE_RE');
    const spiSck = findGpio('ETH_SCK') ?? findGpio('SPI_SCK');
    const spiMiso = findGpio('ETH_MISO') ?? findGpio('SPI_MISO');
    const spiMosi = findGpio('ETH_MOSI') ?? findGpio('SPI_MOSI');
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
    const pcf = expanders.filter((e)=>e.chipType.startsWith('PCF')).map((e)=>({
            alias: e.chipAlias,
            chip: e.chipType,
            addr: e.i2cHexAddr,
            intGpio: e.intGpio ?? undefined,
            pins: e.channelMap
        }));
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
}),
"[project]/shared/dist/schemas/index.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
"use strict";

Object.defineProperty(exports, "__esModule", {
    value: true
});
exports.createHardwareModelSchema = exports.eventFieldSchema = exports.createTemplateSchema = exports.createClusterSchema = void 0;
const zod_1 = __turbopack_context__.r("[project]/node_modules/zod/index.cjs [app-ssr] (ecmascript)");
const protocols_1 = __turbopack_context__.r("[project]/shared/dist/constants/protocols.js [app-ssr] (ecmascript)");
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
}),
"[project]/shared/dist/index.js [app-ssr] (ecmascript)", ((__turbopack_context__, module, exports) => {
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
__exportStar(__turbopack_context__.r("[project]/shared/dist/constants/protocols.js [app-ssr] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/shared/dist/constants/mcuDefinitions.js [app-ssr] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/shared/dist/utils/safeMath.js [app-ssr] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/shared/dist/utils/eventDecoder.js [app-ssr] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/shared/dist/utils/pinValidator.js [app-ssr] (ecmascript)"), exports);
__exportStar(__turbopack_context__.r("[project]/shared/dist/schemas/index.js [app-ssr] (ecmascript)"), exports);
}),
"[project]/frontend/app/hardware-models/[id]/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>HardwareModelStudioPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useMutation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/shared/dist/index.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/lib/api.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$stores$2f$uiStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/stores/uiStore.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/frontend/components/ui/Primitives.tsx [app-ssr] (ecmascript)");
'use client';
;
;
;
;
;
;
;
;
const LOGICAL_ROLES = [
    '',
    'DI_1',
    'DI_2',
    'DI_3',
    'DI_4',
    'DO_1',
    'DO_2',
    'DO_3',
    'DO_4',
    'AI_1',
    'AI_2',
    'MODBUS_RS485_RX',
    'MODBUS_RS485_TX',
    'MODBUS_DE_RE',
    'I2C_SDA',
    'I2C_SCL',
    'ETH_CS',
    'ETH_SCK',
    'ETH_MISO',
    'ETH_MOSI',
    'SD_CS',
    'HWDT_PULSE',
    'LTE_PWR_KEY',
    'LTE_RST_KEY',
    'STATUS_LED',
    'MAIN_UART_RX',
    'MAIN_UART_TX'
];
function HardwareModelStudioPage() {
    const { id } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useParams"])();
    const queryClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryClient"])();
    const addToast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$stores$2f$uiStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUiStore"])((s)=>s.addToast);
    const [name, setName] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [pcbRevision, setPcbRevision] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [description, setDescription] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [i2cFreqHz, setI2cFreqHz] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(100000);
    const [pins, setPins] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [expanders, setExpanders] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [gatewayConfig, setGatewayConfig] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_LINUX_GATEWAY_CONFIG"]);
    const [linuxTab, setLinuxTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('INTERFACES');
    const [activeSubTab, setActiveSubTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('MATRIX');
    const [showJsonModal, setShowJsonModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showSaveConfirm, setShowSaveConfirm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [showCsvModal, setShowCsvModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [csvInput, setCsvInput] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const { data: model, isLoading, error, refetch } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'hardware-model',
            id
        ],
        queryFn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiFetch"])(`/hardware-models/${id}`)
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (model) {
            setName(model.name);
            setPcbRevision(model.pcbRevision);
            setDescription(model.description || '');
            setI2cFreqHz(model.i2cFreqHz || 100000);
            setPins((model.pinMappings || []).map((p)=>({
                    pinNumber: p.pinNumber,
                    gpioName: p.gpioName,
                    gpioNum: p.gpioNum,
                    directionMode: p.directionMode,
                    busFunction: p.busFunction,
                    dataType: p.dataType,
                    logicalTag: p.logicalTag || '',
                    circuitUse: p.circuitUse || '',
                    activeLogic: p.activeLogic || 'ACTIVE_HIGH',
                    defaultState: p.defaultState || 'FLOAT',
                    notes: p.notes || ''
                })));
            setGatewayConfig({
                ...__TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DEFAULT_LINUX_GATEWAY_CONFIG"],
                ...model.gatewayConfigJson || {}
            });
            setExpanders((model.i2cExpanders || []).map((e)=>({
                    id: e.id,
                    chipAlias: e.chipAlias,
                    chipType: e.chipType,
                    i2cBus: e.i2cBus,
                    i2cHexAddr: e.i2cHexAddr,
                    intGpio: e.intGpio,
                    pgaGain: e.pgaGain,
                    dataRateSps: e.dataRateSps,
                    channelMap: e.channelMapJson || {}
                })));
        }
    }, [
        model
    ]);
    const mcuDef = model ? __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MCU_DEFINITIONS"][model.mcuFamily] : undefined;
    const hasPinMatrix = mcuDef?.hasPinMatrix !== false;
    const validation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!model || !hasPinMatrix) return {
            valid: true,
            errors: [],
            warnings: []
        };
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["validateHardwarePinMap"])(model.mcuFamily, pins, expanders);
    }, [
        model,
        hasPinMatrix,
        pins,
        expanders
    ]);
    const firmwarePayload = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!model) return null;
        if (!hasPinMatrix) {
            return {
                msgType: 'gateway_profile',
                hardwareModelCode: model.modelCode,
                configVersion: model.pinMapVersion,
                platform: model.mcuFamily,
                specs: mcuDef?.specs || null,
                gatewayConfig
            };
        }
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["buildHwPinMapPayload"])({
            modelCode: model.modelCode,
            pinMapVersion: model.pinMapVersion,
            mcuFamily: model.mcuFamily,
            pins,
            expanders,
            i2cFreqHz
        });
    }, [
        model,
        hasPinMatrix,
        mcuDef,
        gatewayConfig,
        pins,
        expanders,
        i2cFreqHz
    ]);
    const saveMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: (resyncLinkedClusters)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiFetch"])(`/hardware-models/${id}`, {
                method: 'PATCH',
                body: JSON.stringify({
                    name,
                    pcbRevision,
                    description,
                    i2cFreqHz,
                    ...hasPinMatrix ? {
                        pins,
                        expanders
                    } : {
                        pins: [],
                        expanders: [],
                        gatewayConfig
                    },
                    resyncLinkedClusters
                })
            }),
        onSuccess: (res)=>{
            queryClient.invalidateQueries({
                queryKey: [
                    'hardware-model',
                    id
                ]
            });
            queryClient.invalidateQueries({
                queryKey: [
                    'hardware-models'
                ]
            });
            setShowSaveConfirm(false);
            addToast({
                type: 'success',
                title: `Saved Pin Map v${res.model.pinMapVersion}`,
                message: res.markedClusters ? `Marked ${res.markedClusters} linked cluster(s) for resync.` : 'Hardware model updated.'
            });
        },
        onError: (err)=>addToast({
                type: 'error',
                title: 'Save Failed',
                message: err.message
            })
    });
    const importCsvMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiFetch"])('/hardware-models/import-csv', {
                method: 'POST',
                body: JSON.stringify({
                    csvText: csvInput
                })
            }),
        onSuccess: (res)=>{
            if (Array.isArray(res.pins) && res.pins.length > 0) {
                setPins(res.pins);
                setShowCsvModal(false);
                addToast({
                    type: 'success',
                    title: `Imported ${res.pins.length} pins into Matrix`
                });
            }
        },
        onError: (err)=>addToast({
                type: 'error',
                title: 'CSV Import Failed',
                message: err.message
            })
    });
    const updatePin = (pinNumber, patch)=>{
        setPins((prev)=>prev.map((p)=>p.pinNumber === pinNumber ? {
                    ...p,
                    ...patch
                } : p));
    };
    // Two-way sync helper: assign a logical role (e.g. I2C_SDA) to a specific GPIO
    const assignRoleToGpio = (role, targetGpio, defaults)=>{
        setPins((prev)=>prev.map((p)=>{
                if (p.logicalTag === role && p.gpioNum !== targetGpio) {
                    return {
                        ...p,
                        logicalTag: '',
                        busFunction: 'NOT USE',
                        directionMode: 'PASSIVE',
                        dataType: 'PASSIVE'
                    };
                }
                if (p.gpioNum === targetGpio) {
                    return {
                        ...p,
                        logicalTag: role,
                        ...defaults
                    };
                }
                return p;
            }));
    };
    const handleExportCsv = ()=>{
        const header = 'PIN,GPIO,INPUT/OUTPUT,FUNCTION,DATA TYPE,USE IN CIRCUIT,LOGICAL_TAG,ACTIVE_LOGIC,DEFAULT_STATE';
        const lines = pins.map((p)=>[
                p.pinNumber,
                p.gpioName,
                p.directionMode,
                p.busFunction,
                p.dataType,
                `"${p.circuitUse}"`,
                p.logicalTag,
                p.activeLogic,
                p.defaultState
            ].join(','));
        const blob = new Blob([
            [
                header,
                ...lines
            ].join('\n')
        ], {
            type: 'text/csv'
        });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${model?.modelCode || 'pinmap'}-v${model?.pinMapVersion || 1}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };
    if (isLoading) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LoadingSkeleton"], {
        rows: 8
    }, void 0, false, {
        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
        lineNumber: 250,
        columnNumber: 25
    }, this);
    if (error) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ErrorState"], {
        message: error.message,
        onRetry: ()=>refetch()
    }, void 0, false, {
        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
        lineNumber: 251,
        columnNumber: 21
    }, this);
    if (!model) return null;
    const findGpioByRole = (role)=>pins.find((p)=>p.logicalTag === role)?.gpioNum ?? '';
    const payloadBytes = firmwarePayload ? JSON.stringify(firmwarePayload).length : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PageHeader"], {
                title: model.name,
                subtitle: `Model Code: ${model.modelCode} · MCU: ${model.mcuFamily} · Used by ${model._count?.clusters ?? 0} Cluster(s)`,
                breadcrumbs: [
                    {
                        label: 'Hardware Models',
                        href: '/hardware-models'
                    },
                    {
                        label: model.modelCode
                    }
                ],
                actions: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatusBadge"], {
                            status: "INFO",
                            label: hasPinMatrix ? `pinmap_v${model.pinMapVersion}` : `config_v${model.pinMapVersion}`
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                            lineNumber: 268,
                            columnNumber: 13
                        }, void 0),
                        hasPinMatrix && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "btn btn-sm btn-sochiot-outline",
                                    onClick: ()=>setShowCsvModal(true),
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            className: "bi bi-upload me-1"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 275,
                                            columnNumber: 19
                                        }, void 0),
                                        "Import CSV"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 274,
                                    columnNumber: 17
                                }, void 0),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "btn btn-sm btn-sochiot-outline",
                                    onClick: handleExportCsv,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            className: "bi bi-download me-1"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 279,
                                            columnNumber: 19
                                        }, void 0),
                                        "Export CSV"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 278,
                                    columnNumber: 17
                                }, void 0)
                            ]
                        }, void 0, true),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "btn btn-sm btn-sochiot-outline",
                            onClick: ()=>setShowJsonModal(true),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "bi bi-braces me-1"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 285,
                                    columnNumber: 15
                                }, void 0),
                                hasPinMatrix ? 'Preview hw_pinmap JSON' : 'Preview Gateway JSON'
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                            lineNumber: 284,
                            columnNumber: 13
                        }, void 0),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "btn btn-sm btn-sochiot-primary",
                            disabled: !validation.valid || saveMutation.isPending,
                            onClick: ()=>setShowSaveConfirm(true),
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "bi bi-check2-circle me-1"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 294,
                                    columnNumber: 15
                                }, void 0),
                                hasPinMatrix ? 'Save & Resync Clusters' : 'Save Gateway Profile & Resync'
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                            lineNumber: 288,
                            columnNumber: 13
                        }, void 0)
                    ]
                }, void 0, true)
            }, void 0, false, {
                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                lineNumber: 259,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sochiot-card mb-3",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "row g-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "col-12 col-md-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "form-label fw-medium",
                                    children: "Hardware Model Name"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 305,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    className: "form-control",
                                    value: name,
                                    onChange: (e)=>setName(e.target.value)
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 306,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                            lineNumber: 304,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "col-6 col-md-2",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "form-label fw-medium",
                                    children: "Model Code"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 309,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    className: "form-control font-monospace bg-light",
                                    value: model.modelCode,
                                    readOnly: true
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 310,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                            lineNumber: 308,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "col-6 col-md-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "form-label fw-medium",
                                    children: "MCU / SoC Family"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 313,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    className: "form-control bg-light",
                                    value: model.mcuFamily,
                                    readOnly: true
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 314,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                            lineNumber: 312,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "col-12 col-md-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "form-label fw-medium",
                                    children: "PCB Revision"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 317,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    className: "form-control",
                                    value: pcbRevision,
                                    onChange: (e)=>setPcbRevision(e.target.value)
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 318,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                            lineNumber: 316,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "col-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                    className: "form-label fw-medium",
                                    children: "Engineering Notes"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 321,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                    className: "form-control",
                                    value: description,
                                    onChange: (e)=>setDescription(e.target.value)
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 322,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                            lineNumber: 320,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                    lineNumber: 303,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                lineNumber: 302,
                columnNumber: 7
            }, this),
            (()=>{
                const mcuDef = __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MCU_DEFINITIONS"][model.mcuFamily];
                if (!mcuDef?.specs) return null;
                const specs = mcuDef.specs;
                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "sochiot-card mb-3",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                            className: "section-heading mb-0",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                    className: "bi bi-hdd-rack me-2 text-primary"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 341,
                                                    columnNumber: 19
                                                }, this),
                                                mcuDef.displayName,
                                                " — Architecture & Interfaces"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 340,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-label-xs mt-1",
                                            children: "Embedded Linux / Industrial IoT Gateway Hardware Profile"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 344,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 339,
                                    columnNumber: 15
                                }, this),
                                specs.referenceUrl && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                    href: specs.referenceUrl,
                                    target: "_blank",
                                    rel: "noreferrer",
                                    className: "btn btn-sm btn-sochiot-outline",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                            className: "bi bi-box-arrow-up-right me-1"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 355,
                                            columnNumber: 19
                                        }, this),
                                        "Datasheet / Reference"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 349,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                            lineNumber: 338,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "row g-3",
                            style: {
                                fontSize: 12.5
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "col-md-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-label-xs text-uppercase mb-1",
                                            children: "SoC / Processor"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 362,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "fw-semibold",
                                            children: specs.soc
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 363,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 361,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "col-md-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-label-xs text-uppercase mb-1",
                                            children: "Operating System"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 366,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "fw-semibold",
                                            children: specs.os
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 367,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 365,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "col-md-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-label-xs text-uppercase mb-1",
                                            children: "Memory & Storage"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 370,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "fw-semibold",
                                            children: [
                                                specs.memory,
                                                " · ",
                                                specs.storage
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 371,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 369,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "col-md-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-label-xs text-uppercase mb-1",
                                            children: "Power & Enclosure"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 374,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "fw-semibold",
                                            children: specs.powerInput
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 375,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 373,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "col-md-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-label-xs text-uppercase mb-1",
                                            children: "Connectivity & Ports"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 378,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "d-flex flex-wrap gap-1",
                                            children: specs.connectivity.map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "badge bg-light text-dark border",
                                                    style: {
                                                        fontSize: 11
                                                    },
                                                    children: c
                                                }, c, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 381,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 379,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 377,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "col-md-4",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "text-label-xs text-uppercase mb-1",
                                            children: "Supported Protocols"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 388,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "d-flex flex-wrap gap-1",
                                            children: specs.protocols.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "badge bg-primary-subtle text-primary-emphasis border border-primary-subtle",
                                                    style: {
                                                        fontSize: 11
                                                    },
                                                    children: p
                                                }, p, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 391,
                                                    columnNumber: 21
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 389,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 387,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                            lineNumber: 360,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                    lineNumber: 337,
                    columnNumber: 11
                }, this);
            })(),
            (validation.errors.length > 0 || validation.warnings.length > 0) && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-3 d-flex flex-column gap-2",
                children: [
                    validation.errors.map((err, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "alert alert-danger py-2 mb-0",
                            style: {
                                fontSize: 12.5
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "bi bi-x-octagon-fill me-2"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 407,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: [
                                        "[",
                                        err.code,
                                        "]"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 408,
                                    columnNumber: 15
                                }, this),
                                " ",
                                err.message
                            ]
                        }, i, true, {
                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                            lineNumber: 406,
                            columnNumber: 13
                        }, this)),
                    validation.warnings.map((w, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "alert alert-warning py-2 mb-0",
                            style: {
                                fontSize: 12.5
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                    className: "bi bi-exclamation-triangle-fill me-2"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 413,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                    children: "Advisory:"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 414,
                                    columnNumber: 15
                                }, this),
                                " ",
                                w.message
                            ]
                        }, i, true, {
                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                            lineNumber: 412,
                            columnNumber: 13
                        }, this))
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                lineNumber: 404,
                columnNumber: 9
            }, this),
            !hasPinMatrix && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sochiot-tabs",
                        children: [
                            {
                                key: 'INTERFACES',
                                label: '1. Gateway Ports & Environmental',
                                icon: 'bi-hdd-network'
                            },
                            {
                                key: 'EDGE',
                                label: '2. Edge Processing & Protocol Bridge',
                                icon: 'bi-cpu'
                            },
                            {
                                key: 'CLOUD_SECURITY',
                                label: '3. Multi-Cloud Connectors & Security',
                                icon: 'bi-shield-lock'
                            }
                        ].map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: `btn btn-link text-decoration-none sochiot-tab-link ${linuxTab === t.key ? 'active' : ''}`,
                                onClick: ()=>setLinuxTab(t.key),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: `bi ${t.icon}`
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 435,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: t.label
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 436,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, t.key, true, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 429,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                        lineNumber: 423,
                        columnNumber: 11
                    }, this),
                    linuxTab === 'INTERFACES' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sochiot-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "section-heading mb-1",
                                children: "Industrial Gateway Interfaces & Power Specifications"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 443,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-label-xs mb-3",
                                children: "Configured according to HashStudioz Linux-Based Industrial IoT Gateway specifications (fixed appliance ports — no bare GPIO pin mapping)."
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 444,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row g-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-md-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-3 p-3 h-100 bg-light",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "d-flex justify-content-between align-items-center mb-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "fw-bold",
                                                            style: {
                                                                fontSize: 13
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                    className: "bi bi-usb-symbol me-2 text-primary"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 453,
                                                                    columnNumber: 25
                                                                }, this),
                                                                "RS-485 Serial Interface"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 452,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "form-check form-switch mb-0",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                className: "form-check-input",
                                                                type: "checkbox",
                                                                checked: gatewayConfig.rs485Enabled,
                                                                onChange: (e)=>setGatewayConfig({
                                                                        ...gatewayConfig,
                                                                        rs485Enabled: e.target.checked
                                                                    })
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                lineNumber: 457,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 456,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 451,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "row g-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "col-6",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-label-xs",
                                                                    children: "Max Modbus Slaves (1–30)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 467,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    type: "number",
                                                                    min: 1,
                                                                    max: 30,
                                                                    className: "form-control form-control-sm bg-white",
                                                                    value: gatewayConfig.rs485MaxSlaves,
                                                                    onChange: (e)=>setGatewayConfig({
                                                                            ...gatewayConfig,
                                                                            rs485MaxSlaves: Math.min(30, Math.max(1, Number(e.target.value) || 30))
                                                                        })
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 468,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 466,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "col-6",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-label-xs",
                                                                    children: "Default Baud Rate"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 483,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                    className: "form-select form-select-sm bg-white",
                                                                    value: gatewayConfig.rs485BaudRate,
                                                                    onChange: (e)=>setGatewayConfig({
                                                                            ...gatewayConfig,
                                                                            rs485BaudRate: Number(e.target.value)
                                                                        }),
                                                                    children: [
                                                                        4800,
                                                                        9600,
                                                                        19200,
                                                                        38400,
                                                                        57600,
                                                                        115200
                                                                    ].map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                            value: b,
                                                                            children: [
                                                                                b,
                                                                                " bps"
                                                                            ]
                                                                        }, b, true, {
                                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                            lineNumber: 490,
                                                                            columnNumber: 29
                                                                        }, this))
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 484,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 482,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 465,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 450,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 449,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-md-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-3 p-3 h-100 bg-light",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "d-flex justify-content-between align-items-center mb-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "fw-bold",
                                                            style: {
                                                                fontSize: 13
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                    className: "bi bi-reception-4 me-2 text-primary"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 502,
                                                                    columnNumber: 25
                                                                }, this),
                                                                "4G LTE Cellular (Micro-SIM)"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 501,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "form-check form-switch mb-0",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                className: "form-check-input",
                                                                type: "checkbox",
                                                                checked: gatewayConfig.cellularLteEnabled,
                                                                onChange: (e)=>setGatewayConfig({
                                                                        ...gatewayConfig,
                                                                        cellularLteEnabled: e.target.checked
                                                                    })
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                lineNumber: 506,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 505,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 500,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "row g-2 align-items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "col-6",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-label-xs",
                                                                    children: "Modem Category"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 516,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                    className: "form-select form-select-sm bg-white",
                                                                    value: gatewayConfig.cellularCategory,
                                                                    onChange: (e)=>setGatewayConfig({
                                                                            ...gatewayConfig,
                                                                            cellularCategory: e.target.value
                                                                        }),
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                            value: "CAT_1",
                                                                            children: "4G LTE Cat 1"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                            lineNumber: 522,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                            value: "CAT_4",
                                                                            children: "4G LTE Cat 4"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                            lineNumber: 523,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 517,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 515,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "col-6 pt-3",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "form-check form-switch",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                        className: "form-check-input",
                                                                        type: "checkbox",
                                                                        checked: gatewayConfig.cellularFailover,
                                                                        onChange: (e)=>setGatewayConfig({
                                                                                ...gatewayConfig,
                                                                                cellularFailover: e.target.checked
                                                                            })
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                        lineNumber: 528,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                        className: "form-check-label",
                                                                        style: {
                                                                            fontSize: 12
                                                                        },
                                                                        children: "Auto Failover"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                        lineNumber: 534,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                lineNumber: 527,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 526,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 514,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 499,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 498,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-md-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-3 p-3 h-100 bg-light",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "fw-bold d-block mb-2",
                                                    style: {
                                                        fontSize: 13
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                            className: "bi bi-ethernet me-2 text-primary"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 544,
                                                            columnNumber: 23
                                                        }, this),
                                                        "Ethernet (10/100 Mbps LAN/WAN) & Wi-Fi"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 543,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "row g-2 align-items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "col-6",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-label-xs",
                                                                    children: "IP Assignment Mode"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 549,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                    className: "form-select form-select-sm bg-white",
                                                                    value: gatewayConfig.ethernetMode,
                                                                    onChange: (e)=>setGatewayConfig({
                                                                            ...gatewayConfig,
                                                                            ethernetMode: e.target.value
                                                                        }),
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                            value: "DHCP",
                                                                            children: "DHCP Client"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                            lineNumber: 555,
                                                                            columnNumber: 27
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                            value: "STATIC_IP",
                                                                            children: "Static LAN/WAN IP"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                            lineNumber: 556,
                                                                            columnNumber: 27
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 550,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 548,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "col-6 pt-3",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "form-check form-switch",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                        className: "form-check-input",
                                                                        type: "checkbox",
                                                                        checked: gatewayConfig.wifiEnabled,
                                                                        onChange: (e)=>setGatewayConfig({
                                                                                ...gatewayConfig,
                                                                                wifiEnabled: e.target.checked
                                                                            })
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                        lineNumber: 561,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                        className: "form-check-label",
                                                                        style: {
                                                                            fontSize: 12
                                                                        },
                                                                        children: "Wi-Fi Variant Enabled"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                        lineNumber: 567,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                lineNumber: 560,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 559,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 547,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 542,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 541,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-md-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-3 p-3 h-100 bg-light",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: "fw-bold d-block mb-2",
                                                    style: {
                                                        fontSize: 13
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                            className: "bi bi-lightning-charge me-2 text-primary"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 577,
                                                            columnNumber: 23
                                                        }, this),
                                                        "Power, Operating Temp & Industrial Toughness"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 576,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "row g-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "col-6",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-label-xs",
                                                                    children: "DC Input Range"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 582,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    className: "form-control form-control-sm bg-white",
                                                                    value: gatewayConfig.powerSupplyRange,
                                                                    onChange: (e)=>setGatewayConfig({
                                                                            ...gatewayConfig,
                                                                            powerSupplyRange: e.target.value
                                                                        })
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 583,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 581,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "col-6",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                    className: "text-label-xs",
                                                                    children: "Operating Temp"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 590,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                    className: "form-control form-control-sm bg-white",
                                                                    value: gatewayConfig.operatingTempRange,
                                                                    onChange: (e)=>setGatewayConfig({
                                                                            ...gatewayConfig,
                                                                            operatingTempRange: e.target.value
                                                                        })
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 591,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 589,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "col-12",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "form-check form-switch mt-1",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                        className: "form-check-input",
                                                                        type: "checkbox",
                                                                        checked: gatewayConfig.esdSurgeProtection,
                                                                        onChange: (e)=>setGatewayConfig({
                                                                                ...gatewayConfig,
                                                                                esdSurgeProtection: e.target.checked
                                                                            })
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                        lineNumber: 599,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                                        className: "form-check-label",
                                                                        style: {
                                                                            fontSize: 12
                                                                        },
                                                                        children: "Integrated ESD & Surge Suppression"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                        lineNumber: 605,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                lineNumber: 598,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 597,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 580,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 575,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 574,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 448,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                        lineNumber: 442,
                        columnNumber: 13
                    }, this),
                    linuxTab === 'EDGE' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sochiot-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "section-heading mb-1",
                                children: "Edge Intelligence, Protocol Conversion & Buffering"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 617,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-label-xs mb-3",
                                children: "Embedded Linux / OpenWrt (128 MB RAM) edge telemetry normalization and custom script runtime."
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 618,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row g-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-md-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-3 p-3 h-100 bg-light",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "fw-bold mb-2",
                                                    style: {
                                                        fontSize: 13
                                                    },
                                                    children: "Protocol Bridge & Data Buffering"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 625,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "form-check form-switch mb-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            className: "form-check-input",
                                                            type: "checkbox",
                                                            checked: gatewayConfig.convertModbusToJson,
                                                            onChange: (e)=>setGatewayConfig({
                                                                    ...gatewayConfig,
                                                                    convertModbusToJson: e.target.checked
                                                                })
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 627,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "form-check-label",
                                                            style: {
                                                                fontSize: 12.5
                                                            },
                                                            children: "Convert Modbus RTU / TCP Registers to JSON"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 633,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 626,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "form-check form-switch mb-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            className: "form-check-input",
                                                            type: "checkbox",
                                                            checked: gatewayConfig.offlineBuffering,
                                                            onChange: (e)=>setGatewayConfig({
                                                                    ...gatewayConfig,
                                                                    offlineBuffering: e.target.checked
                                                                })
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 638,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "form-check-label",
                                                            style: {
                                                                fontSize: 12.5
                                                            },
                                                            children: "Offline Telemetry Buffering on Outage"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 644,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 637,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "form-check form-switch mb-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            className: "form-check-input",
                                                            type: "checkbox",
                                                            checked: gatewayConfig.edgeFiltering,
                                                            onChange: (e)=>setGatewayConfig({
                                                                    ...gatewayConfig,
                                                                    edgeFiltering: e.target.checked
                                                                })
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 649,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "form-check-label",
                                                            style: {
                                                                fontSize: 12.5
                                                            },
                                                            children: "Local Edge Filtering & Threshold Pre-Processing"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 655,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 648,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 624,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 623,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-md-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-3 p-3 h-100 bg-light",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "fw-bold mb-2",
                                                    style: {
                                                        fontSize: 13
                                                    },
                                                    children: "Custom Edge Script Execution"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 664,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "mb-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-label-xs",
                                                            children: "Runtime Language"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 666,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            className: "form-select form-select-sm bg-white",
                                                            value: gatewayConfig.edgeScriptLanguage,
                                                            onChange: (e)=>setGatewayConfig({
                                                                    ...gatewayConfig,
                                                                    edgeScriptLanguage: e.target.value
                                                                }),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "PYTHON",
                                                                    children: "Python (OpenWrt Edge SDK)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 672,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "CPP",
                                                                    children: "C++ Native Daemon"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 673,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "NONE",
                                                                    children: "Disabled"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 674,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 667,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 665,
                                                    columnNumber: 21
                                                }, this),
                                                gatewayConfig.edgeScriptLanguage !== 'NONE' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-label-xs",
                                                            children: "Script Entrypoint Path"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 679,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            className: "form-control form-control-sm font-monospace bg-white",
                                                            value: gatewayConfig.edgeScriptEntry,
                                                            onChange: (e)=>setGatewayConfig({
                                                                    ...gatewayConfig,
                                                                    edgeScriptEntry: e.target.value
                                                                })
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 680,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 678,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 663,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 662,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 622,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                        lineNumber: 616,
                        columnNumber: 13
                    }, this),
                    linuxTab === 'CLOUD_SECURITY' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sochiot-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "section-heading mb-1",
                                children: "Multi-Cloud Connectors, OpenVPN & TLS 1.3 Security"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 695,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-label-xs mb-3",
                                children: "Cloud integration profile and bi-directional secure remote PLC tunneling without a public static IP."
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 696,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row g-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-md-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-3 p-3 h-100 bg-light",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "fw-bold mb-2 d-block",
                                                    style: {
                                                        fontSize: 13
                                                    },
                                                    children: "Primary Cloud Connector"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 703,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                    className: "form-select bg-white mb-2",
                                                    value: gatewayConfig.cloudTarget,
                                                    onChange: (e)=>setGatewayConfig({
                                                            ...gatewayConfig,
                                                            cloudTarget: e.target.value
                                                        }),
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "SOCHIOT_MQTT",
                                                            children: "SochIoT Control Plane (MQTT)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 709,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "AWS_IOT_CORE",
                                                            children: "AWS IoT Core"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 710,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "AZURE_IOT",
                                                            children: "Microsoft Azure IoT"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 711,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "GOOGLE_CLOUD",
                                                            children: "Google Cloud IoT"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 712,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "THINGSBOARD",
                                                            children: "ThingsBoard"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 713,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "PRIVATE_MQTT",
                                                            children: "Private MQTT Broker"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 714,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: "HTTP_REST",
                                                            children: "HTTP / HTTPS REST API"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 715,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 704,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-label-xs",
                                                    children: "Supports standardized JSON payloads over MQTT or HTTPS endpoints."
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 717,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 702,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 701,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-md-6",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-3 p-3 h-100 bg-light",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "fw-bold mb-2",
                                                    style: {
                                                        fontSize: 13
                                                    },
                                                    children: "Security & Remote Tunneling"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 725,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "form-check form-switch mb-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            className: "form-check-input",
                                                            type: "checkbox",
                                                            checked: gatewayConfig.openVpnEnabled,
                                                            onChange: (e)=>setGatewayConfig({
                                                                    ...gatewayConfig,
                                                                    openVpnEnabled: e.target.checked
                                                                })
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 727,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "form-check-label",
                                                            style: {
                                                                fontSize: 12.5
                                                            },
                                                            children: "OpenVPN Client Tunnel (Remote PLC Programming, No Static IP)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 733,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 726,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "form-check form-switch mb-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            className: "form-check-input",
                                                            type: "checkbox",
                                                            checked: gatewayConfig.tls13Enabled,
                                                            onChange: (e)=>setGatewayConfig({
                                                                    ...gatewayConfig,
                                                                    tls13Enabled: e.target.checked
                                                                })
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 738,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "form-check-label",
                                                            style: {
                                                                fontSize: 12.5
                                                            },
                                                            children: "TLS 1.3 Transport Encryption"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 744,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 737,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "form-check form-switch mb-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            className: "form-check-input",
                                                            type: "checkbox",
                                                            checked: gatewayConfig.firewallEnabled,
                                                            onChange: (e)=>setGatewayConfig({
                                                                    ...gatewayConfig,
                                                                    firewallEnabled: e.target.checked
                                                                })
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 749,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "form-check-label",
                                                            style: {
                                                                fontSize: 12.5
                                                            },
                                                            children: "Embedded Linux Firewall Protection"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 755,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 748,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 724,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 723,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 700,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                        lineNumber: 694,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                lineNumber: 422,
                columnNumber: 9
            }, this),
            hasPinMatrix && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sochiot-tabs",
                        children: [
                            {
                                key: 'MATRIX',
                                label: 'Master GPIO Matrix',
                                icon: 'bi-grid-3x3'
                            },
                            {
                                key: 'GPIO',
                                label: '1. Direct GPIO (DI/DO/ADC)',
                                icon: 'bi-toggle-on'
                            },
                            {
                                key: 'I2C',
                                label: '2. I2C Bus',
                                icon: 'bi-diagram-2'
                            },
                            {
                                key: 'PCF',
                                label: '3. PCF8574 / 8575',
                                icon: 'bi-cpu'
                            },
                            {
                                key: 'ADS',
                                label: '4. ADS1115 / 1015',
                                icon: 'bi-activity'
                            },
                            {
                                key: 'RS485',
                                label: '5. RS485 / UART',
                                icon: 'bi-usb-symbol'
                            },
                            {
                                key: 'SPI',
                                label: '6. SPI (Eth / SD)',
                                icon: 'bi-ethernet'
                            }
                        ].map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: `btn btn-link text-decoration-none sochiot-tab-link ${activeSubTab === t.key ? 'active' : ''}`,
                                onClick: ()=>setActiveSubTab(t.key),
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                        className: `bi ${t.icon}`
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 786,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: t.label
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 787,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, t.key, true, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 780,
                                columnNumber: 11
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                        lineNumber: 770,
                        columnNumber: 7
                    }, this),
                    activeSubTab === 'MATRIX' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sochiot-card",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "table-responsive",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                className: "table sochiot-table",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    children: "PIN #"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 799,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    children: "GPIO / PAD"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 800,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    children: "INPUT / OUTPUT"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 801,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    children: "FUNCTION / BUS"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 802,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    children: "DATA TYPE"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 803,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    children: "LOGICAL ROLE"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 804,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    children: "USE IN CIRCUIT"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 805,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    children: "ACTIVE LOGIC"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 806,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    children: "BOOT STATE"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 807,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    children: "NOTES"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 808,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 798,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 797,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                        children: pins.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        className: "fw-bold",
                                                        children: p.pinNumber
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 814,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                            children: p.gpioName
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 815,
                                                            columnNumber: 25
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 815,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            className: "form-select form-select-sm",
                                                            style: {
                                                                minWidth: 135
                                                            },
                                                            value: p.directionMode,
                                                            onChange: (e)=>updatePin(p.pinNumber, {
                                                                    directionMode: e.target.value
                                                                }),
                                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DIRECTION_MODES"].map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: m,
                                                                    children: m
                                                                }, m, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 824,
                                                                    columnNumber: 27
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 817,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 816,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            className: "form-select form-select-sm",
                                                            style: {
                                                                minWidth: 130
                                                            },
                                                            value: p.busFunction,
                                                            onChange: (e)=>updatePin(p.pinNumber, {
                                                                    busFunction: e.target.value
                                                                }),
                                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["BUS_FUNCTIONS"].map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: f,
                                                                    children: f
                                                                }, f, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 836,
                                                                    columnNumber: 27
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 829,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 828,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            className: "form-select form-select-sm",
                                                            style: {
                                                                minWidth: 105
                                                            },
                                                            value: p.dataType,
                                                            onChange: (e)=>updatePin(p.pinNumber, {
                                                                    dataType: e.target.value
                                                                }),
                                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PIN_DATA_TYPES"].map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: d,
                                                                    children: d
                                                                }, d, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 848,
                                                                    columnNumber: 27
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 841,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 840,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            className: "form-select form-select-sm font-monospace",
                                                            style: {
                                                                minWidth: 155
                                                            },
                                                            value: p.logicalTag,
                                                            onChange: (e)=>updatePin(p.pinNumber, {
                                                                    logicalTag: e.target.value
                                                                }),
                                                            children: LOGICAL_ROLES.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: r,
                                                                    children: r || '— None —'
                                                                }, r, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 860,
                                                                    columnNumber: 27
                                                                }, this))
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 853,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 852,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            className: "form-control form-control-sm",
                                                            style: {
                                                                minWidth: 190
                                                            },
                                                            value: p.circuitUse,
                                                            onChange: (e)=>updatePin(p.pinNumber, {
                                                                    circuitUse: e.target.value
                                                                })
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 865,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 864,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            className: "form-select form-select-sm",
                                                            style: {
                                                                minWidth: 115
                                                            },
                                                            value: p.activeLogic,
                                                            onChange: (e)=>updatePin(p.pinNumber, {
                                                                    activeLogic: e.target.value
                                                                }),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "ACTIVE_HIGH",
                                                                    children: "Active High"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 879,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "ACTIVE_LOW",
                                                                    children: "Active Low"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 880,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "N/A",
                                                                    children: "N/A"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 881,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 873,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 872,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            className: "form-select form-select-sm",
                                                            style: {
                                                                minWidth: 95
                                                            },
                                                            value: p.defaultState,
                                                            onChange: (e)=>updatePin(p.pinNumber, {
                                                                    defaultState: e.target.value
                                                                }),
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "LOW",
                                                                    children: "LOW"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 891,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "HIGH",
                                                                    children: "HIGH"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 892,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "FLOAT",
                                                                    children: "FLOAT"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 893,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "N/A",
                                                                    children: "N/A"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 894,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 885,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 884,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            className: "form-control form-control-sm",
                                                            style: {
                                                                minWidth: 120
                                                            },
                                                            value: p.notes || '',
                                                            onChange: (e)=>updatePin(p.pinNumber, {
                                                                    notes: e.target.value
                                                                })
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 898,
                                                            columnNumber: 23
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 897,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, p.pinNumber, true, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 813,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 811,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 796,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                            lineNumber: 795,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                        lineNumber: 794,
                        columnNumber: 9
                    }, this),
                    activeSubTab === 'GPIO' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sochiot-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "section-heading mb-3",
                                children: "Direct On-Board GPIO Channels & System Utility Pins"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 916,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-label-xs mb-3",
                                children: "Synchronized two-way with Master Matrix. Logical tags (DI_*, DO_*, AI_*) automatically populate the Local Rule Engine."
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 917,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row g-3",
                                children: [
                                    'DI_1',
                                    'DI_2',
                                    'DO_1',
                                    'DO_2',
                                    'AI_1',
                                    'AI_2',
                                    'HWDT_PULSE',
                                    'LTE_PWR_KEY',
                                    'LTE_RST_KEY',
                                    'STATUS_LED'
                                ].map((role)=>{
                                    const currentGpio = findGpioByRole(role);
                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-6 col-md-4 col-lg-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "form-label fw-semibold font-monospace",
                                                style: {
                                                    fontSize: 12
                                                },
                                                children: role
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 925,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                className: "form-select form-select-sm",
                                                value: currentGpio,
                                                onChange: (e)=>{
                                                    const g = Number(e.target.value);
                                                    if (!Number.isFinite(g)) return;
                                                    const isDi = role.startsWith('DI_');
                                                    const isAi = role.startsWith('AI_');
                                                    assignRoleToGpio(role, g, {
                                                        directionMode: isAi ? 'INPUT_ONLY' : isDi ? 'INPUT_PULLUP' : 'OUTPUT',
                                                        busFunction: isAi ? 'ANALOG INPUT' : '0/1',
                                                        dataType: isAi ? 'ANALOG' : 'DIGITAL',
                                                        circuitUse: role
                                                    });
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "",
                                                        children: "Unassigned"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 942,
                                                        columnNumber: 21
                                                    }, this),
                                                    pins.filter((p)=>p.gpioNum !== null).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: p.gpioNum,
                                                            children: [
                                                                "GPIO ",
                                                                p.gpioNum,
                                                                " (Pin ",
                                                                p.pinNumber,
                                                                ")"
                                                            ]
                                                        }, p.pinNumber, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 946,
                                                            columnNumber: 25
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 926,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, role, true, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 924,
                                        columnNumber: 17
                                    }, this);
                                })
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 920,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                        lineNumber: 915,
                        columnNumber: 9
                    }, this),
                    activeSubTab === 'I2C' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sochiot-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "section-heading mb-3",
                                children: "I2C Bus Configuration & Registered Address Table"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 961,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row g-3 mb-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-12 col-md-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "form-label fw-medium",
                                                children: "SDA GPIO"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 964,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                className: "form-select",
                                                value: findGpioByRole('I2C_SDA'),
                                                onChange: (e)=>assignRoleToGpio('I2C_SDA', Number(e.target.value), {
                                                        directionMode: 'SDA',
                                                        busFunction: 'I2C',
                                                        dataType: 'I2C',
                                                        circuitUse: 'For I2C Communication (SDA)'
                                                    }),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "",
                                                        children: "Unassigned"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 977,
                                                        columnNumber: 17
                                                    }, this),
                                                    pins.filter((p)=>p.gpioNum !== null).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: p.gpioNum,
                                                            children: [
                                                                "GPIO ",
                                                                p.gpioNum
                                                            ]
                                                        }, p.pinNumber, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 979,
                                                            columnNumber: 19
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 965,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 963,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-12 col-md-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "form-label fw-medium",
                                                children: "SCL GPIO"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 984,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                className: "form-select",
                                                value: findGpioByRole('I2C_SCL'),
                                                onChange: (e)=>assignRoleToGpio('I2C_SCL', Number(e.target.value), {
                                                        directionMode: 'SCL',
                                                        busFunction: 'I2C',
                                                        dataType: 'I2C',
                                                        circuitUse: 'For I2C Communication (SCL)'
                                                    }),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "",
                                                        children: "Unassigned"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 997,
                                                        columnNumber: 17
                                                    }, this),
                                                    pins.filter((p)=>p.gpioNum !== null).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: p.gpioNum,
                                                            children: [
                                                                "GPIO ",
                                                                p.gpioNum
                                                            ]
                                                        }, p.pinNumber, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 999,
                                                            columnNumber: 19
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 985,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 983,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-12 col-md-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "form-label fw-medium",
                                                children: "Clock Speed"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 1004,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                className: "form-select",
                                                value: i2cFreqHz,
                                                onChange: (e)=>setI2cFreqHz(Number(e.target.value)),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: 100000,
                                                        children: "100 kHz (Standard)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 1010,
                                                        columnNumber: 17
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: 400000,
                                                        children: "400 kHz (Fast Mode)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 1011,
                                                        columnNumber: 17
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 1005,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1003,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 962,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "card-title-sm mb-2",
                                children: "Registered I2C Address Registry"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 1016,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                className: "table sochiot-table",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    children: "Bus"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1020,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    children: "Hex Address"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1021,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    children: "Chip Alias"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1022,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                    children: "Chip Type"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1023,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 1019,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1018,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                        children: [
                                            expanders.map((ex, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            children: [
                                                                "I2C_",
                                                                ex.i2cBus
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1029,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                                children: ex.i2cHexAddr
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                lineNumber: 1030,
                                                                columnNumber: 23
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1030,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            className: "fw-semibold",
                                                            children: ex.chipAlias
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1031,
                                                            columnNumber: 19
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                            children: ex.chipType
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1032,
                                                            columnNumber: 19
                                                        }, this)
                                                    ]
                                                }, idx, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1028,
                                                    columnNumber: 17
                                                }, this)),
                                            expanders.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                    colSpan: 4,
                                                    className: "text-center text-secondary",
                                                    children: "No I2C expanders registered yet. Add PCF or ADS chips in tabs 3 & 4."
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1036,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 1036,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1026,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 1017,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                        lineNumber: 960,
                        columnNumber: 9
                    }, this),
                    activeSubTab === 'PCF' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sochiot-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "d-flex justify-content-between align-items-center mb-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "section-heading",
                                        children: "PCF8574 / PCF8575 I/O Expanders"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1047,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn btn-sm btn-sochiot-primary",
                                        onClick: ()=>setExpanders((prev)=>[
                                                    ...prev,
                                                    {
                                                        chipAlias: `PCF_${prev.filter((x)=>x.chipType.startsWith('PCF')).length + 1}`,
                                                        chipType: 'PCF8574',
                                                        i2cBus: 0,
                                                        i2cHexAddr: '0x21',
                                                        channelMap: {
                                                            P0: 'DI_3',
                                                            P1: 'DI_4',
                                                            P4: 'DO_3',
                                                            P5: 'DO_4'
                                                        }
                                                    }
                                                ]),
                                        children: "+ Add PCF Chip"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1048,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 1046,
                                columnNumber: 11
                            }, this),
                            expanders.filter((e)=>e.chipType.startsWith('PCF')).map((ex, i)=>{
                                const realIdx = expanders.indexOf(ex);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border rounded-3 p-3 mb-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "row g-2 mb-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-md-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-label-xs",
                                                            children: "Chip Alias"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1073,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            className: "form-control form-control-sm",
                                                            value: ex.chipAlias,
                                                            onChange: (e)=>{
                                                                const next = [
                                                                    ...expanders
                                                                ];
                                                                next[realIdx] = {
                                                                    ...ex,
                                                                    chipAlias: e.target.value
                                                                };
                                                                setExpanders(next);
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1074,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1072,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-md-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-label-xs",
                                                            children: "Model"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1085,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            className: "form-select form-select-sm",
                                                            value: ex.chipType,
                                                            onChange: (e)=>{
                                                                const next = [
                                                                    ...expanders
                                                                ];
                                                                next[realIdx] = {
                                                                    ...ex,
                                                                    chipType: e.target.value
                                                                };
                                                                setExpanders(next);
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "PCF8574",
                                                                    children: "PCF8574 (8-ch)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 1095,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "PCF8574A",
                                                                    children: "PCF8574A (8-ch)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 1096,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "PCF8575",
                                                                    children: "PCF8575 (16-ch)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 1097,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1086,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1084,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-md-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-label-xs",
                                                            children: "I2C Hex Addr"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1101,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            className: "form-control form-control-sm font-monospace",
                                                            value: ex.i2cHexAddr,
                                                            onChange: (e)=>{
                                                                const next = [
                                                                    ...expanders
                                                                ];
                                                                next[realIdx] = {
                                                                    ...ex,
                                                                    i2cHexAddr: e.target.value
                                                                };
                                                                setExpanders(next);
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1102,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1100,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-md-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-label-xs",
                                                            children: "INT GPIO (opt)"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1113,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "number",
                                                            className: "form-control form-control-sm",
                                                            value: ex.intGpio ?? '',
                                                            onChange: (e)=>{
                                                                const next = [
                                                                    ...expanders
                                                                ];
                                                                next[realIdx] = {
                                                                    ...ex,
                                                                    intGpio: e.target.value ? Number(e.target.value) : null
                                                                };
                                                                setExpanders(next);
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1114,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1112,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-md-2 d-flex align-items-end",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        className: "btn btn-sm btn-outline-danger w-100",
                                                        onClick: ()=>setExpanders((prev)=>prev.filter((_, idx)=>idx !== realIdx)),
                                                        children: "Remove"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 1126,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1125,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 1071,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "text-label-xs",
                                            children: "Channel Mapping JSON (P0..P7 / P15)"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 1135,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            className: "form-control form-control-sm font-monospace",
                                            value: JSON.stringify(ex.channelMap),
                                            onChange: (e)=>{
                                                try {
                                                    const parsed = JSON.parse(e.target.value);
                                                    const next = [
                                                        ...expanders
                                                    ];
                                                    next[realIdx] = {
                                                        ...ex,
                                                        channelMap: parsed
                                                    };
                                                    setExpanders(next);
                                                } catch  {
                                                // allow typing
                                                }
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 1136,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 1070,
                                    columnNumber: 15
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                        lineNumber: 1045,
                        columnNumber: 9
                    }, this),
                    activeSubTab === 'ADS' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sochiot-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "d-flex justify-content-between align-items-center mb-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "section-heading",
                                        children: "ADS1115 / ADS1015 Precision Analog ADCs"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1160,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn btn-sm btn-sochiot-primary",
                                        onClick: ()=>setExpanders((prev)=>[
                                                    ...prev,
                                                    {
                                                        chipAlias: `ADS_${prev.filter((x)=>x.chipType.startsWith('ADS')).length + 1}`,
                                                        chipType: 'ADS1115',
                                                        i2cBus: 0,
                                                        i2cHexAddr: '0x49',
                                                        pgaGain: '4.096V',
                                                        dataRateSps: 128,
                                                        channelMap: {
                                                            AIN0: {
                                                                tag: 'AI_3',
                                                                type: '4_20MA',
                                                                shuntOhm: 150
                                                            }
                                                        }
                                                    }
                                                ]),
                                        children: "+ Add ADS Chip"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1161,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 1159,
                                columnNumber: 11
                            }, this),
                            expanders.filter((e)=>e.chipType.startsWith('ADS')).map((ex, i)=>{
                                const realIdx = expanders.indexOf(ex);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border rounded-3 p-3 mb-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "row g-2 mb-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-md-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-label-xs",
                                                            children: "Alias"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1188,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            className: "form-control form-control-sm",
                                                            value: ex.chipAlias,
                                                            onChange: (e)=>{
                                                                const next = [
                                                                    ...expanders
                                                                ];
                                                                next[realIdx] = {
                                                                    ...ex,
                                                                    chipAlias: e.target.value
                                                                };
                                                                setExpanders(next);
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1189,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1187,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-md-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-label-xs",
                                                            children: "Model"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1200,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            className: "form-select form-select-sm",
                                                            value: ex.chipType,
                                                            onChange: (e)=>{
                                                                const next = [
                                                                    ...expanders
                                                                ];
                                                                next[realIdx] = {
                                                                    ...ex,
                                                                    chipType: e.target.value
                                                                };
                                                                setExpanders(next);
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "ADS1115",
                                                                    children: "ADS1115 (16-bit)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 1210,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "ADS1015",
                                                                    children: "ADS1015 (12-bit)"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 1211,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1201,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1199,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-md-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-label-xs",
                                                            children: "Hex Addr"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1215,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            className: "form-select form-select-sm font-monospace",
                                                            value: ex.i2cHexAddr,
                                                            onChange: (e)=>{
                                                                const next = [
                                                                    ...expanders
                                                                ];
                                                                next[realIdx] = {
                                                                    ...ex,
                                                                    i2cHexAddr: e.target.value
                                                                };
                                                                setExpanders(next);
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "0x48",
                                                                    children: "0x48"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 1225,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "0x49",
                                                                    children: "0x49"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 1226,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "0x4A",
                                                                    children: "0x4A"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 1227,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "0x4B",
                                                                    children: "0x4B"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 1228,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1216,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1214,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-md-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-label-xs",
                                                            children: "PGA Gain"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1232,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                            className: "form-select form-select-sm",
                                                            value: ex.pgaGain || '4.096V',
                                                            onChange: (e)=>{
                                                                const next = [
                                                                    ...expanders
                                                                ];
                                                                next[realIdx] = {
                                                                    ...ex,
                                                                    pgaGain: e.target.value
                                                                };
                                                                setExpanders(next);
                                                            },
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "6.144V",
                                                                    children: "±6.144V"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 1242,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "4.096V",
                                                                    children: "±4.096V"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 1243,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "2.048V",
                                                                    children: "±2.048V"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 1244,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                    value: "1.024V",
                                                                    children: "±1.024V"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                                    lineNumber: 1245,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1233,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1231,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-md-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                            className: "text-label-xs",
                                                            children: "SPS"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1249,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "number",
                                                            className: "form-control form-control-sm",
                                                            value: ex.dataRateSps || 128,
                                                            onChange: (e)=>{
                                                                const next = [
                                                                    ...expanders
                                                                ];
                                                                next[realIdx] = {
                                                                    ...ex,
                                                                    dataRateSps: Number(e.target.value)
                                                                };
                                                                setExpanders(next);
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1250,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1248,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-md-2 d-flex align-items-end",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        className: "btn btn-sm btn-outline-danger w-100",
                                                        onClick: ()=>setExpanders((prev)=>prev.filter((_, idx)=>idx !== realIdx)),
                                                        children: "Remove"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 1262,
                                                        columnNumber: 21
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                    lineNumber: 1261,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 1186,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "text-label-xs",
                                            children: "AIN0..AIN3 Channel Mapping JSON"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 1271,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            className: "form-control form-control-sm font-monospace",
                                            value: JSON.stringify(ex.channelMap),
                                            onChange: (e)=>{
                                                try {
                                                    const parsed = JSON.parse(e.target.value);
                                                    const next = [
                                                        ...expanders
                                                    ];
                                                    next[realIdx] = {
                                                        ...ex,
                                                        channelMap: parsed
                                                    };
                                                    setExpanders(next);
                                                } catch  {
                                                // allow typing
                                                }
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                            lineNumber: 1272,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, i, true, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 1185,
                                    columnNumber: 15
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                        lineNumber: 1158,
                        columnNumber: 9
                    }, this),
                    activeSubTab === 'RS485' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sochiot-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "section-heading mb-3",
                                children: "RS485 / UART Serial Interface Binding"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 1295,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row g-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-md-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "form-label fw-medium",
                                                children: "MODBUS_RS485_RX (UART2 RX)"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 1298,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                className: "form-select",
                                                value: findGpioByRole('MODBUS_RS485_RX'),
                                                onChange: (e)=>assignRoleToGpio('MODBUS_RS485_RX', Number(e.target.value), {
                                                        directionMode: 'RX-2',
                                                        busFunction: 'UART',
                                                        dataType: 'UART',
                                                        circuitUse: 'For Modbus RS485 (UART2 RX)'
                                                    }),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "",
                                                        children: "Unassigned"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 1311,
                                                        columnNumber: 17
                                                    }, this),
                                                    pins.filter((p)=>p.gpioNum !== null).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: p.gpioNum,
                                                            children: [
                                                                "GPIO ",
                                                                p.gpioNum
                                                            ]
                                                        }, p.pinNumber, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1313,
                                                            columnNumber: 19
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 1299,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1297,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-md-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "form-label fw-medium",
                                                children: "MODBUS_RS485_TX (UART2 TX)"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 1318,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                className: "form-select",
                                                value: findGpioByRole('MODBUS_RS485_TX'),
                                                onChange: (e)=>assignRoleToGpio('MODBUS_RS485_TX', Number(e.target.value), {
                                                        directionMode: 'TX-2',
                                                        busFunction: 'UART',
                                                        dataType: 'UART',
                                                        circuitUse: 'For Modbus RS485 (UART2 TX)'
                                                    }),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "",
                                                        children: "Unassigned"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 1331,
                                                        columnNumber: 17
                                                    }, this),
                                                    pins.filter((p)=>p.gpioNum !== null).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: p.gpioNum,
                                                            children: [
                                                                "GPIO ",
                                                                p.gpioNum
                                                            ]
                                                        }, p.pinNumber, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1333,
                                                            columnNumber: 19
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 1319,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1317,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-md-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "form-label fw-medium",
                                                children: "MODBUS_DE_RE (Flow Control)"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 1338,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                className: "form-select",
                                                value: findGpioByRole('MODBUS_DE_RE'),
                                                onChange: (e)=>assignRoleToGpio('MODBUS_DE_RE', Number(e.target.value), {
                                                        directionMode: 'INPUT/OUTPUT',
                                                        busFunction: '0/1',
                                                        dataType: 'DIGITAL',
                                                        circuitUse: 'For Modbus Master & Slave (RS485 DE/RE Control)'
                                                    }),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "",
                                                        children: "Auto-direction / Unassigned"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 1351,
                                                        columnNumber: 17
                                                    }, this),
                                                    pins.filter((p)=>p.gpioNum !== null).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: p.gpioNum,
                                                            children: [
                                                                "GPIO ",
                                                                p.gpioNum
                                                            ]
                                                        }, p.pinNumber, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1353,
                                                            columnNumber: 19
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 1339,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1337,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 1296,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                        lineNumber: 1294,
                        columnNumber: 9
                    }, this),
                    activeSubTab === 'SPI' && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "sochiot-card",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "section-heading mb-3",
                                children: "SPI Bus (W5500 Ethernet / SD Card / Flash)"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 1364,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row g-3",
                                children: [
                                    'ETH_SCK',
                                    'ETH_MISO',
                                    'ETH_MOSI',
                                    'ETH_CS',
                                    'SD_CS'
                                ].map((role)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-6 col-md-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "form-label fw-medium font-monospace",
                                                children: role
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 1368,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                className: "form-select",
                                                value: findGpioByRole(role),
                                                onChange: (e)=>assignRoleToGpio(role, Number(e.target.value), {
                                                        directionMode: 'I/O',
                                                        busFunction: 'SPI',
                                                        dataType: 'SPI',
                                                        circuitUse: `SPI (${role})`
                                                    }),
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: "",
                                                        children: "Unassigned"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 1381,
                                                        columnNumber: 19
                                                    }, this),
                                                    pins.filter((p)=>p.gpioNum !== null).map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                            value: p.gpioNum,
                                                            children: [
                                                                "GPIO ",
                                                                p.gpioNum
                                                            ]
                                                        }, p.pinNumber, true, {
                                                            fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                            lineNumber: 1383,
                                                            columnNumber: 21
                                                        }, this))
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 1369,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, role, true, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1367,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 1365,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                        lineNumber: 1363,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true),
            showJsonModal && firmwarePayload && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "modal d-block",
                style: {
                    backgroundColor: 'rgba(6,26,51,0.5)'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "modal-dialog modal-lg modal-dialog-centered",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "modal-content border-0",
                        style: {
                            borderRadius: 12
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "modal-header",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                                className: "modal-title fw-bold",
                                                children: "Firmware Payload Preview (hw_pinmap)"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 1401,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-label-xs",
                                                children: [
                                                    "Size: ",
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                                        children: [
                                                            payloadBytes,
                                                            " bytes"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                        lineNumber: 1403,
                                                        columnNumber: 27
                                                    }, this),
                                                    " · Version: v",
                                                    model.pinMapVersion,
                                                    " · Validation:",
                                                    ' ',
                                                    validation.valid ? 'VALID' : 'ERRORS PRESENT'
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 1402,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1400,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn-close",
                                        onClick: ()=>setShowJsonModal(false)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1407,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 1399,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "modal-body",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["JsonViewer"], {
                                    data: firmwarePayload
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                    lineNumber: 1410,
                                    columnNumber: 17
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 1409,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                        lineNumber: 1398,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                    lineNumber: 1397,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                lineNumber: 1396,
                columnNumber: 9
            }, this),
            showCsvModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "modal d-block",
                style: {
                    backgroundColor: 'rgba(6,26,51,0.5)'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "modal-dialog modal-lg modal-dialog-centered",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "modal-content border-0",
                        style: {
                            borderRadius: 12
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "modal-header",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                        className: "modal-title fw-bold",
                                        children: "Import 6-Column Pinout CSV"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1423,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn-close",
                                        onClick: ()=>setShowCsvModal(false)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1424,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 1422,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "modal-body",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-label-xs",
                                        children: [
                                            "Paste CSV rows with header: ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                children: "PIN,GPIO,INPUT/OUTPUT,FUNCTION,DATA TYPE,USE IN CIRCUIT"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                                lineNumber: 1428,
                                                columnNumber: 47
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1427,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                        className: "form-control font-monospace",
                                        rows: 8,
                                        value: csvInput,
                                        onChange: (e)=>setCsvInput(e.target.value),
                                        placeholder: `PIN,GPIO,INPUT/OUTPUT,FUNCTION,DATA TYPE,USE IN CIRCUIT\n4,36,INPUT_ONLY,ANALOG INPUT,ANALOG,AI_1 — 4-20mA`
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1430,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 1426,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "modal-footer",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn btn-sm btn-sochiot-outline",
                                        onClick: ()=>setShowCsvModal(false),
                                        children: "Cancel"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1439,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn btn-sm btn-sochiot-primary",
                                        disabled: importCsvMutation.isPending,
                                        onClick: ()=>importCsvMutation.mutate(),
                                        children: "Parse & Load into Matrix"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                        lineNumber: 1440,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                                lineNumber: 1438,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                        lineNumber: 1421,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                    lineNumber: 1420,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                lineNumber: 1419,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ConfirmationModal"], {
                open: showSaveConfirm,
                title: "Save Pin Map & Resync Linked Clusters",
                message: `Saving increments Pin Map Version to v${model.pinMapVersion + 1}. Should all ${model._count?.clusters ?? 0} linked Cluster(s) be marked resync_required = TRUE so they receive the updated hw_pinmap payload?`,
                confirmLabel: "Save & Mark Linked Clusters for Resync",
                loading: saveMutation.isPending,
                onConfirm: ()=>saveMutation.mutate(true),
                onCancel: ()=>setShowSaveConfirm(false)
            }, void 0, false, {
                fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
                lineNumber: 1455,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/hardware-models/[id]/page.tsx",
        lineNumber: 258,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_74d41aac._.js.map