"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ImagePlus, LoaderCircle, LockKeyhole, Sparkles } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { usePersistedState } from "@/hooks/use-persisted-state";
import { analyzeImageSimulation, analyzeItemDescription } from "@/services/ai-service";
import { createReport, REPORTS_STORAGE_KEY } from "@/services/report-service";
import type { ItemReport, ReportKind } from "@/types";

const reportSchema = z.object({
  title: z.string().min(3, "Add at least 3 characters.").max(70),
  category: z.enum(["Electronics", "Pets", "Documents", "Accessories", "Clothing", "Other"]),
  location: z.string().min(3, "Add a nearby landmark or area.").max(90),
  description: z.string().min(10, "A few details can help the right person recognize it.").max(300),
  occurredAt: z.string().min(1, "Choose an approximate date."),
});

type ReportFormValues = z.infer<typeof reportSchema>;

export function ReportForm({ kind }: { kind: ReportKind }) {
  const [reports, setReports] = usePersistedState<ItemReport[]>(REPORTS_STORAGE_KEY, []);
  const [submitted, setSubmitted] = useState(false);
  const [analysis, setAnalysis] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [photoName, setPhotoName] = useState("");
  const form = useForm<ReportFormValues>({
    resolver: zodResolver(reportSchema),
    defaultValues: { title: "", category: "Other", location: "", description: "", occurredAt: new Date().toISOString().slice(0, 10) },
  });

  async function analyzeDescription() {
    const description = form.getValues("description");
    if (!photoName && description.trim().length < 5) {
      setAnalysis("Add a short description first so FindIt can look for useful clues.");
      return;
    }
    setAnalyzing(true);
    if (photoName) {
      const result = await analyzeImageSimulation(photoName);
      form.setValue("category", result.category, { shouldValidate: true });
      setAnalysis(`Photo suggests ${result.category.toLowerCase()} · ${result.color.toLowerCase()} color · ${result.confidence}% confidence. ${result.note}`);
      setAnalyzing(false);
      return;
    }
    const result = await analyzeItemDescription(description);
    form.setValue("category", result.category, { shouldValidate: true });
    setAnalysis(`Likely ${result.category.toLowerCase()} · ${result.confidence}% confidence${result.keywords.length ? ` · clues: ${result.keywords.join(", ")}` : ""}`);
    setAnalyzing(false);
  }

  function onSubmit(values: ReportFormValues) {
    const report = createReport({ ...values, kind });
    setReports([report, ...reports]);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-100 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-emerald-50 text-emerald-700"><Sparkles size={21} /></div>
        <h2 className="text-xl font-semibold text-forest-900">Your report is on the board.</h2>
        <p className="mx-auto mt-2 max-w-sm text-xs leading-relaxed text-slate-500">FindIt will keep an eye out for nearby reports that could be a match. Your report is saved on this device.</p>
        <div className="mt-6 flex justify-center gap-2">
          <Button onClick={() => { setSubmitted(false); form.reset(); setAnalysis(""); }} variant="secondary">Create another</Button>
          <Button asChild><a href="/dashboard">Go to dashboard</a></Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-1">
        <label className="field" htmlFor="item-title">What are we looking for?</label>
        <Input id="item-title" placeholder="e.g. Blue water bottle" {...form.register("title")} />
        {form.formState.errors.title && <p className="text-[10px] text-rose-600">{form.formState.errors.title.message}</p>}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="field">Category
          <select {...form.register("category")}>
            {(["Electronics", "Pets", "Documents", "Accessories", "Clothing", "Other"] as const).map((category) => <option key={category}>{category}</option>)}
          </select>
        </label>
        <label className="field">When did you {kind === "lost" ? "last see it" : "find it"}?
          <Input type="date" max={new Date().toISOString().slice(0, 10)} {...form.register("occurredAt")} />
        </label>
        {form.formState.errors.occurredAt && <p className="text-[10px] text-rose-600">{form.formState.errors.occurredAt.message}</p>}
      </div>
      <div className="grid gap-1">
        <label className="field" htmlFor="item-location">Whereabouts</label>
        <Input id="item-location" placeholder="A neighborhood, landmark or campus" {...form.register("location")} />
        {form.formState.errors.location && <p className="text-[10px] text-rose-600">{form.formState.errors.location.message}</p>}
      </div>
      <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3 text-[10px] text-slate-600 hover:bg-forest-50/50">
        <ImagePlus size={16} className="text-forest-600" />
        <span><strong className="block font-semibold text-slate-700">{photoName || "Add an item photo (optional)"}</strong><small className="mt-1 block text-slate-400">Photo analysis is simulated locally; your image is not uploaded.</small></span>
        <Input className="sr-only" type="file" accept="image/*" onChange={(event) => setPhotoName(event.target.files?.[0]?.name ?? "")} />
      </label>
      <div className="grid gap-1">
        <label className="field" htmlFor="item-description">Details that could help identify it</label>
        <Textarea id="item-description" placeholder="Color, distinctive details, or where to meet..." {...form.register("description")} />
        {form.formState.errors.description && <p className="text-[10px] text-rose-600">{form.formState.errors.description.message}</p>}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-forest-50/70 p-3">
        <div className="flex items-start gap-2 text-[10px] leading-relaxed text-forest-700">
          <Sparkles size={15} className="mt-0.5 shrink-0" />
          <span>{analysis || "Get a little help finding useful keywords from your description or photo."}</span>
        </div>
        <Button type="button" onClick={analyzeDescription} variant="secondary" size="sm" disabled={analyzing}>
          {analyzing ? <LoaderCircle size={13} className="animate-spin" /> : <Sparkles size={13} />}
          {analyzing ? "Looking..." : "Suggest category"}
        </Button>
      </div>
      <p className="flex items-center gap-2 text-[10px] text-slate-500"><LockKeyhole size={13} className="text-forest-600" /> Personal contact details stay private until you choose to connect.</p>
      <Button type="submit" className="w-full justify-between">Share {kind} report <span aria-hidden="true">→</span></Button>
    </form>
  );
}
