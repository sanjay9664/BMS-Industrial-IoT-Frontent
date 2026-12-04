import { redirect } from 'next/navigation';

export default async function ClusterIndexPage({
  params,
}: {
  params: Promise<{ uuid: string }>;
}) {
  const { uuid } = await params;
  redirect(`/clusters/${uuid}/settings`);
}
