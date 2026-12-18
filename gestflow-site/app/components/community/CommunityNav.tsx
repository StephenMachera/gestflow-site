"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  { href: "/community", label: "Overview" },
  { href: "/community/report", label: "Report a problem" },
  { href: "/community/feedback", label: "Feedback" },
  { href: "/community/roadmap", label: "Roadmap" },
];

export default function CommunityNav() {
  const path = usePathname();
  return (
    <nav className="cnav" aria-label="Community">
      <div className="cnav__inner">
        {TABS.map((t) => (
          <Link key={t.href} href={t.href} className={`cnav__link${path === t.href ? " is-active" : ""}`} aria-current={path === t.href ? "page" : undefined}>{t.label}</Link>
        ))}
      </div>
    </nav>
  );
}
