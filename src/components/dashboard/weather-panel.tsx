import { CloudSun, Droplets, MapPin, Wind } from "lucide-react";
import { Card } from "@/components/ui/card";

export function WeatherPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-[.8fr_1.2fr]">
      <Card className="bg-forest-900 p-6 text-white">
        <p className="text-[9px] font-bold uppercase tracking-wider text-emerald-100/70">Willow Creek · demo conditions</p>
        <div className="mt-5 flex items-center justify-between"><div><p className="text-5xl font-semibold tracking-tight">18°</p><p className="mt-2 text-xs text-emerald-100/80">Partly cloudy</p></div><CloudSun size={50} strokeWidth={1.3} className="text-amber-200" /></div>
        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-4 text-[10px] text-emerald-100/80"><span className="flex items-center gap-2"><Droplets size={13} />Humidity 62%</span><span className="flex items-center gap-2"><Wind size={13} />Wind 8 km/h</span></div>
      </Card>
      <Card className="p-5">
        <div className="panel-header"><div><h2>Helpful location context</h2><p>Demo-only context for planning a safe, comfortable handover</p></div><MapPin size={16} className="text-forest-600" /></div>
        <div className="grid gap-3">
          <div className="rounded-lg bg-forest-50 p-4"><strong className="text-xs text-forest-800">Good conditions for a public meet-up</strong><p className="mt-1 text-[10px] leading-relaxed text-forest-700/80">Mild and dry this afternoon. The Willow Creek Student Center desk is staffed until 7 PM.</p></div>
          <div className="rounded-lg border border-slate-100 p-4"><strong className="text-xs text-slate-700">Report context</strong><p className="mt-1 text-[10px] leading-relaxed text-slate-500">If an item may have been left outside during rain, check with nearby indoor desks and building reception first.</p></div>
        </div>
        <p className="mt-4 text-[9px] text-slate-400">Weather is illustrative sample data and is not an external forecast.</p>
      </Card>
    </div>
  );
}
