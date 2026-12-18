"use client";

import { useState } from "react";
import Icon, { type IconName } from "../Icons";
import CmdList from "./CmdList";
import { DISTROS, commandSteps } from "../../linux-data";
import { MAC_COMMANDS } from "../../mac-data";
import { winCommands, type Shell } from "../../win-data";

const OS: { id: "windows" | "macos" | "linux"; label: string; icon: IconName }[] = [
  { id: "windows", label: "Windows", icon: "windows" },
  { id: "macos", label: "macOS", icon: "macos" },
  { id: "linux", label: "Linux", icon: "linux" },
];

export default function CommandTabs() {
  const [os, setOs] = useState<"windows" | "macos" | "linux">("linux");
  const [shell, setShell] = useState<Shell>("cmd");
  const [distro, setDistro] = useState("ubuntu");
  const d = DISTROS.find((x) => x.id === distro) ?? DISTROS[1];

  return (
    <div className="otabs">
      <div className="tabs" role="tablist" aria-label="Your system">
        {OS.map((o) => (
          <button key={o.id} role="tab" className="tab" aria-selected={os === o.id} onClick={() => setOs(o.id)}><Icon name={o.icon} size={16} /> {o.label}</button>
        ))}
      </div>

      {os === "windows" && (
        <div className="seg" role="radiogroup" aria-label="Shell">
          <button type="button" role="radio" aria-checked={shell === "cmd"} className="seg__btn mono" onClick={() => setShell("cmd")}>CMD</button>
          <button type="button" role="radio" aria-checked={shell === "ps"} className="seg__btn mono" onClick={() => setShell("ps")}>PowerShell</button>
        </div>
      )}
      {os === "linux" && (
        <label className="selectrow">
          <span>Distribution</span>
          <select value={distro} onChange={(e) => setDistro(e.target.value)} className="select">
            {DISTROS.map((x) => (<option key={x.id} value={x.id}>{x.name}</option>))}
          </select>
        </label>
      )}

      {os === "windows" && <CmdList key={`w${shell}`} cmds={winCommands(shell)} prompt={shell === "ps" ? "PS>" : ">"} scriptHeader={shell === "cmd" ? "@echo off" : "# PowerShell"} scriptLabel={`Copy the whole ${shell === "cmd" ? "CMD" : "PowerShell"} script`} />}
      {os === "macos" && <CmdList key="m" cmds={MAC_COMMANDS} prompt="%" scriptHeader="#!/bin/zsh" scriptLabel="Copy the whole Terminal script" />}
      {os === "linux" && <CmdList key={`l${distro}`} cmds={commandSteps(d)} prompt="$" scriptHeader={`#!/bin/sh\n# GestFlow on ${d.name}`} scriptLabel={`Copy the whole script for ${d.name}`} />}
    </div>
  );
}
