"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "../Icons";
import DocsSearch from "./DocsSearch";
import { SIDEBAR } from "../../docs-data";

export default function DocsSidebar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <aside className="dnav">
      <button type="button" className="dnav__toggle" aria-expanded={open} aria-controls="docs-menu" onClick={() => setOpen(!open)}>
        <Icon name="docs" size={18} /> Docs menu <Icon name="chevron" size={16} className="dnav__chev" />
      </button>
      <div id="docs-menu" className={`dnav__panel${open ? " is-open" : ""}`}>
        <DocsSearch />
        <nav aria-label="Documentation">
          {SIDEBAR.map((g) => (
            <div className="dnav__group" key={g.title}>
              <span className="dnav__title mono">{g.title}</span>
              {g.items.map((i) => (
                <Link key={i.href + i.label} href={i.href} className={`dnav__link${path === i.href ? " is-active" : ""}`} aria-current={path === i.href ? "page" : undefined} onClick={() => setOpen(false)}>
                  {i.label}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <p className="dnav__ver mono">Docs for GestFlow v1</p>
      </div>
    </aside>
  );
}
