"use client";

import Link from "next/link";
import { ArrowLeft, CalendarDays, MapPin, ShieldCheck } from "lucide-react";
import { ItemSymbol } from "@/components/items/item-symbol";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { initialReports } from "@/data/reports";
import { formatDate } from "@/lib/utils";
import { REPORTS_STORAGE_KEY } from "@/services/report-service";
import { usePersistedState } from "@/hooks/use-persisted-state";
import type { ItemReport } from "@/types";

export function ItemDetailView({ id }: { id: string }) {
  const [reports, , hydrated] = usePersistedState<ItemReport[]>(REPORTS_STORAGE_KEY, []);
  const item = [...reports, ...initialReports].find((report) => report.id === id);

  if (!hydrated) return <main className="section-wrap min-h-[72vh] max-w-4xl"><div className="h-64 animate-pulse rounded-2xl bg-slate-100" /></main>;
  if (!item) return <main className="section-wrap min-h-[72vh] max-w-4xl"><p className="eyebrow">NOT ON THE BOARD</p><h1 className="text-3xl font-semibold text-forest-900">This report isn’t available.</h1><p className="my-3 text-sm text-slate-500">It may have been removed or isn’t in this demo board.</p><Button asChild><Link href="/explore">Explore reports</Link></Button></main>;

  return (
    <main className="section-wrap min-h-[72vh] max-w-4xl">
      <Link href="/explore" className="mb-7 inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-forest-700"><ArrowLeft size={14} /> Back to reports</Link>
      <div className="grid gap-8 md:grid-cols-[.9fr_1.1fr]">
        <div className={`grid min-h-[300px] place-items-center rounded-2xl report-visual ${item.color}`}><div className="report-visual-icon !h-24 !w-24"><ItemSymbol name={item.icon} size={45} /></div></div>
        <div>
          <Badge tone={item.kind === "found" ? "success" : "warning"}>{item.kind} report</Badge>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-forest-900">{item.title}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">{item.description}</p>
          <div className="mt-6 grid gap-3 rounded-xl border border-slate-200 bg-white p-4">
            <p className="flex items-center gap-2 text-xs text-slate-600"><MapPin size={14} className="text-forest-600" />{item.location}</p>
            <p className="flex items-center gap-2 text-xs text-slate-600"><CalendarDays size={14} className="text-forest-600" />Last seen / found {formatDate(item.occurredAt ?? item.reportedAt)}</p>
            <p className="text-xs text-slate-600">Category: {item.category}</p>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <Button asChild><Link href="/sign-in">I might know this item</Link></Button>
            <Button asChild variant="secondary"><Link href={`/report/${item.kind === "found" ? "lost" : "found"}`}>Post a related report</Link></Button>
          </div>
          <p className="mt-5 flex items-center gap-2 text-[10px] text-slate-500"><ShieldCheck size={14} className="text-forest-600" />Arrange handovers in a public place and verify ownership first.</p>
        </div>
      </div>
    </main>
  );
}
