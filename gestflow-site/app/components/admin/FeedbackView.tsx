"use client";

import { useState } from "react";
import { FEEDBACK, type FeedbackItem } from "../../admin-data";
import Stat from "./Stat";
import { Bars } from "./Charts";

const FILTERS = ["All", "New", "Read", "Archived"] as const;
const Stars = ({ n }: { n: number }) => <span className="rate" role="img" aria-label={`${n} out of 5`}>{"★".repeat(n)}<i>{"★".repeat(5 - n)}</i></span>;

export default function FeedbackView() {
  const [items, setItems] = useState<FeedbackItem[]>(FEEDBACK);
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const [min, setMin] = useState(0);
  const set = (id: string, status: FeedbackItem["status"]) => setItems(items.map((i) => (i.id === id ? { ...i, status } : i)));
  const shown = items.filter((i) => (f === "All" || i.status === f) && i.rating >= min);
  const avg = items.reduce((a, b) => a + b.rating, 0) / items.length;

  return (
    <>
      <div className="ad__stats ad__stats--3">
        <Stat label="Responses" value={String(items.length)} />
        <Stat label="Average rating" value={avg.toFixed(1)} />
        <Stat label="Waiting for you" value={String(items.filter((i) => i.status === "New").length)} />
      </div>
      <div className="card"><div className="card__head"><h2 className="card__t">Ratings</h2></div>
        <Bars items={[5, 4, 3, 2, 1].map((n) => ({ label: `${n} stars`, value: items.filter((i) => i.rating === n).length }))} /></div>

      <div className="toolbar">
        <div className="chips2">{FILTERS.map((x) => (<button key={x} type="button" className="chip2" aria-pressed={f === x} onClick={() => setF(x)}>{x}</button>))}</div>
        <label className="ad__sel mono">Minimum rating
          <select className="select" value={min} onChange={(e) => setMin(Number(e.target.value))}><option value={0}>Any</option>{[2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+</option>)}</select></label>
      </div>

      <div className="card card--table">
        <table className="tbl">
          <thead><tr><th>Date</th><th>Rating</th><th>Kind</th><th>Message</th><th>Email</th><th>Status</th><th><span className="sr">Actions</span></th></tr></thead>
          <tbody>
            {shown.length === 0 && <tr><td colSpan={7} className="empty">Nothing matches these filters.</td></tr>}
            {shown.map((i) => (
              <tr key={i.id}>
                <td className="mono">{i.date}</td><td><Stars n={i.rating} /></td><td><span className="tag">{i.kind}</span></td>
                <td className="tbl__msg">{i.message}</td><td className="mono">{i.email || "None"}</td>
                <td><span className={`status status--${i.status.toLowerCase()}`}>{i.status}</span></td>
                <td className="tbl__acts">
                  {i.status !== "Read" && <button type="button" className="link-btn" onClick={() => set(i.id, "Read")}>Mark read</button>}
                  {i.status !== "Archived" && <button type="button" className="link-btn" onClick={() => set(i.id, "Archived")}>Archive</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
