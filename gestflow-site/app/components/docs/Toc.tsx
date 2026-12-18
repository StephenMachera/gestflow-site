"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "../../docs-data";

export default function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id);
      },
      { rootMargin: "-90px 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);

  if (!items.length) return null;
  return (
    <nav className="toc" aria-label="On this page">
      <span className="toc__title mono">On this page</span>
      <ul>
        {items.map((i) => (
          <li key={i.id}><a href={`#${i.id}`} className={i.id === active ? "is-active" : ""}>{i.label}</a></li>
        ))}
      </ul>
    </nav>
  );
}
