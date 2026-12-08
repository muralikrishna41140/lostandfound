import Link from "next/link";
import { ArrowRight, Building2, CalendarDays, MapPin, ShieldCheck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const testimonials = [
  { quote: "I posted about my dad’s old camera on my way home. By dinner, someone had spotted it at the library desk.", name: "Maya R.", detail: "Oakwood neighbor" },
  { quote: "The campus board made it easy to return a student’s wallet without putting anyone’s personal information out there.", name: "Jordan L.", detail: "Willow Creek volunteer" },
  { quote: "Our weekend market used to have a cardboard lost-and-found box. Now people can actually find what’s inside it.", name: "Priya S.", detail: "Riverside market organizer" },
];

const faqs = [
  ["Is FindIt free to use?", "Yes. Posting a lost or found report and browsing community boards is free in this demo."],
  ["How do you protect an owner’s privacy?", "A public report only shows neighborhood-level details. Owners can keep distinctive clues private and share them through verification."],
  ["What should I do before meeting a finder?", "Confirm an identifying detail, choose a staffed public location, and tell someone you trust where you’re going."],
];

export function CommunitySections() {
  return (
    <>
      <section className="section-wrap">
        <div className="grid gap-7 md:grid-cols-[.8fr_1.2fr] md:items-center">
          <div><p className="eyebrow">MADE FOR THE PLACES WE SHARE</p><h2 className="text-3xl font-semibold tracking-tight text-forest-900">One board for your <em className="display-serif">whole community.</em></h2><p className="mt-4 text-sm leading-6 text-slate-500">Bring students, neighbors, campus teams, and local organizers together around a kinder way to find lost belongings.</p><Button asChild className="mt-5"><Link href="/dashboard/community">Explore communities <ArrowRight size={14} /></Link></Button></div>
          <div className="grid gap-3 sm:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-white p-5"><Building2 size={20} className="text-forest-600" /><h3 className="mt-4 text-sm font-semibold text-slate-800">Campus communities</h3><p className="mt-2 text-[10px] leading-relaxed text-slate-500">A home for campus reports, help desks, and student volunteers.</p><span className="mt-4 inline-flex items-center gap-1 text-[9px] text-slate-400"><Users size={11} /> 1,830 members</span></article>
            <article className="rounded-xl border border-slate-200 bg-white p-5"><MapPin size={20} className="text-forest-600" /><h3 className="mt-4 text-sm font-semibold text-slate-800">Neighborhood boards</h3><p className="mt-2 text-[10px] leading-relaxed text-slate-500">Help nearby people turn a lucky find into a happy reunion.</p><span className="mt-4 inline-flex items-center gap-1 text-[9px] text-slate-400"><Users size={11} /> 620 members</span></article>
            <article className="rounded-xl border border-slate-200 bg-white p-5 sm:col-span-2"><CalendarDays size={20} className="text-forest-600" /><h3 className="mt-4 text-sm font-semibold text-slate-800">Public spaces & events</h3><p className="mt-2 max-w-lg text-[10px] leading-relaxed text-slate-500">Give a festival, market, park, or community gathering a shared place to post updates and get belongings back to their owners.</p><Link className="mt-4 inline-flex items-center gap-1 text-[10px] font-semibold text-forest-700" href="/dashboard/events">See upcoming community events <ArrowRight size={12} /></Link></article>
          </div>
        </div>
      </section>
      <section className="border-y border-slate-200/70 bg-white/70">
        <div className="section-wrap !py-16">
          <div className="section-heading"><p className="eyebrow">GOOD THINGS COME BACK AROUND</p><h2>Neighbors helping <em className="display-serif">neighbors.</em></h2></div>
          <div className="grid gap-3 md:grid-cols-3">
            {testimonials.map((testimonial) => <blockquote key={testimonial.name} className="rounded-xl border border-slate-200 bg-white p-5"><p className="text-xs leading-relaxed text-slate-600">“{testimonial.quote}”</p><footer className="mt-5"><strong className="block text-[10px] text-slate-800">{testimonial.name}</strong><span className="mt-1 block text-[9px] text-slate-400">{testimonial.detail}</span></footer></blockquote>)}
          </div>
        </div>
      </section>
      <section className="section-wrap">
        <div className="section-heading"><p className="eyebrow">A FEW THINGS PEOPLE ASK</p><h2>FindIt, <em className="display-serif">explained.</em></h2></div>
        <div className="mx-auto max-w-3xl divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white px-5">
          {faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </div>
        <p className="mt-6 flex items-center justify-center gap-2 text-[10px] text-slate-500"><ShieldCheck size={14} className="text-forest-600" />More safety guidance is available in the <Link className="font-semibold text-forest-700 underline" href="/dashboard/help">help & safety center</Link>.</p>
      </section>
    </>
  );
}
