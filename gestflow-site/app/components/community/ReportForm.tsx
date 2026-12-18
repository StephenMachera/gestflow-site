"use client";

import { useMemo, useState } from "react";
import Icon from "../Icons";
import { DIAGNOSTICS, GITHUB_URL, REPORT_APPS, REPORT_OS, REPORT_STAGES } from "../../community-data";

export default function ReportForm() {
  const [os, setOs] = useState(REPORT_OS[0]);
  const [app, setApp] = useState(REPORT_APPS[0]);
  const [stage, setStage] = useState(REPORT_STAGES[0]);
  const [what, setWhat] = useState("");
  const [expected, setExpected] = useState("");
  const [diag, setDiag] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  const family = os.startsWith("Windows") ? "windows" : os.startsWith("macOS") ? "macos" : "linux";
  const title = `[${stage}] ${what.split("\n")[0].slice(0, 70) || "Problem on " + os}`;
  const body = useMemo(() => [
    `**System:** ${os}`,
    "**GestFlow:** v1",
    `**App:** ${app}`,
    `**Where it went wrong:** ${stage}`,
    "",
    "**What happened**",
    what || "_describe what you saw_",
    "",
    "**What I expected**",
    expected || "_describe what you expected_",
    "",
    "**Diagnostics**",
    "```",
    diag || "(paste the output here)",
    "```",
  ].join("\n"), [os, app, stage, what, expected, diag]);

  const copy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied((c) => (c === key ? null : c)), 2000);
  };
  const issueUrl = GITHUB_URL.startsWith("http") ? `${GITHUB_URL}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}` : "";
  const d = DIAGNOSTICS[family];
  const ready = what.trim().length > 9;

  return (
    <div className="rep">
      <form className="rep__form" onSubmit={(e) => e.preventDefault()}>
        <div className="rep__grid">
          <label className="fld"><span>Your system</span>
            <select className="select" value={os} onChange={(e) => setOs(e.target.value)}>{REPORT_OS.map((o) => <option key={o}>{o}</option>)}</select></label>
          <label className="fld"><span>App you were using</span>
            <select className="select" value={app} onChange={(e) => setApp(e.target.value)}>{REPORT_APPS.map((o) => <option key={o}>{o}</option>)}</select></label>
        </div>

        <fieldset className="fld">
          <legend>Where did it go wrong?</legend>
          <div className="chips2" role="radiogroup" aria-label="Stage">
            {REPORT_STAGES.map((s) => (
              <button key={s} type="button" role="radio" aria-checked={stage === s} className="chip2" onClick={() => setStage(s)}>{s}</button>
            ))}
          </div>
        </fieldset>

        <label className="fld"><span>What happened?</span>
          <textarea className="textarea" rows={4} placeholder="I made a fist, but nothing happened…" value={what} onChange={(e) => setWhat(e.target.value)} /></label>
        <label className="fld"><span>What did you expect? <em>(optional)</em></span>
          <textarea className="textarea" rows={2} placeholder="The video should open on the other machine." value={expected} onChange={(e) => setExpected(e.target.value)} /></label>

        <div className="fld">
          <span>Diagnostics <em>(optional, but very helpful)</em></span>
          <p className="fld__hint">Run this on your {d.label} machine and paste the result below.</p>
          <div className="cmd__box cmd__box--block">
            <pre className="cmd__code cmd__code--block">{d.cmds}</pre>
            <button type="button" className="cmd__copy" onClick={() => copy("diag", d.cmds)}>{copied === "diag" ? "Copied" : "Copy"}</button>
          </div>
          <textarea className="textarea textarea--mono" rows={3} placeholder="Paste the output here" value={diag} onChange={(e) => setDiag(e.target.value)} />
        </div>
      </form>

      <aside className="rep__out">
        <div className="rep__bar"><b className="mono">Your report</b><span className={`badge ${ready ? "badge-detected" : "badge-soon"}`}>{ready ? "Ready" : "Add what happened"}</span></div>
        <pre className="rep__pre">{`# ${title}\n\n${body}`}</pre>
        <div className="rep__actions">
          <button type="button" className="btn btn-primary" disabled={!ready} onClick={() => copy("report", `# ${title}\n\n${body}`)}>
            <Icon name="check" size={16} /> {copied === "report" ? "Copied" : "Copy report"}
          </button>
          {issueUrl ? (
            <a className="btn btn-ghost" href={issueUrl} target="_blank" rel="noopener noreferrer"><Icon name="github" size={16} /> Open on GitHub</a>
          ) : (
            <span className="rep__note">Copy the report and send it to us on any channel.</span>
          )}
        </div>
      </aside>
    </div>
  );
}
