import React from 'react';
import { useParams } from 'react-router-dom';
import { ClusterWorkspaceShell } from '@/components/cluster/ClusterWorkspaceShell';
import IsmartRuleEnginePage from '@/features/ismart/IsmartRuleEnginePage';

export default function ClusterRulesPage() {
  const { uuid = '' } = useParams<{ uuid: string }>();

  return (
    <ClusterWorkspaceShell uuid={uuid}>
      <IsmartRuleEnginePage embedded />
    </ClusterWorkspaceShell>
  );
}
