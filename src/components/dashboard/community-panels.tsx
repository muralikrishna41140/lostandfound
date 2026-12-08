"use client";

import { CalendarDays, MapPin, Users } from "lucide-react";
import Link from "next/link";
import { usePersistedState } from "@/hooks/use-persisted-state";
import { initialCommunities, initialEvents } from "@/data/workspace";
import { COMMUNITY_STORAGE_KEY, EVENT_STORAGE_KEY, toggleCommunityMembership, toggleEventAttendance } from "@/services/community-service";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Community, CommunityEvent } from "@/types";

export function CommunityPanel() {
  const [communities, setCommunities] = usePersistedState<Community[]>(COMMUNITY_STORAGE_KEY, initialCommunities);
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {communities.map((community) => (
        <Card className="p-5" key={community.id}>
          <div className="flex items-start justify-between"><span className="rounded-full bg-forest-50 px-2.5 py-1 text-[9px] font-semibold text-forest-700">{community.kind}</span><span className="text-[10px] text-slate-400">{community.reports} active reports</span></div>
          <h2 className="mt-4 text-sm font-semibold text-slate-800">{community.name}</h2>
          <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-500"><MapPin size={11} />{community.location}</p>
          <p className="mt-3 flex items-center gap-1 text-[10px] text-slate-500"><Users size={12} />{community.members.toLocaleString()} neighbors</p>
          <Button size="sm" variant={community.joined ? "secondary" : "default"} className="mt-4 w-full" onClick={() => setCommunities(toggleCommunityMembership(communities, community.id))}>{community.joined ? "Joined · Leave community" : "Join community"}</Button>
        </Card>
      ))}
      <Card className="flex items-center justify-between gap-4 bg-forest-50/60 p-5 md:col-span-2"><div><h2 className="text-sm font-semibold text-forest-900">Help look after your community board</h2><p className="mt-1 text-[10px] text-forest-800/70">Moderators can review reports and share a community invite.</p></div><Button asChild variant="secondary" size="sm"><Link href="/dashboard/community/manage">Manage community</Link></Button></Card>
    </div>
  );
}

export function EventsPanel() {
  const [events, setEvents] = usePersistedState<CommunityEvent[]>(EVENT_STORAGE_KEY, initialEvents);
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {events.map((event) => (
        <Card className="p-5" key={event.id}>
          <div className="flex items-center justify-between"><span className="rounded-full bg-amber-50 px-2.5 py-1 text-[9px] font-semibold text-amber-700">{event.category}</span><CalendarDays className="text-forest-600" size={16} /></div>
          <h2 className="mt-4 text-sm font-semibold text-slate-800">{event.name}</h2>
          <p className="mt-2 text-[10px] text-slate-500">{event.date}</p>
          <p className="mt-1 flex items-center gap-1 text-[10px] text-slate-500"><MapPin size={11} />{event.location}</p>
          <p className="mt-3 flex items-center gap-1 text-[10px] text-slate-500"><Users size={12} />{event.attendees.toLocaleString()} attending</p>
          <Button size="sm" variant={event.joined ? "secondary" : "default"} className="mt-4 w-full" onClick={() => setEvents(toggleEventAttendance(events, event.id))}>{event.joined ? "You’re going · Cancel" : "Join this event"}</Button>
        </Card>
      ))}
    </div>
  );
}

export function MapPanel() {
  return (
    <div className="grid gap-4 lg:grid-cols-[1.4fr_.6fr]">
      <div className="map-placeholder" role="img" aria-label="Demo map showing nearby lost and found reports">
        <span className="map-road one" /><span className="map-road two" />
        <span className="map-pin p1"><MapPin size={15} /></span><span className="map-pin p2"><MapPin size={15} /></span><span className="map-pin p3"><MapPin size={15} /></span>
        <span className="map-caption">Willow Creek & nearby · 12 reports</span>
      </div>
      <Card className="p-5">
        <h2 className="text-sm font-semibold text-slate-800">Nearby activity</h2>
        <p className="mt-1 text-[10px] text-slate-500">A neighborhood-level view protects precise locations.</p>
        <div className="mt-4 grid gap-3">
          {[["Oakwood", "4 active reports"], ["Willow Creek", "5 active reports"], ["Riverside Park", "3 active reports"]].map(([area, count]) => <div key={area} className="flex items-center justify-between border-t border-slate-100 pt-3"><span className="flex items-center gap-2 text-[10px] text-slate-700"><MapPin size={12} className="text-forest-600" />{area}</span><span className="text-[9px] text-slate-400">{count}</span></div>)}
        </div>
      </Card>
    </div>
  );
}
