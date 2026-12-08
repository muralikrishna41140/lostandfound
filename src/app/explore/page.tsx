import { PublicHeader } from "@/components/layout/public-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ReportBrowser } from "@/components/items/report-browser";

export default async function ExplorePage({ searchParams }: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const params = await searchParams;
  return (
    <>
      <PublicHeader />
      <main className="section-wrap min-h-[72vh]">
        <div className="mb-8">
          <p className="eyebrow">THE NEIGHBORHOOD BOARD</p>
          <h1 className="text-4xl font-semibold tracking-tight text-forest-900">Explore reports</h1>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500">Search nearby lost and found items. A familiar detail could help something find its way home.</p>
        </div>
        <ReportBrowser initialQuery={params.q ?? ""} initialCategory={params.category ?? "all"} />
      </main>
      <SiteFooter />
    </>
  );
}
