"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { accountNavigation, workspaceNavigation } from "@/config/navigation";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

export function AppSidebar({ open = false, onNavigate }: { open?: boolean; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <aside className={cn("app-sidebar", open && "open")}>
      <div className="sidebar-brand"><Logo href="/dashboard" /></div>
      <p className="workspace-label">Workspace</p>
      <nav className="sidebar-nav" aria-label="Workspace navigation">
        {workspaceNavigation.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return <Link key={item.href} href={item.href} onClick={onNavigate} className={cn("sidebar-link", active && "active")} aria-current={active ? "page" : undefined}><Icon size={15} /><span>{item.label}</span></Link>;
        })}
      </nav>
      <p className="workspace-label mt-6">Your account</p>
      <nav className="sidebar-nav" aria-label="Account navigation">
        {accountNavigation.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(item.href);
          return <Link key={item.href} href={item.href} onClick={onNavigate} className={cn("sidebar-link", active && "active")} aria-current={active ? "page" : undefined}><Icon size={15} /><span>{item.label}</span></Link>;
        })}
      </nav>
      <div className="sidebar-bottom">
        <Link href="/explore" onClick={onNavigate} className="sidebar-link"><span className="grid h-6 w-6 place-items-center rounded-md bg-forest-50 text-forest-700">?</span><span>Public item board</span></Link>
      </div>
    </aside>
  );
}
