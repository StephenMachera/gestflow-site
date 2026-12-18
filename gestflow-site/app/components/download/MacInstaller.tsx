"use client";

import { useState } from "react";
import Icon from "../Icons";
import MacDesk from "./MacDesk";
import { MAC_COMMANDS, MAC_VERSIONS, macInstallerSteps } from "../../mac-data";

export default function MacInstaller() {
  const [id, setId] = useState<"m15" | "m14" | "m13">("m15");
  const [method, setMethod] = useState<"installer" | "cmd">("installer");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<string | null>(null);

  const v = MAC_VERSIONS.find((x) => x.id === id) ?? MAC_VERSIONS[0];
  const steps = macInstallerSteps(v);
  const cmds = MAC_COMMANDS;

  const copy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied((c) => (c === key ? null : c)), 2000);
  };
  const script = ["#!/bin/zsh", `# GestFlow on ${v.name}`, ...cmds.map((c) => `# ${c.caption}\n${c.text}`)].join("\n");
  const doneKey = (n: number) => `${id}-${method}-${n}`;
  const total = method === "installer" ? steps.length : cmds.length;
  const count = Array.from({ length: total }).filter((_, n) => done[doneKey(n)]).length;
  const toggle = (n: number) => setDone({ ...done, [doneKey(n)]: !done[doneKey(n)] });

  return (
    <div className="inst">
      <div className="distros distros--three" role="radiogroup" aria-label="Choose your version of macOS">
        {MAC_VERSIONS.map((x) => (
          <button key={x.id} type="button" role="radio" aria-checked={x.id === id} className="distro" onClick={() => setId(x.id)}>
            <span className={`dbadge dbadge--md dbadge--${x.id}`} aria-hidden="true">{x.num}</span>
            <span className="distro__text"><b>{x.name}</b><small>{x.sub}</small></span>
          </button>
        ))}
      </div>

      <div className="inst__grid">
        <div className="inst__main">
          <div className="inst__title">
            <span className={`dbadge dbadge--lg dbadge--${v.id}`} aria-hidden="true">{v.num}</span>
            <div>
              <h3 className="panel__title">Install on {v.name}</h3>
              <p className="inst__meta mono">GestFlow-macos.tar.gz · no admin needed</p>
            </div>
          </div>

          <p className="inst__note"><Icon name="shield" size={16} /> {v.note}</p>

          <div className="tabs" role="tablist" aria-label="Install method">
            <button role="tab" className="tab" aria-selected={method === "installer"} onClick={() => setMethod("installer")}><Icon name="folder" size={16} /> Use the installer</button>
            <button role="tab" className="tab" aria-selected={method === "cmd"} onClick={() => setMethod("cmd")}><Icon name="macos" size={16} /> Use Terminal</button>
          </div>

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
                    <code className="cmd__code"><span className="text-green">% </span>{c.text}</code>
                    <button className="cmd__copy" onClick={() => copy(String(n), c.text)}>{copied === String(n) ? "Copied" : "Copy"}</button>
                  </div>
                </div>
              ))}
              <button type="button" className="btn btn-ghost btn-wide" onClick={() => copy("all", script)}>
                <Icon name="code" size={18} /> {copied === "all" ? "Script copied" : "Copy the whole Terminal script"}
              </button>
            </div>
          )}
        </div>

        <aside className="inst__side">
          <MacDesk key={`${id}-${method}`} v={v} method={method} />
          <p className="inst__caption mono">{method === "installer" ? "$ double-click flow" : "$ terminal flow"}</p>
        </aside>
      </div>
    </div>
  );
}
