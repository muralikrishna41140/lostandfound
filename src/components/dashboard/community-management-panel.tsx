"use client";

import { useState } from "react";
import { Check, Clipboard, ClipboardCheck, Flag, Users } from "lucide-react";
import { PageHeading } from "@/components/dashboard/page-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { initialReports } from "@/data/reports";
import { usePersistedState } from "@/hooks/use-persisted-state";

const pendingReports = initialReports.slice(0, 3).map((report) => ({ ...report, reviewed: false }));
const MODERATION_STORAGE_KEY = "findit:moderation";

export function CommunityManagementPanel() {
  const [reports, setReports] = usePersistedState(MODERATION_STORAGE_KEY, pendingReports);
  const [copied, setCopied] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");
  const pendingCount = reports.filter((report) => !report.reviewed).length;
  async function copyInvite() {
    try {
      await navigator.clipboard.writeText("WILLOW-NEIGHBOR");
      setCopied(true);
      setCopyMessage("Invite code copied to your clipboard.");
    } catch {
      setCopied(false);
      setCopyMessage("Clipboard access is unavailable here. Share this demo code: WILLOW-NEIGHBOR");
    }
  }
  return (
    <>
      <PageHeading title="Community management" description="A lightweight demo view for campus and neighborhood moderators." actions={<Button variant="secondary" onClick={copyInvite}>{copied ? <ClipboardCheck size={13} /> : <Clipboard size={13} />}{copied ? "Invite copied" : "Copy invite code"}</Button>} />
      <div className="dashboard-grid">
        <Card className="metric-card"><div className="metric-top"><span>Community members</span><Users size={15} /></div><p className="metric-value">1,830</p><p className="metric-note">Across Willow Creek College</p></Card>
        <Card className="metric-card"><div className="metric-top"><span>Reports awaiting review</span><Flag size={15} /></div><p className="metric-value">{pendingCount}</p><p className="metric-note">Sample moderation queue</p></Card>
        <Card className="metric-card"><div className="metric-top"><span>Items reunited</span><Check size={15} /></div><p className="metric-value">86</p><p className="metric-note">Community-wide this month</p></Card>
        <Card className="metric-card"><div className="metric-top"><span>Safety status</span><Check size={15} /></div><p className="metric-value text-xl">All clear</p><p className="metric-note">No urgent flags</p></Card>
      </div>
      <Card className="mt-4 p-5">
        {copyMessage && <p className="mb-3 text-[10px] text-forest-700" role="status">{copyMessage}</p>}
        <div className="panel-header"><div><h2>Report review queue</h2><p>Review suspicious or incomplete reports before they’re highlighted</p></div><Badge tone="warning">{pendingCount} pending</Badge></div>
        <div className="row-list">
          {reports.map((report) => <div className="data-row" key={report.id}><span className="mini-list-icon"><Flag size={15} /></span><div className="data-row-content"><strong>{report.title}</strong><p>{report.kind} · {report.location} · {report.category}</p></div><div className="data-row-side">{report.reviewed ? <Badge tone="success">Reviewed</Badge> : <Button size="sm" onClick={() => setReports(reports.map((item) => item.id === report.id ? { ...item, reviewed: true } : item))}>Approve report</Button>}</div></div>)}
        </div>
      </Card>
      <p className="mt-4 text-[9px] text-slate-400">Moderator actions update only the local demo state. Real community access control requires a backend.</p>
    </>
  );
}
