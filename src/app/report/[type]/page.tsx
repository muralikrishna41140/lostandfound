import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { ReportForm } from "@/components/forms/report-form";
import { PublicHeader } from "@/components/layout/public-header";
import { SiteFooter } from "@/components/layout/site-footer";
import type { ReportKind } from "@/types";

export default async function ReportPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  if (type !== "lost" && type !== "found") notFound();
  const kind: ReportKind = type;
  return (
    <>
      <PublicHeader />
      <main className="section-wrap max-w-3xl min-h-[72vh]">
        <Link href="/explore" className="mb-7 inline-flex items-center gap-2 text-xs font-medium text-slate-500 hover:text-forest-700"><ArrowLeft size={14} /> Back to reports</Link>
        <p className="eyebrow">A GOOD PLACE TO START</p>
        <h1 className="text-4xl font-semibold tracking-tight text-forest-900">{kind === "lost" ? "Let’s get it " : "You found a "}<em className="display-serif">{kind === "lost" ? "back." : "good thing."}</em></h1>
        <p className="mb-7 mt-3 max-w-xl text-sm leading-6 text-slate-500">{kind === "lost" ? "Share a few details so your neighbors can keep an eye out." : "A few details can help the right owner recognize their item."}</p>
        <ReportForm kind={kind} />
        <p className="mt-4 flex items-center gap-2 text-[10px] text-slate-500"><ShieldCheck size={14} className="text-forest-600" /> FindIt never displays your personal contact details publicly.</p>
      </main>
      <SiteFooter />
    </>
  );
}
