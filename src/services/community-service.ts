import type { Community, CommunityEvent } from "@/types";

export const COMMUNITY_STORAGE_KEY = "findit:communities";
export const EVENT_STORAGE_KEY = "findit:events";

export function toggleCommunityMembership(communities: Community[], id: string) {
  return communities.map((community) => community.id === id ? { ...community, joined: !community.joined } : community);
}

export function toggleEventAttendance(events: CommunityEvent[], id: string) {
  return events.map((event) => event.id === id ? { ...event, joined: !event.joined, attendees: event.attendees + (event.joined ? -1 : 1) } : event);
}
