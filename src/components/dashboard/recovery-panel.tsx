"use client";

import { Check, HandHeart, RotateCcw } from "lucide-react";
import { usePersistedState } from "@/hooks/use-persisted-state";
import { advanceRecovery, RECOVERY_STORAGE_KEY } from "@/services/workflow-service";
import { initialRecoverySteps } from "@/data/workspace";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { RecoveryStep } from "@/types";

export function RecoveryPanel() {
  const [steps, setSteps] = usePersistedState<RecoveryStep[]>(RECOVERY_STORAGE_KEY, initialRecoverySteps);
  const done = steps.filter((step) => step.completed).length;
  const complete = done === steps.length;
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
      <Card className="p-5 sm:p-7">
        <div className="mb-7 flex flex-wrap items-start justify-between gap-3"><div><p className="mb-1 text-[9px] font-bold uppercase tracking-wider text-forest-600">Recovery journey · silver keyring</p><h2 className="text-lg font-semibold text-slate-800">A few steps closer to home.</h2></div><span className="status-pill warm">{complete ? "Returned" : "In progress"}</span></div>
        <div className="timeline">
          {steps.map((step) => <div className={`timeline-step ${step.completed ? "complete" : ""}`} key={step.id}><span className="timeline-dot">{step.completed ? <Check size={12} /> : <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />}</span><div><h3>{step.title}</h3><p>{step.description}</p></div></div>)}
        </div>
      </Card>
      <Card className="h-max p-5">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-forest-50 text-forest-600"><HandHeart size={18} /></div>
        <h3 className="mt-3 text-sm font-semibold text-slate-800">Recovery progress</h3>
        <p className="mt-1 text-[10px] text-slate-500">{done} of {steps.length} steps completed</p>
        <div className="progress-track mt-4"><span style={{ width: `${(done / steps.length) * 100}%` }} /></div>
        <Button className="mt-5 w-full justify-between" disabled={complete} onClick={() => setSteps(advanceRecovery(steps))}>{complete ? "Journey complete" : "Continue recovery"} {!complete && <span>→</span>}</Button>
        <Button variant="ghost" className="mt-2 w-full" onClick={() => setSteps(initialRecoverySteps)}><RotateCcw size={12} />Reset demo journey</Button>
        <p className="mt-3 text-[9px] leading-relaxed text-slate-400">For your safety, agree on a public location and confirm the item before closing the report.</p>
      </Card>
    </div>
  );
}
