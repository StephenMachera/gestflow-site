import Icon from "../Icons";
import Reveal from "../Reveal";
import { VERSIONS } from "../../linux-data";

export default function VersionTimeline({ release }: { release: { version: string; file: string; href: string } }) {
  return (
    <div className="vers">
      <ol className="vt">
        {VERSIONS.map((v, i) => (
          <li className={`vt__item vt__item--${v.status}`} key={v.v}>
            <Reveal className="vt__li" delay={i + 1}>
              <span className="vt__node mono">{v.v}</span>
              <div className="vt__card">
                <div className="vt__top">
                  <h3 className="vt__name">{v.name}</h3>
                  <span className={`badge vt__badge vt__badge--${v.status}`}>{v.label}</span>
                </div>
                <ul className="vt__list">
                  {v.items.map((t) => (
                    <li key={t}><Icon name={v.status === "ready" ? "check" : "arrow"} size={14} />{t}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="vtable">
        <div className="vtable__head mono"><span>Version</span><span>Status</span><span>File</span><span /></div>
        <div className="vtable__row">
          <span className="mono">v{release.version}</span>
          <span><b className="badge badge-detected">Latest</b></span>
          <span className="mono vtable__file">{release.file}</span>
          <a href={release.href} className="btn btn-primary btn-small">Download</a>
        </div>
        <p className="vtable__empty mono">$ older versions will be listed here</p>
      </Reveal>
    </div>
  );
}
