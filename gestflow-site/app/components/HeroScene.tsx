"use client";

import { useEffect, useState } from "react";
import { Fist, Palm } from "./Hands";
import AppWindow from "./AppWindow";
import OsChrome from "./OsChrome";
import Icon, { type IconName } from "./Icons";
import { LOOP_MS, SCENARIOS, type AppId, type Device } from "../scenes";

const APP_ICON: Record<AppId, IconName> = {
  vscode: "code",
  vlc: "play",
  chrome: "globe",
  brave: "shield",
  explorer: "folder",
};

function DeviceView({ device, app, role }: { device: Device; app: AppId; role: "from" | "to" }) {
  const phone = device.os === "android";
  return (
    <div className="scene__device">
      <div className={`scene__hand scene__hand--${role === "from" ? "fist" : "palm"}`}>
        {role === "from" ? <Fist /> : <Palm />}
      </div>
      <div className={`laptop${phone ? " laptop--phone" : ""}`}>
        <div className={`laptop__screen os--${device.os}`}>
          <span className="laptop__cam" />
          <OsChrome os={device.os} />
          {role === "to" && <span className="laptop__idle">waiting…</span>}
          <div className={`win win--${role === "from" ? "a" : "b"}`}>
            <AppWindow app={app} />
          </div>
          {role === "from" ? <span className="scene__brackets" /> : <span className="scene__ring" />}
        </div>
        <div className="laptop__base" />
      </div>
      <div className="scene__label">
        <b>{device.host}</b>
        <small>{device.osLabel} · {role === "from" ? "fist: grab" : "palm: catch"}</small>
      </div>
    </div>
  );
}

export default function HeroScene() {
  const [i, setI] = useState(0);
  const s = SCENARIOS[i];

  // advance to the next scenario when the CSS loop ends (restarts if picked by hand)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setI((v) => (v + 1) % SCENARIOS.length), LOOP_MS);
    return () => clearTimeout(t);
  }, [i]);

  return (
    <>
      {/* key remounts the scene so every CSS animation restarts in step */}
      <div className="live" key={i}>
        <div
          className="scene"
          role="img"
          aria-label={`${s.from.host} (${s.from.osLabel}) grabs ${s.grab} in ${s.appLabel}; ${s.to.host} (${s.to.osLabel}) catches it and continues.`}
        >
          <DeviceView device={s.from} app={s.app} role="from" />
          <div className="scene__track" aria-hidden="true">
            <span className="scene__packet"><span className="scene__packet-inner" /></span>
          </div>
          <DeviceView device={s.to} app={s.app} role="to" />
        </div>

        <div className="terminal">
          <div className="terminal__line terminal__line--muted">$ gestflow</div>
          <div className="terminal__line terminal__line--1"><span className="terminal__tag">GRAB  </span> Offer {s.offer} ({s.grab}), open for 30 seconds</div>
          <div className="terminal__line terminal__line--2"><span className="terminal__tag">CATCH </span> Offer {s.offer} caught by {s.to.host}</div>
          <div className="terminal__line terminal__line--3"><span className="terminal__tag">RESUME</span> {s.resume}</div>
        </div>
      </div>

      <div className="scene__apps" role="group" aria-label="Choose an example">
        {SCENARIOS.map((sc, n) => (
          <button
            key={n}
            type="button"
            className="scene__app"
            aria-pressed={n === i}
            aria-label={`${sc.appLabel}: ${sc.from.host} to ${sc.to.host}`}
            onClick={() => setI(n)}
          >
            <Icon name={APP_ICON[sc.app]} size={15} />
            <span>{sc.appLabel}</span>
          </button>
        ))}
      </div>
    </>
  );
}
