"use client";

import { useMemo, useState } from "react";
import { CalendarDays, LayoutGrid, List, Search, SlidersHorizontal } from "lucide-react";
import { ItemCard } from "@/components/items/item-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { usePersistedState } from "@/hooks/use-persisted-state";
import { getReports, REPORTS_STORAGE_KEY, filterReports } from "@/services/report-service";
import type { Category, ItemReport, ReportKind } from "@/types";

const categories: Category[] = ["Electronics", "Pets", "Documents", "Accessories", "Clothing", "Other"];

export function ReportBrowser({ initialQuery = "", initialCategory = "all" }: { initialQuery?: string; initialCategory?: string }) {
  const [savedReports] = usePersistedState<ItemReport[]>(REPORTS_STORAGE_KEY, []);
  const [query, setQuery] = useState(initialQuery);
  const [kind, setKind] = useState<ReportKind | "all">("all");
  const validCategory = categories.find((option) => option === initialCategory) ?? "all";
  const [category, setCategory] = useState<Category | "all">(validCategory);
  const [community, setCommunity] = useState("all");
  const [sort, setSort] = useState<"latest" | "oldest">("latest");
  const [pastWeek, setPastWeek] = useState(false);
  const [listView, setListView] = useState(false);
  const communityOptions = useMemo(() => [...new Set(getReports(savedReports).map((report) => report.community))].sort(), [savedReports]);
  const reports = useMemo(() => filterReports(getReports(savedReports), { query, kind, category, community, sort, pastWeek }), [savedReports, query, kind, category, community, sort, pastWeek]);

  return (
    <section>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-lg bg-stone-100 p-1" role="group" aria-label="Filter by report type">
          {(["all", "lost", "found"] as const).map((value) => (
            <Button
              key={value}
              onClick={() => setKind(value)}
              size="sm"
              variant={kind === value ? "secondary" : "ghost"}
              className={kind === value ? "shadow-sm" : ""}
              aria-pressed={kind === value}
            >
              {value === "all" ? "All reports" : `${value[0].toUpperCase()}${value.slice(1)}`}
            </Button>
          ))}
        </div>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <label className="relative min-w-0 flex-1 sm:w-60">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <Input aria-label="Search reports" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search reports" className="pl-9" />
          </label>
          <Select value={category} onValueChange={(value) => setCategory(value as Category | "all")}>
            <SelectTrigger className="w-40"><SlidersHorizontal size={13} /><SelectValue placeholder="Category" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {categories.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={community} onValueChange={setCommunity}>
            <SelectTrigger aria-label="Filter by community" className="w-40"><SelectValue placeholder="Community" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All communities</SelectItem>
              {communityOptions.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={sort} onValueChange={(value) => setSort(value as "latest" | "oldest")}>
            <SelectTrigger aria-label="Sort reports" className="w-36"><SelectValue /></SelectTrigger>
            <SelectContent><SelectItem value="latest">Latest first</SelectItem><SelectItem value="oldest">Oldest first</SelectItem></SelectContent>
          </Select>
          <Button aria-pressed={pastWeek} onClick={() => setPastWeek((current) => !current)} size="sm" variant={pastWeek ? "soft" : "secondary"}><CalendarDays size={13} />Past week</Button>
          <div className="flex rounded-lg border border-slate-200 bg-white p-1" role="group" aria-label="Change report layout">
            <Button aria-label="Grid view" aria-pressed={!listView} className="h-7 w-8 px-0" onClick={() => setListView(false)} size="sm" variant={listView ? "ghost" : "soft"}><LayoutGrid size={13} /></Button>
            <Button aria-label="List view" aria-pressed={listView} className="h-7 w-8 px-0" onClick={() => setListView(true)} size="sm" variant={listView ? "soft" : "ghost"}><List size={13} /></Button>
          </div>
        </div>
      </div>
      {reports.length ? (
        <div className={`report-grid ${listView ? "list-view" : ""}`}>
          {reports.map((item) => <ItemCard item={item} key={item.id} />)}
        </div>
      ) : (
        <div className="empty-state">No reports match that search. Try another item, category, or area.</div>
      )}
      <p className="mt-4 text-[10px] text-slate-400" aria-live="polite">{reports.length} reports nearby</p>
    </section>
  );
}
