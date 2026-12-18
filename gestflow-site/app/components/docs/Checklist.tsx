"use client";

import { useState } from "react";
import Icon from "../Icons";

const ITEMS = [
  "Two computers: Windows, macOS or Linux",
  "Both connected to the same WiFi",
  "A camera on each one",
  "An app open to try it with: VLC, Chrome, Brave, VS Code or File Explorer",
];

export default function Checklist() {
  const [on, setOn] = useState<boolean[]>(ITEMS.map(() => false));
  const n = on.filter(Boolean).length;
  return (
    <div className="check-card">
      <ul>
        {ITEMS.map((t, i) => (
          <li key={t}>
            <button type="button" className={`check-row${on[i] ? " is-on" : ""}`} aria-pressed={on[i]} onClick={() => setOn(on.map((v, j) => (j === i ? !v : v)))}>
              <span className="check-row__box">{on[i] && <Icon name="check" size={14} />}</span>
              <span>{t}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="check-card__foot mono">{n === ITEMS.length ? "✓ You are ready" : `${n}/${ITEMS.length} ready`}</p>
    </div>
  );
}
