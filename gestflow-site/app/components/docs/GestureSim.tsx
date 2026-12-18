"use client";

import { useEffect, useState } from "react";
import { Fist, Palm } from "../Hands";

type Phase = "idle" | "offer" | "caught" | "expired" | "early";

const OFFER_SECONDS = 30;

export default function GestureSim() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [left, setLeft] = useState(OFFER_SECONDS);
  const [log, setLog] = useState<string[]>([]);

  useEffect(() => {
    if (phase !== "offer") return;
    const t = setInterval(() => {
      setLeft((l) => {
        if (l <= 1) {
          clearInterval(t);
          setPhase("expired");
          setLog((x) => [...x, "EXPIRED Offer 89DE94 closed, nobody caught it"]);
          return 0;
        }
        return l - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase]);

  const fist = () => {
    if (phase === "offer") return;
    setLeft(OFFER_SECONDS);
    setPhase("offer");
    setLog(["GRAB   Offer 89DE94, open for 30 seconds"]);
  };
  const palm = () => {
    if (phase === "offer") {
      setPhase("caught");
      setLog((x) => [...x, "CATCH  Offer 89DE94 caught by macbook-air", "RESUME Browser is now live on this device"]);
    } else {
      setPhase("early");
      setLog((x) => [...x, "…      Nothing to catch. Make a fist on the other machine first."]);
    }
  };
  const reset = () => { setPhase("idle"); setLog([]); setLeft(OFFER_SECONDS); };

  const status = { idle: "Waiting for a fist", offer: "Offer open", caught: "Caught. Resumed on macbook-air", expired: "Offer expired", early: "Nothing to catch yet" }[phase];

  return (
    <div className="sim">
      <div className="sim__row">
        <div className={`sim__dev${phase === "offer" ? " is-live" : ""}`}>
          <b className="mono">work-pc</b><small>Machine you grab from</small>
          <div className="sim__hand"><Fist /></div>
          <button type="button" className="btn btn-primary btn-small" onClick={fist} disabled={phase === "offer"}>Make a fist</button>
        </div>

        <div className="sim__mid" aria-live="polite">
          <div className={`sim__ring${phase === "offer" ? " is-live" : ""}${phase === "caught" ? " is-done" : ""}`}>
            <svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19" /><circle className="sim__arc" cx="22" cy="22" r="19" strokeDasharray="119.4" strokeDashoffset={119.4 * (1 - (phase === "offer" ? left / OFFER_SECONDS : phase === "caught" ? 1 : 0))} /></svg>
            <span className="mono">{phase === "offer" ? `${left}s` : phase === "caught" ? "✓" : phase === "expired" ? "0s" : "30s"}</span>
          </div>
          <small>{status}</small>
        </div>

        <div className={`sim__dev${phase === "caught" ? " is-live" : ""}`}>
          <b className="mono">macbook-air</b><small>Machine that catches</small>
          <div className="sim__hand"><Palm /></div>
          <button type="button" className="btn btn-ghost btn-small" onClick={palm}>Show an open palm</button>
        </div>
      </div>

      <div className="terminal terminal--inline sim__log">
        <div className="terminal__line terminal__line--muted">$ gestflow</div>
        {log.length === 0 && <div className="terminal__line terminal__line--muted">Press “Make a fist” to start.</div>}
        {log.map((l, i) => (<div className="terminal__line" key={i}><span className="terminal__tag">{l.slice(0, 6)}</span>{l.slice(6)}</div>))}
      </div>
      {phase !== "idle" && <button type="button" className="sim__reset" onClick={reset}>Reset</button>}
    </div>
  );
}
