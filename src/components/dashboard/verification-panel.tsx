"use client";

import { CheckCircle2, LockKeyhole, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { verifyOwnership } from "@/services/workflow-service";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/input";

const questions = [
  "What detail is unique to your item that you haven’t shared publicly?",
  "Where were you when you last remember having it?",
  "What small identifying mark, accessory, or contents could confirm it’s yours?",
];

export function VerificationPanel() {
  const [answers, setAnswers] = useState(["", "", ""]);
  const [message, setMessage] = useState("");
  const [verified, setVerified] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = verifyOwnership(answers.join(" "));
    setMessage(result.message);
    setVerified(result.passed);
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
      <Card className="p-5 sm:p-6">
        <div className="mb-5 flex items-start gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-forest-50 text-forest-600"><ShieldCheck size={19} /></span><div><h2 className="text-sm font-semibold text-slate-800">Prove it’s yours, privately</h2><p className="mt-1 text-[10px] leading-relaxed text-slate-500">Your answers are not shown on the public board. Share details only the real owner would know.</p></div></div>
        {verified ? (
          <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-5"><CheckCircle2 className="text-emerald-700" size={22} /><h3 className="mt-3 text-sm font-semibold text-emerald-900">Your answers are ready for review</h3><p className="mt-1 text-[10px] leading-relaxed text-emerald-800">{message}</p></div>
        ) : (
          <form onSubmit={submit} className="grid gap-4">
            {questions.map((question, index) => <label className="field" key={question}>{question}<Textarea required minLength={4} value={answers[index]} onChange={(event) => setAnswers(answers.map((answer, answerIndex) => answerIndex === index ? event.target.value : answer))} placeholder="Keep this specific to your item..." /></label>)}
            {message && <p role="status" className="text-[10px] text-amber-700">{message}</p>}
            <Button type="submit" className="w-full sm:w-max">Submit private answers</Button>
          </form>
        )}
      </Card>
      <Card className="h-max bg-[#f7faf6] p-5">
        <LockKeyhole className="text-forest-600" size={20} />
        <h3 className="mt-3 text-xs font-semibold text-slate-800">A safer handover starts here</h3>
        <ul className="mt-3 grid gap-3 text-[10px] leading-relaxed text-slate-600">
          <li>Never share full ID numbers or financial information.</li>
          <li>Keep one or two identifying details private until verification.</li>
          <li>Meet in a staffed, public place for the return.</li>
          <li>If anything feels off, stop and ask your community moderator for help.</li>
        </ul>
      </Card>
    </div>
  );
}
