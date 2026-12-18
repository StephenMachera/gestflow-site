import Link from "next/link";
import { FOOTER_COLS, SOCIALS } from "../data";
import Icon from "./Icons";
import Newsletter from "./Newsletter";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="footer__logo"><span className="text-green">&gt;_</span> gestflow</span>
            <span className="footer__tagline">Grab. Throw. Continue.</span>
            <ul className="socials" aria-label="Social media">
              {SOCIALS.map((s) => (
                <li key={s.name}>
                  <a href={s.href} className="social-link" aria-label={s.name} title={s.name} target="_blank" rel="noopener noreferrer">
                    <Icon name={s.icon} size={20} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__cols">
            {FOOTER_COLS.map((col) => (
              <div className="footer__col" key={col.title}>
                <span className="footer__col-title">{col.title}</span>
                {col.links.map((l) => (
                  <Link key={l.t} href={l.href} className="footer__link">{l.t}</Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <Newsletter />
        <div className="footer__legal">GestFlow, 2026</div>
      </div>
    </footer>
  );
}
