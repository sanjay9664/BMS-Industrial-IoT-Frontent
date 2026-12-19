export enum ClusterTemplate {
  CLUSTER_VER_2_0 = 'CLUSTER_Ver_2.0',
  CLUSTER_V1_0 = 'CLUSTER_V1.0',
}

export interface ClusterTemplateEnumValue {
  name: string;
  displayName: string;
}

export interface ClusterNetworkFieldVO {
  id: number;
  fieldName: string;
  displayName: string;
  version: number | null;
  fieldType: ClusterTemplateEnumValue;
  dataType: ClusterTemplateEnumValue;
  lastUpdatedInMillis: number;
  supportedValues: string[];
}

export interface ClusterTemplateDefinition {
  id: number;
  name: ClusterTemplate;
  gatewayType: ClusterTemplateEnumValue;
  version: number;
  lastUpdatedInMillis: number;
  networkFieldVOS: ClusterNetworkFieldVO[];
  imported: boolean;
  inUse: boolean;
}

export const CLUSTER_TEMPLATES: Record<ClusterTemplate, ClusterTemplateDefinition> = {
  [ClusterTemplate.CLUSTER_VER_2_0]: {
    id: 6,
    name: ClusterTemplate.CLUSTER_VER_2_0,
    gatewayType: {
      name: 'CLUSTER',
      displayName: 'cluster',
    },
    version: 3,
    lastUpdatedInMillis: 1740804116901,
    networkFieldVOS: [
      {
        id: 118,
        fieldName: 'APN_write',
        displayName: 'APN_write',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'TEXT_SHORT', displayName: 'Text Short' },
        lastUpdatedInMillis: 1740804116890,
        supportedValues: [''],
      },
      {
        id: 119,
        fieldName: 'dummy_write_1',
        displayName: 'IO_Poll_Interval',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'TEXT_SHORT', displayName: 'Text Short' },
        lastUpdatedInMillis: 1740804116891,
        supportedValues: [''],
      },
      {
        id: 120,
        fieldName: 'dummy_write_2',
        displayName: 'Valid Register Address',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'TEXT_SHORT', displayName: 'Text Short' },
        lastUpdatedInMillis: 1740804116892,
        supportedValues: [''],
      },
      {
        id: 121,
        fieldName: 'dummy_write_3',
        displayName: 'dummy_write_3',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'TEXT_SHORT', displayName: 'Text Short' },
        lastUpdatedInMillis: 1740804116895,
        supportedValues: [''],
      },
      {
        id: 122,
        fieldName: 'modbus_timeout',
        displayName: 'modbus_timeout',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'INTEGER', displayName: 'Integer' },
        lastUpdatedInMillis: 1740804116896,
        supportedValues: [''],
      },
      {
        id: 123,
        fieldName: 'dummy_write_4',
        displayName: 'dummy_write_4',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'TEXT_SHORT', displayName: 'Text Short' },
        lastUpdatedInMillis: 1740804116897,
        supportedValues: [],
      },
      {
        id: 124,
        fieldName: 'dummy_write_5',
        displayName: 'dummy_write_5',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'TEXT_SHORT', displayName: 'Text Short' },
        lastUpdatedInMillis: 1740804116899,
        supportedValues: [],
      },
      {
        id: 110,
        fieldName: 'Baud Rate',
        displayName: 'baudrate',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'INTEGER', displayName: 'Integer' },
        lastUpdatedInMillis: 1740804116815,
        supportedValues: ['300', '1200', '2400', '4800', '9600', '19200', '38400', '57600', '74880', '115200'],
      },
      {
        id: 111,
        fieldName: 'Devices',
        displayName: 'devices',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'TEXT_LONG', displayName: 'Text Long' },
        lastUpdatedInMillis: 1740804116817,
        supportedValues: [''],
      },
      {
        id: 112,
        fieldName: 'Name',
        displayName: 'name',
        version: null,
        fieldType: { name: 'READ', displayName: 'Read' },
        dataType: { name: 'TEXT_LONG', displayName: 'Text Long' },
        lastUpdatedInMillis: 1740804116820,
        supportedValues: [''],
      },
      {
        id: 113,
        fieldName: 'rule engine',
        displayName: 'rule_engine',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'INTEGER', displayName: 'Integer' },
        lastUpdatedInMillis: 1740804116884,
        supportedValues: [''],
      },
      {
        id: 114,
        fieldName: 'IO',
        displayName: 'IO',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'INTEGER', displayName: 'Integer' },
        lastUpdatedInMillis: 1740804116886,
        supportedValues: [''],
      },
      {
        id: 115,
        fieldName: 'network_read',
        displayName: 'network_read',
        version: null,
        fieldType: { name: 'READ', displayName: 'Read' },
        dataType: { name: 'TEXT_LONG', displayName: 'Text Long' },
        lastUpdatedInMillis: 1740804116886,
        supportedValues: [''],
      },
      {
        id: 116,
        fieldName: 'network_type_write',
        displayName: 'network_type_write',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'SINGLE_SELECT_LIST', displayName: 'Single Select List' },
        lastUpdatedInMillis: 1740804116888,
        supportedValues: ['ETHERNET', 'GSM', 'WIFI'],
      },
      {
        id: 117,
        fieldName: 'wifi_write',
        displayName: 'wifi_write',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'TEXT_LONG', displayName: 'Text Long' },
        lastUpdatedInMillis: 1740804116889,
        supportedValues: [''],
      },
    ],
    imported: false,
    inUse: true,
  },
  [ClusterTemplate.CLUSTER_V1_0]: {
    id: 5,
    name: ClusterTemplate.CLUSTER_V1_0,
    gatewayType: {
      name: 'CLUSTER',
      displayName: 'cluster',
    },
    version: 3,
    lastUpdatedInMillis: 1739968760980,
    networkFieldVOS: [
      {
        id: 58,
        fieldName: 'Baud Rate',
        displayName: 'baudrate',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'INTEGER', displayName: 'Integer' },
        lastUpdatedInMillis: 1739968760971,
        supportedValues: ['300', '1200', '2400', '4800', '9600', '19200', '38400', '57600', '74880', '115200'],
      },
      {
        id: 59,
        fieldName: 'Devices',
        displayName: 'devices',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'TEXT_LONG', displayName: 'Text Long' },
        lastUpdatedInMillis: 1739968760972,
        supportedValues: [''],
      },
      {
        id: 60,
        fieldName: 'Name',
        displayName: 'name',
        version: null,
        fieldType: { name: 'READ', displayName: 'Read' },
        dataType: { name: 'TEXT_LONG', displayName: 'Text Long' },
        lastUpdatedInMillis: 1739968760972,
        supportedValues: [''],
      },
      {
        id: 61,
        fieldName: 'rule engine',
        displayName: 'rule_engine',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'INTEGER', displayName: 'Integer' },
        lastUpdatedInMillis: 1739968760973,
        supportedValues: [''],
      },
      {
        id: 62,
        fieldName: 'IO',
        displayName: 'IO',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'INTEGER', displayName: 'Integer' },
        lastUpdatedInMillis: 1739968760974,
        supportedValues: [''],
      },
      {
        id: 63,
        fieldName: 'network_read',
        displayName: 'network_read',
        version: null,
        fieldType: { name: 'READ', displayName: 'Read' },
        dataType: { name: 'TEXT_LONG', displayName: 'Text Long' },
        lastUpdatedInMillis: 1739968760974,
        supportedValues: [''],
      },
      {
        id: 64,
        fieldName: 'network_type_write',
        displayName: 'network_type_write',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'SINGLE_SELECT_LIST', displayName: 'Single Select List' },
        lastUpdatedInMillis: 1739968760975,
        supportedValues: ['ETHERNET', 'GSM', 'WIFI'],
      },
      {
        id: 65,
        fieldName: 'wifi_write',
        displayName: 'wifi_write',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'TEXT_LONG', displayName: 'Text Long' },
        lastUpdatedInMillis: 1739968760975,
        supportedValues: [''],
      },
      {
        id: 66,
        fieldName: 'APN_write',
        displayName: 'APN_write',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'TEXT_SHORT', displayName: 'Text Short' },
        lastUpdatedInMillis: 1739968760976,
        supportedValues: [''],
      },
      {
        id: 67,
        fieldName: 'dummy_write_1',
        displayName: 'dummy_write_1',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'TEXT_SHORT', displayName: 'Text Short' },
        lastUpdatedInMillis: 1739968760977,
        supportedValues: [''],
      },
      {
        id: 68,
        fieldName: 'dummy_write_2',
        displayName: 'dummy_write_2',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'TEXT_SHORT', displayName: 'Text Short' },
        lastUpdatedInMillis: 1739968760978,
        supportedValues: [''],
      },
      {
        id: 69,
        fieldName: 'dummy_write_3',
        displayName: 'dummy_write_3',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'TEXT_SHORT', displayName: 'Text Short' },
        lastUpdatedInMillis: 1739968760978,
        supportedValues: [''],
      },
      {
        id: 70,
        fieldName: 'modbus_timeout',
        displayName: 'modbus_timeout',
        version: null,
        fieldType: { name: 'WRITE', displayName: 'Write' },
        dataType: { name: 'INTEGER', displayName: 'Integer' },
        lastUpdatedInMillis: 1739968760979,
        supportedValues: [''],
      },
    ],
    imported: false,
    inUse: true,
  },
};

export const CLUSTER_TEMPLATE_OPTIONS = Object.values(ClusterTemplate);
