import Icon from "../Icons";
import { SOCIALS } from "../../data";

/** A slowly turning ring of channels around the GestFlow mark. */
export default function Orbit() {
  return (
    <div className="orbit" role="img" aria-label="GestFlow at the centre, surrounded by Discord, WhatsApp, X, Instagram and GitHub.">
      <span className="orbit__path" aria-hidden="true" />
      <div className="orbit__core mono">&gt;_</div>
      <div className="orbit__ring" aria-hidden="true">
        {SOCIALS.map((s, i) => (
          <a key={s.name} href={s.href} tabIndex={-1} className={`orbit__node orbit__node--${i}`} title={s.name}>
            <span><Icon name={s.icon} size={22} /></span>
          </a>
        ))}
      </div>
    </div>
  );
}
