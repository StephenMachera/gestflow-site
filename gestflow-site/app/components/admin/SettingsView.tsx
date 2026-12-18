"use client";

import { useState } from "react";

function Toggle({ label, hint, on, set }: { label: string; hint: string; on: boolean; set: (v: boolean) => void }) {
  return (
    <div className="tgl">
      <div><b>{label}</b><small className="muted">{hint}</small></div>
      <button type="button" role="switch" aria-checked={on} aria-label={label} className={`switch${on ? " is-on" : ""}`} onClick={() => set(!on)}><span /></button>
    </div>
  );
}

export default function SettingsView() {
  const [saved, setSaved] = useState(false);
  const [n, setN] = useState({ inbox: true, feedback: true, lead: false, weekly: true });
  const [org, setOrg] = useState({ name: "GestFlow", sender: "GestFlow Team", from: "hello@example.com", reply: "support@example.com" });
  const done = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); /* TODO(backend): save settings */ };

  return (
    <form className="set" onSubmit={(e) => { e.preventDefault(); done(); }}>
      <section className="card">
        <div className="card__head"><h2 className="card__t">Email sender</h2></div>
        <div className="set__grid">
          <label className="fld"><span>Sender name</span><input className="input input--full" value={org.sender} onChange={(e) => setOrg({ ...org, sender: e.target.value })} /></label>
          <label className="fld"><span>From address</span><input className="input input--full" type="email" value={org.from} onChange={(e) => setOrg({ ...org, from: e.target.value })} /></label>
          <label className="fld"><span>Reply-to address</span><input className="input input--full" type="email" value={org.reply} onChange={(e) => setOrg({ ...org, reply: e.target.value })} /></label>
          <label className="fld"><span>Site name</span><input className="input input--full" value={org.name} onChange={(e) => setOrg({ ...org, name: e.target.value })} /></label>
        </div>
      </section>

      <section className="card">
        <div className="card__head"><h2 className="card__t">Notifications</h2></div>
        <Toggle label="New inbox message" hint="Email me when a report or contact arrives." on={n.inbox} set={(v) => setN({ ...n, inbox: v })} />
        <Toggle label="New feedback" hint="Email me for every feedback response." on={n.feedback} set={(v) => setN({ ...n, feedback: v })} />
        <Toggle label="New subscriber" hint="Email me for each sign-up." on={n.lead} set={(v) => setN({ ...n, lead: v })} />
        <Toggle label="Weekly summary" hint="One email every Monday with the key numbers." on={n.weekly} set={(v) => setN({ ...n, weekly: v })} />
      </section>

      <section className="card">
        <div className="card__head"><h2 className="card__t">Connections</h2></div>
        <p className="muted">Placeholders until the backend is ready.</p>
        <ul className="conn">
          {["Email provider", "Database", "Analytics"].map((c) => (<li key={c}><b>{c}</b><span className="status status--archived">Not connected</span></li>))}
        </ul>
      </section>

      <section className="card">
        <div className="card__head"><h2 className="card__t">Admin access</h2></div>
        <div className="set__grid">
          <label className="fld"><span>Admin email</span><input className="input input--full" type="email" placeholder="admin@example.com" /></label>
          <label className="fld"><span>New password</span><input className="input input--full" type="password" autoComplete="new-password" placeholder="At least 12 characters" /></label>
        </div>
      </section>

      <div className="set__bar"><button className="btn btn-primary" type="submit">Save changes</button><span className="notify__done" role="status">{saved ? "Saved (placeholder)." : ""}</span></div>
    </form>
  );
}
