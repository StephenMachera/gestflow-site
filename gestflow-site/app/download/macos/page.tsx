import type { Metadata } from "next";
import Link from "next/link";
import Icon from "../../components/Icons";
import Reveal from "../../components/Reveal";
import MacInstaller from "../../components/download/MacInstaller";
import VersionTimeline from "../../components/download/VersionTimeline";
import Faq from "../../components/download/Faq";
import CopyCode from "../../components/download/CopyCode";
import { MAC_FAQ, MAC_RELEASE, MAC_VERSIONS } from "../../mac-data";

export const metadata: Metadata = {
  title: "Download GestFlow for macOS",
  description: "GestFlow version 1 for macOS Sequoia, Sonoma and Ventura. Install with a double-click or from Terminal.",
};

export default function MacDownloadPage() {
  return (
    <main className="dl">
      <div className="dl-hero-wrap hero-wrap">
        <section className="dl-hero">
          <div className="dl-hero__copy">
            <nav aria-label="Breadcrumb" className="crumbs mono">
              <Link href="/">gestflow</Link><span>/</span><Link href="/#download">download</Link><span>/</span><span aria-current="page">macos</span>
            </nav>
            <h1 className="dl-hero__title">GestFlow<br />for <span className="text-green">macOS</span><span className="cursor" aria-hidden="true">_</span></h1>
            <p className="dl-hero__text">Version {MAC_RELEASE.version} is ready. Extract one archive, double-click, and allow it once in Privacy &amp; Security. No account, no installer.</p>
            <div className="hero__actions">
              <a href={MAC_RELEASE.href} className="btn btn-primary"><Icon name="download" size={18} /> Download v{MAC_RELEASE.version}</a>
              <a href="#install" className="btn btn-ghost">Installer or Terminal</a>
            </div>
            <ul className="dl-hero__chips" aria-label="Works on">
              {MAC_VERSIONS.map((x) => (
                <li key={x.id} title={x.name}><span className={`dbadge dbadge--sm dbadge--${x.id}`}>{x.num}</span></li>
              ))}
              <li className="dl-hero__more mono">Sequoia, Sonoma, Ventura</li>
            </ul>
          </div>

          <div className="rel">
            <div className="rel__glow" aria-hidden="true" />
            <svg className="rel__box rel__box--mac" viewBox="0 0 120 120" aria-hidden="true">
              <rect className="rel__mac-body" x="14" y="22" width="92" height="62" rx="8" />
              <rect className="rel__mac-screen" x="21" y="29" width="78" height="48" rx="3" />
              <text x="32" y="60" className="rel__prompt">&gt;_</text>
              <path className="rel__mac-base" d="M6 92h108l-6 10H12z" />
            </svg>
            <div className="rel__rows">
              <div className="rel__row"><span>Version</span><span className="mono"><b className="badge badge-detected">Ready</b> v{MAC_RELEASE.version}</span></div>
              <div className="rel__row"><span>File</span><span className="mono rel__file">{MAC_RELEASE.file}</span></div>
              <div className="rel__row"><span>Size</span><span className="mono">{MAC_RELEASE.size} MB</span></div>
              <div className="rel__row"><span>Runs on</span><span className="mono">{MAC_RELEASE.requires}</span></div>
            </div>
            <a href={MAC_RELEASE.href} className="btn btn-primary btn-wide"><Icon name="download" size={18} /> Download</a>
            <div className="rel__sha"><span className="mono">SHA-256</span><code>{MAC_RELEASE.sha256}</code></div>
          </div>
        </section>
      </div>

      <section id="install" className="dl-sec dl-sec--tint">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">Install on your Mac</h2>
            <p className="section-lead">Choose your version of macOS. Watch the steps play out, or copy the Terminal commands.</p>
          </Reveal>
          <MacInstaller />
        </div>
      </section>

      <section id="versions" className="dl-sec">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">Built in versions</h2>
            <p className="section-lead">GestFlow grows one version at a time. Version 1 is ready today.</p>
          </Reveal>
          <VersionTimeline release={MAC_RELEASE} />
        </div>
      </section>

      <section className="dl-sec dl-sec--tint">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">About the macOS prompts</h2>
            <p className="section-lead">Three things pop up the first time. All are expected.</p>
          </Reveal>
          <ul className="prompts">
            {[
              ["“Not Opened”", "GestFlow is new, so macOS has not checked it yet. Open System Settings › Privacy & Security and click Open Anyway.", "shield"],
              ["Touch ID or password", "macOS asks you to confirm before it lets a new app run. This only happens once.", "play"],
              ["Camera and network", "Allow the camera so GestFlow can see your fist and open palm, and allow incoming connections so your machines can find each other.", "globe"],
            ].map(([t, x, icon], i) => (
              <li key={t}>
                <Reveal className="first__card" delay={i + 1}>
                  <span className="acc__icon"><Icon name={icon as "shield" | "globe" | "play"} /></span>
                  <h3 className="first__t">{t}</h3>
                  <p className="first__x">{x}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="help" className="dl-sec">
        <div className="dl-sec__inner dl-sec__inner--narrow">
          <Reveal className="section-head">
            <h2 className="section-title">If something is stuck</h2>
            <p className="section-lead">The usual suspects on a Mac, with the fix next to each.</p>
          </Reveal>
          <Faq items={MAC_FAQ} />
          <Reveal className="dl-cta">
            <div>
              <h3 className="panel__title">Not on a Mac?</h3>
              <p className="section-lead">Version 1 also runs on Windows and Linux. Android is on the way.</p>
            </div>
            <div className="dl-cta__btns">
              <Link href="/download/windows" className="btn btn-ghost">Windows</Link>
              <Link href="/download/linux" className="btn btn-ghost">Linux</Link>
              <span className="badge badge-soon">Android soon</span>
            </div>
          </Reveal>
          <CopyCode text={`# the shortest path, in Terminal\ncd ~/Downloads && tar -xzf ${MAC_RELEASE.file} && xattr -dr com.apple.quarantine GestFlow && ./GestFlow/GestFlow`} />
        </div>
      </section>
    </main>
  );
}
