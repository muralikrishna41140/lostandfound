import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { AccountPage, AnalyticsPage } from "@/components/dashboard/workspace-panels";
import { MatchingPanel } from "@/components/dashboard/matching-panel";
import { RecoveryPanel } from "@/components/dashboard/recovery-panel";
import { VerificationPanel } from "@/components/dashboard/verification-panel";
import { AiAnalysisPanel } from "@/components/dashboard/ai-analysis-panel";
import { CommunityPanel, EventsPanel, MapPanel } from "@/components/dashboard/community-panels";
import { Button } from "@/components/ui/button";
import { PageHeading } from "@/components/dashboard/page-heading";
import { WorkspaceFeature } from "@/types";
import { WeatherPanel } from "@/components/dashboard/weather-panel";

const pageCopy: Record<Exclude<WorkspaceFeature, "overview">, { title: string; description: string }> = {
  matches: { title: "AI matches", description: "Review nearby reports that share useful clues with the items you’re looking for." },
  "ai-analysis": { title: "AI item analysis", description: "Turn a photo or description into helpful search clues. Analysis is simulated in this demo." },
  verification: { title: "Ownership verification", description: "Confirm an item using details only the real owner would know." },
  recovery: { title: "Recovery journey", description: "Keep each handover step clear, coordinated, and safe." },
  notifications: { title: "Notifications", description: "Updates from your reports, possible matches, and communities." },
  messages: { title: "Messages", description: "Coordinate with neighbors while keeping personal contact details private." },
  rewards: { title: "Kindness rewards", description: "Your helpful moments add up. Explore a few ways to celebrate." },
  profile: { title: "Your profile", description: "Manage your community details and see the impact you’ve made." },
  settings: { title: "Settings", description: "Choose the updates you want FindIt to share with you." },
  community: { title: "Communities", description: "Find your campus, neighborhood, or local event board." },
  events: { title: "Community events", description: "Join local gatherings and help make lost-and-found easier on the day." },
  map: { title: "Nearby map", description: "See public, neighborhood-level report activity around you." },
  weather: { title: "Weather & environment", description: "A little context can help with location searches and safe handovers." },
  analytics: { title: "Impact analytics", description: "See how your community is bringing more belongings home." },
  help: { title: "Help & safety", description: "Practical tips for reporting, verifying, and arranging a safe return." },
};

function PageBody({ feature }: { feature: Exclude<WorkspaceFeature, "overview"> }) {
  switch (feature) {
    case "matches": return <MatchingPanel />;
    case "ai-analysis": return <AiAnalysisPanel />;
    case "verification": return <VerificationPanel />;
    case "recovery": return <RecoveryPanel />;
    case "notifications": return <AccountPage view="notifications" />;
    case "messages": return <AccountPage view="messages" />;
    case "rewards": return <AccountPage view="rewards" />;
    case "profile": return <AccountPage view="profile" />;
    case "settings": return <AccountPage view="settings" />;
    case "analytics": return <AnalyticsPage />;
    case "community": return <CommunityPanel />;
    case "events": return <EventsPanel />;
    case "map": return <MapPanel />;
    case "weather": return <WeatherPanel />;
    case "help": return <AccountPage view="help" />;
  }
}

export function WorkspaceFeaturePage({ feature }: { feature: Exclude<WorkspaceFeature, "overview"> }) {
  const copy = pageCopy[feature];
  return (
    <>
      <PageHeading
        title={copy.title}
        description={copy.description}
        actions={feature === "matches" || feature === "ai-analysis" ? <Button asChild variant="secondary" size="sm"><Link href="/report/lost"><Plus size={13} />New report</Link></Button> : undefined}
      />
      <PageBody feature={feature} />
      {feature === "matches" && <p className="mt-4 text-[9px] text-slate-400">Match suggestions are generated from static demo reports and simulated scoring.</p>}
      {feature === "analytics" && <p className="mt-4 flex items-center gap-1 text-[9px] text-slate-400">Sample community data · <Link href="/dashboard/help" className="underline">Learn about safe reporting <ArrowUpRight size={10} className="inline" /></Link></p>}
    </>
  );
}
