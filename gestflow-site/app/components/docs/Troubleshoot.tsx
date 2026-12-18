"use client";

import { useMemo, useState } from "react";
import Icon, { type IconName } from "../Icons";
import Faq from "../download/Faq";
import { FAQ, type FaqItem } from "../../linux-data";
import { WIN_FAQ } from "../../win-data";
import { MAC_FAQ } from "../../mac-data";

const ANY: FaqItem[] = [
  { q: "Nothing happens when I make a fist", a: "Face the camera in good light and keep your hand fully in view. Make sure no other app is using the camera. If you started GestFlow from a terminal, a GRAB line appears when it sees your fist." },
  { q: "The offer expired", a: "An offer stays open for 30 seconds. If nobody catches it in time, make a fist again to open a new one." },
  { q: "The wrong machine caught it", a: "The first machine to catch an offer receives it. If other machines are watching, show your palm only to the one you want." },
  { q: "The machines cannot find each other", a: "Both machines must be on the same WiFi with GestFlow running. A guest network or a VPN can keep them apart." },
  { q: "My app is not supported yet", a: "GestFlow works with VLC, Chrome, Brave, VS Code and File Explorer today, and more apps are coming with each release." },
];

const TABS: { id: string; label: string; icon: IconName; items: FaqItem[] }[] = [
  { id: "any", label: "Any system", icon: "docs", items: ANY },
  { id: "windows", label: "Windows", icon: "windows", items: WIN_FAQ },
  { id: "macos", label: "macOS", icon: "macos", items: MAC_FAQ },
  { id: "linux", label: "Linux", icon: "linux", items: FAQ },
];

export default function Troubleshoot() {
  const [tab, setTab] = useState("any");
  const [q, setQ] = useState("");
  const items = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return TABS.find((x) => x.id === tab)?.items ?? [];
    return TABS.flatMap((x) => x.items.map((i) => ({ ...i, q: x.id === "any" ? i.q : `${i.q}` }))).filter((i) => `${i.q} ${i.a}`.toLowerCase().includes(t));
  }, [tab, q]);

  return (
    <div className="ts">
      <div className="ts__bar">
        <div className="tabs" role="tablist" aria-label="Your system">
          {TABS.map((t) => (
            <button key={t.id} role="tab" className="tab" aria-selected={!q && tab === t.id} onClick={() => { setTab(t.id); setQ(""); }}><Icon name={t.icon} size={16} /> {t.label}</button>
          ))}
        </div>
        <label className="ts__find">
          <span className="sr-only">Filter problems</span>
          <input className="input" type="search" placeholder="Filter all problems…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>
      {items.length ? <Faq key={`${tab}-${q}`} items={items} /> : <p className="download__empty">No problem matches “{q}”. Try “camera”, “firewall” or “permission”.</p>}
    </div>
  );
}
