"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Activity, Bell, Check, CheckCheck, Gift, MessageCircle, Send, ShieldCheck, Sparkles, UserRound } from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { initialNotifications, demoProfile } from "@/data/workspace";
import { categoryImpact, communityTrend } from "@/data/analytics";
import { usePersistedState } from "@/hooks/use-persisted-state";
import { initials } from "@/lib/utils";
import { markAllNotificationsRead, markNotificationRead, NOTIFICATIONS_STORAGE_KEY } from "@/services/notification-service";
import { PROFILE_STORAGE_KEY, SETTINGS_STORAGE_KEY, MESSAGE_STORAGE_KEY, updateProfile, formatPoints } from "@/services/account-service";
import { redeemReward, rewardOptions } from "@/services/reward-service";
import type { AppNotification, UserProfile } from "@/types";

const conversations = [
  { id: "jordan", name: "Jordan Lee", preview: "I found a blue tag attached to the keys. Is that yours?", time: "10:42 AM" },
  { id: "helpdesk", name: "Willow Creek Help Desk", preview: "Your report has been added to the campus board.", time: "Yesterday" },
];

export function NotificationsPanel() {
  const [notifications, setNotifications] = usePersistedState<AppNotification[]>(NOTIFICATIONS_STORAGE_KEY, initialNotifications);
  const unread = notifications.filter((notification) => !notification.read).length;
  return (
    <Card className="p-5">
      <div className="panel-header"><div><h2>{unread ? `${unread} new updates` : "You’re all caught up"}</h2><p>Updates from your reports and communities</p></div><Button size="sm" variant="secondary" onClick={() => setNotifications(markAllNotificationsRead(notifications))}><CheckCheck size={13} />Mark all read</Button></div>
      <div className="row-list">
        {notifications.map((notification) => (
          <div className="data-row" key={notification.id}>
            <span className="mini-list-icon">{notification.tone === "match" ? <Sparkles size={16} /> : notification.tone === "reward" ? <Gift size={16} /> : <Bell size={16} />}</span>
            <div className="data-row-content"><strong>{notification.title}</strong><p>{notification.description}</p></div>
            <div className="data-row-side"><small>{notification.time}</small>{notification.read ? <span className="text-[9px] text-slate-400">Read</span> : <Button size="sm" variant="ghost" onClick={() => setNotifications(markNotificationRead(notifications, notification.id))}><Check size={12} />Mark read</Button>}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}

type MessageStore = Record<string, string[]>;
export function MessagesPanel() {
  const [active, setActive] = useState(conversations[0].id);
  const [draft, setDraft] = useState("");
  const [messages, setMessages] = usePersistedState<MessageStore>(MESSAGE_STORAGE_KEY, {});
  const current = conversations.find((conversation) => conversation.id === active) ?? conversations[0];
  const sentMessages = messages[active] ?? [];
  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.trim()) return;
    setMessages({ ...messages, [active]: [...sentMessages, draft.trim()] });
    setDraft("");
  }
  return (
    <Card className="grid min-h-[440px] overflow-hidden md:grid-cols-[250px_1fr]">
      <aside className="border-b border-slate-100 p-4 md:border-b-0 md:border-r">
        <h2 className="mb-3 text-xs font-semibold text-slate-700">Conversations</h2>
        {conversations.map((conversation) => <button key={conversation.id} onClick={() => setActive(conversation.id)} className={`mb-1 w-full rounded-lg p-3 text-left ${active === conversation.id ? "bg-forest-50" : "hover:bg-slate-50"}`}><strong className="block text-[10px] text-slate-700">{conversation.name}</strong><span className="mt-1 block truncate text-[9px] text-slate-400">{conversation.preview}</span></button>)}
      </aside>
      <div className="flex min-h-[350px] flex-col p-4 sm:p-5">
        <div className="border-b border-slate-100 pb-3"><h2 className="text-xs font-semibold text-slate-800">{current.name}</h2><p className="mt-1 text-[9px] text-slate-400">About a neighborhood report · Keep personal details private</p></div>
        <div className="flex flex-1 flex-col justify-end gap-3 py-5">
          <div className="max-w-[85%] self-start rounded-xl rounded-bl-sm bg-slate-100 p-3 text-[10px] leading-relaxed text-slate-600">{current.preview}</div>
          {sentMessages.map((message, index) => <div key={`${message}-${index}`} className="max-w-[85%] self-end rounded-xl rounded-br-sm bg-forest-700 p-3 text-[10px] leading-relaxed text-white">{message}</div>)}
        </div>
        <form onSubmit={send} className="flex gap-2 border-t border-slate-100 pt-4"><Input aria-label="Message" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Write a kind, helpful reply..." /><Button size="icon" aria-label="Send message"><Send size={14} /></Button></form>
      </div>
    </Card>
  );
}

export function RewardsPanel() {
  const [profile, setProfile] = usePersistedState<UserProfile>(PROFILE_STORAGE_KEY, demoProfile);
  const points = profile.points;
  const [message, setMessage] = useState("");
  function redeem(cost: number, name: string) {
    const remaining = redeemReward(points, cost);
    if (remaining === null) { setMessage("You need a few more kindness points for that reward."); return; }
    setProfile(updateProfile(profile, { points: remaining }));
    setMessage(`${name} redeemed — thanks for making your neighborhood kinder.`);
  }
  return (
    <>
      <Card className="mb-4 flex flex-wrap items-center justify-between gap-5 bg-forest-900 p-6 text-white">
        <div><p className="text-[9px] font-bold uppercase tracking-wider text-emerald-100/70">Your kindness balance</p><p className="mt-2 text-4xl font-semibold tracking-tight">{formatPoints(points)} <span className="text-base font-normal text-emerald-100/80">points</span></p><p className="mt-2 text-[10px] text-emerald-100/70">Earn points when you help return someone’s item.</p></div>
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-amber-200"><Gift size={27} /></span>
      </Card>
      {message && <p role="status" className="mb-4 rounded-lg bg-forest-50 p-3 text-[10px] text-forest-800">{message}</p>}
      <div className="feature-grid">
        {rewardOptions.map((reward) => <Card className="reward-card p-5" key={reward.id}><Gift className="text-forest-600" size={18} /><h3 className="mt-4">{reward.name}</h3><p>{reward.description}</p><Button variant="secondary" size="sm" onClick={() => redeem(reward.points, reward.name)}>{reward.points} points · Redeem</Button></Card>)}
      </div>
    </>
  );
}

export function ProfilePanel() {
  const [profile, setProfile] = usePersistedState<UserProfile>(PROFILE_STORAGE_KEY, demoProfile);
  const [saved, setSaved] = useState(false);
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setProfile(updateProfile(profile, { name: String(data.get("name")), email: String(data.get("email")), community: String(data.get("community")) }));
    setSaved(true);
  }
  return (
    <div className="grid gap-4 lg:grid-cols-[.65fr_1.35fr]">
      <Card className="h-max p-5 text-center"><span className="avatar mx-auto !h-16 !w-16 !text-lg">{initials(profile.name)}</span><h2 className="mt-3 text-sm font-semibold text-slate-800">{profile.name}</h2><p className="mt-1 text-[10px] text-slate-500">{profile.community}</p><div className="mt-5 grid grid-cols-2 gap-2"><div className="rounded-lg bg-slate-50 p-3"><strong className="block text-lg text-forest-700">{profile.recovered}</strong><small className="text-[9px] text-slate-500">reunited</small></div><div className="rounded-lg bg-slate-50 p-3"><strong className="block text-lg text-forest-700">{profile.helped}</strong><small className="text-[9px] text-slate-500">neighbors helped</small></div></div></Card>
      <Card className="p-5"><div className="mb-4 flex items-center gap-2"><UserRound size={16} className="text-forest-600" /><h2 className="text-xs font-semibold text-slate-800">Profile details</h2></div><form className="settings-form" onSubmit={save}><label className="field">Display name<Input name="name" defaultValue={profile.name} required /></label><label className="field">Email address<Input name="email" type="email" defaultValue={profile.email} required /></label><label className="field">Primary community<Input name="community" defaultValue={profile.community} required /></label><Button size="sm" className="w-max">Save profile</Button>{saved && <p role="status" className="text-[10px] text-emerald-700">Your profile is saved on this device.</p>}</form></Card>
    </div>
  );
}

type Preferences = { matchUpdates: boolean; communityDigest: boolean; recoveryReminders: boolean };
export function SettingsPanel() {
  const [preferences, setPreferences] = usePersistedState<Preferences>(SETTINGS_STORAGE_KEY, { matchUpdates: true, communityDigest: true, recoveryReminders: true });
  const options: { key: keyof Preferences; title: string; detail: string }[] = [
    { key: "matchUpdates", title: "Potential match alerts", detail: "Let me know when a nearby report could be a match." },
    { key: "communityDigest", title: "Community roundup", detail: "A useful weekly summary of your neighborhood board." },
    { key: "recoveryReminders", title: "Recovery reminders", detail: "Gentle nudges when a handover needs a next step." },
  ];
  return <Card className="max-w-2xl p-5"><div className="mb-3"><h2 className="text-sm font-semibold text-slate-800">Notification preferences</h2><p className="mt-1 text-[10px] text-slate-500">Choose what you’d like FindIt to keep you in the loop about.</p></div>{options.map((option) => <div className="toggle-row" key={option.key}><div><strong>{option.title}</strong><small>{option.detail}</small></div><button role="switch" aria-checked={preferences[option.key]} aria-label={option.title} className={`toggle ${preferences[option.key] ? "on" : ""}`} onClick={() => setPreferences({ ...preferences, [option.key]: !preferences[option.key] })}><span /></button></div>)}</Card>;
}

export function AnalyticsPanel() {
  return (
    <>
      <div className="dashboard-grid">
        {[["86", "items returned this month"], ["67%", "successful match rate"], ["128", "community reports"], ["12h", "average match time"]].map(([value, label]) => <Card className="metric-card" key={label}><div className="metric-top"><span>{label}</span><span className="metric-icon"><Activity size={14} /></span></div><p className="metric-value">{value}{value === "86" ? "+" : ""}</p><p className="metric-note"><strong>↑ 12%</strong> compared to last month</p></Card>)}
      </div>
      <div className="workspace-panels">
        <Card className="panel"><div className="panel-header"><div><h2>Reports and reunions</h2><p>A view of your community’s recent activity</p></div></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={communityTrend}><CartesianGrid stroke="#eef1ec" vertical={false} /><XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: "#98a199" }} /><Tooltip /><Area dataKey="reports" type="monotone" stroke="#47785b" fill="#dcecdf" strokeWidth={2} /><Area dataKey="returned" type="monotone" stroke="#d3a75c" fill="#f7efdf" strokeWidth={2} /></AreaChart></ResponsiveContainer></div></Card>
        <Card className="panel"><div className="panel-header"><div><h2>Reports by category</h2><p>Where neighbors need a hand</p></div></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><BarChart data={categoryImpact} layout="vertical" margin={{ left: 10 }}><CartesianGrid stroke="#eef1ec" horizontal={false} /><XAxis type="number" hide /><YAxis dataKey="category" type="category" width={82} axisLine={false} tickLine={false} tick={{ fontSize: 9, fill: "#738078" }} /><Tooltip /><Bar dataKey="value" fill="#588366" radius={[0,5,5,0]} barSize={13} /></BarChart></ResponsiveContainer></div></Card>
      </div>
    </>
  );
}

export function HelpPanel() {
  const faqs = [
    ["How do I know a found item is mine?", "Keep one or two distinctive details private. If a potential match appears, share those clues through the ownership verification flow before arranging a handover."],
    ["Where should we meet?", "Choose a staffed, public place such as a community center, campus help desk, or busy café. Avoid sharing a home address."],
    ["Can I remove my report?", "Open your report from the dashboard and contact your community moderator. This frontend demo keeps reports in local browser storage."],
    ["Does FindIt send real notifications?", "No. Notifications and sign-in are simulated locally for this product demo."],
  ];
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
      <Card className="p-5"><div className="panel-header"><div><h2>Frequently asked questions</h2><p>Thoughtful answers for safer reunions</p></div></div>{faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}</summary><p>{answer}</p></details>)}</Card>
      <Card className="h-max p-5"><ShieldCheck size={19} className="text-forest-600" /><h2 className="mt-3 text-sm font-semibold text-slate-800">Need a hand?</h2><p className="mt-2 text-[10px] leading-relaxed text-slate-500">Reach your campus or neighborhood moderator for help with a report or handover.</p><Button asChild size="sm" variant="secondary" className="mt-4 w-full"><Link href="/dashboard/messages"><MessageCircle size={13} />Message the help desk</Link></Button></Card>
    </div>
  );
}
