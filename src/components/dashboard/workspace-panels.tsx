"use client";

import {
  AnalyticsPanel,
  HelpPanel,
  MessagesPanel,
  NotificationsPanel,
  ProfilePanel,
  RewardsPanel,
  SettingsPanel,
} from "@/components/dashboard/account-panels";

export type AccountView = "notifications" | "messages" | "rewards" | "profile" | "settings" | "help";

export function AccountPage({ view }: { view: AccountView }) {
  switch (view) {
    case "notifications": return <NotificationsPanel />;
    case "messages": return <MessagesPanel />;
    case "rewards": return <RewardsPanel />;
    case "profile": return <ProfilePanel />;
    case "settings": return <SettingsPanel />;
    case "help": return <HelpPanel />;
  }
}

export function AnalyticsPage() {
  return <AnalyticsPanel />;
}
