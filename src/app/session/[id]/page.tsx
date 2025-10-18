import { SessionDetailView } from "@/domains/session/components/session-detail-view";

export default function SessionDetailPage({
  params,
}: {
  params: { id: string };
}) {
  return <SessionDetailView sessionId={params.id} />;
}
