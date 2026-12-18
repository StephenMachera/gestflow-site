import type { ReactNode } from "react";
import Icon from "../Icons";

export default function Callout({ kind = "note", title, children }: { kind?: "note" | "tip" | "warn"; title?: string; children: ReactNode }) {
  const label = title ?? { note: "Note", tip: "Tip", warn: "Heads up" }[kind];
  return (
    <aside className={`callout callout--${kind}`}>
      <span className="callout__icon"><Icon name={kind === "warn" ? "shield" : kind === "tip" ? "check" : "docs"} size={18} /></span>
      <div><b>{label}</b><div className="callout__body">{children}</div></div>
    </aside>
  );
}
