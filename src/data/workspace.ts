import type {
  AppNotification,
  Community,
  CommunityEvent,
  FeatureRow,
  RecoveryStep,
  UserProfile,
} from "@/types";

export const demoProfile: UserProfile = {
  name: "Sam Rivera",
  email: "sam.rivera@example.com",
  community: "Willow Creek College",
  points: 240,
  recovered: 2,
  helped: 5,
};

export const initialNotifications: AppNotification[] = [
  { id: "notice-01", title: "A promising match was found", description: "A silver item was reported near Oakwood Library.", time: "8 min ago", read: false, tone: "match" },
  { id: "notice-02", title: "Your report is getting attention", description: "Two neighbors have viewed your lost earbuds report.", time: "1 hour ago", read: false, tone: "community" },
  { id: "notice-03", title: "You earned 40 kindness points", description: "Thanks for helping a neighbor return their wallet.", time: "Yesterday", read: true, tone: "reward" },
  { id: "notice-04", title: "Recovery handover confirmed", description: "Meet at the Willow Creek student center at 4:30 PM.", time: "Yesterday", read: true, tone: "recovery" },
];

export const initialRecoverySteps: RecoveryStep[] = [
  { id: "recovery-01", title: "Potential match found", description: "FindIt noticed a nearby report that may be yours.", completed: true },
  { id: "recovery-02", title: "Confirm ownership", description: "Answer a few private questions about the item.", completed: true },
  { id: "recovery-03", title: "Choose a safe handover", description: "Agree on a public place and time with the finder.", completed: false },
  { id: "recovery-04", title: "Item returned", description: "Confirm the handover and celebrate the reunion.", completed: false },
];

export const initialCommunities: Community[] = [
  { id: "community-01", name: "Willow Creek College", location: "Willow Creek", members: 1830, reports: 26, joined: true, kind: "Campus" },
  { id: "community-02", name: "Oakwood Neighbors", location: "Oakwood", members: 620, reports: 14, joined: false, kind: "Neighborhood" },
  { id: "community-03", name: "Riverside Weekend Market", location: "Riverside Park", members: 390, reports: 8, joined: false, kind: "Event" },
];

export const initialEvents: CommunityEvent[] = [
  { id: "event-01", name: "Willow Creek Welcome Week", location: "Student Union Lawn", date: "Dec 12, 2026", attendees: 380, category: "Campus", joined: true },
  { id: "event-02", name: "Oakwood Winter Market", location: "Oakwood Square", date: "Dec 15, 2026", attendees: 240, category: "Neighborhood", joined: false },
  { id: "event-03", name: "Riverside Lantern Walk", location: "Riverside Park", date: "Dec 19, 2026", attendees: 510, category: "Public event", joined: false },
];

export const featureRows: Record<Exclude<string, "">, FeatureRow[]> = {
  messages: [
    { id: "message-01", title: "Jordan Lee", detail: "I found a blue tag attached to the keys. Is that yours?", status: "Unread", time: "10:42 AM" },
    { id: "message-02", title: "Willow Creek Help Desk", detail: "Your report has been added to the campus board.", status: "Replied", time: "Yesterday" },
  ],
  analytics: [
    { id: "analytics-01", title: "Reports this month", detail: "Lost and found reports in your communities", status: "128", time: "+18%" },
    { id: "analytics-02", title: "Successful reunions", detail: "Items safely returned to their owners", status: "86", time: "+12%" },
  ],
};
