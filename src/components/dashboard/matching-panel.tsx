"use client";

import Link from "next/link";
import { ArrowRight, Check, MapPin, Sparkles, X } from "lucide-react";
import { usePersistedState } from "@/hooks/use-persisted-state";
import { createReportMatches, MATCHES_STORAGE_KEY, updateMatchStatus } from "@/services/matching-service";
import { initialMatches } from "@/data/reports";
import { REPORTS_STORAGE_KEY } from "@/services/report-service";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { ItemReport, MatchCandidate } from "@/types";

export function MatchingPanel() {
  const [savedMatches, setSavedMatches] = usePersistedState<MatchCandidate[]>(MATCHES_STORAGE_KEY, initialMatches);
  const [reports] = usePersistedState<ItemReport[]>(REPORTS_STORAGE_KEY, []);
  const generated = createReportMatches(reports);
  const matches = [...savedMatches, ...generated.filter((candidate) => !savedMatches.some((saved) => saved.id === candidate.id))];
  const setMatches = (next: MatchCandidate[]) => setSavedMatches(next);
  return (
    <div className="grid gap-3">
      {matches.map((match) => (
        <Card className="p-5" key={match.id}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-forest-50 text-forest-600"><Sparkles size={18} /></span>
              <div><p className="mb-1 text-[9px] font-bold uppercase tracking-wider text-forest-600">Potential match · {match.category}</p><Link href={`/dashboard/matches/${match.id}`} className="text-sm font-semibold text-slate-800 hover:text-forest-700">{match.title}</Link><p className="mt-1 flex items-center gap-1 text-[10px] text-slate-500"><MapPin size={11} />{match.location}</p></div>
            </div>
            <Badge tone={match.confidence > 85 ? "success" : "warning"}>{match.confidence}% confidence</Badge>
          </div>
          <div className="ml-[52px] mt-4 flex flex-wrap gap-2">{match.reasons.map((reason) => <span className="rounded-full bg-slate-50 px-2.5 py-1 text-[9px] text-slate-600" key={reason}>{reason}</span>)}</div>
          <div className="ml-[52px] mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <span className="text-[10px] text-slate-500">The details are private until you choose to connect.</span>
            <div className="flex gap-2">
              <Button size="sm" variant="ghost" disabled={match.status === "dismissed"} onClick={() => setMatches(updateMatchStatus(matches, match.id, "dismissed"))}><X size={12} />Not a match</Button>
              <Button asChild size="sm" variant="secondary"><Link href={`/dashboard/matches/${match.id}`}>Compare <ArrowRight size={12} /></Link></Button>
              <Button size="sm" onClick={() => setMatches(updateMatchStatus(matches, match.id, "contacted"))} disabled={match.status === "contacted"}><Check size={12} />{match.status === "contacted" ? "Request sent" : "This could be mine"}</Button>
            </div>
          </div>
        </Card>
      ))}
      <p className="rounded-xl border border-dashed border-slate-200 p-4 text-[10px] leading-relaxed text-slate-500">FindIt’s demo matching looks at item category, neighborhood, timing, and details people choose to share. It never uses private contact information.</p>
    </div>
  );
}
