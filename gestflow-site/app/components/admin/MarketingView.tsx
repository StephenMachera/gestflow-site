"use client";

import { useState } from "react";
import Icon from "../Icons";
import Stat from "./Stat";
import { AUDIENCES, CAMPAIGNS, LEADS, type Campaign } from "../../admin-data";

export default function MarketingView() {
  const [camps, setCamps] = useState<Campaign[]>(CAMPAIGNS);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("Hi,\n\n");
  const [aud, setAud] = useState(AUDIENCES[0]);
  const [when, setWhen] = useState("");
  const [note, setNote] = useState("");

  const people = aud === "All subscribers" ? LEADS.filter((l) => l.status === "Subscribed").length : LEADS.filter((l) => l.status === "Subscribed" && (aud.startsWith("Footer") ? l.source === "Footer" : aud === "Community" ? l.source === "Community" : true)).length;
  const valid = subject.trim().length > 2 && body.trim().length > 10;
  const today = "2026-12-19";

  const save = (status: Campaign["status"]) => {
    // TODO(backend): POST the campaign to your email provider.
    setCamps([{ id: `c${Date.now()}`, subject, audience: aud, status, date: status === "Scheduled" ? when || today : status === "Sent" ? today : "", sent: status === "Sent" ? people : 0, opened: 0, clicked: 0 }, ...camps]);
    setNote(status === "Sent" ? `Queued for ${people} people (placeholder).` : status === "Scheduled" ? "Scheduled (placeholder)." : "Draft saved.");
    if (status !== "Draft") { setSubject(""); setBody("Hi,\n\n"); }
  };
  const sent = camps.filter((c) => c.status === "Sent");
  const rate = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : "0%");
  const tot = sent.reduce((a, c) => ({ s: a.s + c.sent, o: a.o + c.opened, c: a.c + c.clicked }), { s: 0, o: 0, c: 0 });

  return (
    <>
      <div className="ad__stats ad__stats--3">
        <Stat label="Emails sent" value={tot.s.toLocaleString()} />
        <Stat label="Open rate" value={rate(tot.o, tot.s)} />
        <Stat label="Click rate" value={rate(tot.c, tot.s)} />
      </div>

      <div className="mk">
        <form className="card mk__form" onSubmit={(e) => e.preventDefault()}>
          <div className="card__head"><h2 className="card__t">New text email</h2></div>
          <label className="fld"><span>Send to</span>
            <select className="select" value={aud} onChange={(e) => setAud(e.target.value)}>{AUDIENCES.map((a) => <option key={a}>{a}</option>)}</select>
            <small className="muted">{people} subscribed people</small></label>
          <label className="fld"><span>Subject</span><input className="input input--full" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="GestFlow v1 is ready" /></label>
          <label className="fld"><span>Message (plain text)</span><textarea className="textarea" rows={9} value={body} onChange={(e) => setBody(e.target.value)} /></label>
          <label className="fld"><span>Schedule <em>(optional)</em></span><input className="input input--full" type="date" min={today} value={when} onChange={(e) => setWhen(e.target.value)} /></label>
          <div className="mk__acts">
            <button type="button" className="btn btn-primary btn-small" disabled={!valid} onClick={() => save(when ? "Scheduled" : "Sent")}><Icon name="send" size={16} /> {when ? "Schedule" : "Send now"}</button>
            <button type="button" className="btn btn-ghost btn-small" disabled={!subject.trim()} onClick={() => save("Draft")}>Save draft</button>
            <span className="notify__done" role="status">{note}</span>
          </div>
        </form>

        <div className="card mk__prev" aria-label="Preview">
          <div className="card__head"><h2 className="card__t">Preview</h2></div>
          <div className="mail">
            <div className="mail__meta mono"><span>To: {aud}</span><span>Subject: {subject || "(no subject)"}</span></div>
            <pre className="mail__body">{body}{"\n\n— The GestFlow team\nUnsubscribe: [link]"}</pre>
          </div>
        </div>
      </div>

      <div className="card card--table">
        <div className="card__head card__head--pad"><h2 className="card__t">Campaigns</h2></div>
        <table className="tbl">
          <thead><tr><th>Subject</th><th>Audience</th><th>Status</th><th>Date</th><th>Sent</th><th>Opened</th><th>Clicked</th></tr></thead>
          <tbody>
            {camps.map((c) => (
              <tr key={c.id}>
                <td><b>{c.subject}</b></td><td>{c.audience}</td><td><span className={`status status--${c.status.toLowerCase()}`}>{c.status}</span></td>
                <td className="mono">{c.date || "None"}</td><td className="mono">{c.sent || "None"}</td><td className="mono">{c.sent ? rate(c.opened, c.sent) : "None"}</td><td className="mono">{c.sent ? rate(c.clicked, c.sent) : "None"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
