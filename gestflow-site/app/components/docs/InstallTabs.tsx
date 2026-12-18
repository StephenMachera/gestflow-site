"use client";

import { useState } from "react";
import Link from "next/link";
import Icon, { type IconName } from "../Icons";
import { INSTALL } from "../../data";

const OS: { id: "windows" | "macos" | "linux"; label: string; icon: IconName }[] = [
  { id: "windows", label: "Windows", icon: "windows" },
  { id: "macos", label: "macOS", icon: "macos" },
  { id: "linux", label: "Linux", icon: "linux" },
];

export default function InstallTabs() {
  const [os, setOs] = useState<"windows" | "macos" | "linux">("windows");
  const info = INSTALL[os];
  return (
    <div className="otabs">
      <div className="tabs" role="tablist" aria-label="Your system">
        {OS.map((o) => (
          <button key={o.id} role="tab" className="tab" aria-selected={os === o.id} onClick={() => setOs(o.id)}><Icon name={o.icon} size={16} /> {o.label}</button>
        ))}
      </div>
      <ol className="steps">
        {info.steps.map((t, i) => (
          <li className="step" key={t}><span className="step__num">{i + 1}</span><span className="step__text">{t}</span></li>
        ))}
      </ol>
      <div className="otabs__foot">
        <span className="mono">{info.file}</span>
        <Link href={`/download/${os}`} className="app-card__link">Full {info.label} guide →</Link>
      </div>
    </div>
  );
}
