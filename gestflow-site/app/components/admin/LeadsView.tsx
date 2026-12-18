"use client";

import { useState } from "react";
import Icon from "../Icons";
import Stat from "./Stat";
import { LEADS } from "../../admin-data";

export default function LeadsView() {
  const [q, setQ] = useState("");
  const [src, setSrc] = useState("All");
  const [picked, setPicked] = useState<string[]>([]);
  const sources = ["All", ...Array.from(new Set(LEADS.map((l) => l.source)))];
  const shown = LEADS.filter((l) => (src === "All" || l.source === src) && l.email.includes(q.toLowerCase()));
  const all = shown.length > 0 && shown.every((l) => picked.includes(l.id));
  const toggle = (id: string) => setPicked(picked.includes(id) ? picked.filter((x) => x !== id) : [...picked, id]);

  const exportCsv = () => {
    const rows = (picked.length ? shown.filter((l) => picked.includes(l.id)) : shown).map((l) => [l.email, l.source, l.date, l.status].join(","));
    const url = URL.createObjectURL(new Blob([["email,source,date,status", ...rows].join("\n")], { type: "text/csv" }));
    const a = document.createElement("a"); a.href = url; a.download = "gestflow-subscribers.csv"; a.click(); URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="ad__stats ad__stats--3">
        <Stat label="Total sign-ups" value={String(LEADS.length)} delta="+9%" />
        <Stat label="Subscribed" value={String(LEADS.filter((l) => l.status === "Subscribed").length)} />
        <Stat label="Unsubscribed" value={String(LEADS.filter((l) => l.status === "Unsubscribed").length)} />
      </div>
      <div className="toolbar">
        <label className="ad__search"><Icon name="search" size={16} /><input className="ad__input" placeholder="Search email" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search email" /></label>
        <div className="chips2">{sources.map((s) => (<button key={s} type="button" className="chip2" aria-pressed={src === s} onClick={() => setSrc(s)}>{s}</button>))}</div>
        <button type="button" className="btn btn-ghost btn-small" onClick={exportCsv}><Icon name="download" size={16} /> Export {picked.length ? `${picked.length} selected` : "CSV"}</button>
      </div>
      <div className="card card--table">
        <table className="tbl">
          <thead><tr><th><input type="checkbox" aria-label="Select all" checked={all} onChange={() => setPicked(all ? [] : shown.map((l) => l.id))} /></th><th>Email</th><th>Source</th><th>Joined</th><th>Status</th></tr></thead>
          <tbody>
            {shown.length === 0 && <tr><td colSpan={5} className="empty">No subscribers match.</td></tr>}
            {shown.map((l) => (
              <tr key={l.id}>
                <td><input type="checkbox" aria-label={`Select ${l.email}`} checked={picked.includes(l.id)} onChange={() => toggle(l.id)} /></td>
                <td className="mono">{l.email}</td><td><span className="tag">{l.source}</span></td><td className="mono">{l.date}</td>
                <td><span className={`status status--${l.status === "Subscribed" ? "read" : "archived"}`}>{l.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
