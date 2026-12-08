import { MatchComparison } from "@/components/dashboard/match-comparison";

export default async function MatchComparisonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <MatchComparison id={id} />;
}
