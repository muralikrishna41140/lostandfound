"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  CircleHelp,
  Clock3,
  HeartHandshake,
  MapPin,
  PackageSearch,
  Sparkles,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { PageHeading } from "@/components/dashboard/page-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { initialReports, initialMatches } from "@/data/reports";

const trend = [
  { week: "Nov 10", reports: 14, returned: 8 },
  { week: "Nov 17", reports: 22, returned: 15 },
  { week: "Nov 24", reports: 18, returned: 13 },
  { week: "Dec 1", reports: 29, returned: 22 },
  { week: "Dec 8", reports: 25, returned: 19 },
];

const metrics = [
  { label: "Your reports", value: "04", note: "2 lost · 2 found", icon: PackageSearch },
  { label: "Possible matches", value: "03", note: "1 needs your attention", icon: Sparkles },
  { label: "Items reunited", value: "02", note: "+1 this month", icon: HeartHandshake },
  { label: "Kindness points", value: "240", note: "40 to next reward", icon: CheckCircle2 },
];

export function DashboardOverview() {
  return (
    <>
      <PageHeading
        title="Good morning, Sam"
        description="Here’s what’s happening around Willow Creek and your nearby communities."
        actions={<Button asChild><Link href="/report/lost">+ New report</Link></Button>}
      />
      <div className="dashboard-grid">
        {metrics.map(({ label, value, note, icon: Icon }, index) => (
          <Card className="metric-card" key={label}>
            <div className="metric-top"><span>{label}</span><span className="metric-icon"><Icon size={15} /></span></div>
            <p className="metric-value">{value}</p>
            <p className="metric-note">{index === 2 ? <strong>{note.split(" ")[0]}</strong> : note}</p>
          </Card>
        ))}
      </div>
      <div className="workspace-panels">
        <Card className="panel">
          <div className="panel-header"><div><h2>Community impact</h2><p>Reports and reunions in your network</p></div><Link href="/dashboard/analytics" className="panel-link">View analytics <ArrowUpRight size={12} className="inline" /></Link></div>
          <div className="chart-wrap">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend} margin={{ top: 10, right: 4, bottom: 0, left: -22 }}>
                <defs><linearGradient id="reportsFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#70a67c" stopOpacity={0.25} /><stop offset="95%" stopColor="#70a67c" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid stroke="#eef1ec" vertical={false} />
                <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: "#98a199", fontSize: 9 }} />
                <Tooltip contentStyle={{ border: "1px solid #e6ebe5", borderRadius: 9, fontSize: 11 }} />
                <Area type="monotone" dataKey="reports" stroke="#47785b" strokeWidth={2} fill="url(#reportsFill)" />
                <Area type="monotone" dataKey="returned" stroke="#d3a75c" strokeWidth={2} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-5 text-[9px] text-slate-500"><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-forest-600" />Reports</span><span><i className="mr-1 inline-block h-2 w-2 rounded-full bg-amber-500" />Returned</span></div>
        </Card>
        <Card className="panel">
          <div className="panel-header"><div><h2>Matches to review</h2><p>We found a few promising leads</p></div><Link href="/dashboard/matches" className="panel-link">View all</Link></div>
          <div className="mini-list">
            {initialMatches.slice(0, 3).map((match) => (
              <div className="mini-list-row" key={match.id}>
                <div className="mini-list-icon"><Sparkles size={16} /></div>
                <div className="mini-list-main"><strong>{match.title}</strong><small><MapPin size={10} className="mr-1 inline" />{match.location}</small></div>
                <span className="status-pill good">{match.confidence}%</span>
              </div>
            ))}
          </div>
          <Button asChild variant="soft" size="sm" className="mt-2 w-full"><Link href="/dashboard/matches">Review matches <ArrowUpRight size={13} /></Link></Button>
        </Card>
      </div>
      <div className="workspace-panels">
        <Card className="panel">
          <div className="panel-header"><div><h2>Recent neighborhood activity</h2><p>A little help goes a long way</p></div><Link href="/explore" className="panel-link">Browse reports</Link></div>
          <div className="mini-list">
            {initialReports.slice(0, 4).map((item) => (
              <div className="mini-list-row" key={item.id}>
                <div className="mini-list-icon"><MapPin size={15} /></div>
                <div className="mini-list-main"><strong>{item.title}</strong><small>{item.location}</small></div>
                <span className={`status-pill ${item.kind === "found" ? "good" : "warm"}`}>{item.kind}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="panel">
          <div className="panel-header"><div><h2>Your next steps</h2><p>Keep your recovery moving</p></div></div>
          <div className="mini-list">
            <div className="mini-list-row"><div className="mini-list-icon"><Clock3 size={15} /></div><div className="mini-list-main"><strong>Confirm the possible match</strong><small>Answer a private ownership question</small></div></div>
            <div className="mini-list-row"><div className="mini-list-icon"><CircleHelp size={15} /></div><div className="mini-list-main"><strong>Choose a safe handover</strong><small>Meet somewhere public and familiar</small></div></div>
          </div>
          <Button asChild variant="secondary" size="sm" className="mt-2 w-full"><Link href="/dashboard/recovery">Open recovery journey</Link></Button>
        </Card>
      </div>
    </>
  );
}
