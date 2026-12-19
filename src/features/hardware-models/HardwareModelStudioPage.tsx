import React, { useEffect, useMemo, useState } from 'react';
import { LinuxGatewayStudio } from '@/features/hardware-models/LinuxGatewayStudio';
import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  BUS_FUNCTIONS,
  buildHwPinMapPayload,
  DEFAULT_LINUX_GATEWAY_CONFIG,
  DIRECTION_MODES,
  I2cExpanderConfig,
  LinuxGatewayConfig,
  MCU_DEFINITIONS,
  MCU_FAMILIES,
  McuFamily,
  PIN_DATA_TYPES,
  PinMappingRow,
  validateHardwarePinMap,
} from '@sochiot/shared';
import { apiFetch } from '@/lib/api';
import { downloadXlsxWorkbook, parseSpreadsheetFileToCsv } from '@/lib/spreadsheet';
import { useUiStore } from '@/stores/uiStore';
import {
  ConfirmationModal,
  ErrorState,
  JsonViewer,
  LoadingSkeleton,
  PageHeader,
  StatusBadge,
} from '@/components/common/Primitives';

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
  'MAIN_UART_TX',
];

interface DirectIoChannelSettings {
  debounceMs?: number;
  invertLogic?: boolean;
  pulseMode?: boolean;
  signalType?: '4_20MA' | '0_10V' | '0_3_3V';
  attenuationDb?: '0' | '2.5' | '6' | '11';
  slope?: number;
  offset?: number;
}

interface UartChannelSettings {
  port: 'UART0' | 'UART1' | 'UART2';
  alias: string;
  rxGpio: number | '';
  txGpio: number | '';
  deReGpio: number | '';
  deRePolarity: 'HIGH' | 'LOW';
  turnaroundDelayUs: number;
  role: 'DEBUG_CONSOLE' | 'LTE_MODEM' | 'MODBUS_RTU_MASTER' | 'MODBUS_RTU_SLAVE' | 'BACNET_MSTP';
}

const DEFAULT_DIRECT_IO_SETTINGS: Record<string, DirectIoChannelSettings> = {
  DI_1: { debounceMs: 50, invertLogic: false },
  DI_2: { debounceMs: 50, invertLogic: false },
  DO_1: { pulseMode: false },
  DO_2: { pulseMode: false },
  AI_1: { signalType: '4_20MA', attenuationDb: '11', slope: 1, offset: 0 },
  AI_2: { signalType: '0_10V', attenuationDb: '11', slope: 1, offset: 0 },
};

const DEFAULT_UART_CHANNELS: UartChannelSettings[] = [
  { port: 'UART0', alias: 'MAIN_UART', rxGpio: 3, txGpio: 1, deReGpio: '', deRePolarity: 'HIGH', turnaroundDelayUs: 0, role: 'DEBUG_CONSOLE' },
  { port: 'UART1', alias: 'LTE_MODEM', rxGpio: 16, txGpio: 17, deReGpio: '', deRePolarity: 'HIGH', turnaroundDelayUs: 0, role: 'LTE_MODEM' },
  { port: 'UART2', alias: 'RS485_1', rxGpio: 26, txGpio: 27, deReGpio: 4, deRePolarity: 'HIGH', turnaroundDelayUs: 100, role: 'MODBUS_RTU_MASTER' },
];

export default function HardwareModelStudioPage() {
  const { id = '' } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const addToast = useUiStore((s) => s.addToast);

  const [name, setName] = useState('');
  const [mcuFamily, setMcuFamily] = useState<McuFamily>('ESP32-WROOM-32');
  const [pcbRevision, setPcbRevision] = useState('');
  const [description, setDescription] = useState('');
  const [i2cFreqHz, setI2cFreqHz] = useState(100000);
  const [pins, setPins] = useState<PinMappingRow[]>([]);
  const [expanders, setExpanders] = useState<I2cExpanderConfig[]>([]);
  const [gatewayConfig, setGatewayConfig] = useState<LinuxGatewayConfig>(DEFAULT_LINUX_GATEWAY_CONFIG);
  const [directIoSettings, setDirectIoSettings] = useState<Record<string, DirectIoChannelSettings>>(DEFAULT_DIRECT_IO_SETTINGS);
  const [hwdtIntervalMs, setHwdtIntervalMs] = useState(1000);
  const [uartChannels, setUartChannels] = useState<UartChannelSettings[]>(DEFAULT_UART_CHANNELS);
  const [linuxTab, setLinuxTab] = useState<'INTERFACES' | 'EDGE' | 'CLOUD_SECURITY'>('INTERFACES');
  const [activeSubTab, setActiveSubTab] = useState<
    'MATRIX' | 'GPIO' | 'I2C' | 'PCF' | 'ADS' | 'RS485' | 'SPI'
  >('MATRIX');
  const [showJsonModal, setShowJsonModal] = useState(false);
  const [showSaveConfirm, setShowSaveConfirm] = useState(false);
  const [showCsvModal, setShowCsvModal] = useState(false);
  const [csvInput, setCsvInput] = useState('');
  const [showCloneModal, setShowCloneModal] = useState(false);
  const [cloneForm, setCloneForm] = useState({ name: '', modelCode: '' });

  const { data: model, isLoading, error, refetch } = useQuery<any>({
    queryKey: ['hardware-model', id],
    queryFn: () => apiFetch<any>(`/hardware-models/${id}`),
  });

  useEffect(() => {
    if (model) {
      setName(model.name);
      setMcuFamily((model.mcuFamily as McuFamily) || 'ESP32-WROOM-32');
      setPcbRevision(model.pcbRevision);
      setDescription(model.description || '');
      setI2cFreqHz(model.i2cFreqHz || 100000);
      setPins(
        (model.pinMappings || []).map((p: any) => ({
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
          notes: p.notes || '',
        }))
      );
      const storedGw = model.gatewayConfigJson || {};
      setGatewayConfig({
        ...DEFAULT_LINUX_GATEWAY_CONFIG,
        ...storedGw,
      });
      if (storedGw.directIoSettings) {
        setDirectIoSettings({ ...DEFAULT_DIRECT_IO_SETTINGS, ...storedGw.directIoSettings });
      }
      if (typeof storedGw.hwdtIntervalMs === 'number') {
        setHwdtIntervalMs(storedGw.hwdtIntervalMs);
      }
      if (Array.isArray(storedGw.uartChannels) && storedGw.uartChannels.length > 0) {
        setUartChannels(storedGw.uartChannels);
      } else {
        const rsRx = (model.pinMappings || []).find((p: any) => p.logicalTag === 'MODBUS_RS485_RX')?.gpioNum ?? 26;
        const rsTx = (model.pinMappings || []).find((p: any) => p.logicalTag === 'MODBUS_RS485_TX')?.gpioNum ?? 27;
        const rsDe = (model.pinMappings || []).find((p: any) => p.logicalTag === 'MODBUS_DE_RE')?.gpioNum ?? 4;
        setUartChannels(
          DEFAULT_UART_CHANNELS.map((ch) =>
            ch.port === 'UART2' ? { ...ch, rxGpio: rsRx, txGpio: rsTx, deReGpio: rsDe } : ch,
          ),
        );
      }
      setExpanders(
        (model.i2cExpanders || []).map((e: any) => ({
          id: e.id,
          chipAlias: e.chipAlias,
          chipType: e.chipType,
          i2cBus: e.i2cBus,
          i2cHexAddr: e.i2cHexAddr,
          intGpio: e.intGpio,
          pgaGain: e.pgaGain,
          dataRateSps: e.dataRateSps,
          channelMap: e.channelMapJson || {},
        }))
      );
    }
  }, [model]);

  const mcuDef = MCU_DEFINITIONS[mcuFamily];
  const hasPinMatrix = mcuDef?.hasPinMatrix !== false;

  const validation = useMemo(() => {
    if (!model || !hasPinMatrix) return { valid: true, errors: [], warnings: [] };
    return validateHardwarePinMap(mcuFamily, pins, expanders);
  }, [model, mcuFamily, hasPinMatrix, pins, expanders]);

  const firmwarePayload = useMemo(() => {
    if (!model) return null;
    if (!hasPinMatrix) {
      return {
        msgType: 'gateway_profile',
        hardwareModelCode: model.modelCode,
        configVersion: model.pinMapVersion,
        platform: mcuFamily,
        specs: mcuDef?.specs || null,
        gatewayConfig,
      };
    }
    const base = buildHwPinMapPayload({
      modelCode: model.modelCode,
      pinMapVersion: model.pinMapVersion,
      mcuFamily,
      pins,
      expanders,
      i2cFreqHz,
    });
    return {
      ...base,
      directGpio: {
        ...base.directGpio,
        di: base.directGpio.di.map((item) => ({
          ...item,
          debounceMs: directIoSettings[item.tag]?.debounceMs ?? item.debounceMs,
          invertLogic: Boolean(directIoSettings[item.tag]?.invertLogic),
        })),
        do: base.directGpio.do.map((item) => ({
          ...item,
          pulseMode: Boolean(directIoSettings[item.tag]?.pulseMode),
        })),
        ai: base.directGpio.ai.map((item) => {
          const cfg = directIoSettings[item.tag];
          return {
            ...item,
            type: cfg?.signalType || item.type,
            attenuationDb: cfg?.attenuationDb || '11',
            slope: cfg?.slope ?? 1,
            offset: cfg?.offset ?? 0,
          };
        }),
        system: {
          ...base.directGpio.system,
          hwdtIntervalMs,
        },
      },
      rs485: uartChannels
        .filter((u) => u.rxGpio !== '' && u.txGpio !== '')
        .map((u) => ({
          port: u.port,
          alias: u.alias,
          rx: Number(u.rxGpio),
          tx: Number(u.txGpio),
          deRe: u.deReGpio === '' ? null : Number(u.deReGpio),
          deRePolarity: u.deRePolarity,
          turnaroundDelayUs: u.turnaroundDelayUs,
          role: u.role,
        })),
    };
  }, [model, hasPinMatrix, mcuDef, mcuFamily, gatewayConfig, pins, expanders, i2cFreqHz, directIoSettings, hwdtIntervalMs, uartChannels]);

  const handleMcuFamilyChange = (nextFamily: McuFamily) => {
    setMcuFamily(nextFamily);
    const nextDef = MCU_DEFINITIONS[nextFamily];
    if (!nextDef || nextDef.hasPinMatrix === false) return;
    if (nextDef.defaultPins && nextDef.defaultPins.length > 0 && pins.length === 0) {
      setPins(nextDef.defaultPins);
      return;
    }
    const nextPins: PinMappingRow[] = nextDef.pins.map((desc) => {
      const existing = pins.find((p) =>
        desc.gpioNum !== null ? p.gpioNum === desc.gpioNum : p.pinNumber === desc.pinNumber,
      );
      if (existing) {
        return {
          ...existing,
          pinNumber: desc.pinNumber,
          gpioName: desc.gpioName,
          gpioNum: desc.gpioNum,
          directionMode: desc.inputOnly ? 'INPUT_ONLY' : existing.directionMode,
        };
      }
      return {
        pinNumber: desc.pinNumber,
        gpioName: desc.gpioName,
        gpioNum: desc.gpioNum,
        directionMode: desc.inputOnly ? 'INPUT_ONLY' : 'PASSIVE',
        busFunction: 'NOT USE',
        dataType: 'PASSIVE',
        logicalTag: '',
        circuitUse: '',
        activeLogic: 'ACTIVE_HIGH',
        defaultState: 'FLOAT',
        notes: '',
      };
    });
    setPins(nextPins);
  };

  const saveMutation = useMutation({
    mutationFn: (resyncLinkedClusters: boolean) =>
      apiFetch(`/hardware-models/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          name,
          mcuFamily,
          pcbRevision,
          description,
          i2cFreqHz,
          ...(hasPinMatrix
            ? {
                pins,
                expanders,
                gatewayConfig: { ...gatewayConfig, directIoSettings, hwdtIntervalMs, uartChannels },
              }
            : { pins: [], expanders: [], gatewayConfig }),
          resyncLinkedClusters,
        }),
      }),
    onSuccess: (res: any) => {
      queryClient.invalidateQueries({ queryKey: ['hardware-model', id] });
      queryClient.invalidateQueries({ queryKey: ['hardware-models'] });
      setShowSaveConfirm(false);
      addToast({
        type: 'success',
        title: `Saved Pin Map v${res.model.pinMapVersion}`,
        message: res.markedClusters
          ? `Marked ${res.markedClusters} linked cluster(s) for resync.`
          : 'Hardware model updated.',
      });
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Save Failed', message: err.message }),
  });

  const importCsvMutation = useMutation({
    mutationFn: () =>
      apiFetch('/hardware-models/import-csv', {
        method: 'POST',
        body: JSON.stringify({ csvText: csvInput }),
      }),
    onSuccess: (res: any) => {
      if (Array.isArray(res.pins) && res.pins.length > 0) {
        setPins(res.pins);
        setShowCsvModal(false);
        addToast({ type: 'success', title: `Imported ${res.pins.length} pins into Matrix` });
      }
    },
    onError: (err: any) => addToast({ type: 'error', title: 'CSV Import Failed', message: err.message }),
  });

  const updatePin = (pinNumber: number, patch: Partial<PinMappingRow>) => {
    setPins((prev) =>
      prev.map((p) => (p.pinNumber === pinNumber ? { ...p, ...patch } : p))
    );
  };

  // Two-way sync helper: assign a logical role (e.g. I2C_SDA) to a specific GPIO
  const assignRoleToGpio = (
    role: string,
    targetGpio: number,
    defaults: { directionMode: string; busFunction: string; dataType: string; circuitUse: string }
  ) => {
    setPins((prev) =>
      prev.map((p) => {
        if (p.logicalTag === role && p.gpioNum !== targetGpio) {
          return { ...p, logicalTag: '', busFunction: 'NOT USE', directionMode: 'PASSIVE', dataType: 'PASSIVE' };
        }
        if (p.gpioNum === targetGpio) {
          return { ...p, logicalTag: role, ...defaults };
        }
        return p;
      })
    );
  };

  const cloneMutation = useMutation({
    mutationFn: () =>
      apiFetch(`/hardware-models/${id}/clone`, {
        method: 'POST',
        body: JSON.stringify(cloneForm),
      }),
    onSuccess: (cloned: any) => {
      setShowCloneModal(false);
      queryClient.invalidateQueries({ queryKey: ['hardware-models'] });
      addToast({ type: 'success', title: 'Hardware Model Cloned' });
      if (cloned?.id) navigate(`/hardware-models/${cloned.id}`);
    },
    onError: (err: any) => addToast({ type: 'error', title: 'Clone Failed', message: err.message }),
  });

  const handleExportExcel = () => {
    const headers = ['PIN', 'GPIO', 'INPUT/OUTPUT', 'FUNCTION', 'DATA TYPE', 'USE IN CIRCUIT', 'LOGICAL_TAG', 'ACTIVE_LOGIC', 'DEFAULT_STATE'];
    const rows = pins.map((p) => [
      p.pinNumber,
      p.gpioName,
      p.directionMode,
      p.busFunction,
      p.dataType,
      p.circuitUse,
      p.logicalTag,
      p.activeLogic,
      p.defaultState,
    ]);
    downloadXlsxWorkbook(`${model?.modelCode || 'pinmap'}-v${model?.pinMapVersion || 1}.xlsx`, headers, rows, 'PinMap');
  };

  const handleExportCsv = () => {
    const header = 'PIN,GPIO,INPUT/OUTPUT,FUNCTION,DATA TYPE,USE IN CIRCUIT,LOGICAL_TAG,ACTIVE_LOGIC,DEFAULT_STATE';
    const lines = pins.map((p) =>
      [
        p.pinNumber,
        p.gpioName,
        p.directionMode,
        p.busFunction,
        p.dataType,
        `"${p.circuitUse}"`,
        p.logicalTag,
        p.activeLogic,
        p.defaultState,
      ].join(',')
    );
    const blob = new Blob([[header, ...lines].join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${model?.modelCode || 'pinmap'}-v${model?.pinMapVersion || 1}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (isLoading) return <LoadingSkeleton rows={8} />;
  if (error) return <ErrorState message={(error as Error).message} onRetry={() => refetch()} />;
  if (!model) return null;

  const findGpioByRole = (role: string) => pins.find((p) => p.logicalTag === role)?.gpioNum ?? '';
  const payloadBytes = firmwarePayload ? JSON.stringify(firmwarePayload).length : 0;

  return (
    <div>
      <PageHeader
        title={model.name}
        subtitle={`Model Code: ${model.modelCode} · MCU: ${mcuFamily} · Used by ${model._count?.clusters ?? 0} Cluster(s)`}
        breadcrumbs={[
          { label: 'Hardware Models', href: '/hardware-models' },
          { label: model.modelCode },
        ]}
        actions={
          <>
            <StatusBadge
              status="INFO"
              label={hasPinMatrix ? `pinmap_v${model.pinMapVersion}` : `config_v${model.pinMapVersion}`}
            />
            <button
              type="button"
              className="btn btn-sm btn-sochiot-outline"
              onClick={() => {
                setCloneForm({
                  name: `${name || model.name} Copy`,
                  modelCode: `${model.modelCode}_CLONE`,
                });
                setShowCloneModal(true);
              }}
            >
              <i className="bi bi-copy me-1" />
              Clone Model
            </button>
            {hasPinMatrix && (
              <>
                <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setShowCsvModal(true)}>
                  <i className="bi bi-upload me-1" />
                  Import Excel / CSV
                </button>
                <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={handleExportExcel}>
                  <i className="bi bi-file-earmark-excel me-1" />
                  Export Excel
                </button>
                <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={handleExportCsv}>
                  <i className="bi bi-download me-1" />
                  Export CSV
                </button>
              </>
            )}
            <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setShowJsonModal(true)}>
              <i className="bi bi-braces me-1" />
              {hasPinMatrix ? 'Preview hw_pinmap JSON' : 'Preview Gateway JSON'}
            </button>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary"
              disabled={!validation.valid || saveMutation.isPending}
              onClick={() => setShowSaveConfirm(true)}
            >
              <i className="bi bi-check2-circle me-1" />
              {hasPinMatrix ? 'Save & Resync Clusters' : 'Save Gateway Profile & Resync'}
            </button>
          </>
        }
      />

      {/* 10A Header Metadata */}
      <div className="sochiot-card mb-3">
        <div className="row g-3">
          <div className="col-12 col-md-4">
            <label className="form-label fw-medium">Hardware Model Name</label>
            <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="col-6 col-md-2">
            <label className="form-label fw-medium">Model Code</label>
            <input className="form-control font-monospace bg-light" value={model.modelCode} readOnly />
          </div>
          <div className="col-6 col-md-3">
            <label className="form-label fw-medium">MCU / SoC Family</label>
            <select
              className="form-select"
              value={mcuFamily}
              onChange={(e) => handleMcuFamilyChange(e.target.value as McuFamily)}
            >
              {MCU_FAMILIES.map((fam) => {
                const def = MCU_DEFINITIONS[fam];
                const unsupported = def?.supported === false;
                return (
                  <option
                    key={fam}
                    value={fam}
                    disabled={unsupported}
                    className={unsupported ? 'text-muted' : undefined}
                  >
                    {def?.displayName || fam}
                    {unsupported ? ' (Unsupported)' : ''}
                  </option>
                );
              })}
            </select>
          </div>
          <div className="col-12 col-md-3">
            <label className="form-label fw-medium">PCB Revision</label>
            <input className="form-control" value={pcbRevision} onChange={(e) => setPcbRevision(e.target.value)} />
          </div>
          <div className="col-12">
            <label className="form-label fw-medium">Engineering Notes</label>
            <input
              className="form-control"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Hardware Architecture & Specifications (when defined for SoC/Gateway, e.g. Linux Gateway) */}
      {(() => {
        const mcuDef = MCU_DEFINITIONS[model.mcuFamily as McuFamily];
        if (!mcuDef?.specs) return null;
        const specs = mcuDef.specs;
        return (
          <div className="sochiot-card mb-3">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <div>
                <h6 className="section-heading mb-0">
                  <i className="bi bi-hdd-rack me-2 text-primary" />
                  {mcuDef.displayName} — Architecture &amp; Interfaces
                </h6>
                <div className="text-label-xs mt-1">
                  Embedded Linux / Industrial IoT Gateway Hardware Profile
                </div>
              </div>
              {specs.referenceUrl && (
                <a
                  href={specs.referenceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-sochiot-outline"
                >
                  <i className="bi bi-box-arrow-up-right me-1" />
                  Datasheet / Reference
                </a>
              )}
            </div>
            <div className="row g-3" style={{ fontSize: 12.5 }}>
              <div className="col-md-4">
                <div className="text-label-xs text-uppercase mb-1">SoC / Processor</div>
                <div className="fw-semibold">{specs.soc}</div>
              </div>
              <div className="col-md-4">
                <div className="text-label-xs text-uppercase mb-1">Operating System</div>
                <div className="fw-semibold">{specs.os}</div>
              </div>
              <div className="col-md-4">
                <div className="text-label-xs text-uppercase mb-1">Memory &amp; Storage</div>
                <div className="fw-semibold">{specs.memory} · {specs.storage}</div>
              </div>
              <div className="col-md-4">
                <div className="text-label-xs text-uppercase mb-1">Power &amp; Enclosure</div>
                <div className="fw-semibold">{specs.powerInput}</div>
              </div>
              <div className="col-md-4">
                <div className="text-label-xs text-uppercase mb-1">Connectivity &amp; Ports</div>
                <div className="d-flex flex-wrap gap-1">
                  {specs.connectivity.map((c) => (
                    <span key={c} className="badge bg-light text-dark border" style={{ fontSize: 11 }}>
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div className="col-md-4">
                <div className="text-label-xs text-uppercase mb-1">Supported Protocols</div>
                <div className="d-flex flex-wrap gap-1">
                  {specs.protocols.map((p) => (
                    <span key={p} className="badge bg-primary-subtle text-primary-emphasis border border-primary-subtle" style={{ fontSize: 11 }}>
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Live Validation Guardrails Banner */}
      {(validation.errors.length > 0 || validation.warnings.length > 0) && (
        <div className="mb-3 d-flex flex-column gap-2">
          {validation.errors.map((err, i) => (
            <div key={i} className="alert alert-danger py-2 mb-0" style={{ fontSize: 12.5 }}>
              <i className="bi bi-x-octagon-fill me-2" />
              <strong>[{err.code}]</strong> {err.message}
            </div>
          ))}
          {validation.warnings.map((w, i) => (
            <div key={i} className="alert alert-warning py-2 mb-0" style={{ fontSize: 12.5 }}>
              <i className="bi bi-exclamation-triangle-fill me-2" />
              <strong>Advisory:</strong> {w.message}
            </div>
          ))}
        </div>
      )}

      {!hasPinMatrix && (
        <LinuxGatewayStudio
          linuxTab={linuxTab}
          onTabChange={setLinuxTab}
          gatewayConfig={gatewayConfig}
          onChange={setGatewayConfig}
        />
      )}

      {/* Sub-Tabs Navigation: Master Matrix + 6 Peripheral Bus Sub-Tabs (MCU models only) */}
      {hasPinMatrix && (
      <>
      <div className="sochiot-tabs">
        {[
          { key: 'MATRIX', label: 'Master GPIO Matrix', icon: 'bi-grid-3x3' },
          { key: 'GPIO', label: '1. Direct GPIO (DI/DO/ADC)', icon: 'bi-toggle-on' },
          { key: 'I2C', label: '2. I2C Bus', icon: 'bi-diagram-2' },
          { key: 'PCF', label: '3. PCF8574 / 8575', icon: 'bi-cpu' },
          { key: 'ADS', label: '4. ADS1115 / 1015', icon: 'bi-activity' },
          { key: 'RS485', label: '5. RS485 / UART', icon: 'bi-usb-symbol' },
          { key: 'SPI', label: '6. SPI (Eth / SD)', icon: 'bi-ethernet' },
        ].map((t) => (
          <button
            key={t.key}
            type="button"
            className={`btn btn-link text-decoration-none sochiot-tab-link ${activeSubTab === t.key ? 'active' : ''}`}
            onClick={() => setActiveSubTab(t.key as any)}
          >
            <i className={`bi ${t.icon}`} />
            <span>{t.label}</span>
          </button>
        ))}
      </div>

      {/* 10B: Master GPIO Pin Mapping Matrix */}
      {activeSubTab === 'MATRIX' && (
        <div className="sochiot-card">
          <div className="table-responsive">
            <table className="table sochiot-table">
              <thead>
                <tr>
                  <th>PIN #</th>
                  <th>GPIO / PAD</th>
                  <th>INPUT / OUTPUT</th>
                  <th>FUNCTION / BUS</th>
                  <th>DATA TYPE</th>
                  <th>LOGICAL ROLE</th>
                  <th>USE IN CIRCUIT</th>
                  <th>ACTIVE LOGIC</th>
                  <th>BOOT STATE</th>
                  <th>NOTES</th>
                </tr>
              </thead>
              <tbody>
                {pins.map((p) => (
                  <tr key={p.pinNumber}>
                    <td className="fw-bold">{p.pinNumber}</td>
                    <td><code>{p.gpioName}</code></td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        style={{ minWidth: 135 }}
                        value={p.directionMode}
                        onChange={(e) => updatePin(p.pinNumber, { directionMode: e.target.value })}
                      >
                        {DIRECTION_MODES.map((m) => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        style={{ minWidth: 130 }}
                        value={p.busFunction}
                        onChange={(e) => updatePin(p.pinNumber, { busFunction: e.target.value })}
                      >
                        {BUS_FUNCTIONS.map((f) => (
                          <option key={f} value={f}>{f}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        style={{ minWidth: 105 }}
                        value={p.dataType}
                        onChange={(e) => updatePin(p.pinNumber, { dataType: e.target.value })}
                      >
                        {PIN_DATA_TYPES.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm font-monospace"
                        style={{ minWidth: 155 }}
                        value={p.logicalTag}
                        onChange={(e) => updatePin(p.pinNumber, { logicalTag: e.target.value })}
                      >
                        {LOGICAL_ROLES.map((r) => (
                          <option key={r} value={r}>{r || '— None —'}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <input
                        className="form-control form-control-sm"
                        style={{ minWidth: 190 }}
                        value={p.circuitUse}
                        onChange={(e) => updatePin(p.pinNumber, { circuitUse: e.target.value })}
                      />
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        style={{ minWidth: 115 }}
                        value={p.activeLogic}
                        onChange={(e) => updatePin(p.pinNumber, { activeLogic: e.target.value })}
                      >
                        <option value="ACTIVE_HIGH">Active High</option>
                        <option value="ACTIVE_LOW">Active Low</option>
                        <option value="N/A">N/A</option>
                      </select>
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        style={{ minWidth: 95 }}
                        value={p.defaultState}
                        onChange={(e) => updatePin(p.pinNumber, { defaultState: e.target.value })}
                      >
                        <option value="LOW">LOW</option>
                        <option value="HIGH">HIGH</option>
                        <option value="FLOAT">FLOAT</option>
                        <option value="N/A">N/A</option>
                      </select>
                    </td>
                    <td>
                      <input
                        className="form-control form-control-sm"
                        style={{ minWidth: 120 }}
                        value={p.notes || ''}
                        onChange={(e) => updatePin(p.pinNumber, { notes: e.target.value })}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 10C.1: Direct GPIO */}
      {activeSubTab === 'GPIO' && (
        <div className="sochiot-card">
          <h2 className="section-heading mb-3">Direct On-Board GPIO Channels & System Utility Pins</h2>
          <p className="text-label-xs mb-3">
            Synchronized two-way with Master Matrix. Logical tags (DI_*, DO_*, AI_*) automatically populate the Local Rule Engine.
          </p>
          <div className="row g-3">
            {['DI_1', 'DI_2', 'DO_1', 'DO_2', 'AI_1', 'AI_2', 'HWDT_PULSE', 'LTE_PWR_KEY', 'LTE_RST_KEY', 'STATUS_LED'].map((role) => {
              const currentGpio = findGpioByRole(role);
              return (
                <div key={role} className="col-6 col-md-4 col-lg-3">
                  <label className="form-label fw-semibold font-monospace" style={{ fontSize: 12 }}>{role}</label>
                  <select
                    className="form-select form-select-sm"
                    value={currentGpio}
                    onChange={(e) => {
                      const g = Number(e.target.value);
                      if (!Number.isFinite(g)) return;
                      const isDi = role.startsWith('DI_');
                      const isAi = role.startsWith('AI_');
                      assignRoleToGpio(role, g, {
                        directionMode: isAi ? 'INPUT_ONLY' : isDi ? 'INPUT_PULLUP' : 'OUTPUT',
                        busFunction: isAi ? 'ANALOG INPUT' : '0/1',
                        dataType: isAi ? 'ANALOG' : 'DIGITAL',
                        circuitUse: role,
                      });
                    }}
                  >
                    <option value="">Unassigned</option>
                    {pins
                      .filter((p) => p.gpioNum !== null)
                      .map((p) => (
                        <option key={p.pinNumber} value={p.gpioNum!}>
                          GPIO {p.gpioNum} (Pin {p.pinNumber})
                        </option>
                      ))}
                  </select>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-top">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <div>
                <h6 className="fw-bold mb-0">Electrical Timing, ADC Scaling &amp; Watchdog Parameters</h6>
                <div className="text-label-xs">
                  Configure debounce, invert logic, pulse mode, analog calibration, and HWDT interval for hw_pinmap.
                </div>
              </div>
              <div className="d-flex align-items-center gap-2">
                <label className="text-label-xs text-nowrap mb-0">HWDT Toggle (ms):</label>
                <input
                  type="number"
                  min={100}
                  max={60000}
                  className="form-control form-control-sm"
                  style={{ width: 100 }}
                  value={hwdtIntervalMs}
                  onChange={(e) => setHwdtIntervalMs(Number(e.target.value) || 1000)}
                />
              </div>
            </div>
            <div className="table-responsive">
              <table className="table sochiot-table align-middle mb-0">
                <thead>
                  <tr>
                    <th>Channel</th>
                    <th>Mode / Type</th>
                    <th>Param 1</th>
                    <th>Param 2</th>
                  </tr>
                </thead>
                <tbody>
                  {['DI_1', 'DI_2', 'DO_1', 'DO_2', 'AI_1', 'AI_2'].map((tag) => {
                    const ch = directIoSettings[tag] || {};
                    const patchCh = (patch: Partial<DirectIoChannelSettings>) =>
                      setDirectIoSettings((prev) => ({ ...prev, [tag]: { ...(prev[tag] || {}), ...patch } }));
                    if (tag.startsWith('DI_')) {
                      return (
                        <tr key={tag}>
                          <td className="fw-semibold font-monospace">{tag}</td>
                          <td>Digital Input</td>
                          <td>
                            <div className="d-flex align-items-center gap-2">
                              <span className="text-label-xs text-nowrap">Debounce (ms)</span>
                              <input
                                type="number"
                                min={0}
                                max={5000}
                                className="form-control form-control-sm"
                                style={{ width: 90 }}
                                value={ch.debounceMs ?? 50}
                                onChange={(e) => patchCh({ debounceMs: Number(e.target.value) })}
                              />
                            </div>
                          </td>
                          <td>
                            <div className="form-check form-switch mb-0">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                checked={Boolean(ch.invertLogic)}
                                onChange={(e) => patchCh({ invertLogic: e.target.checked })}
                              />
                              <label className="form-check-label" style={{ fontSize: 12 }}>Invert Logic</label>
                            </div>
                          </td>
                        </tr>
                      );
                    }
                    if (tag.startsWith('DO_')) {
                      return (
                        <tr key={tag}>
                          <td className="fw-semibold font-monospace">{tag}</td>
                          <td>Digital Output</td>
                          <td>
                            <div className="form-check form-switch mb-0">
                              <input
                                type="checkbox"
                                className="form-check-input"
                                checked={Boolean(ch.pulseMode)}
                                onChange={(e) => patchCh({ pulseMode: e.target.checked })}
                              />
                              <label className="form-check-label" style={{ fontSize: 12 }}>Pulse Mode</label>
                            </div>
                          </td>
                          <td className="text-label-xs">Boot state controlled in Master Matrix</td>
                        </tr>
                      );
                    }
                    return (
                      <tr key={tag}>
                        <td className="fw-semibold font-monospace">{tag}</td>
                        <td>
                          <select
                            className="form-select form-select-sm"
                            value={ch.signalType || '4_20MA'}
                            onChange={(e) => patchCh({ signalType: e.target.value as any })}
                          >
                            <option value="4_20MA">4–20 mA</option>
                            <option value="0_10V">0–10 V</option>
                            <option value="0_3_3V">0–3.3 V</option>
                          </select>
                        </td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <span className="text-label-xs text-nowrap">Atten (dB)</span>
                            <select
                              className="form-select form-select-sm"
                              style={{ width: 95 }}
                              value={ch.attenuationDb || '11'}
                              onChange={(e) => patchCh({ attenuationDb: e.target.value as any })}
                            >
                              <option value="0">0 dB</option>
                              <option value="2.5">2.5 dB</option>
                              <option value="6">6 dB</option>
                              <option value="11">11 dB</option>
                            </select>
                          </div>
                        </td>
                        <td>
                          <div className="d-flex align-items-center gap-2">
                            <input
                              type="number"
                              step="any"
                              placeholder="Slope"
                              title="Calibration Slope"
                              className="form-control form-control-sm"
                              style={{ width: 80 }}
                              value={ch.slope ?? 1}
                              onChange={(e) => patchCh({ slope: Number(e.target.value) })}
                            />
                            <input
                              type="number"
                              step="any"
                              placeholder="Offset"
                              title="Calibration Offset"
                              className="form-control form-control-sm"
                              style={{ width: 80 }}
                              value={ch.offset ?? 0}
                              onChange={(e) => patchCh({ offset: Number(e.target.value) })}
                            />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* 10C.2: I2C Bus */}
      {activeSubTab === 'I2C' && (
        <div className="sochiot-card">
          <h2 className="section-heading mb-3">I2C Bus Configuration & Registered Address Table</h2>
          <div className="row g-3 mb-4">
            <div className="col-12 col-md-4">
              <label className="form-label fw-medium">SDA GPIO</label>
              <select
                className="form-select"
                value={findGpioByRole('I2C_SDA')}
                onChange={(e) =>
                  assignRoleToGpio('I2C_SDA', Number(e.target.value), {
                    directionMode: 'SDA',
                    busFunction: 'I2C',
                    dataType: 'I2C',
                    circuitUse: 'For I2C Communication (SDA)',
                  })
                }
              >
                <option value="">Unassigned</option>
                {pins.filter((p) => p.gpioNum !== null).map((p) => (
                  <option key={p.pinNumber} value={p.gpioNum!}>GPIO {p.gpioNum}</option>
                ))}
              </select>
            </div>
            <div className="col-12 col-md-4">
              <label className="form-label fw-medium">SCL GPIO</label>
              <select
                className="form-select"
                value={findGpioByRole('I2C_SCL')}
                onChange={(e) =>
                  assignRoleToGpio('I2C_SCL', Number(e.target.value), {
                    directionMode: 'SCL',
                    busFunction: 'I2C',
                    dataType: 'I2C',
                    circuitUse: 'For I2C Communication (SCL)',
                  })
                }
              >
                <option value="">Unassigned</option>
                {pins.filter((p) => p.gpioNum !== null).map((p) => (
                  <option key={p.pinNumber} value={p.gpioNum!}>GPIO {p.gpioNum}</option>
                ))}
              </select>
            </div>
            <div className="col-12 col-md-4">
              <label className="form-label fw-medium">Clock Speed</label>
              <select
                className="form-select"
                value={i2cFreqHz}
                onChange={(e) => setI2cFreqHz(Number(e.target.value))}
              >
                <option value={100000}>100 kHz (Standard)</option>
                <option value={400000}>400 kHz (Fast Mode)</option>
              </select>
            </div>
          </div>

          <h3 className="card-title-sm mb-2">Registered I2C Address Registry</h3>
          <table className="table sochiot-table">
            <thead>
              <tr>
                <th>Bus</th>
                <th>Hex Address</th>
                <th>Chip Alias</th>
                <th>Chip Type</th>
              </tr>
            </thead>
            <tbody>
              {expanders.map((ex, idx) => (
                <tr key={idx}>
                  <td>I2C_{ex.i2cBus}</td>
                  <td><code>{ex.i2cHexAddr}</code></td>
                  <td className="fw-semibold">{ex.chipAlias}</td>
                  <td>{ex.chipType}</td>
                </tr>
              ))}
              {expanders.length === 0 && (
                <tr><td colSpan={4} className="text-center text-secondary">No I2C expanders registered yet. Add PCF or ADS chips in tabs 3 & 4.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* 10C.3: PCF8574 / PCF8575 */}
      {activeSubTab === 'PCF' && (
        <div className="sochiot-card">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="section-heading">PCF8574 / PCF8575 I/O Expanders</h2>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary"
              onClick={() =>
                setExpanders((prev) => [
                  ...prev,
                  {
                    chipAlias: `PCF_${prev.filter((x) => x.chipType.startsWith('PCF')).length + 1}`,
                    chipType: 'PCF8574',
                    i2cBus: 0,
                    i2cHexAddr: '0x21',
                    channelMap: { P0: 'DI_3', P1: 'DI_4', P4: 'DO_3', P5: 'DO_4' },
                  },
                ])
              }
            >
              + Add PCF Chip
            </button>
          </div>
          {expanders.filter((e) => e.chipType.startsWith('PCF')).map((ex, i) => {
            const realIdx = expanders.indexOf(ex);
            return (
              <div key={i} className="border rounded-3 p-3 mb-3">
                <div className="row g-2 mb-2">
                  <div className="col-md-3">
                    <label className="text-label-xs">Chip Alias</label>
                    <input
                      className="form-control form-control-sm"
                      value={ex.chipAlias}
                      onChange={(e) => {
                        const next = [...expanders];
                        next[realIdx] = { ...ex, chipAlias: e.target.value };
                        setExpanders(next);
                      }}
                    />
                  </div>
                  <div className="col-md-3">
                    <label className="text-label-xs">Model</label>
                    <select
                      className="form-select form-select-sm"
                      value={ex.chipType}
                      onChange={(e) => {
                        const next = [...expanders];
                        next[realIdx] = { ...ex, chipType: e.target.value as any };
                        setExpanders(next);
                      }}
                    >
                      <option value="PCF8574">PCF8574 (8-ch)</option>
                      <option value="PCF8574A">PCF8574A (8-ch)</option>
                      <option value="PCF8575">PCF8575 (16-ch)</option>
                    </select>
                  </div>
                  <div className="col-md-2">
                    <label className="text-label-xs">I2C Hex Addr</label>
                    <input
                      className="form-control form-control-sm font-monospace"
                      value={ex.i2cHexAddr}
                      onChange={(e) => {
                        const next = [...expanders];
                        next[realIdx] = { ...ex, i2cHexAddr: e.target.value };
                        setExpanders(next);
                      }}
                    />
                  </div>
                  <div className="col-md-2">
                    <label className="text-label-xs">INT GPIO (opt)</label>
                    <input
                      type="number"
                      className="form-control form-control-sm"
                      value={ex.intGpio ?? ''}
                      onChange={(e) => {
                        const next = [...expanders];
                        next[realIdx] = { ...ex, intGpio: e.target.value ? Number(e.target.value) : null };
                        setExpanders(next);
                      }}
                    />
                  </div>
                  <div className="col-md-2 d-flex align-items-end">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger w-100"
                      onClick={() => setExpanders((prev) => prev.filter((_, idx) => idx !== realIdx))}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <label className="text-label-xs">Channel Mapping JSON (P0..P7 / P15)</label>
                <input
                  className="form-control form-control-sm font-monospace"
                  value={JSON.stringify(ex.channelMap)}
                  onChange={(e) => {
                    try {
                      const parsed = JSON.parse(e.target.value);
                      const next = [...expanders];
                      next[realIdx] = { ...ex, channelMap: parsed };
                      setExpanders(next);
                    } catch {
                      // allow typing
                    }
                  }}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* 10C.4: ADS1115 / ADS1015 */}
      {activeSubTab === 'ADS' && (
        <div className="sochiot-card">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h2 className="section-heading">ADS1115 / ADS1015 Precision Analog ADCs</h2>
            <button
              type="button"
              className="btn btn-sm btn-sochiot-primary"
              onClick={() =>
                setExpanders((prev) => [
                  ...prev,
                  {
                    chipAlias: `ADS_${prev.filter((x) => x.chipType.startsWith('ADS')).length + 1}`,
                    chipType: 'ADS1115',
                    i2cBus: 0,
                    i2cHexAddr: '0x49',
                    pgaGain: '4.096V',
                    dataRateSps: 128,
                    channelMap: { AIN0: { tag: 'AI_3', type: '4_20MA', shuntOhm: 150 } },
                  },
                ])
              }
            >
              + Add ADS Chip
            </button>
          </div>
          {expanders.filter((e) => e.chipType.startsWith('ADS')).map((ex, i) => {
            const realIdx = expanders.indexOf(ex);
            return (
              <div key={i} className="border rounded-3 p-3 mb-3">
                <div className="row g-2 mb-2">
                  <div className="col-md-2">
                    <label className="text-label-xs">Alias</label>
                    <input
                      className="form-control form-control-sm"
                      value={ex.chipAlias}
                      onChange={(e) => {
                        const next = [...expanders];
                        next[realIdx] = { ...ex, chipAlias: e.target.value };
                        setExpanders(next);
                      }}
                    />
                  </div>
                  <div className="col-md-2">
                    <label className="text-label-xs">Model</label>
                    <select
                      className="form-select form-select-sm"
                      value={ex.chipType}
                      onChange={(e) => {
                        const next = [...expanders];
                        next[realIdx] = { ...ex, chipType: e.target.value as any };
                        setExpanders(next);
                      }}
                    >
                      <option value="ADS1115">ADS1115 (16-bit)</option>
                      <option value="ADS1015">ADS1015 (12-bit)</option>
                    </select>
                  </div>
                  <div className="col-md-2">
                    <label className="text-label-xs">Hex Addr</label>
                    <select
                      className="form-select form-select-sm font-monospace"
                      value={ex.i2cHexAddr}
                      onChange={(e) => {
                        const next = [...expanders];
                        next[realIdx] = { ...ex, i2cHexAddr: e.target.value };
                        setExpanders(next);
                      }}
                    >
                      <option value="0x48">0x48</option>
                      <option value="0x49">0x49</option>
                      <option value="0x4A">0x4A</option>
                      <option value="0x4B">0x4B</option>
                    </select>
                  </div>
                  <div className="col-md-2">
                    <label className="text-label-xs">PGA Gain</label>
                    <select
                      className="form-select form-select-sm"
                      value={ex.pgaGain || '4.096V'}
                      onChange={(e) => {
                        const next = [...expanders];
                        next[realIdx] = { ...ex, pgaGain: e.target.value };
                        setExpanders(next);
                      }}
                    >
                      <option value="6.144V">±6.144V</option>
                      <option value="4.096V">±4.096V</option>
                      <option value="2.048V">±2.048V</option>
                      <option value="1.024V">±1.024V</option>
                    </select>
                  </div>
                  <div className="col-md-2">
                    <label className="text-label-xs">SPS</label>
                    <input
                      type="number"
                      className="form-control form-control-sm"
                      value={ex.dataRateSps || 128}
                      onChange={(e) => {
                        const next = [...expanders];
                        next[realIdx] = { ...ex, dataRateSps: Number(e.target.value) };
                        setExpanders(next);
                      }}
                    />
                  </div>
                  <div className="col-md-2 d-flex align-items-end">
                    <button
                      type="button"
                      className="btn btn-sm btn-outline-danger w-100"
                      onClick={() => setExpanders((prev) => prev.filter((_, idx) => idx !== realIdx))}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <label className="text-label-xs mt-1 mb-2 d-block">Per-Channel Scaling &amp; Wire-Break Fault Detection</label>
                <div className="table-responsive mb-2">
                  <table className="table sochiot-table align-middle mb-0">
                    <thead>
                      <tr>
                        <th>Channel</th>
                        <th>Logical Tag</th>
                        <th>Signal</th>
                        <th>Shunt (Ω)</th>
                        <th>Eng Min / Max</th>
                        <th>Wire-Break (&lt;3.2mA)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {['AIN0', 'AIN1', 'AIN2', 'AIN3'].map((chName) => {
                        const chCfg: any = (ex.channelMap as any)?.[chName] || {};
                        const updateAdsChannel = (patch: Record<string, any>) => {
                          const next = [...expanders];
                          const nextMap: Record<string, any> = { ...(ex.channelMap || {}) };
                          nextMap[chName] = { tag: chCfg.tag || '', type: chCfg.type || '4_20MA', shuntOhm: chCfg.shuntOhm ?? 150, ...chCfg, ...patch };
                          next[realIdx] = { ...ex, channelMap: nextMap };
                          setExpanders(next);
                        };
                        return (
                          <tr key={chName}>
                            <td className="fw-semibold font-monospace">{chName}</td>
                            <td>
                              <input
                                className="form-control form-control-sm font-monospace"
                                placeholder="e.g. AI_3"
                                value={chCfg.tag || ''}
                                onChange={(e) => updateAdsChannel({ tag: e.target.value })}
                              />
                            </td>
                            <td>
                              <select
                                className="form-select form-select-sm"
                                value={chCfg.type || '4_20MA'}
                                onChange={(e) => updateAdsChannel({ type: e.target.value })}
                              >
                                <option value="4_20MA">4–20 mA</option>
                                <option value="0_10V">0–10 V</option>
                                <option value="0_5V">0–5 V</option>
                              </select>
                            </td>
                            <td>
                              <input
                                type="number"
                                className="form-control form-control-sm"
                                style={{ width: 80 }}
                                value={chCfg.shuntOhm ?? 150}
                                onChange={(e) => updateAdsChannel({ shuntOhm: Number(e.target.value) })}
                              />
                            </td>
                            <td>
                              <div className="d-flex gap-1">
                                <input
                                  type="number"
                                  step="any"
                                  placeholder="Min"
                                  className="form-control form-control-sm"
                                  style={{ width: 72 }}
                                  value={chCfg.minEng ?? 0}
                                  onChange={(e) => updateAdsChannel({ minEng: Number(e.target.value) })}
                                />
                                <input
                                  type="number"
                                  step="any"
                                  placeholder="Max"
                                  className="form-control form-control-sm"
                                  style={{ width: 72 }}
                                  value={chCfg.maxEng ?? 100}
                                  onChange={(e) => updateAdsChannel({ maxEng: Number(e.target.value) })}
                                />
                              </div>
                            </td>
                            <td>
                              <div className="form-check form-switch mb-0">
                                <input
                                  type="checkbox"
                                  className="form-check-input"
                                  checked={Boolean(chCfg.wireBreakAlert)}
                                  onChange={(e) => updateAdsChannel({ wireBreakAlert: e.target.checked })}
                                />
                                <label className="form-check-label" style={{ fontSize: 11.5 }}>Alert</label>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <label className="text-label-xs">AIN0..AIN3 Channel Mapping JSON</label>
                <input
                  className="form-control form-control-sm font-monospace"
                  value={JSON.stringify(ex.channelMap)}
                  onChange={(e) => {
                    try {
                      const parsed = JSON.parse(e.target.value);
                      const next = [...expanders];
                      next[realIdx] = { ...ex, channelMap: parsed };
                      setExpanders(next);
                    } catch {
                      // allow typing
                    }
                  }}
                />
              </div>
            );
          })}
        </div>
      )}

      {/* 10C.5: RS485 / UART */}
      {activeSubTab === 'RS485' && (
        <div className="sochiot-card">
          <h2 className="section-heading mb-1">RS485 / Multi-UART Serial Interface Binding</h2>
          <p className="text-label-xs mb-3">
            Configure UART0 (Debug), UART1 (LTE/Aux), and UART2 (RS485) with DE/RE TX polarity and turnaround delay. UART2 pins stay synchronized with the Master Matrix.
          </p>
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <label className="form-label fw-medium">MODBUS_RS485_RX (UART2 RX)</label>
              <select
                className="form-select"
                value={findGpioByRole('MODBUS_RS485_RX')}
                onChange={(e) => {
                  const g = Number(e.target.value);
                  assignRoleToGpio('MODBUS_RS485_RX', g, {
                    directionMode: 'RX-2',
                    busFunction: 'UART',
                    dataType: 'UART',
                    circuitUse: 'For Modbus RS485 (UART2 RX)',
                  });
                  setUartChannels((prev) => prev.map((u) => (u.port === 'UART2' ? { ...u, rxGpio: g } : u)));
                }}
              >
                <option value="">Unassigned</option>
                {pins.filter((p) => p.gpioNum !== null).map((p) => (
                  <option key={p.pinNumber} value={p.gpioNum!}>GPIO {p.gpioNum}</option>
                ))}
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label fw-medium">MODBUS_RS485_TX (UART2 TX)</label>
              <select
                className="form-select"
                value={findGpioByRole('MODBUS_RS485_TX')}
                onChange={(e) => {
                  const g = Number(e.target.value);
                  assignRoleToGpio('MODBUS_RS485_TX', g, {
                    directionMode: 'TX-2',
                    busFunction: 'UART',
                    dataType: 'UART',
                    circuitUse: 'For Modbus RS485 (UART2 TX)',
                  });
                  setUartChannels((prev) => prev.map((u) => (u.port === 'UART2' ? { ...u, txGpio: g } : u)));
                }}
              >
                <option value="">Unassigned</option>
                {pins.filter((p) => p.gpioNum !== null).map((p) => (
                  <option key={p.pinNumber} value={p.gpioNum!}>GPIO {p.gpioNum}</option>
                ))}
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label fw-medium">MODBUS_DE_RE (Flow Control)</label>
              <select
                className="form-select"
                value={findGpioByRole('MODBUS_DE_RE')}
                onChange={(e) => {
                  const g = Number(e.target.value);
                  assignRoleToGpio('MODBUS_DE_RE', g, {
                    directionMode: 'INPUT/OUTPUT',
                    busFunction: '0/1',
                    dataType: 'DIGITAL',
                    circuitUse: 'For Modbus Master & Slave (RS485 DE/RE Control)',
                  });
                  setUartChannels((prev) => prev.map((u) => (u.port === 'UART2' ? { ...u, deReGpio: g } : u)));
                }}
              >
                <option value="">Auto-direction / Unassigned</option>
                {pins.filter((p) => p.gpioNum !== null).map((p) => (
                  <option key={p.pinNumber} value={p.gpioNum!}>GPIO {p.gpioNum}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table sochiot-table align-middle mb-0">
              <thead>
                <tr>
                  <th>UART Port</th>
                  <th>Alias</th>
                  <th>Assigned Role</th>
                  <th>RX / TX GPIO</th>
                  <th>DE/RE TX Polarity</th>
                  <th>Turnaround Delay (µs)</th>
                </tr>
              </thead>
              <tbody>
                {uartChannels.map((u, uIdx) => (
                  <tr key={u.port}>
                    <td className="fw-bold font-monospace">{u.port}</td>
                    <td>
                      <input
                        className="form-control form-control-sm font-monospace"
                        value={u.alias}
                        onChange={(e) => {
                          const next = [...uartChannels];
                          next[uIdx] = { ...u, alias: e.target.value };
                          setUartChannels(next);
                        }}
                      />
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        value={u.role}
                        onChange={(e) => {
                          const next = [...uartChannels];
                          next[uIdx] = { ...u, role: e.target.value as any };
                          setUartChannels(next);
                        }}
                      >
                        <option value="MODBUS_RTU_MASTER">MODBUS_RTU_MASTER</option>
                        <option value="MODBUS_RTU_SLAVE">MODBUS_RTU_SLAVE</option>
                        <option value="BACNET_MSTP">BACNET_MSTP</option>
                        <option value="LTE_MODEM">LTE_MODEM</option>
                        <option value="DEBUG_CONSOLE">DEBUG_CONSOLE</option>
                      </select>
                    </td>
                    <td>
                      <div className="d-flex gap-1">
                        <input
                          type="number"
                          placeholder="RX"
                          className="form-control form-control-sm"
                          style={{ width: 68 }}
                          value={u.rxGpio}
                          onChange={(e) => {
                            const next = [...uartChannels];
                            next[uIdx] = { ...u, rxGpio: e.target.value === '' ? '' : Number(e.target.value) };
                            setUartChannels(next);
                          }}
                        />
                        <input
                          type="number"
                          placeholder="TX"
                          className="form-control form-control-sm"
                          style={{ width: 68 }}
                          value={u.txGpio}
                          onChange={(e) => {
                            const next = [...uartChannels];
                            next[uIdx] = { ...u, txGpio: e.target.value === '' ? '' : Number(e.target.value) };
                            setUartChannels(next);
                          }}
                        />
                      </div>
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        value={u.deRePolarity}
                        onChange={(e) => {
                          const next = [...uartChannels];
                          next[uIdx] = { ...u, deRePolarity: e.target.value as any };
                          setUartChannels(next);
                        }}
                      >
                        <option value="HIGH">HIGH (TX Active)</option>
                        <option value="LOW">LOW (TX Active)</option>
                      </select>
                    </td>
                    <td>
                      <input
                        type="number"
                        min={0}
                        max={10000}
                        className="form-control form-control-sm"
                        style={{ width: 95 }}
                        value={u.turnaroundDelayUs}
                        onChange={(e) => {
                          const next = [...uartChannels];
                          next[uIdx] = { ...u, turnaroundDelayUs: Number(e.target.value) || 0 };
                          setUartChannels(next);
                        }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 10C.6: SPI Bus */}
      {activeSubTab === 'SPI' && (
        <div className="sochiot-card">
          <h2 className="section-heading mb-3">SPI Bus (W5500 Ethernet / SD Card / Flash)</h2>
          <div className="row g-3">
            {['ETH_SCK', 'ETH_MISO', 'ETH_MOSI', 'ETH_CS', 'SD_CS'].map((role) => (
              <div key={role} className="col-6 col-md-4">
                <label className="form-label fw-medium font-monospace">{role}</label>
                <select
                  className="form-select"
                  value={findGpioByRole(role)}
                  onChange={(e) =>
                    assignRoleToGpio(role, Number(e.target.value), {
                      directionMode: 'I/O',
                      busFunction: 'SPI',
                      dataType: 'SPI',
                      circuitUse: `SPI (${role})`,
                    })
                  }
                >
                  <option value="">Unassigned</option>
                  {pins.filter((p) => p.gpioNum !== null).map((p) => (
                    <option key={p.pinNumber} value={p.gpioNum!}>GPIO {p.gpioNum}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
      )}
      </>
      )}

      {/* Firmware JSON Modal */}
      {showJsonModal && firmwarePayload && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(6,26,51,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content border-0" style={{ borderRadius: 12 }}>
              <div className="modal-header">
                <div>
                  <h6 className="modal-title fw-bold">Firmware Payload Preview (hw_pinmap)</h6>
                  <div className="text-label-xs">
                    Size: <strong>{payloadBytes} bytes</strong> · Version: v{model.pinMapVersion} · Validation:{' '}
                    {validation.valid ? 'VALID' : 'ERRORS PRESENT'}
                  </div>
                </div>
                <button type="button" className="btn-close" onClick={() => setShowJsonModal(false)} />
              </div>
              <div className="modal-body">
                <JsonViewer data={firmwarePayload} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Excel / CSV Import Modal */}
      {showCsvModal && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(6,26,51,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content border-0" style={{ borderRadius: 12 }}>
              <div className="modal-header">
                <h6 className="modal-title fw-bold">Import 6-Column Pinout (Excel / CSV)</h6>
                <button type="button" className="btn-close" onClick={() => setShowCsvModal(false)} />
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-medium mb-1">Upload Excel (.xlsx / .xls) or CSV File</label>
                  <input
                    type="file"
                    accept=".xlsx,.xls,.csv,.tsv,.txt"
                    className="form-control form-control-sm"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        const parsed = await parseSpreadsheetFileToCsv(file);
                        setCsvInput(parsed);
                        addToast({ type: 'info', title: `Loaded ${file.name}` });
                      } catch (err: any) {
                        addToast({ type: 'error', title: 'File Read Failed', message: err.message });
                      }
                    }}
                  />
                </div>
                <p className="text-label-xs">
                  Or paste CSV rows with header: <code>PIN,GPIO,INPUT/OUTPUT,FUNCTION,DATA TYPE,USE IN CIRCUIT</code>
                </p>
                <textarea
                  className="form-control font-monospace"
                  rows={8}
                  value={csvInput}
                  onChange={(e) => setCsvInput(e.target.value)}
                  placeholder={`PIN,GPIO,INPUT/OUTPUT,FUNCTION,DATA TYPE,USE IN CIRCUIT\n4,36,INPUT_ONLY,ANALOG INPUT,ANALOG,AI_1 — 4-20mA`}
                />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setShowCsvModal(false)}>Cancel</button>
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-primary"
                  disabled={!csvInput.trim() || importCsvMutation.isPending}
                  onClick={() => importCsvMutation.mutate()}
                >
                  Parse & Load into Matrix
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Clone Modal */}
      {showCloneModal && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(6,26,51,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-sm" style={{ borderRadius: 12 }}>
              <div className="modal-header">
                <h6 className="modal-title fw-bold">Clone {model.modelCode}</h6>
                <button type="button" className="btn-close" onClick={() => setShowCloneModal(false)} />
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label fw-medium">New Name</label>
                  <input
                    className="form-control"
                    value={cloneForm.name}
                    onChange={(e) => setCloneForm({ ...cloneForm, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="form-label fw-medium">New Model Code</label>
                  <input
                    className="form-control font-monospace"
                    value={cloneForm.modelCode}
                    onChange={(e) => setCloneForm({ ...cloneForm, modelCode: e.target.value.toUpperCase() })}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-sm btn-sochiot-outline" onClick={() => setShowCloneModal(false)}>Cancel</button>
                <button
                  type="button"
                  className="btn btn-sm btn-sochiot-primary"
                  disabled={!cloneForm.name || !cloneForm.modelCode || cloneMutation.isPending}
                  onClick={() => cloneMutation.mutate()}
                >
                  Clone Model
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Save & Resync Confirmation */}
      <ConfirmationModal
        open={showSaveConfirm}
        title="Save Pin Map & Resync Linked Clusters"
        message={`Saving increments Pin Map Version to v${model.pinMapVersion + 1}. Should all ${model._count?.clusters ?? 0} linked Cluster(s) be marked resync_required = TRUE so they receive the updated hw_pinmap payload?`}
        confirmLabel="Save & Mark Linked Clusters for Resync"
        loading={saveMutation.isPending}
        onConfirm={() => saveMutation.mutate(true)}
        onCancel={() => setShowSaveConfirm(false)}
      />
    </div>
  );
}