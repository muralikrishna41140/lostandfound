"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SignInForm() {
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();
  return (
    <section className="auth-card">
      <p className="eyebrow">WELCOME BACK, NEIGHBOR</p>
      <h1>{submitted ? "Check your inbox." : "Good to see you."}</h1>
      <p>{submitted ? "Demo sign-in is ready. Continue to your personal FindIt workspace." : "Sign in to keep track of your reports, matches, and messages."}</p>
      {submitted ? (
        <Button className="w-full justify-between" onClick={() => router.push("/dashboard")}>Continue to dashboard <ArrowRight size={15} /></Button>
      ) : (
        <form className="grid gap-4" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
          <label className="field">Email address<Input type="email" placeholder="you@example.com" autoComplete="email" required /></label>
          <Button type="submit" className="w-full justify-between">Continue with email <Mail size={15} /></Button>
        </form>
      )}
      <p className="mt-5 flex items-start gap-2 !text-[10px]"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-forest-600" />This interactive demo uses local mock data. No account is created and no email is sent.</p>
    </section>
  );
}
