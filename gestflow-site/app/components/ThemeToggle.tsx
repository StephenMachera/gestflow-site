"use client";

import { useSyncExternalStore } from "react";
import Icon from "./Icons";

type Theme = "dark" | "light";

function subscribe(cb: () => void) {
  window.addEventListener("gf-theme", cb);
  return () => window.removeEventListener("gf-theme", cb);
}
const getTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "dark" as Theme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      className="icon-btn"
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      onClick={() => {
        document.documentElement.dataset.theme = next;
        try { localStorage.setItem("gf-theme", next); } catch {}
        window.dispatchEvent(new Event("gf-theme"));
      }}
    >
      <Icon name={theme === "dark" ? "sun" : "moon"} />
    </button>
  );
}
