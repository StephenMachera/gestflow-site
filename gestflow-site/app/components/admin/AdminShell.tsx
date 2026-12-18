"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "../Icons";
import ThemeToggle from "../ThemeToggle";
import { ADMIN_NAV, MESSAGES, FEEDBACK } from "../../admin-data";

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const current = ADMIN_NAV.find((n) => (n.href === "/admin" ? path === "/admin" : path.startsWith(n.href)));
  const unread = MESSAGES.filter((m) => !m.read).length;
  const fresh = FEEDBACK.filter((f) => f.status === "New").length;
  const badge: Record<string, number> = { Inbox: unread, Feedback: fresh };

  return (
    <div className="ad">
      <aside className={`ad__side${open ? " is-open" : ""}`} aria-label="Admin">
        <div className="ad__brand"><span className="text-green">&gt;_</span> gestflow <span className="ad__tag mono">admin</span></div>
        <nav className="ad__nav">
          {ADMIN_NAV.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className={`ad__link${current?.href === n.href ? " is-active" : ""}`} aria-current={current?.href === n.href ? "page" : undefined}>
              <Icon name={n.icon} size={19} />
              <span>{n.t}</span>
              {badge[n.t] ? <b className="ad__count">{badge[n.t]}</b> : null}
            </Link>
          ))}
        </nav>
        <div className="ad__foot">
          <Link href="/" className="ad__link"><Icon name="globe" size={19} /><span>View website</span></Link>
          <Link href="/sign-in" className="ad__link"><Icon name="logout" size={19} /><span>Sign out</span></Link>
        </div>
      </aside>
      {open && <button className="ad__scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}

      <div className="ad__main">
        <header className="ad__top">
          <button className="ad__burger" aria-label="Open menu" onClick={() => setOpen(true)}><Icon name="menu" /></button>
          <h1 className="ad__title">{current?.t ?? "Admin"}</h1>
          <span className="ad__demo mono">Placeholder data</span>
          <ThemeToggle />
          <span className="ad__me" aria-label="Signed in as admin">AD</span>
        </header>
        <main className="ad__content">{children}</main>
      </div>
    </div>
  );
}
