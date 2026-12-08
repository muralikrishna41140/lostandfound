"use client";

import { ImagePlus, LoaderCircle, ScanSearch, Sparkles } from "lucide-react";
import { useState, type ChangeEvent } from "react";
import { analyzeImageSimulation } from "@/services/ai-service";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface AnalysisResult {
  category: string;
  color: string;
  confidence: number;
  note: string;
}

export function AiAnalysisPanel() {
  const [fileName, setFileName] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    setFileName(event.target.files?.[0]?.name ?? "");
    setResult(null);
  }

  async function analyze() {
    if (!fileName) return;
    setAnalyzing(true);
    setResult(await analyzeImageSimulation(fileName));
    setAnalyzing(false);
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_.8fr]">
      <Card className="p-5">
        <div className="mb-4"><h2 className="text-sm font-semibold text-slate-800">Describe an item with a little AI help</h2><p className="mt-1 text-[10px] text-slate-500">Choose an image and FindIt will suggest a category and identifying clues.</p></div>
        <label className="grid min-h-52 cursor-pointer place-items-center rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-center hover:bg-forest-50/50">
          <span><span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-white text-forest-600 shadow-sm"><ImagePlus size={20} /></span><strong className="mt-3 block text-xs text-slate-700">{fileName || "Choose an item photo"}</strong><small className="mt-1 block text-[10px] text-slate-400">PNG, JPG, or WEBP · local demo only</small></span>
          <Input className="sr-only" type="file" accept="image/*" onChange={chooseFile} />
        </label>
        <Button className="mt-4 w-full justify-between" onClick={analyze} disabled={!fileName || analyzing}>{analyzing ? <><LoaderCircle size={14} className="animate-spin" /> Reading clues...</> : <><Sparkles size={14} /> Analyze image <span>→</span></>}</Button>
      </Card>
      <Card className="p-5">
        <div className="flex items-center gap-2"><ScanSearch size={16} className="text-forest-600" /><h2 className="text-sm font-semibold text-slate-800">Analysis notes</h2></div>
        {result ? <div className="mt-5 grid gap-3"><div className="rounded-lg bg-forest-50 p-4"><p className="text-[9px] font-bold uppercase tracking-wider text-forest-700">Suggested category</p><p className="mt-2 text-lg font-semibold text-forest-900">{result.category}</p></div><div className="grid grid-cols-2 gap-3"><div className="rounded-lg bg-slate-50 p-3"><small className="text-[9px] text-slate-400">Likely color</small><p className="mt-1 text-xs font-semibold text-slate-700">{result.color}</p></div><div className="rounded-lg bg-slate-50 p-3"><small className="text-[9px] text-slate-400">Confidence</small><p className="mt-1 text-xs font-semibold text-slate-700">{result.confidence}%</p></div></div><p className="text-[9px] leading-relaxed text-slate-400">{result.note}</p></div> : <div className="mt-5 grid min-h-40 place-items-center rounded-xl bg-slate-50 px-5 text-center text-[10px] leading-relaxed text-slate-400">Your item clues will appear here. Keep private details out of public image descriptions.</div>}
      </Card>
    </div>
  );
}
