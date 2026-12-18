"use client";

import { useState } from "react";
import AppWindow from "../AppWindow";
import Icon, { type IconName } from "../Icons";
import { PRODUCT_APPS } from "../../product-data";

const ICON: Record<string, IconName> = { vscode: "code", vlc: "play", browser: "globe", files: "folder" };

export default function AppTabs() {
  const [id, setId] = useState(PRODUCT_APPS[0].id);
  const a = PRODUCT_APPS.find((x) => x.id === id) ?? PRODUCT_APPS[0];
  return (
    <div className="atabs">
      <div className="atabs__list" role="tablist" aria-label="Supported apps">
        {PRODUCT_APPS.map((x) => (
          <button key={x.id} role="tab" aria-selected={x.id === id} className="atabs__tab" onClick={() => setId(x.id)}>
            <Icon name={ICON[x.id]} size={18} />
            <span>{x.name}</span>
          </button>
        ))}
      </div>

      <div className="atabs__panel" role="tabpanel" key={a.id}>
        <div className="atabs__stage">
          <div className="atabs__win"><AppWindow app={a.app} /></div>
        </div>
        <div className="atabs__info">
          <h3 className="panel__title">{a.name}</h3>
          <p>{a.story}</p>
          <div className="atabs__carries">
            <span className="mono">What it carries</span>
            <ul>
              {a.carries.map((c) => (
                <li key={c.k}><em className="mono">{c.k}</em><b>{c.v}</b></li>
              ))}
            </ul>
          </div>
          <div className="terminal terminal--inline">
            <div className="terminal__line terminal__line--muted">example offer</div>
            <div className="terminal__line"><span className="terminal__tag">GRAB </span> {a.log}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
