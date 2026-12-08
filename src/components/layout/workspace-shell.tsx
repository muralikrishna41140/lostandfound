"use client";

import { Bell, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { demoProfile } from "@/data/workspace";
import { initials } from "@/lib/utils";
import { PROFILE_STORAGE_KEY } from "@/services/account-service";
import { usePersistedState } from "@/hooks/use-persisted-state";
import type { UserProfile } from "@/types";

export function WorkspaceShell({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile] = usePersistedState<UserProfile>(PROFILE_STORAGE_KEY, demoProfile);
  const router = useRouter();
  return (
    <div className="app-shell">
      {sidebarOpen && <button aria-label="Close navigation" className="sidebar-scrim" onClick={() => setSidebarOpen(false)} />}
      <AppSidebar open={sidebarOpen} onNavigate={() => setSidebarOpen(false)} />
      <div className="workspace-main">
        <header className="workspace-topbar">
          <div className="flex items-center gap-3">
            <button aria-label={sidebarOpen ? "Close menu" : "Open menu"} className="workspace-menu hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600" onClick={() => setSidebarOpen((open) => !open)}>
              {sidebarOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
            <label className="workspace-search">
              <Search size={14} />
              <input aria-label="Search FindIt" placeholder="Search reports, places..." onKeyDown={(event) => {
                if (event.key === "Enter") router.push(`/explore?q=${encodeURIComponent(event.currentTarget.value)}`);
              }} />
              <kbd className="hidden rounded border border-slate-200 bg-white px-1 text-[9px] text-slate-400 sm:inline">↵</kbd>
            </label>
          </div>
          <div className="workspace-actions">
            <Link aria-label="Notifications" href="/dashboard/notifications" className="icon-link"><Bell size={15} /><span className="notification-dot" /></Link>
            <Link href="/dashboard/profile" className="profile-chip"><span className="avatar">{initials(profile.name)}</span><span>{profile.name}</span></Link>
          </div>
        </header>
        <main className="workspace-content">{children}</main>
      </div>
    </div>
  );
}
