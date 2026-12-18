"use client";

import { useState } from "react";
import Icon from "../Icons";
import { MESSAGES, type Msg } from "../../admin-data";

const TYPES = ["All", "Problem report", "App request", "Contact"] as const;

export default function InboxView() {
  const [list, setList] = useState<Msg[]>(MESSAGES);
  const [type, setType] = useState<(typeof TYPES)[number]>("All");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<string | null>(MESSAGES[0].id);
  const [reply, setReply] = useState("");
  const [sent, setSent] = useState(false);

  const shown = list.filter((m) => (type === "All" || m.type === type) && (m.subject + m.from).toLowerCase().includes(q.toLowerCase()));
  const cur = list.find((m) => m.id === sel) ?? null;
  const open = (id: string) => { setSel(id); setSent(false); setReply(""); setList(list.map((m) => (m.id === id ? { ...m, read: true } : m))); };
  const unread = (t: string) => list.filter((m) => !m.read && (t === "All" || m.type === t)).length;

  return (
    <div className="inbox">
      <div className="inbox__list">
        <label className="ad__search"><Icon name="search" size={16} /><input className="ad__input" placeholder="Search messages" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search messages" /></label>
        <div className="chips2" role="group" aria-label="Message type">
          {TYPES.map((t) => (<button key={t} type="button" className="chip2" aria-pressed={type === t} onClick={() => setType(t)}>{t}{unread(t) ? ` (${unread(t)})` : ""}</button>))}
        </div>
        <ul className="inbox__items">
          {shown.length === 0 && <li className="empty">No messages match.</li>}
          {shown.map((m) => (
            <li key={m.id}>
              <button type="button" className={`inbox__item${m.id === sel ? " is-active" : ""}`} onClick={() => open(m.id)}>
                <span className={`dot${m.read ? "" : " is-new"}`} />
                <span className="inbox__txt"><b>{m.subject}</b><small>{m.type} · {m.from}</small></span>
                <time className="mono">{m.date.slice(5)}</time>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <article className="inbox__view">
        {cur ? (
          <>
            <header className="inbox__head">
              <div><span className="tag">{cur.type}</span><h2 className="card__t">{cur.subject}</h2><p className="muted">From {cur.from} · {cur.date}</p></div>
              <div className="inbox__acts">
                <button type="button" className="btn btn-ghost btn-small" onClick={() => setList(list.map((m) => (m.id === cur.id ? { ...m, read: false } : m)))}>Mark unread</button>
                <button type="button" className="btn btn-ghost btn-small" onClick={() => { setList(list.filter((m) => m.id !== cur.id)); setSel(null); }}>Delete</button>
              </div>
            </header>
            <dl className="fields">
              {cur.fields.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
            </dl>
            {cur.type === "Contact" || cur.from !== "Anonymous" ? (
              <form className="inbox__reply" onSubmit={(e) => { e.preventDefault(); setSent(true); /* TODO(backend): send the reply by email */ }}>
                <label className="fld"><span>Reply</span><textarea className="textarea" rows={4} required value={reply} onChange={(e) => setReply(e.target.value)} placeholder="Write a reply…" /></label>
                <div className="inbox__acts"><button className="btn btn-primary btn-small" type="submit">Send reply</button><span className="notify__done" role="status">{sent ? "Reply queued (placeholder)." : ""}</span></div>
              </form>
            ) : <p className="muted">This sender left no email, so there is nobody to reply to.</p>}
          </>
        ) : <p className="empty">Select a message to read it.</p>}
      </article>
    </div>
  );
}
