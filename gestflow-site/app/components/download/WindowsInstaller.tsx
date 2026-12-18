"use client";

import { useState } from "react";
import Icon from "../Icons";
import WinDesk from "./WinDesk";
import { WIN_VERSIONS, winCommands, winInstallerSteps, type Shell } from "../../win-data";

export default function WindowsInstaller() {
  const [id, setId] = useState<"w11" | "w10">("w11");
  const [method, setMethod] = useState<"installer" | "cmd">("installer");
  const [shell, setShell] = useState<Shell>("cmd");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<string | null>(null);

  const v = WIN_VERSIONS.find((x) => x.id === id) ?? WIN_VERSIONS[0];
  const steps = winInstallerSteps(v);
  const cmds = winCommands(shell);

  const copy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied((c) => (c === key ? null : c)), 2000);
  };
  const script = [shell === "cmd" ? "@echo off" : "# PowerShell", ...cmds.map((c) => `${shell === "cmd" ? "REM" : "#"} ${c.caption}\n${c.text}`)].join("\n");
  const doneKey = (n: number) => `${id}-${method}-${shell}-${n}`;
  const total = method === "installer" ? steps.length : cmds.length;
  const count = Array.from({ length: total }).filter((_, n) => done[doneKey(n)]).length;
  const toggle = (n: number) => setDone({ ...done, [doneKey(n)]: !done[doneKey(n)] });

  return (
    <div className="inst">
      <div className="distros distros--two" role="radiogroup" aria-label="Choose your version of Windows">
        {WIN_VERSIONS.map((x) => (
          <button key={x.id} type="button" role="radio" aria-checked={x.id === id} className="distro" onClick={() => setId(x.id)}>
            <span className={`dbadge dbadge--md dbadge--${x.id}`} aria-hidden="true"><Icon name="windows" size={20} /></span>
            <span className="distro__text"><b>{x.name}</b><small>{x.sub}</small></span>
          </button>
        ))}
      </div>

      <div className="inst__grid">
        <div className="inst__main">
          <div className="inst__title">
            <span className={`dbadge dbadge--lg dbadge--${v.id}`} aria-hidden="true"><Icon name="windows" size={28} /></span>
            <div>
              <h3 className="panel__title">Install on {v.name}</h3>
              <p className="inst__meta mono">GestFlow-windows.zip · no admin needed</p>
            </div>
          </div>

          <p className="inst__note"><Icon name="shield" size={16} /> {v.note}</p>

          <div className="tabs" role="tablist" aria-label="Install method">
            <button role="tab" className="tab" aria-selected={method === "installer"} onClick={() => setMethod("installer")}><Icon name="folder" size={16} /> Use the installer</button>
            <button role="tab" className="tab" aria-selected={method === "cmd"} onClick={() => setMethod("cmd")}><Icon name="windows" size={16} /> Use the command line</button>
          </div>

          {method === "cmd" && (
            <div className="seg" role="radiogroup" aria-label="Shell">
              <button type="button" role="radio" aria-checked={shell === "cmd"} className="seg__btn mono" onClick={() => setShell("cmd")}>CMD</button>
              <button type="button" role="radio" aria-checked={shell === "ps"} className="seg__btn mono" onClick={() => setShell("ps")}>PowerShell</button>
            </div>
          )}

          <div className="progress" aria-label={`${count} of ${total} steps done`}>
            <span className="progress__bar"><i className={`pg pg--${count}`} /></span>
            <small className="mono">{count}/{total} done</small>
          </div>

          {method === "installer" ? (
            <ol className="steps steps--check">
              {steps.map((text, n) => (
                <li key={text}>
                  <button type="button" className={`step step--btn${done[doneKey(n)] ? " is-done" : ""}`} aria-pressed={!!done[doneKey(n)]} onClick={() => toggle(n)}>
                    <span className="step__num">{done[doneKey(n)] ? <Icon name="check" size={16} /> : n + 1}</span>
                    <span className="step__text">{text}</span>
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <div className="cmd-list">
              {cmds.map((c, n) => (
                <div className={`cmd${done[doneKey(n)] ? " is-done" : ""}`} key={c.text}>
                  <span className="cmd__caption">
                    <button type="button" className="cmd__check" aria-pressed={!!done[doneKey(n)]} aria-label={`Mark step ${n + 1} done`} onClick={() => toggle(n)}>
                      {done[doneKey(n)] ? <Icon name="check" size={14} /> : n + 1}
                    </button>
                    {c.caption}
                    {c.optional && <em className="badge badge-soon">optional</em>}
                  </span>
                  <div className="cmd__box">
                    <code className="cmd__code"><span className="text-green">{shell === "ps" ? "PS> " : "> "}</span>{c.text}</code>
                    <button className="cmd__copy" onClick={() => copy(String(n), c.text)}>{copied === String(n) ? "Copied" : "Copy"}</button>
                  </div>
                </div>
              ))}
              <button type="button" className="btn btn-ghost btn-wide" onClick={() => copy("all", script)}>
                <Icon name="code" size={18} /> {copied === "all" ? "Script copied" : `Copy the whole ${shell === "cmd" ? "CMD" : "PowerShell"} script`}
              </button>
            </div>
          )}
        </div>

        <aside className="inst__side">
          <WinDesk key={`${id}-${method}-${shell}`} v={v} method={method} shell={shell} />
          <p className="inst__caption mono">{method === "installer" ? "$ double-click flow" : shell === "cmd" ? "$ command prompt flow" : "$ powershell flow"}</p>
        </aside>
      </div>
    </div>
  );
}
