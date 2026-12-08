import {
  Activity,
  Bell,
  Building2,
  CalendarDays,
  CircleHelp,
  Compass,
  Gift,
  HeartHandshake,
  LayoutDashboard,
  Map,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
  type LucideIcon,
} from "lucide-react";

export interface NavigationItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

export const workspaceNavigation: NavigationItem[] = [
  { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { label: "Explore reports", href: "/explore", icon: Search },
  { label: "AI matches", href: "/dashboard/matches", icon: Sparkles },
  { label: "AI item analysis", href: "/dashboard/ai-analysis", icon: Activity },
  { label: "Verification", href: "/dashboard/verification", icon: ShieldCheck },
  { label: "Recovery", href: "/dashboard/recovery", icon: HeartHandshake },
  { label: "Communities", href: "/dashboard/community", icon: Building2 },
  { label: "Events", href: "/dashboard/events", icon: CalendarDays },
  { label: "Map", href: "/dashboard/map", icon: Map },
  { label: "Weather context", href: "/dashboard/weather", icon: Compass },
];

export const accountNavigation: NavigationItem[] = [
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell },
  { label: "Messages", href: "/dashboard/messages", icon: MessageCircle },
  { label: "Rewards", href: "/dashboard/rewards", icon: Gift },
  { label: "Impact analytics", href: "/dashboard/analytics", icon: Activity },
  { label: "Profile", href: "/dashboard/profile", icon: UserRound },
  { label: "Settings", href: "/dashboard/settings", icon: Compass },
  { label: "Help & safety", href: "/dashboard/help", icon: CircleHelp },
];
