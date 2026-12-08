"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, MapPin, Sparkles } from "lucide-react";
import { PageHeading } from "@/components/dashboard/page-heading";
import { ItemSymbol } from "@/components/items/item-symbol";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { usePersistedState } from "@/hooks/use-persisted-state";
import { initialMatches } from "@/data/reports";
import { getReports, REPORTS_STORAGE_KEY } from "@/services/report-service";
import { createReportMatches, MATCHES_STORAGE_KEY } from "@/services/matching-service";
import type { ItemReport, MatchCandidate } from "@/types";

export function MatchComparison({ id }: { id: string }) {
  const [userReports] = usePersistedState<ItemReport[]>(REPORTS_STORAGE_KEY, []);
  const [userMatches] = usePersistedState<MatchCandidate[]>(MATCHES_STORAGE_KEY, initialMatches);
  const match = [...userMatches, ...createReportMatches(userReports)].find((candidate) => candidate.id === id);
  const reports = getReports(userReports);

  if (!match) return <div className="empty-state">This match is no longer available. Return to the match list to review current leads.</div>;
  const lost = reports.find((item) => item.id === match.lostReportId);
  const found = reports.find((item) => item.id === match.foundReportId);
  const pair = [lost, found].filter((item): item is ItemReport => Boolean(item));

  return (
    <>
      <Link href="/dashboard/matches" className="mb-5 inline-flex items-center gap-2 text-[10px] font-medium text-slate-500 hover:text-forest-700"><ArrowLeft size={13} />Back to matches</Link>
      <PageHeading title="Compare possible match" description="Review the shared clues before deciding whether to connect." actions={<Badge tone="success"><Sparkles size={11} />{match.confidence}% confidence</Badge>} />
      {pair.length ? <div className="grid gap-3 md:grid-cols-2">{pair.map((item, index) => (
        <Card className="overflow-hidden" key={`${item.id}-${index}`}>
          <div className={`report-visual ${item.color}`}><span className="report-visual-icon"><ItemSymbol name={item.icon} size={29} /></span></div>
          <div className="p-5"><p className="text-[9px] font-bold uppercase tracking-wider text-forest-600">{index === 0 ? "Possible lost report" : "Possible found report"}</p><h2 className="mt-2 text-sm font-semibold text-slate-800">{item.title}</h2><p className="mt-2 text-[10px] leading-relaxed text-slate-500">{item.description}</p><p className="mt-3 flex items-center gap-1 text-[10px] text-slate-500"><MapPin size={11} />{item.location}</p></div>
        </Card>
      ))}</div> : <div className="empty-state">Report details are not available in the demo data.</div>}
      <Card className="mt-4 p-5">
        <h2 className="text-xs font-semibold text-slate-800">Why FindIt thinks this could be a match</h2>
        <div className="mt-3 flex flex-wrap gap-2">{match.reasons.map((reason) => <Badge tone="success" key={reason}><Check size={10} />{reason}</Badge>)}</div>
        <p className="mt-4 max-w-2xl text-[10px] leading-relaxed text-slate-500">A match score is a helpful lead, not proof of ownership. Keep identifying details private and use the verification flow before arranging a handover.</p>
        <Button asChild className="mt-4"><Link href="/dashboard/verification">Verify ownership <ArrowRight size={13} /></Link></Button>
      </Card>
    </>
  );
}
