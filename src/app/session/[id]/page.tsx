import { SessionDetailView } from "@/domains/session/components/session-detail-view";

type Params = { id: string };

export default async function SessionDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { id } = await params;
  return <SessionDetailView sessionId={id} />;
}
