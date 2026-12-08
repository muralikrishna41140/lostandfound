import Link from "next/link";
import { ArrowDown, ArrowRight, BadgeCheck, BookOpenCheck, HandHeart, MapPin, ShieldCheck, Smartphone } from "lucide-react";
import { HeroIllustration } from "@/components/home/hero-illustration";
import { HeroSearch } from "@/components/home/hero-search";
import { CommunitySections } from "@/components/home/community-sections";
import { ItemCard } from "@/components/items/item-card";
import { PublicHeader } from "@/components/layout/public-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Button } from "@/components/ui/button";
import { initialReports } from "@/data/reports";

const steps = [
  { number: "01", icon: MapPin, title: "Share what happened", description: "Post a quick report with a few details and where you last saw it." },
  { number: "02", icon: Smartphone, title: "Let your neighbors help", description: "FindIt surfaces nearby reports that look like a promising match." },
  { number: "03", icon: BadgeCheck, title: "Make the reunion", description: "Connect safely, confirm the details, and get your item back." },
];

export default function HomePage() {
  return (
    <>
      <PublicHeader />
      <main>
        <section className="hero" id="home">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">⌖ &nbsp; A COMMUNITY THAT LOOKS OUT FOR YOU</p>
              <h1>Lost<br />something?<br /><em>Start here.</em></h1>
              <p className="hero-description">The easiest way to find what’s lost — and return what isn’t yours. Search your neighborhood or share a find.</p>
              <HeroSearch />
              <Link className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-forest-700 underline decoration-forest-700/40 underline-offset-4" href="/report/lost">
                Need to post a report? <ArrowDown size={13} />
              </Link>
            </div>
            <HeroIllustration />
          </div>
        </section>

        <section className="impact-strip" aria-label="FindIt community impact">
          <p>Good neighbors make all the difference.</p>
          <div className="impact-stat"><strong>2,400+</strong><small>items reunited</small></div>
          <div className="impact-stat"><strong>86%</strong><small>found their way home</small></div>
          <div className="impact-stat"><strong>120+</strong><small>local communities</small></div>
        </section>

        <section className="section-wrap" id="how-it-works">
          <div className="section-heading">
            <p className="eyebrow">A LITTLE HELP GOES A LONG WAY</p>
            <h2>From lost to <em className="display-serif">found.</em></h2>
            <p>Three simple steps bring the right people together.</p>
          </div>
          <div className="steps-grid">
            {steps.map(({ number, icon: Icon, title, description }) => (
              <article className="step-card" key={number}>
                <span className="float-right text-[10px] font-bold tracking-widest text-slate-400">{number}</span>
                <div className="step-icon"><Icon size={21} strokeWidth={1.7} /></div>
                <h3>{title}</h3><p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="report-section">
          <div className="section-wrap">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
              <div className="section-heading !mx-0 !mb-0 text-left">
                <p className="eyebrow">AROUND THE NEIGHBORHOOD</p>
                <h2>Recently <em className="display-serif">reported.</em></h2>
                <p>Small things can mean a lot. Maybe you’ve seen one?</p>
              </div>
              <Button asChild variant="secondary"><Link href="/explore">Explore reports <ArrowRight size={14} /></Link></Button>
            </div>
            <div className="report-grid">
              {initialReports.slice(0, 3).map((item) => <ItemCard item={item} key={item.id} />)}
            </div>
          </div>
        </section>

        <section className="section-wrap">
          <div className="grid items-center gap-12 rounded-2xl border border-[#e7e4da] bg-[#fffefa] p-7 sm:grid-cols-2 sm:p-12">
            <div>
              <p className="eyebrow">A LITTLE SMARTER, A LOT MORE HUMAN</p>
              <h2 className="text-3xl font-semibold tracking-tight text-forest-900">A good match starts with a few clues.</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-slate-500">FindIt compares location, category, timing, and the details people share to bring promising reports together — while keeping personal contact information private.</p>
              <Button asChild className="mt-6"><Link href="/dashboard/matches">See how matching works <ArrowRight size={14} /></Link></Button>
            </div>
            <div className="rounded-2xl bg-forest-900 p-6 text-white shadow-soft">
              <div className="flex items-center justify-between"><span className="text-xs font-semibold">Possible match</span><span className="rounded-full bg-emerald-100/15 px-3 py-1 text-[10px] text-emerald-100">94% match</span></div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/10 p-4"><span className="text-[9px] uppercase tracking-wider text-emerald-100/70">You lost</span><strong className="mt-2 block text-sm">Silver keyring</strong><small className="mt-1 block text-[10px] text-white/60">Oakwood · Monday</small></div>
                <div className="rounded-xl bg-white/10 p-4"><span className="text-[9px] uppercase tracking-wider text-emerald-100/70">Someone found</span><strong className="mt-2 block text-sm">Silver item</strong><small className="mt-1 block text-[10px] text-white/60">Oakwood · Tuesday</small></div>
              </div>
              <p className="mt-4 flex items-center gap-2 text-[10px] text-emerald-100/80"><ShieldCheck size={14} /> Ownership details are kept private.</p>
            </div>
          </div>
        </section>

        <section className="community-banner">
          <div>
            <p className="eyebrow">IT TAKES A NEIGHBORHOOD</p>
            <h2>Be the reason<br />it gets <em>home.</em></h2>
            <p>Every report is a small act of kindness. Join the people helping good things find their way back.</p>
            <Button asChild variant="light"><Link href="/report/found">I found something <ArrowRight size={15} /></Link></Button>
          </div>
          <div className="orbit-art" aria-hidden="true"><HandHeart size={55} strokeWidth={1.3} /></div>
        </section>

        <section className="section-wrap">
          <div className="section-heading">
            <p className="eyebrow">SAFE BY DESIGN</p><h2>Kindness, with <em className="display-serif">care.</em></h2>
            <p>Helpful connections should feel safe from the first report to the handover.</p>
          </div>
          <div className="steps-grid">
            <article className="step-card"><ShieldCheck className="text-forest-600" size={23} /><h3>Private by default</h3><p>Keep sensitive details to yourself while you verify a potential match.</p></article>
            <article className="step-card"><MapPin className="text-forest-600" size={23} /><h3>Meet somewhere public</h3><p>Coordinate a handover in a familiar, well-lit community location.</p></article>
            <article className="step-card"><BookOpenCheck className="text-forest-600" size={23} /><h3>Verify before you share</h3><p>Use details only the real owner would know to confirm an item.</p></article>
          </div>
        </section>
        <CommunitySections />
      </main>
      <SiteFooter />
    </>
  );
}
