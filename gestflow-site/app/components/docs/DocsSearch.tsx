"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SEARCH_INDEX } from "../../docs-data";

export default function DocsSearch({ big = false }: { big?: boolean }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [focused, setFocused] = useState(false);
  const ref = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return SEARCH_INDEX.map((e) => {
      const hay = `${e.label} ${e.hint} ${e.words}`.toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return null;
      const score = terms.reduce((s, t) => s + (e.label.toLowerCase().includes(t) ? 3 : 1), 0);
      return { e, score };
    }).filter((x): x is { e: (typeof SEARCH_INDEX)[number]; score: number } => !!x).sort((a, b) => b.score - a.score).slice(0, 7).map((x) => x.e);
  }, [q]);

  // press "/" anywhere to jump to search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "/" && !/INPUT|TEXTAREA|SELECT/.test(t.tagName) && !t.isContentEditable) {
        e.preventDefault();
        ref.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => {
    setQ("");
    ref.current?.blur();
    router.push(href);
  };
  const open = focused && q.trim().length > 0;

  return (
    <div className={`dsearch${big ? " dsearch--big" : ""}`}>
      <label htmlFor={big ? "dsearch-big" : "dsearch"} className="sr-only">Search the docs</label>
      <span className="dsearch__icon" aria-hidden="true">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.500-3.500" /></svg>
      </span>
      <input
        id={big ? "dsearch-big" : "dsearch"}
        ref={ref}
        className="dsearch__input"
        type="search"
        placeholder="Search the docs"
        autoComplete="off"
        value={q}
        role="combobox"
        aria-expanded={open}
        aria-controls="dsearch-list"
        onChange={(e) => { setQ(e.target.value); setActive(0); }}
        onFocus={() => setFocused(true)}
        onBlur={() => setTimeout(() => setFocused(false), 120)}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(a + 1, results.length - 1)); }
          else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
          else if (e.key === "Enter" && results[active]) go(results[active].href);
          else if (e.key === "Escape") { setQ(""); ref.current?.blur(); }
        }}
      />
      <kbd className="dsearch__kbd" aria-hidden="true">/</kbd>

      {open && (
        <ul className="dsearch__list" id="dsearch-list" role="listbox">
          {results.length === 0 && <li className="dsearch__empty">No results for “{q}”. Try “camera”, “firewall” or “fist”.</li>}
          {results.map((r, i) => (
            <li key={r.href + r.label} role="option" aria-selected={i === active}>
              <Link href={r.href} className={`dsearch__item${i === active ? " is-active" : ""}`} onClick={() => setQ("")} onMouseEnter={() => setActive(i)}>
                <b>{r.label}</b><small>{r.hint}</small>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
