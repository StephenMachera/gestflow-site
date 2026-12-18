"use client";

import { useState } from "react";
import Icon from "../Icons";
import { Bars, Donut, LineChart } from "./Charts";
import { ACTIVITY, DAYS, FUNNEL, OS_SPLIT, SERIES, TOP_PAGES } from "../../admin-data";

const METRICS = { visits: "Visits", downloads: "Downloads", subscribers: "Subscribers" } as const;
const RANGES = { 7: "7 days", 14: "14 days" } as const;

export default function ReportsView() {
  const [metric, setMetric] = useState<keyof typeof METRICS>("visits");
  const [range, setRange] = useState<7 | 14>(14);
  const [kind, setKind] = useState("All");
  const data = SERIES[metric].slice(-range);
  const labels = DAYS.slice(-range);
  const kinds = ["All", ...Array.from(new Set(ACTIVITY.map((a) => a.kind)))];
  const log = ACTIVITY.filter((a) => kind === "All" || a.kind === kind);
  const total = data.reduce((a, b) => a + b, 0);

  const exportLog = () => {
    const rows = log.map((a) => [a.time, a.kind, `"${a.text.replace(/"/g, '""')}"`].join(","));
    const url = URL.createObjectURL(new Blob([["time,kind,detail", ...rows].join("\n")], { type: "text/csv" }));
    const el = document.createElement("a"); el.href = url; el.download = "gestflow-activity.csv"; el.click(); URL.revokeObjectURL(url);
  };

  return (
    <>
      <div className="toolbar">
        <div className="chips2" role="group" aria-label="Metric">{(Object.keys(METRICS) as (keyof typeof METRICS)[]).map((m) => (<button key={m} type="button" className="chip2" aria-pressed={metric === m} onClick={() => setMetric(m)}>{METRICS[m]}</button>))}</div>
        <div className="chips2" role="group" aria-label="Range">{([7, 14] as const).map((r) => (<button key={r} type="button" className="chip2" aria-pressed={range === r} onClick={() => setRange(r)}>{RANGES[r]}</button>))}</div>
      </div>
      <div className="card">
        <div className="card__head"><h2 className="card__t">{METRICS[metric]}, last {range} days</h2><b className="mono">{total.toLocaleString()} total</b></div>
        <LineChart data={data} labels={labels} label={METRICS[metric]} />
      </div>

      <div className="ad__grid">
        <div className="card ad__span2"><div className="card__head"><h2 className="card__t">Visitor journey</h2></div>
          <Bars items={FUNNEL} />
          <p className="muted">{Math.round((FUNNEL[3].value / FUNNEL[0].value) * 100)}% of visitors subscribe.</p></div>
        <div className="card"><div className="card__head"><h2 className="card__t">Systems</h2></div><Donut items={OS_SPLIT} /></div>
        <div className="card ad__span3"><div className="card__head"><h2 className="card__t">Top pages</h2></div><Bars items={TOP_PAGES.map((p) => ({ label: p.path, value: p.views }))} /></div>
      </div>

      <div className="card card--table">
        <div className="card__head card__head--pad">
          <h2 className="card__t">Activity log</h2>
          <div className="toolbar toolbar--inline">
            <select className="select" aria-label="Filter by kind" value={kind} onChange={(e) => setKind(e.target.value)}>{kinds.map((k) => <option key={k}>{k}</option>)}</select>
            <button type="button" className="btn btn-ghost btn-small" onClick={exportLog}><Icon name="download" size={16} /> Export</button>
          </div>
        </div>
        <ul className="log log--pad">{log.map((a) => (<li key={a.time + a.text}><span className="mono">{a.time}</span><span className="tag">{a.kind}</span>{a.text}</li>))}</ul>
      </div>
    </>
  );
}
