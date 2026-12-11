import React from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import DashboardPage from '@/app/dashboard/page';
import ClustersPage from '@/app/clusters/page';
import ClusterSettingsPage from '@/app/clusters/[uuid]/settings/page';
import ModbusRtuPage from '@/app/clusters/[uuid]/comms/modbus-rtu/page';
import ModbusTcpPage from '@/app/clusters/[uuid]/comms/modbus-tcp/page';
import BacnetCommsPage from '@/app/clusters/[uuid]/comms/bacnet/page';
import OpcUaCommsPage from '@/app/clusters/[uuid]/comms/opcua/page';
import ClusterDevicesPage from '@/app/clusters/[uuid]/devices/page';
import ClusterRulesPage from '@/app/clusters/[uuid]/rules/page';
import ClusterHealthPage from '@/app/clusters/[uuid]/health/page';
import HardwareModelsPage from '@/app/hardware-models/page';
import HardwareModelStudioPage from '@/app/hardware-models/[id]/page';
import TemplatesPage from '@/app/templates/page';
import TemplateBuilderPage from '@/app/templates/[id]/page';
import OtaPage from '@/app/ota/page';
import EventExplorerPage from '@/app/events/page';
import MqttConfigPage from '@/app/mqtt-config/page';

function ClusterDefaultRedirect() {
  const { uuid } = useParams<{ uuid: string }>();
  return <Navigate to={`/clusters/${uuid}/settings`} replace />;
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<DashboardPage />} />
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
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}
