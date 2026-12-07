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
"[project]/frontend/app/templates/[id]/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TemplateBuilderPage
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
const COMMON_UNITS = [
    '',
    'V',
    'A',
    'kW',
    'kWh',
    '°C',
    '%RH',
    'Hz',
    'bar',
    'RPM',
    'L/min',
    '%'
];
const COMMAND_ACTIONS = [
    'ON',
    'OFF',
    'AUTO',
    'MANUAL'
];
function createCommandProfileBlock(kind = 'TEXT') {
    return {
        id: `cmd-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        kind,
        rows: COMMAND_ACTIONS.map((command)=>({
                command,
                commandText: '',
                mode: 'C',
                value: ''
            }))
    };
}
function normalizeCommandProfiles(raw) {
    if (Array.isArray(raw) && raw.length > 0) {
        return raw.map((blk, idx)=>({
                id: blk?.id || `cmd-${idx}-${Date.now()}`,
                kind: blk?.kind === 'MIXED_TEXT' ? 'MIXED_TEXT' : 'TEXT',
                rows: COMMAND_ACTIONS.map((command)=>{
                    const found = Array.isArray(blk?.rows) ? blk.rows.find((r)=>r?.command === command) : null;
                    return {
                        command,
                        commandText: typeof found?.commandText === 'string' ? found.commandText : '',
                        mode: found?.mode === 'P' ? 'P' : 'C',
                        value: typeof found?.value === 'string' ? found.value : String(found?.value ?? '')
                    };
                })
            }));
    }
    return [
        createCommandProfileBlock('TEXT')
    ];
}
function getAddressModes(protocol) {
    if (protocol === 'ONBOARD_IO') return [
        'DIRECT_GPIO',
        'PCF_CH',
        'ADS_CH'
    ];
    if (protocol.startsWith('BACNET')) return [
        'AI',
        'AO',
        'AV',
        'BI',
        'BO',
        'BV',
        'MSI',
        'MSO',
        'MSV'
    ];
    if (protocol === 'OPC_UA') return [
        'NS'
    ];
    return [
        'FC1',
        'FC2',
        'FC3',
        'FC4',
        'FC5',
        'FC6',
        'FC16'
    ];
}
function TemplateBuilderPage() {
    const { id } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useParams"])();
    const queryClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQueryClient"])();
    const addToast = (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$stores$2f$uiStore$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useUiStore"])((s)=>s.addToast);
    const [tplMeta, setTplMeta] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        name: '',
        category: 'Energy Meter',
        protocol: 'MODBUS_RTU',
        resyncLinkedDevices: true
    });
    const [selectedModuleId, setSelectedModuleId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [showModuleModal, setShowModuleModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [modForm, setModForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        name: '',
        modNumber: 1,
        moduleType: 'MODBUS_RTU',
        subType: 'TELEMETRY',
        pollIntervalSec: 5,
        mqttPublishIntervalSec: 30
    });
    const [showCsvModal, setShowCsvModal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [csvText, setCsvText] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    // Screen 5: Event Field Slide-Over Drawer State
    const [drawerOpen, setDrawerOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [editingFieldId, setEditingFieldId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [editingCommandRows, setEditingCommandRows] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [testInputVal, setTestInputVal] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('800');
    const [fieldForm, setFieldForm] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        addressMode: 'FC3',
        registerOrKey: '',
        fieldName: '',
        displayName: '',
        unit: 'V',
        isBoolean: false,
        byteSize: 2,
        isIeeeFloat: false,
        isSigned: false,
        endianness: 'ABCD',
        bitSectionFlag: false,
        bitSections: [],
        multiplier: 1.0,
        customFunction: '',
        covThreshold: 0,
        isCommand: false,
        commandOptions: {
            inputType: 'TOGGLE',
            enumOptions: [
                {
                    label: 'Start',
                    value: 1
                },
                {
                    label: 'Stop',
                    value: 0
                }
            ],
            min: 0,
            max: 100,
            step: 1,
            bacnetPriority: 8,
            bacnetRelinquish: false,
            requireConfirmation: false,
            commandProfiles: [
                createCommandProfileBlock('TEXT')
            ]
        }
    });
    const { data: template, isLoading, error, refetch } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: [
            'template',
            id
        ],
        queryFn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiFetch"])(`/templates/${id}`)
    });
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (template) {
            setTplMeta((m)=>({
                    ...m,
                    name: template.name,
                    category: template.category,
                    protocol: template.protocol
                }));
            if (!selectedModuleId && template.modules?.length > 0) {
                setSelectedModuleId(template.modules[0].id);
            }
        }
    }, [
        template,
        selectedModuleId
    ]);
    const activeModule = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>template?.modules?.find((m)=>m.id === selectedModuleId) || null, [
        template,
        selectedModuleId
    ]);
    const saveTemplateMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiFetch"])(`/templates/${id}`, {
                method: 'PATCH',
                body: JSON.stringify(tplMeta)
            }),
        onSuccess: ()=>{
            queryClient.invalidateQueries({
                queryKey: [
                    'template',
                    id
                ]
            });
            addToast({
                type: 'success',
                title: 'Template Updated'
            });
        },
        onError: (err)=>addToast({
                type: 'error',
                title: 'Update Failed',
                message: err.message
            })
    });
    const addModuleMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiFetch"])(`/templates/${id}/modules`, {
                method: 'POST',
                body: JSON.stringify(modForm)
            }),
        onSuccess: (created)=>{
            queryClient.invalidateQueries({
                queryKey: [
                    'template',
                    id
                ]
            });
            setShowModuleModal(false);
            setSelectedModuleId(created.id);
            addToast({
                type: 'success',
                title: 'Module Added'
            });
        },
        onError: (err)=>addToast({
                type: 'error',
                title: 'Add Module Failed',
                message: err.message
            })
    });
    const saveFieldMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: ()=>{
            if (!selectedModuleId) throw new Error('Select a module first');
            const payload = {
                ...fieldForm,
                byteSize: Number(fieldForm.byteSize),
                multiplier: Number(fieldForm.multiplier),
                covThreshold: Number(fieldForm.covThreshold || 0),
                customFunction: fieldForm.customFunction?.trim() || null,
                commandOptions: fieldForm.isCommand ? fieldForm.commandOptions : null
            };
            if (editingFieldId) {
                return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiFetch"])(`/modules/${selectedModuleId}/fields/${editingFieldId}`, {
                    method: 'PATCH',
                    body: JSON.stringify(payload)
                });
            }
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiFetch"])(`/modules/${selectedModuleId}/fields`, {
                method: 'POST',
                body: JSON.stringify(payload)
            });
        },
        onSuccess: ()=>{
            queryClient.invalidateQueries({
                queryKey: [
                    'template',
                    id
                ]
            });
            setDrawerOpen(false);
            addToast({
                type: 'success',
                title: editingFieldId ? 'Event Field Updated' : 'Event Field Added'
            });
        },
        onError: (err)=>addToast({
                type: 'error',
                title: 'Save Field Failed',
                message: err.message
            })
    });
    const deleteFieldMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: (fieldId)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiFetch"])(`/modules/${selectedModuleId}/fields/${fieldId}`, {
                method: 'DELETE'
            }),
        onSuccess: ()=>{
            queryClient.invalidateQueries({
                queryKey: [
                    'template',
                    id
                ]
            });
            addToast({
                type: 'success',
                title: 'Field Deleted'
            });
        }
    });
    const importCsvMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$lib$2f$api$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["apiFetch"])(`/modules/${selectedModuleId}/fields/import-csv`, {
                method: 'POST',
                body: JSON.stringify({
                    csvText
                })
            }),
        onSuccess: (res)=>{
            queryClient.invalidateQueries({
                queryKey: [
                    'template',
                    id
                ]
            });
            setShowCsvModal(false);
            addToast({
                type: 'success',
                title: `Imported ${res.length} Event Field(s)`
            });
        },
        onError: (err)=>addToast({
                type: 'error',
                title: 'CSV Import Failed',
                message: err.message
            })
    });
    const openNewFieldDrawer = ()=>{
        const addrModes = getAddressModes(template?.protocol || 'MODBUS_RTU');
        const initialBlock = createCommandProfileBlock('TEXT');
        const rowEditInit = {};
        for (const r of initialBlock.rows){
            rowEditInit[`${initialBlock.id}:${r.command}`] = true;
        }
        setEditingCommandRows(rowEditInit);
        setEditingFieldId(null);
        setFieldForm({
            addressMode: addrModes[0],
            registerOrKey: '',
            fieldName: '',
            displayName: '',
            unit: 'V',
            isBoolean: false,
            byteSize: 2,
            isIeeeFloat: false,
            isSigned: false,
            endianness: 'ABCD',
            bitSectionFlag: false,
            bitSections: [],
            multiplier: 1.0,
            customFunction: '',
            covThreshold: 0,
            isCommand: false,
            commandOptions: {
                inputType: 'TOGGLE',
                enumOptions: [
                    {
                        label: 'Start',
                        value: 1
                    },
                    {
                        label: 'Stop',
                        value: 0
                    }
                ],
                min: 0,
                max: 100,
                step: 1,
                bacnetPriority: 8,
                bacnetRelinquish: false,
                requireConfirmation: false,
                commandProfiles: [
                    initialBlock
                ]
            }
        });
        setDrawerOpen(true);
    };
    const openEditFieldDrawer = (f)=>{
        const profiles = normalizeCommandProfiles(f.commandOptionsJson?.commandProfiles);
        const rowEditInit = {};
        for (const blk of profiles){
            for (const r of blk.rows){
                rowEditInit[`${blk.id}:${r.command}`] = !r.commandText && !r.value;
            }
        }
        setEditingCommandRows(rowEditInit);
        setEditingFieldId(f.id);
        setFieldForm({
            addressMode: f.addressMode,
            registerOrKey: f.registerOrKey,
            fieldName: f.fieldName,
            displayName: f.displayName,
            unit: f.unit || '',
            isBoolean: f.isBoolean,
            byteSize: f.byteSize,
            isIeeeFloat: f.isIeeeFloat,
            isSigned: f.isSigned,
            endianness: f.endianness,
            bitSectionFlag: f.bitSectionFlag,
            bitSections: (f.bitSections || []).map((b)=>({
                    startBit: b.startBit,
                    bitLength: b.bitLength,
                    fieldName: b.fieldName,
                    displayName: b.displayName,
                    stateLabels: b.stateLabelsJson || {}
                })),
            multiplier: f.multiplier,
            customFunction: f.customFunction || '',
            covThreshold: f.covThreshold || 0,
            isCommand: f.isCommand,
            commandOptions: {
                ...f.commandOptionsJson || {
                    inputType: 'TOGGLE',
                    enumOptions: [
                        {
                            label: 'Start',
                            value: 1
                        },
                        {
                            label: 'Stop',
                            value: 0
                        }
                    ],
                    bacnetPriority: 8,
                    requireConfirmation: false
                },
                commandProfiles: profiles
            }
        });
        setDrawerOpen(true);
    };
    // Live Custom Function Validation & Preview
    const mathCheck = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["validateMathExpression"])(fieldForm.customFunction || ''), [
        fieldForm.customFunction
    ]);
    const mathPreview = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!mathCheck.valid) return null;
        try {
            const x = Number(testInputVal) * Number(fieldForm.multiplier || 1);
            return (0, __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["safeEvaluateExpression"])(fieldForm.customFunction || '', x);
        } catch (e) {
            return `Err: ${e.message}`;
        }
    }, [
        mathCheck,
        testInputVal,
        fieldForm.multiplier,
        fieldForm.customFunction
    ]);
    const bitCheck = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!fieldForm.bitSectionFlag) return {
            valid: true
        };
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["validateBitSections"])(fieldForm.bitSections || [], Number(fieldForm.byteSize));
    }, [
        fieldForm.bitSectionFlag,
        fieldForm.bitSections,
        fieldForm.byteSize
    ]);
    if (isLoading) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LoadingSkeleton"], {
        rows: 6
    }, void 0, false, {
        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
        lineNumber: 352,
        columnNumber: 25
    }, this);
    if (error) return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ErrorState"], {
        message: error.message,
        onRetry: ()=>refetch()
    }, void 0, false, {
        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
        lineNumber: 353,
        columnNumber: 21
    }, this);
    if (!template) return null;
    const addressModes = getAddressModes(template.protocol);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PageHeader"], {
                title: template.name,
                subtitle: `Protocol: ${template.protocol} · Linked Devices: ${template._count?.devices ?? 0}`,
                breadcrumbs: [
                    {
                        label: 'Device Templates',
                        href: '/templates'
                    },
                    {
                        label: template.name
                    }
                ],
                actions: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatusBadge"], {
                    status: "INFO",
                    label: `Template v${template.version}`
                }, void 0, false, {
                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                    lineNumber: 367,
                    columnNumber: 18
                }, void 0)
            }, void 0, false, {
                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                lineNumber: 360,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "row g-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col-12 col-lg-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "sochiot-card h-100",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "section-heading mb-3",
                                    children: "Template Header"
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                    lineNumber: 375,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "text-label-xs",
                                            children: "Template Name"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 377,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            className: "form-control form-control-sm",
                                            value: tplMeta.name,
                                            onChange: (e)=>setTplMeta({
                                                    ...tplMeta,
                                                    name: e.target.value
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 378,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                    lineNumber: 376,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-2",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "text-label-xs",
                                            children: "Category"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 385,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            className: "form-select form-select-sm",
                                            value: tplMeta.category,
                                            onChange: (e)=>setTplMeta({
                                                    ...tplMeta,
                                                    category: e.target.value
                                                }),
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TEMPLATE_CATEGORIES"].map((c)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: c,
                                                    children: c
                                                }, c, false, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 391,
                                                    columnNumber: 49
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 386,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                    lineNumber: 384,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mb-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "text-label-xs",
                                            children: "Protocol"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 395,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                            className: "form-select form-select-sm",
                                            value: tplMeta.protocol,
                                            onChange: (e)=>setTplMeta({
                                                    ...tplMeta,
                                                    protocol: e.target.value
                                                }),
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PROTOCOL_TYPES"].map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                    value: p,
                                                    children: p
                                                }, p, false, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 401,
                                                    columnNumber: 44
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 396,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                    lineNumber: 394,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "form-check mb-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            type: "checkbox",
                                            className: "form-check-input",
                                            id: "resyncLinkedCheck",
                                            checked: tplMeta.resyncLinkedDevices,
                                            onChange: (e)=>setTplMeta({
                                                    ...tplMeta,
                                                    resyncLinkedDevices: e.target.checked
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 405,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                            className: "form-check-label",
                                            htmlFor: "resyncLinkedCheck",
                                            style: {
                                                fontSize: 12
                                            },
                                            children: "Save & Mark Linked Devices for Resync"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 412,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                    lineNumber: 404,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: "btn btn-sm btn-sochiot-primary w-100",
                                    disabled: saveTemplateMutation.isPending,
                                    onClick: ()=>saveTemplateMutation.mutate(),
                                    children: saveTemplateMutation.isPending ? 'Saving...' : 'Save Template Header'
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                    lineNumber: 416,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                            lineNumber: 374,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                        lineNumber: 373,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col-12 col-lg-3",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "sochiot-card h-100",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "d-flex justify-content-between align-items-center mb-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            className: "section-heading",
                                            children: "Modules"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 431,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            type: "button",
                                            className: "btn btn-sm btn-sochiot-primary",
                                            onClick: ()=>{
                                                setModForm({
                                                    name: `M${(template.modules?.length || 0) + 1}`,
                                                    modNumber: (template.modules?.length || 0) + 1,
                                                    moduleType: template.protocol.startsWith('BACNET') ? 'BACNET' : template.protocol === 'THIRD_PARTY' ? 'MODBUS_RTU' : template.protocol,
                                                    subType: 'TELEMETRY',
                                                    pollIntervalSec: 5,
                                                    mqttPublishIntervalSec: 30
                                                });
                                                setShowModuleModal(true);
                                            },
                                            children: "+ Add Module"
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 432,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                    lineNumber: 430,
                                    columnNumber: 13
                                }, this),
                                template.modules?.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EmptyState"], {
                                    title: "No Modules",
                                    message: "Add a module (e.g., M1, BACnet Points) to define Event Fields."
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                    lineNumber: 452,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "d-flex flex-column gap-2",
                                    children: template.modules.map((m)=>{
                                        const active = m.id === selectedModuleId;
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            role: "button",
                                            onClick: ()=>setSelectedModuleId(m.id),
                                            className: `p-2 rounded-3 border ${active ? 'border-primary bg-primary-subtle' : 'bg-white'}`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "d-flex justify-content-between align-items-center",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "fw-semibold",
                                                            style: {
                                                                fontSize: 13
                                                            },
                                                            children: m.name
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                            lineNumber: 465,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "badge bg-dark-subtle text-dark",
                                                            children: [
                                                                "#",
                                                                m.modNumber
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                            lineNumber: 466,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 464,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-label-xs mt-1",
                                                    children: [
                                                        m.moduleType,
                                                        " · Poll ",
                                                        m.pollIntervalSec,
                                                        "s · Pub ",
                                                        m.mqttPublishIntervalSec,
                                                        "s"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 468,
                                                    columnNumber: 23
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-label-xs",
                                                    children: [
                                                        m.fields?.length || 0,
                                                        " Event Field(s)"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 471,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, m.id, true, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 458,
                                            columnNumber: 21
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                    lineNumber: 454,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                            lineNumber: 429,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                        lineNumber: 428,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "col-12 col-lg-6",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "sochiot-card h-100",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    className: "section-heading",
                                                    children: [
                                                        "Event Fields ",
                                                        activeModule ? `— ${activeModule.name}` : ''
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 485,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-label-xs",
                                                    children: "Configure protocol addressing, parsing precedence, scaling & commands"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 488,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 484,
                                            columnNumber: 15
                                        }, this),
                                        activeModule && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "d-flex gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    className: "btn btn-sm btn-sochiot-outline",
                                                    onClick: ()=>setShowCsvModal(true),
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                            className: "bi bi-file-earmark-spreadsheet me-1"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                            lineNumber: 493,
                                                            columnNumber: 21
                                                        }, this),
                                                        "Bulk Import CSV"
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 492,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    type: "button",
                                                    className: "btn btn-sm btn-sochiot-primary",
                                                    onClick: openNewFieldDrawer,
                                                    children: "+ Add Field"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 496,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 491,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                    lineNumber: 483,
                                    columnNumber: 13
                                }, this),
                                !activeModule ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EmptyState"], {
                                    title: "Select a Module",
                                    message: "Choose or create a Module on the left to manage its Event Fields."
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                    lineNumber: 504,
                                    columnNumber: 15
                                }, this) : activeModule.fields?.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["EmptyState"], {
                                    title: "No Event Fields",
                                    message: "Click '+ Add Field' to open the Event Field Configuration Drawer."
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                    lineNumber: 506,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "table-responsive",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                        className: "table sochiot-table",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "Key"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                            lineNumber: 512,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "Field Name"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                            lineNumber: 513,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "Display Name"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                            lineNumber: 514,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "Mode"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                            lineNumber: 515,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "Size / Endian"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                            lineNumber: 516,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "Mult"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                            lineNumber: 517,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "Unit"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                            lineNumber: 518,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "Cmd"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                            lineNumber: 519,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                            children: "Actions"
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                            lineNumber: 520,
                                                            columnNumber: 23
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 511,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 510,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                                children: activeModule.fields.map((f)=>{
                                                    const mode = f.isBoolean ? 'Boolean' : f.bitSectionFlag ? 'Bit Split' : f.isIeeeFloat ? 'Float' : f.isSigned ? 'Int (S)' : 'Int (U)';
                                                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                                    children: f.registerOrKey
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                    lineNumber: 536,
                                                                    columnNumber: 31
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                lineNumber: 536,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                className: "font-monospace",
                                                                children: f.fieldName
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                lineNumber: 537,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                children: f.displayName
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                lineNumber: 538,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatusBadge"], {
                                                                    status: "INFO",
                                                                    label: mode
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                    lineNumber: 539,
                                                                    columnNumber: 31
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                lineNumber: 539,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                children: [
                                                                    f.byteSize,
                                                                    "B / ",
                                                                    f.endianness
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                lineNumber: 540,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                children: f.multiplier
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                lineNumber: 541,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                children: f.unit || '—'
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                lineNumber: 542,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                children: f.isCommand ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatusBadge"], {
                                                                    status: "ACTIVE",
                                                                    label: "YES"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                    lineNumber: 543,
                                                                    columnNumber: 46
                                                                }, this) : '—'
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                lineNumber: 543,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "d-flex gap-1",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "button",
                                                                            className: "btn btn-sm btn-sochiot-outline",
                                                                            onClick: ()=>openEditFieldDrawer(f),
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                className: "bi bi-pencil"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                lineNumber: 547,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                            lineNumber: 546,
                                                                            columnNumber: 31
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                            type: "button",
                                                                            className: "btn btn-sm btn-outline-danger",
                                                                            onClick: ()=>deleteFieldMutation.mutate(f.id),
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                className: "bi bi-trash"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                lineNumber: 550,
                                                                                columnNumber: 33
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                            lineNumber: 549,
                                                                            columnNumber: 31
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                    lineNumber: 545,
                                                                    columnNumber: 29
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                lineNumber: 544,
                                                                columnNumber: 27
                                                            }, this)
                                                        ]
                                                    }, f.id, true, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 535,
                                                        columnNumber: 25
                                                    }, this);
                                                })
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 523,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 509,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                    lineNumber: 508,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                            lineNumber: 482,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                        lineNumber: 481,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                lineNumber: 371,
                columnNumber: 7
            }, this),
            showModuleModal && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "modal d-block",
                style: {
                    backgroundColor: 'rgba(6,26,51,0.5)'
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "modal-dialog modal-dialog-centered",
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
                                        children: "Add Template Module"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 571,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn-close",
                                        onClick: ()=>setShowModuleModal(false)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 572,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 570,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "modal-body",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "row g-2 mb-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "col-8",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "form-label",
                                                        children: "Module Name"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 577,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        className: "form-control",
                                                        value: modForm.name,
                                                        onChange: (e)=>setModForm({
                                                                ...modForm,
                                                                name: e.target.value
                                                            })
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 578,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 576,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "col-4",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "form-label",
                                                        children: "Module #"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 581,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        className: "form-control",
                                                        value: modForm.modNumber,
                                                        onChange: (e)=>setModForm({
                                                                ...modForm,
                                                                modNumber: Number(e.target.value)
                                                            })
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 582,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 580,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 575,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "row g-2 mb-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "col-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "form-label",
                                                        children: "Module Type"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 587,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        className: "form-select",
                                                        value: modForm.moduleType,
                                                        onChange: (e)=>setModForm({
                                                                ...modForm,
                                                                moduleType: e.target.value
                                                            }),
                                                        children: [
                                                            'MODBUS_RTU',
                                                            'MODBUS_TCP',
                                                            'BACNET',
                                                            'OPC_UA',
                                                            'ONBOARD_IO'
                                                        ].map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: t,
                                                                children: t
                                                            }, t, false, {
                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                lineNumber: 589,
                                                                columnNumber: 98
                                                            }, this))
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 588,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 586,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "col-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "form-label",
                                                        children: "Sub-Type"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 593,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        className: "form-control",
                                                        value: modForm.subType,
                                                        onChange: (e)=>setModForm({
                                                                ...modForm,
                                                                subType: e.target.value
                                                            })
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 594,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 592,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 585,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "row g-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "col-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "form-label",
                                                        children: "Poll Interval (s)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 599,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        className: "form-control",
                                                        value: modForm.pollIntervalSec,
                                                        onChange: (e)=>setModForm({
                                                                ...modForm,
                                                                pollIntervalSec: Number(e.target.value)
                                                            })
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 600,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 598,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "col-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "form-label",
                                                        children: "MQTT Publish Interval (s)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 603,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        className: "form-control",
                                                        value: modForm.mqttPublishIntervalSec,
                                                        onChange: (e)=>setModForm({
                                                                ...modForm,
                                                                mqttPublishIntervalSec: Number(e.target.value)
                                                            })
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 604,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 602,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 597,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 574,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "modal-footer",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn btn-sm btn-sochiot-outline",
                                        onClick: ()=>setShowModuleModal(false),
                                        children: "Cancel"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 609,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn btn-sm btn-sochiot-primary",
                                        onClick: ()=>addModuleMutation.mutate(),
                                        children: "Add Module"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 610,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 608,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                        lineNumber: 569,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                    lineNumber: 568,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                lineNumber: 567,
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
                                        children: "Bulk Import Event Fields (CSV)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 623,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn-close",
                                        onClick: ()=>setShowCsvModal(false)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 624,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 622,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "modal-body",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-label-xs",
                                        children: [
                                            "Format: ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                children: "addressMode,registerOrKey,fieldName,displayName,unit,dataMode,byteSize,endianness,multiplier"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 628,
                                                columnNumber: 27
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 627,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("textarea", {
                                        className: "form-control font-monospace",
                                        rows: 6,
                                        value: csvText,
                                        onChange: (e)=>setCsvText(e.target.value),
                                        placeholder: `addressMode,registerOrKey,fieldName,displayName,unit,dataMode,byteSize,endianness,multiplier\nFC3,"3,4198",current_r,Phase R Current,A,FLOAT,4,ABCD,1`
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 630,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 626,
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
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 639,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn btn-sm btn-sochiot-primary",
                                        onClick: ()=>importCsvMutation.mutate(),
                                        children: "Import Fields"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 640,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 638,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                        lineNumber: 621,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                    lineNumber: 620,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                lineNumber: 619,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$frontend$2f$components$2f$ui$2f$Primitives$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ConfigurationDrawer"], {
                open: drawerOpen,
                title: editingFieldId ? 'Edit Event Field' : 'Add Event Field',
                subtitle: `Module: ${activeModule?.name || ''} · Protocol: ${template.protocol}`,
                onClose: ()=>setDrawerOpen(false),
                footer: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "btn btn-sm btn-sochiot-outline",
                            onClick: ()=>setDrawerOpen(false),
                            children: "Cancel"
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                            lineNumber: 655,
                            columnNumber: 13
                        }, void 0),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: "btn btn-sm btn-sochiot-primary",
                            disabled: !mathCheck.valid || !bitCheck.valid || saveFieldMutation.isPending,
                            onClick: ()=>saveFieldMutation.mutate(),
                            children: saveFieldMutation.isPending ? 'Saving...' : 'Save Event Field'
                        }, void 0, false, {
                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                            lineNumber: 656,
                            columnNumber: 13
                        }, void 0)
                    ]
                }, void 0, true),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                        className: "fw-bold text-primary mb-2",
                        children: "1. Addressing"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                        lineNumber: 668,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "row g-2 mb-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "text-label-xs",
                                        children: "Address Mode / FC"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 671,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        className: "form-select form-select-sm",
                                        value: fieldForm.addressMode,
                                        onChange: (e)=>setFieldForm({
                                                ...fieldForm,
                                                addressMode: e.target.value
                                            }),
                                        children: addressModes.map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: m,
                                                children: m
                                            }, m, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 677,
                                                columnNumber: 40
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 672,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 670,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-7",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "text-label-xs",
                                        children: "Register / Pin / Object / NodeId *"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 681,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        className: "form-control form-control-sm font-monospace",
                                        value: fieldForm.registerOrKey,
                                        onChange: (e)=>{
                                            let val = e.target.value;
                                            if (fieldForm.addressMode.startsWith('FC') && /^\d+$/.test(val)) {
                                                const fcNum = fieldForm.addressMode.replace('FC', '');
                                                val = `${fcNum},${val}`;
                                            }
                                            setFieldForm({
                                                ...fieldForm,
                                                registerOrKey: val
                                            });
                                        },
                                        placeholder: "e.g. 3,4196 or DI_1 or AV:101:Present_Value"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 682,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 680,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                        lineNumber: 669,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                        className: "fw-bold text-primary mb-2",
                        children: "2. Naming & Display"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                        lineNumber: 699,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "row g-2 mb-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "text-label-xs",
                                        children: "Field Name (snake_case) *"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 702,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        className: "form-control form-control-sm font-monospace",
                                        value: fieldForm.fieldName,
                                        onChange: (e)=>setFieldForm({
                                                ...fieldForm,
                                                fieldName: e.target.value
                                            }),
                                        placeholder: "avg_voltage_ll"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 703,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 701,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "text-label-xs",
                                        children: "Display Name *"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 711,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        className: "form-control form-control-sm",
                                        value: fieldForm.displayName,
                                        onChange: (e)=>setFieldForm({
                                                ...fieldForm,
                                                displayName: e.target.value
                                            }),
                                        placeholder: "Line-to-Line Voltage"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 712,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 710,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "col-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "text-label-xs",
                                        children: "Unit"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 720,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        className: "form-select form-select-sm",
                                        value: fieldForm.unit,
                                        onChange: (e)=>setFieldForm({
                                                ...fieldForm,
                                                unit: e.target.value
                                            }),
                                        children: COMMON_UNITS.map((u)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: u,
                                                children: u || 'None'
                                            }, u, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 726,
                                                columnNumber: 40
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 721,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 719,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                        lineNumber: 700,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                        className: "fw-bold text-primary mb-2",
                        children: "3. Data Type & Parsing Flags"
                    }, void 0, false, {
                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                        lineNumber: 732,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "border rounded-3 p-2 mb-3 bg-light",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "form-check form-switch mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        className: "form-check-input",
                                        type: "checkbox",
                                        checked: fieldForm.isBoolean,
                                        onChange: (e)=>setFieldForm({
                                                ...fieldForm,
                                                isBoolean: e.target.checked,
                                                isIeeeFloat: e.target.checked ? false : fieldForm.isIeeeFloat,
                                                bitSectionFlag: e.target.checked ? false : fieldForm.bitSectionFlag
                                            })
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 735,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        className: "form-check-label fw-semibold",
                                        children: "Boolean Flag (Master Override)"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 748,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 734,
                                columnNumber: 11
                            }, this),
                            fieldForm.isBoolean && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "alert alert-info py-1 px-2 mb-2",
                                style: {
                                    fontSize: 11.5
                                },
                                children: "Boolean mode ignores all parsing flags except Byte Size."
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 751,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row g-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "text-label-xs",
                                                children: "Byte Size"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 758,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                className: "form-select form-select-sm",
                                                value: fieldForm.isIeeeFloat ? 4 : fieldForm.byteSize,
                                                disabled: fieldForm.isIeeeFloat,
                                                onChange: (e)=>setFieldForm({
                                                        ...fieldForm,
                                                        byteSize: Number(e.target.value)
                                                    }),
                                                children: [
                                                    1,
                                                    2,
                                                    4,
                                                    8
                                                ].map((b)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: b,
                                                        children: [
                                                            b,
                                                            " Byte(s)"
                                                        ]
                                                    }, b, true, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 765,
                                                        columnNumber: 42
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 759,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 757,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "text-label-xs",
                                                children: "Endianness"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 769,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                className: "form-select form-select-sm",
                                                disabled: fieldForm.isBoolean || Number(fieldForm.byteSize) === 1,
                                                value: fieldForm.endianness,
                                                onChange: (e)=>setFieldForm({
                                                        ...fieldForm,
                                                        endianness: e.target.value
                                                    }),
                                                children: __TURBOPACK__imported__module__$5b$project$5d2f$shared$2f$dist$2f$index$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ENDIANNESS_OPTIONS"].map((en)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                        value: en,
                                                        children: en
                                                    }, en, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 776,
                                                        columnNumber: 49
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 770,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 768,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-4 d-flex flex-column justify-content-end",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "form-check form-switch",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                    className: "form-check-input",
                                                    type: "checkbox",
                                                    disabled: fieldForm.isBoolean,
                                                    checked: fieldForm.isIeeeFloat,
                                                    onChange: (e)=>setFieldForm({
                                                            ...fieldForm,
                                                            isIeeeFloat: e.target.checked,
                                                            byteSize: e.target.checked ? 4 : fieldForm.byteSize,
                                                            bitSectionFlag: e.target.checked ? false : fieldForm.bitSectionFlag,
                                                            isSigned: e.target.checked ? false : fieldForm.isSigned
                                                        })
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 781,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                    className: "form-check-label",
                                                    style: {
                                                        fontSize: 12
                                                    },
                                                    children: "IEEE-754 Float"
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 796,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 780,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 779,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 756,
                                columnNumber: 11
                            }, this),
                            !fieldForm.isBoolean && !fieldForm.isIeeeFloat && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "d-flex gap-3 mt-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "form-check",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "radio",
                                                className: "form-check-input",
                                                checked: !fieldForm.isSigned,
                                                onChange: ()=>setFieldForm({
                                                        ...fieldForm,
                                                        isSigned: false
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 804,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "form-check-label",
                                                style: {
                                                    fontSize: 12
                                                },
                                                children: "Unsigned"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 810,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 803,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "form-check",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "radio",
                                                className: "form-check-input",
                                                checked: fieldForm.isSigned,
                                                onChange: ()=>setFieldForm({
                                                        ...fieldForm,
                                                        isSigned: true
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 813,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "form-check-label",
                                                style: {
                                                    fontSize: 12
                                                },
                                                children: "Signed"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 819,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 812,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 802,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                        lineNumber: 733,
                        columnNumber: 9
                    }, this),
                    !fieldForm.isBoolean && !fieldForm.isIeeeFloat && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "d-flex justify-content-between align-items-center mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                        className: "fw-bold text-primary mb-0",
                                        children: "4. Bit Section Split"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 829,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "form-check form-switch mb-0",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            className: "form-check-input",
                                            type: "checkbox",
                                            checked: fieldForm.bitSectionFlag,
                                            onChange: (e)=>setFieldForm({
                                                    ...fieldForm,
                                                    bitSectionFlag: e.target.checked
                                                })
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 831,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 830,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 828,
                                columnNumber: 13
                            }, this),
                            fieldForm.bitSectionFlag && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border rounded-3 p-2",
                                children: [
                                    !bitCheck.valid && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "alert alert-danger py-1 px-2 mb-2",
                                        style: {
                                            fontSize: 11.5
                                        },
                                        children: bitCheck.error
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 843,
                                        columnNumber: 19
                                    }, this),
                                    (fieldForm.bitSections || []).map((sec, idx)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "row g-1 mb-2 align-items-center",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-2",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        className: "form-control form-control-sm",
                                                        placeholder: "Start",
                                                        value: sec.startBit,
                                                        onChange: (e)=>{
                                                            const next = [
                                                                ...fieldForm.bitSections
                                                            ];
                                                            next[idx] = {
                                                                ...sec,
                                                                startBit: Number(e.target.value)
                                                            };
                                                            setFieldForm({
                                                                ...fieldForm,
                                                                bitSections: next
                                                            });
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 848,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 847,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-2",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        className: "form-control form-control-sm",
                                                        placeholder: "Len",
                                                        value: sec.bitLength,
                                                        onChange: (e)=>{
                                                            const next = [
                                                                ...fieldForm.bitSections
                                                            ];
                                                            next[idx] = {
                                                                ...sec,
                                                                bitLength: Number(e.target.value)
                                                            };
                                                            setFieldForm({
                                                                ...fieldForm,
                                                                bitSections: next
                                                            });
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 855,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 854,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-3",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        className: "form-control form-control-sm font-monospace",
                                                        placeholder: "field_key",
                                                        value: sec.fieldName,
                                                        onChange: (e)=>{
                                                            const next = [
                                                                ...fieldForm.bitSections
                                                            ];
                                                            next[idx] = {
                                                                ...sec,
                                                                fieldName: e.target.value
                                                            };
                                                            setFieldForm({
                                                                ...fieldForm,
                                                                bitSections: next
                                                            });
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 862,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 861,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-4",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        className: "form-control form-control-sm",
                                                        placeholder: "Display Name",
                                                        value: sec.displayName,
                                                        onChange: (e)=>{
                                                            const next = [
                                                                ...fieldForm.bitSections
                                                            ];
                                                            next[idx] = {
                                                                ...sec,
                                                                displayName: e.target.value
                                                            };
                                                            setFieldForm({
                                                                ...fieldForm,
                                                                bitSections: next
                                                            });
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 869,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 868,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "col-1",
                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        type: "button",
                                                        className: "btn btn-sm btn-outline-danger px-1",
                                                        onClick: ()=>setFieldForm({
                                                                ...fieldForm,
                                                                bitSections: fieldForm.bitSections.filter((_, i)=>i !== idx)
                                                            }),
                                                        children: "×"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 876,
                                                        columnNumber: 23
                                                    }, this)
                                                }, void 0, false, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 875,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, idx, true, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 846,
                                            columnNumber: 19
                                        }, this)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        className: "btn btn-sm btn-sochiot-outline",
                                        onClick: ()=>setFieldForm({
                                                ...fieldForm,
                                                bitSections: [
                                                    ...fieldForm.bitSections || [],
                                                    {
                                                        startBit: 0,
                                                        bitLength: 1,
                                                        fieldName: 'bit_0',
                                                        displayName: 'Status Bit 0',
                                                        stateLabels: {
                                                            '0': 'OFF',
                                                            '1': 'ON'
                                                        }
                                                    }
                                                ]
                                            }),
                                        children: "+ Add Bit Section"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 880,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 841,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                        lineNumber: 827,
                        columnNumber: 11
                    }, this),
                    !fieldForm.isBoolean && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                className: "fw-bold text-primary mb-2",
                                children: "5. Math & Scaling"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 903,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "row g-2 mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "text-label-xs",
                                                children: "Multiplier"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 906,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "number",
                                                step: "any",
                                                className: "form-control form-control-sm",
                                                value: fieldForm.multiplier,
                                                onChange: (e)=>setFieldForm({
                                                        ...fieldForm,
                                                        multiplier: Number(e.target.value)
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 907,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 905,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "text-label-xs",
                                                children: "COV / Deadband"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 916,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "number",
                                                step: "any",
                                                className: "form-control form-control-sm",
                                                value: fieldForm.covThreshold,
                                                onChange: (e)=>setFieldForm({
                                                        ...fieldForm,
                                                        covThreshold: Number(e.target.value)
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 917,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 915,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "col-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "text-label-xs",
                                                children: "Test Raw Input"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 926,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "number",
                                                className: "form-control form-control-sm",
                                                value: testInputVal,
                                                onChange: (e)=>setTestInputVal(e.target.value)
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 927,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 925,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 904,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                className: "text-label-xs",
                                children: "Safe Custom Function (uses variable x)"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 935,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                className: "form-control form-control-sm font-monospace",
                                value: fieldForm.customFunction,
                                onChange: (e)=>setFieldForm({
                                        ...fieldForm,
                                        customFunction: e.target.value
                                    }),
                                placeholder: "(x - 400) * 0.25"
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 936,
                                columnNumber: 13
                            }, this),
                            !mathCheck.valid ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-danger mt-1",
                                style: {
                                    fontSize: 11.5
                                },
                                children: mathCheck.error
                            }, void 0, false, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 943,
                                columnNumber: 15
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-success mt-1",
                                style: {
                                    fontSize: 11.5
                                },
                                children: [
                                    "Live Calculated Output: ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("strong", {
                                        children: String(mathPreview)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 946,
                                        columnNumber: 41
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 945,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                        lineNumber: 902,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "d-flex justify-content-between align-items-center mb-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h6", {
                                        className: "fw-bold text-primary mb-0",
                                        children: "6. Command Control"
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 955,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "form-check form-switch mb-0",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                            className: "form-check-input",
                                            type: "checkbox",
                                            checked: fieldForm.isCommand,
                                            onChange: (e)=>{
                                                const checked = e.target.checked;
                                                setFieldForm({
                                                    ...fieldForm,
                                                    isCommand: checked,
                                                    commandOptions: {
                                                        ...fieldForm.commandOptions,
                                                        commandProfiles: normalizeCommandProfiles(fieldForm.commandOptions?.commandProfiles)
                                                    }
                                                });
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 957,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 956,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 954,
                                columnNumber: 11
                            }, this),
                            fieldForm.isCommand && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "border rounded-3 p-3 bg-light",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "row g-2 mb-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "col-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "text-label-xs",
                                                        children: "Command Input Type"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 980,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                        className: "form-select form-select-sm",
                                                        value: fieldForm.commandOptions?.inputType || 'TOGGLE',
                                                        onChange: (e)=>setFieldForm({
                                                                ...fieldForm,
                                                                commandOptions: {
                                                                    ...fieldForm.commandOptions,
                                                                    inputType: e.target.value
                                                                }
                                                            }),
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "TOGGLE",
                                                                children: "Toggle (On/Off)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                lineNumber: 991,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "ENUM",
                                                                children: "Dropdown Enum"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                lineNumber: 992,
                                                                columnNumber: 21
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                value: "RANGE",
                                                                children: "Numeric Range (Min/Max/Step)"
                                                            }, void 0, false, {
                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                lineNumber: 993,
                                                                columnNumber: 21
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 981,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 979,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "col-6",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                        className: "text-label-xs",
                                                        children: "BACnet Write Priority (1–16)"
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 997,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                        type: "number",
                                                        min: 1,
                                                        max: 16,
                                                        className: "form-control form-control-sm",
                                                        value: fieldForm.commandOptions?.bacnetPriority ?? 8,
                                                        onChange: (e)=>setFieldForm({
                                                                ...fieldForm,
                                                                commandOptions: {
                                                                    ...fieldForm.commandOptions,
                                                                    bacnetPriority: Number(e.target.value)
                                                                }
                                                            })
                                                    }, void 0, false, {
                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                        lineNumber: 998,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 996,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 978,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "form-check form-switch mb-3",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                className: "form-check-input",
                                                type: "checkbox",
                                                checked: Boolean(fieldForm.commandOptions?.requireConfirmation),
                                                onChange: (e)=>setFieldForm({
                                                        ...fieldForm,
                                                        commandOptions: {
                                                            ...fieldForm.commandOptions,
                                                            requireConfirmation: e.target.checked
                                                        }
                                                    })
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 1014,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                                className: "form-check-label",
                                                style: {
                                                    fontSize: 12
                                                },
                                                children: "Require Operator Confirmation"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 1025,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 1013,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "fw-semibold",
                                                style: {
                                                    fontSize: 12.5,
                                                    color: 'var(--sochiot-navy)'
                                                },
                                                children: "Command Payload Configuration"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 1030,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "badge bg-white text-secondary border",
                                                style: {
                                                    fontSize: 11
                                                },
                                                children: "C = Continuous (No Size)  |  P = Pulse (Enter Size)"
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 1033,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                        lineNumber: 1029,
                                        columnNumber: 15
                                    }, this),
                                    (()=>{
                                        const allBlocks = normalizeCommandProfiles(fieldForm.commandOptions?.commandProfiles);
                                        const block = allBlocks[0];
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "border rounded-3 p-2 bg-white",
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "table-responsive",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                                                    className: "table table-sm align-middle mb-0",
                                                    style: {
                                                        fontSize: 12
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                className: "text-secondary",
                                                                style: {
                                                                    fontSize: 11
                                                                },
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                        style: {
                                                                            width: '13%'
                                                                        },
                                                                        children: "Command"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                        lineNumber: 1050,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                        style: {
                                                                            width: '27%'
                                                                        },
                                                                        children: "Send Command"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                        lineNumber: 1051,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                        style: {
                                                                            width: '22%'
                                                                        },
                                                                        children: "C / P"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                        lineNumber: 1052,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                        style: {
                                                                            width: '26%'
                                                                        },
                                                                        children: "Value / Pulse Size"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                        lineNumber: 1053,
                                                                        columnNumber: 29
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                                                        style: {
                                                                            width: '12%'
                                                                        },
                                                                        className: "text-end",
                                                                        children: "Action"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                        lineNumber: 1054,
                                                                        columnNumber: 29
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                lineNumber: 1049,
                                                                columnNumber: 27
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                            lineNumber: 1048,
                                                            columnNumber: 25
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                                                            children: block.rows.map((row)=>{
                                                                const rowKey = `${block.id}:${row.command}`;
                                                                const isRowEditing = editingCommandRows[rowKey] ?? (!row.commandText && !row.value);
                                                                const isPulse = row.mode === 'P';
                                                                const updateRow = (patch)=>{
                                                                    const nextBlocks = allBlocks.map((b, idx)=>idx === 0 ? {
                                                                            ...b,
                                                                            rows: b.rows.map((r)=>r.command === row.command ? {
                                                                                    ...r,
                                                                                    ...patch
                                                                                } : r)
                                                                        } : b);
                                                                    setFieldForm({
                                                                        ...fieldForm,
                                                                        commandOptions: {
                                                                            ...fieldForm.commandOptions,
                                                                            commandProfiles: nextBlocks
                                                                        }
                                                                    });
                                                                };
                                                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "badge bg-light text-dark border fw-semibold",
                                                                                style: {
                                                                                    fontSize: 11,
                                                                                    minWidth: 62
                                                                                },
                                                                                children: row.command
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                lineNumber: 1083,
                                                                                columnNumber: 35
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                            lineNumber: 1082,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            children: isRowEditing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "form-control form-control-sm",
                                                                                placeholder: `Command for ${row.command}`,
                                                                                value: row.commandText,
                                                                                onChange: (e)=>updateRow({
                                                                                        commandText: e.target.value
                                                                                    })
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                lineNumber: 1089,
                                                                                columnNumber: 37
                                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                                                className: "text-dark",
                                                                                style: {
                                                                                    fontSize: 11.5
                                                                                },
                                                                                children: row.commandText || '—'
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                lineNumber: 1097,
                                                                                columnNumber: 37
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                            lineNumber: 1087,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            children: isRowEditing ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                                                                className: "form-select form-select-sm",
                                                                                value: row.mode,
                                                                                onChange: (e)=>{
                                                                                    const nextMode = e.target.value;
                                                                                    updateRow({
                                                                                        mode: nextMode,
                                                                                        value: nextMode === 'C' ? '' : row.value
                                                                                    });
                                                                                },
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                        value: "C",
                                                                                        children: "C — Continuous"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                        lineNumber: 1115,
                                                                                        columnNumber: 39
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                                                        value: "P",
                                                                                        children: "P — Pulse"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                        lineNumber: 1116,
                                                                                        columnNumber: 39
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                lineNumber: 1104,
                                                                                columnNumber: 37
                                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "badge bg-light text-secondary border",
                                                                                style: {
                                                                                    fontSize: 11
                                                                                },
                                                                                children: isPulse ? 'P — Pulse' : 'C — Continuous'
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                lineNumber: 1119,
                                                                                columnNumber: 37
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                            lineNumber: 1102,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            children: isRowEditing ? isPulse ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "input-group input-group-sm",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                        type: "number",
                                                                                        min: 1,
                                                                                        className: "form-control form-control-sm",
                                                                                        placeholder: "Pulse size",
                                                                                        value: row.value,
                                                                                        onChange: (e)=>updateRow({
                                                                                                value: e.target.value
                                                                                            })
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                        lineNumber: 1128,
                                                                                        columnNumber: 41
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "input-group-text bg-light text-secondary",
                                                                                        style: {
                                                                                            fontSize: 11
                                                                                        },
                                                                                        children: "ms"
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                        lineNumber: 1136,
                                                                                        columnNumber: 41
                                                                                    }, this)
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                lineNumber: 1127,
                                                                                columnNumber: 39
                                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                                type: "text",
                                                                                className: "form-control form-control-sm bg-light text-muted",
                                                                                value: "",
                                                                                placeholder: "N/A (Continuous)",
                                                                                disabled: true,
                                                                                readOnly: true
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                lineNumber: 1141,
                                                                                columnNumber: 39
                                                                            }, this) : isPulse ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                                                                className: "text-dark",
                                                                                style: {
                                                                                    fontSize: 11.5
                                                                                },
                                                                                children: row.value ? `${row.value} ms` : '—'
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                lineNumber: 1151,
                                                                                columnNumber: 37
                                                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                className: "text-muted",
                                                                                style: {
                                                                                    fontSize: 11.5
                                                                                },
                                                                                children: "Continuous (N/A)"
                                                                            }, void 0, false, {
                                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                lineNumber: 1155,
                                                                                columnNumber: 37
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                            lineNumber: 1124,
                                                                            columnNumber: 33
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                                                            className: "text-end",
                                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                                type: "button",
                                                                                className: `btn btn-sm py-0 px-2 ${isRowEditing ? 'btn-sochiot-primary' : 'btn-sochiot-outline'}`,
                                                                                style: {
                                                                                    fontSize: 11
                                                                                },
                                                                                onClick: ()=>setEditingCommandRows((prev)=>({
                                                                                            ...prev,
                                                                                            [rowKey]: !isRowEditing
                                                                                        })),
                                                                                title: isRowEditing ? 'Set command' : 'Edit command',
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("i", {
                                                                                        className: `bi ${isRowEditing ? 'bi-check2' : 'bi-pencil'} me-1`
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                        lineNumber: 1173,
                                                                                        columnNumber: 37
                                                                                    }, this),
                                                                                    isRowEditing ? 'Set' : 'Edit'
                                                                                ]
                                                                            }, void 0, true, {
                                                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                                lineNumber: 1161,
                                                                                columnNumber: 35
                                                                            }, this)
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                            lineNumber: 1160,
                                                                            columnNumber: 33
                                                                        }, this)
                                                                    ]
                                                                }, row.command, true, {
                                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                                    lineNumber: 1081,
                                                                    columnNumber: 31
                                                                }, this);
                                                            })
                                                        }, void 0, false, {
                                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                            lineNumber: 1057,
                                                            columnNumber: 25
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                    lineNumber: 1047,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                                lineNumber: 1046,
                                                columnNumber: 21
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                            lineNumber: 1045,
                                            columnNumber: 19
                                        }, this);
                                    })()
                                ]
                            }, void 0, true, {
                                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                                lineNumber: 977,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                        lineNumber: 953,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/frontend/app/templates/[id]/page.tsx",
                lineNumber: 648,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/frontend/app/templates/[id]/page.tsx",
        lineNumber: 359,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_82516a84._.js.map