import Reveal from "./Reveal";
import { STEPS } from "../data";

export default function HowItWorks() {
  return (
    <section id="how" className="how">
      <Reveal className="section-head">
        <h2 className="section-title">Three moves</h2>
        <p className="section-lead">GestFlow works with VLC, Chrome and Brave, VS Code and File Explorer, with more apps on the way.</p>
      </Reveal>
      <div className="how__grid">
        {STEPS.map((s, i) => (
          <Reveal className="feature-card" delay={i + 1} key={s.title}>
            <svg className="feature-card__icon" width="36" height="36" viewBox="0 0 36 36" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={s.icon} pathLength={1} />
              {s.rect && <rect x="13" y="13" width="10" height="10" rx="2" pathLength={1} />}
            </svg>
            <h3 className="feature-card__title">{s.title}</h3>
            <p className="feature-card__text">{s.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
