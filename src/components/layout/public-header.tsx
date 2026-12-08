"use client";

import { useState } from "react";
import { Menu, Plus, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";

const links = [
  { label: "Home", href: "/" },
  { label: "Browse", href: "/explore" },
  { label: "How it works", href: "/#how-it-works" },
];

export function PublicHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-header">
      <Logo />
      <nav className={`public-nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
        {links.map((link) => (
          <Link
            aria-current={pathname === link.href ? "page" : undefined}
            href={link.href}
            key={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="header-actions">
        <Button asChild variant="secondary" size="sm" className="button-search">
          <Link href="/explore" aria-label="Search reports"><Search size={15} /><span>Search</span></Link>
        </Button>
        <Button asChild size="sm" className="button-report">
          <Link href="/report/found" aria-label="Report an item"><Plus size={15} /><span>Report an item</span></Link>
        </Button>
        <Button asChild variant="ghost" size="sm" className="button-signin">
          <Link href="/sign-in">Sign in</Link>
        </Button>
        <Button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          size="icon"
          variant="secondary"
        >
          {menuOpen ? <X size={17} /> : <Menu size={17} />}
        </Button>
      </div>
    </header>
  );
}
