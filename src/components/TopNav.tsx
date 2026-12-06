"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/data";
import { site } from "@/lib/site";

/** Persistent pill navigation (Juice design): menu dots, route links, résumé CTA. */
export function TopNav() {
  const pathname = usePathname();
  return (
    <header className="top-nav">
      <Link href="/" className="menu-pill" aria-label={`${site.moniker} — home`}>
        <span className="menu-dot" />
        <span className="menu-dot" />
        <span className="menu-dot" />
      </Link>

      <nav className="nav-pill" aria-label="Primary">
        {nav.map((n) => {
          const active =
            n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
          return (
            <Link
              key={n.id}
              href={n.href}
              className="nav-link"
              data-active={active}
              aria-current={active ? "page" : undefined}
            >
              {n.label}
            </Link>
          );
        })}
      </nav>

      <a
        className="download-pill"
        href={site.resumePdf}
        download
        target="_blank"
        rel="noopener noreferrer"
      >
        Download Résumé
      </a>
    </header>
  );
}
