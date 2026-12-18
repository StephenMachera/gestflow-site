"use client";

import { useState } from "react";
import Icon from "../Icons";
import Reveal from "../Reveal";
import { APP_CANDIDATES, ROADMAP } from "../../community-data";

export default function RoadmapBoard() {
  const [votes, setVotes] = useState<Record<string, boolean>>({});
  const [sent, setSent] = useState(false);
  const toggle = (k: string) => setVotes({ ...votes, [k]: !votes[k] });

  return (
    <div className="road">
      <ol className="board">
        {ROADMAP.map((col, i) => (
          <li key={col.id}>
            <Reveal className={`board__col board__col--${col.status}`} delay={i + 1}>
              <div className="board__head"><h2 className="board__title mono">{col.label}</h2>
                <span className={`badge vt__badge vt__badge--${col.status}`}>{col.status === "ready" ? "Ready" : col.status === "building" ? "Building" : "Planned"}</span></div>
              <ul className="board__list">
                {col.items.map((it) => {
                  const k = `${col.id}-${it.id}`;
                  return (
                    <li className="board__card" key={it.id}>
                      <div><b>{it.title}</b><p>{it.text}</p></div>
                      {col.status !== "ready" && (
                        <button type="button" className={`vote${votes[k] ? " is-on" : ""}`} aria-pressed={!!votes[k]} aria-label={`Vote for ${it.title}`} onClick={() => toggle(k)}>
                          <Icon name="arrow" size={14} className="vote__up" /> {votes[k] ? "Voted" : "Vote"}
                        </button>
                      )}
                      {col.status === "ready" && <span className="board__ok"><Icon name="check" size={16} /></span>}
                    </li>
                  );
                })}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="ask">
        <div className="ask__vote">
          <h2 className="panel__title">Which app should come next?</h2>
          <p className="section-lead">Pick the ones you want. Your votes help us decide.</p>
          <div className="chips2">
            {APP_CANDIDATES.map((a) => (
              <button key={a} type="button" className="chip2" aria-pressed={!!votes[`app-${a}`]} onClick={() => toggle(`app-${a}`)}>
                {votes[`app-${a}`] && <Icon name="check" size={14} />} {a}
              </button>
            ))}
          </div>
        </div>
        <form className="ask__form" onSubmit={(e) => { e.preventDefault(); setSent(true); /* TODO: send the request */ }}>
          <label className="fld"><span>Not listed? Request an app</span>
            <input className="input input--full" required placeholder="App name" /></label>
          <label className="fld"><span>What would you carry over? <em>(optional)</em></span>
            <input className="input input--full" placeholder="The open document and the page" /></label>
          <button className="btn btn-primary" type="submit">Send request</button>
          <p className="notify__done" role="status">{sent ? "Thanks, we added it to the list." : ""}</p>
        </form>
      </Reveal>
    </div>
  );
}
