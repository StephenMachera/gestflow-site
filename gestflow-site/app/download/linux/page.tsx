import type { Metadata } from "next";
import Link from "next/link";
import Icon from "../../components/Icons";
import Reveal from "../../components/Reveal";
import DistroBadge from "../../components/download/DistroBadge";
import LinuxInstaller from "../../components/download/LinuxInstaller";
import VersionTimeline from "../../components/download/VersionTimeline";
import Faq from "../../components/download/Faq";
import CopyCode from "../../components/download/CopyCode";
import { DISTROS, FAQ, LINUX_RELEASE } from "../../linux-data";

export const metadata: Metadata = {
  title: "Download GestFlow for Linux",
  description: "GestFlow version 1 for Linux. Install on Kali, Ubuntu, Linux Mint, Debian, Fedora, Arch and more with the installer or the command line.",
};

export default function LinuxDownloadPage() {
  return (
    <main className="dl">
      {/* HERO */}
      <div className="dl-hero-wrap hero-wrap">
        <section className="dl-hero">
          <div className="dl-hero__copy">
            <nav aria-label="Breadcrumb" className="crumbs mono">
              <Link href="/">gestflow</Link><span>/</span><Link href="/#download">download</Link><span>/</span><span aria-current="page">linux</span>
            </nav>
            <h1 className="dl-hero__title">GestFlow<br />for <span className="text-green">Linux</span><span className="cursor" aria-hidden="true">_</span></h1>
            <p className="dl-hero__text">Version {LINUX_RELEASE.version} is ready. One download, no installer to wait for, and it runs on the distribution you already use.</p>
            <div className="hero__actions">
              <a href={LINUX_RELEASE.href} className="btn btn-primary"><Icon name="download" size={18} /> Download v{LINUX_RELEASE.version}</a>
              <a href="#install" className="btn btn-ghost">Pick your distro</a>
            </div>
            <ul className="dl-hero__chips" aria-label="Works on">
              {DISTROS.slice(0, 7).map((x) => (
                <li key={x.id} title={x.name}><DistroBadge d={x} size="sm" /></li>
              ))}
              <li className="dl-hero__more mono">and more</li>
            </ul>
          </div>

          <div className="rel">
            <div className="rel__glow" aria-hidden="true" />
            <svg className="rel__box" viewBox="0 0 120 120" aria-hidden="true">
              <path className="rel__side" d="M60 14l42 24v48L60 110 18 86V38z" />
              <path className="rel__top" d="M60 14l42 24-42 24-42-24z" />
              <path className="rel__right" d="M60 62l42-24v48L60 110z" />
              <text x="26" y="58" transform="matrix(1 .571 0 1 0 0)" className="rel__prompt">&gt;_</text>
            </svg>
            <div className="rel__rows">
              <div className="rel__row"><span>Version</span><span className="mono"><b className="badge badge-detected">Ready</b> v{LINUX_RELEASE.version}</span></div>
              <div className="rel__row"><span>File</span><span className="mono rel__file">{LINUX_RELEASE.file}</span></div>
              <div className="rel__row"><span>Size</span><span className="mono">{LINUX_RELEASE.size} MB</span></div>
              <div className="rel__row"><span>Built on</span><span className="mono">{LINUX_RELEASE.builtOn}</span></div>
            </div>
            <a href={LINUX_RELEASE.href} className="btn btn-primary btn-wide"><Icon name="download" size={18} /> Download</a>
            <div className="rel__sha"><span className="mono">SHA-256</span><code>{LINUX_RELEASE.sha256}</code></div>
          </div>
        </section>
      </div>

      {/* INSTALL */}
      <section id="install" className="dl-sec dl-sec--tint">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">Install on your distro</h2>
            <p className="section-lead">Pick your distribution. The steps, the commands and the picture change to match.</p>
          </Reveal>
          <LinuxInstaller />
        </div>
      </section>

      {/* VERSIONS */}
      <section id="versions" className="dl-sec">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">Built in versions</h2>
            <p className="section-lead">GestFlow grows one version at a time. Version 1 is ready today.</p>
          </Reveal>
          <VersionTimeline release={LINUX_RELEASE} />
        </div>
      </section>

      {/* AFTER INSTALL */}
      <section className="dl-sec dl-sec--tint">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">Your first catch</h2>
            <p className="section-lead">Installed? Three minutes to your first handoff.</p>
          </Reveal>
          <ol className="first">
            {[
              ["Run it on two machines", "Install GestFlow on both and connect them to the same WiFi."],
              ["Open something", "A video in VLC, a page in Chrome or Brave, a file in VS Code, or a folder in File Explorer."],
              ["Fist, then palm", "Make a fist to grab. Within 30 seconds show an open palm to the other machine's camera."],
            ].map(([t, x], i) => (
              <li key={t}>
                <Reveal className="first__card" delay={i + 1}>
                  <span className="first__n mono">{i + 1}</span>
                  <h3 className="first__t">{t}</h3>
                  <p className="first__x">{x}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* TROUBLESHOOTING */}
      <section id="help" className="dl-sec">
        <div className="dl-sec__inner dl-sec__inner--narrow">
          <Reveal className="section-head">
            <h2 className="section-title">If something is stuck</h2>
            <p className="section-lead">The usual suspects on Linux, with the fix next to each.</p>
          </Reveal>
          <Faq items={FAQ} />
          <Reveal className="dl-cta">
            <div>
              <h3 className="panel__title">Not on Linux?</h3>
              <p className="section-lead">Version 1 also runs on Windows and macOS. Android is on the way.</p>
            </div>
            <div className="dl-cta__btns">
              <Link href="/download/windows" className="btn btn-ghost">Windows</Link>
              <Link href="/download/macos" className="btn btn-ghost">macOS</Link>
              <span className="badge badge-soon">Android soon</span>
            </div>
          </Reveal>
          <CopyCode text={`# the shortest path, on any distro\ncd ~/Downloads && tar -xzf ${LINUX_RELEASE.file} && ./GestFlow/GestFlow`} />
        </div>
      </section>
    </main>
  );
}
