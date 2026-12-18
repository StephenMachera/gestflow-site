"use client";

import { useState } from "react";
import Icon from "../Icons";

export type CmdItem = { caption: string; text: string; optional?: boolean };

export default function CmdList({ cmds, prompt = "$", scriptHeader, scriptLabel = "Copy the whole script" }: { cmds: CmdItem[]; prompt?: string; scriptHeader: string; scriptLabel?: string }) {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(key);
    setTimeout(() => setCopied((c) => (c === key ? null : c)), 2000);
  };
  const script = [scriptHeader, ...cmds.map((c) => `# ${c.caption}\n${c.text}`)].join("\n");
  return (
    <div className="cmd-list">
      {cmds.map((c, n) => (
        <div className="cmd" key={c.text}>
          <span className="cmd__caption"><span className="cmd__check cmd__check--static">{n + 1}</span>{c.caption}{c.optional && <em className="badge badge-soon">optional</em>}</span>
          <div className="cmd__box">
            <code className="cmd__code"><span className="text-green">{prompt} </span>{c.text}</code>
            <button className="cmd__copy" onClick={() => copy(String(n), c.text)}>{copied === String(n) ? "Copied" : "Copy"}</button>
          </div>
        </div>
      ))}
      <button type="button" className="btn btn-ghost btn-wide" onClick={() => copy("all", script)}>
        <Icon name="code" size={18} /> {copied === "all" ? "Script copied" : scriptLabel}
      </button>
    </div>
  );
}
