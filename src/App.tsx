import React, { Suspense, lazy } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import { LoadingSkeleton } from '@/components/common/Primitives';
import { NotFoundPage } from '@/components/layout/NotFoundPage';

const DashboardPage = lazy(() => import('@/features/dashboard/DashboardPage'));
const UserManagementPage = lazy(() => import('@/features/users/UserManagementPage'));
const ClustersPage = lazy(() => import('@/features/clusters/ClustersPage'));
const ClusterSettingsPage = lazy(() => import('@/features/clusters/ClusterSettingsPage'));
const ModbusRtuPage = lazy(() => import('@/features/clusters/comms/ModbusRtuPage'));
const ModbusTcpPage = lazy(() => import('@/features/clusters/comms/ModbusTcpPage'));
const BacnetCommsPage = lazy(() => import('@/features/clusters/comms/BacnetCommsPage'));
const OpcUaCommsPage = lazy(() => import('@/features/clusters/comms/OpcUaCommsPage'));
const ClusterDevicesPage = lazy(() => import('@/features/clusters/ClusterDevicesPage'));
const ClusterRulesPage = lazy(() => import('@/features/clusters/ClusterRulesPage'));
const ClusterHealthPage = lazy(() => import('@/features/clusters/ClusterHealthPage'));
const HardwareModelsPage = lazy(() => import('@/features/hardware-models/HardwareModelsPage'));
const HardwareModelStudioPage = lazy(() => import('@/features/hardware-models/HardwareModelStudioPage'));
const TemplatesPage = lazy(() => import('@/features/templates/TemplatesPage'));
const TemplateBuilderPage = lazy(() => import('@/features/templates/TemplateBuilderPage'));
const OtaPage = lazy(() => import('@/features/ota/OtaFirmwarePage'));
const EventExplorerPage = lazy(() => import('@/features/events/EventExplorerPage'));
const MqttConfigPage = lazy(() => import('@/features/mqtt/MqttConfigPage'));

// iSmartAccess BMS v2 Module Routes (below Device & Assets)
const IsmartLocationsPage = lazy(() => import('@/features/ismart/IsmartLocationsPage'));
const IsmartDevicesModulesPage = lazy(() => import('@/features/ismart/IsmartDevicesModulesPage'));
const IsmartRuleEnginePage = lazy(() => import('@/features/ismart/IsmartRuleEnginePage'));
const IsmartReportsPage = lazy(() => import('@/features/ismart/IsmartReportsPage'));

function ClusterDefaultRedirect() {
  const { uuid } = useParams<{ uuid: string }>();
  return <Navigate to={`/clusters/${uuid}/settings`} replace />;
}

function RouteFallback() {
  return (
    <div className="sochiot-card">
      <LoadingSkeleton rows={6} />
    </div>
  );
}

export function App() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/users" element={<UserManagementPage />} />
        <Route path="/clusters" element={<ClustersPage />} />
        <Route path="/clusters/:uuid" element={<ClusterDefaultRedirect />} />
        <Route path="/clusters/:uuid/settings" element={<ClusterSettingsPage />} />
        <Route path="/clusters/:uuid/comms/modbus-rtu" element={<ModbusRtuPage />} />
        <Route path="/clusters/:uuid/comms/modbus-tcp" element={<ModbusTcpPage />} />
        <Route path="/clusters/:uuid/comms/bacnet" element={<BacnetCommsPage />} />
        <Route path="/clusters/:uuid/comms/opcua" element={<OpcUaCommsPage />} />
        <Route path="/clusters/:uuid/devices" element={<ClusterDevicesPage />} />
        <Route path="/clusters/:uuid/rules" element={<ClusterRulesPage />} />
        <Route path="/clusters/:uuid/health" element={<ClusterHealthPage />} />
        <Route path="/hardware-models" element={<HardwareModelsPage />} />
        <Route path="/hardware-models/:id" element={<HardwareModelStudioPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/templates/:id" element={<TemplateBuilderPage />} />
        <Route path="/ota" element={<OtaPage />} />
        <Route path="/events" element={<EventExplorerPage />} />
        <Route path="/mqtt-config" element={<MqttConfigPage />} />

        {/* iSmartAccess BMS v2 Routes */}
        <Route path="/ismart" element={<Navigate to="/ismart/locations" replace />} />
        <Route path="/ismart/locations" element={<IsmartLocationsPage />} />
        <Route path="/ismart/device-modules" element={<IsmartDevicesModulesPage />} />
        <Route path="/ismart/rule-engine" element={<IsmartRuleEnginePage />} />
        <Route path="/ismart/report-and-analytics" element={<IsmartReportsPage />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
