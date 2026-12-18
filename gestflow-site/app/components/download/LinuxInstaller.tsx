"use client";

import { useState } from "react";
import Icon from "../Icons";
import DistroBadge from "./DistroBadge";
import LinuxDesk from "./LinuxDesk";
import { DISTROS, commandSteps, installerSteps } from "../../linux-data";

export default function LinuxInstaller() {
  const [id, setId] = useState("ubuntu");
  const [method, setMethod] = useState<"installer" | "cmd">("installer");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<string | null>(null);

  const d = DISTROS.find((x) => x.id === id) ?? DISTROS[1];
  const steps = installerSteps(d);
  const cmds = commandSteps(d);

  const copy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied((c) => (c === key ? null : c)), 2000);
  };
  const allScript = ["#!/bin/sh", `# GestFlow on ${d.name}`, ...cmds.map((c) => `# ${c.caption}\n${c.text}`)].join("\n");
  const doneKey = (n: number) => `${id}-${method}-${n}`;
  const total = method === "installer" ? steps.length : cmds.length;
  const count = Array.from({ length: total }).filter((_, n) => done[doneKey(n)]).length;

  return (
    <div className="inst">
      <div className="distros" role="radiogroup" aria-label="Choose your Linux distribution">
        {DISTROS.map((x) => (
          <button
            key={x.id}
            type="button"
            role="radio"
            aria-checked={x.id === id}
            className="distro"
            onClick={() => setId(x.id)}
          >
            <DistroBadge d={x} />
            <span className="distro__text">
              <b>{x.name}</b>
              <small>{x.family}</small>
            </span>
          </button>
        ))}
      </div>

      <div className="inst__grid">
        <div className="inst__main">
          <div className="inst__title">
            <DistroBadge d={d} size="lg" />
            <div>
              <h3 className="panel__title">Install on {d.name}</h3>
              <p className="inst__meta mono">{d.desktop} · {d.fm}</p>
            </div>
          </div>

          <p className="inst__note"><Icon name="shield" size={16} /> {d.note}</p>

          <div className="tabs" role="tablist" aria-label="Install method">
            <button role="tab" className="tab" aria-selected={method === "installer"} onClick={() => setMethod("installer")}>
              <Icon name="folder" size={16} /> Use the installer
            </button>
            <button role="tab" className="tab" aria-selected={method === "cmd"} onClick={() => setMethod("cmd")}>
              <Icon name="linux" size={16} /> Use the command line
            </button>
          </div>

          <div className="progress" aria-label={`${count} of ${total} steps done`}>
            <span className="progress__bar"><i className={`pg pg--${count}`} /></span>
            <small className="mono">{count}/{total} done</small>
          </div>

          {method === "installer" ? (
            <ol className="steps steps--check">
              {steps.map((text, n) => (
                <li key={text}>
                  <button type="button" className={`step step--btn${done[doneKey(n)] ? " is-done" : ""}`} aria-pressed={!!done[doneKey(n)]} onClick={() => setDone({ ...done, [doneKey(n)]: !done[doneKey(n)] })}>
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
                    <button type="button" className="cmd__check" aria-pressed={!!done[doneKey(n)]} aria-label={`Mark step ${n + 1} done`} onClick={() => setDone({ ...done, [doneKey(n)]: !done[doneKey(n)] })}>
                      {done[doneKey(n)] ? <Icon name="check" size={14} /> : n + 1}
                    </button>
                    {c.caption}
                    {c.optional && <em className="badge badge-soon">optional</em>}
                  </span>
                  <div className="cmd__box">
                    <code className="cmd__code"><span className="text-green">$ </span>{c.text}</code>
                    <button className="cmd__copy" onClick={() => copy(String(n), c.text)}>{copied === String(n) ? "Copied" : "Copy"}</button>
                  </div>
                </div>
              ))}
              <button type="button" className="btn btn-ghost btn-wide" onClick={() => copy("all", allScript)}>
                <Icon name="code" size={18} /> {copied === "all" ? "Script copied" : `Copy the whole script for ${d.name}`}
              </button>
            </div>
          )}
        </div>

        <aside className="inst__side">
          {/* key restarts the animation whenever the distro or method changes */}
          <LinuxDesk key={`${id}-${method}`} d={d} method={method} />
          <p className="inst__caption mono">$ {d.host} · {method === "installer" ? "double-click flow" : "terminal flow"}</p>
        </aside>
      </div>
    </div>
  );
}
