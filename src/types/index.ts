export type ReportKind = "lost" | "found";
export type ReportStatus = ReportKind | "matched" | "reunited";
export type Category =
  | "Electronics"
  | "Pets"
  | "Documents"
  | "Accessories"
  | "Clothing"
  | "Other";

export interface ItemReport {
  id: string;
  kind: ReportKind;
  status: ReportStatus;
  title: string;
  category: Category;
  location: string;
  community: string;
  reportedAt: string;
  occurredAt?: string;
  description: string;
  color: string;
  icon: "key" | "bag" | "earbuds" | "wallet" | "card" | "paw" | "phone" | "watch";
}

export interface MatchCandidate {
  id: string;
  lostReportId: string;
  foundReportId: string;
  title: string;
  location: string;
  category: Category;
  confidence: number;
  reasons: string[];
  status: "new" | "contacted" | "dismissed" | "verified";
}

export interface RecoveryStep {
  id: string;
  title: string;
  description: string;
  completed: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  read: boolean;
  tone: "match" | "recovery" | "community" | "reward";
}

export interface Community {
  id: string;
  name: string;
  location: string;
  members: number;
  reports: number;
  joined: boolean;
  kind: "Campus" | "Neighborhood" | "Event";
}

export interface CommunityEvent {
  id: string;
  name: string;
  location: string;
  date: string;
  attendees: number;
  category: string;
  joined: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  community: string;
  points: number;
  recovered: number;
  helped: number;
}

export interface FeatureRow {
  id: string;
  title: string;
  detail: string;
  status: string;
  time: string;
}

export type WorkspaceFeature =
  | "overview"
  | "matches"
  | "ai-analysis"
  | "verification"
  | "recovery"
  | "notifications"
  | "messages"
  | "rewards"
  | "profile"
  | "settings"
  | "community"
  | "events"
  | "map"
  | "weather"
  | "analytics"
  | "help";
