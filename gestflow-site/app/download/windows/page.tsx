import type { Metadata } from "next";
import Link from "next/link";
import Icon from "../../components/Icons";
import Reveal from "../../components/Reveal";
import WindowsInstaller from "../../components/download/WindowsInstaller";
import VersionTimeline from "../../components/download/VersionTimeline";
import Faq from "../../components/download/Faq";
import CopyCode from "../../components/download/CopyCode";
import { WIN_FAQ, WIN_RELEASE, WIN_VERSIONS } from "../../win-data";

export const metadata: Metadata = {
  title: "Download GestFlow for Windows",
  description: "GestFlow version 1 for Windows 10 and 11. Install with the zip and a double-click, or with CMD or PowerShell.",
};

export default function WindowsDownloadPage() {
  return (
    <main className="dl">
      <div className="dl-hero-wrap hero-wrap">
        <section className="dl-hero">
          <div className="dl-hero__copy">
            <nav aria-label="Breadcrumb" className="crumbs mono">
              <Link href="/">gestflow</Link><span>/</span><Link href="/#download">download</Link><span>/</span><span aria-current="page">windows</span>
            </nav>
            <h1 className="dl-hero__title">GestFlow<br />for <span className="text-green">Windows</span><span className="cursor" aria-hidden="true">_</span></h1>
            <p className="dl-hero__text">Version {WIN_RELEASE.version} is ready. Download one zip, extract it and double-click. No admin rights, no account.</p>
            <div className="hero__actions">
              <a href={WIN_RELEASE.href} className="btn btn-primary"><Icon name="download" size={18} /> Download v{WIN_RELEASE.version}</a>
              <a href="#install" className="btn btn-ghost">Installer or command line</a>
            </div>
            <ul className="dl-hero__chips" aria-label="Works on">
              {WIN_VERSIONS.map((x) => (
                <li key={x.id} title={x.name}><span className={`dbadge dbadge--sm dbadge--${x.id}`}><Icon name="windows" size={16} /></span></li>
              ))}
              <li className="dl-hero__more mono">Windows 10 and 11</li>
            </ul>
          </div>

          <div className="rel">
            <div className="rel__glow" aria-hidden="true" />
            <svg className="rel__box rel__box--win" viewBox="0 0 120 120" aria-hidden="true">
              <g className="rel__panes">
                <path d="M14 22l42-6v44H14z" />
                <path d="M62 15l44-7v52H62z" />
                <path d="M14 66h42v44l-42-6z" />
                <path d="M62 66h44v52l-44-7z" />
              </g>
            </svg>
            <div className="rel__rows">
              <div className="rel__row"><span>Version</span><span className="mono"><b className="badge badge-detected">Ready</b> v{WIN_RELEASE.version}</span></div>
              <div className="rel__row"><span>File</span><span className="mono rel__file">{WIN_RELEASE.file}</span></div>
              <div className="rel__row"><span>Size</span><span className="mono">{WIN_RELEASE.size} MB</span></div>
              <div className="rel__row"><span>Runs on</span><span className="mono">{WIN_RELEASE.requires}</span></div>
            </div>
            <a href={WIN_RELEASE.href} className="btn btn-primary btn-wide"><Icon name="download" size={18} /> Download</a>
            <div className="rel__sha"><span className="mono">SHA-256</span><code>{WIN_RELEASE.sha256}</code></div>
          </div>
        </section>
      </div>

      <section id="install" className="dl-sec dl-sec--tint">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">Install on your PC</h2>
            <p className="section-lead">Choose your version of Windows. Watch the steps play out, or copy the commands.</p>
          </Reveal>
          <WindowsInstaller />
        </div>
      </section>

      <section id="versions" className="dl-sec">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">Built in versions</h2>
            <p className="section-lead">GestFlow grows one version at a time. Version 1 is ready today.</p>
          </Reveal>
          <VersionTimeline release={WIN_RELEASE} />
        </div>
      </section>

      <section className="dl-sec dl-sec--tint">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">About the Windows prompts</h2>
            <p className="section-lead">Two things pop up the first time. Both are expected.</p>
          </Reveal>
          <ul className="prompts">
            {[
              ["Windows protected your PC", "GestFlow is new, so Windows does not recognise it yet. Click More info, then Run anyway.", "shield"],
              ["Windows Defender Firewall", "Allow GestFlow on private networks so your machines can find each other. Public networks stay closed.", "globe"],
              ["Camera access", "Allow the camera so GestFlow can see your fist and open palm.", "play"],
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
            <p className="section-lead">The usual suspects on Windows, with the fix next to each.</p>
          </Reveal>
          <Faq items={WIN_FAQ} />
          <Reveal className="dl-cta">
            <div>
              <h3 className="panel__title">Not on Windows?</h3>
              <p className="section-lead">Version 1 also runs on Linux and macOS. Android is on the way.</p>
            </div>
            <div className="dl-cta__btns">
              <Link href="/download/linux" className="btn btn-ghost">Linux</Link>
              <Link href="/download/macos" className="btn btn-ghost">macOS</Link>
              <span className="badge badge-soon">Android soon</span>
            </div>
          </Reveal>
          <CopyCode text={`:: the shortest path, in Command Prompt\ncd %USERPROFILE%\\Downloads && mkdir gf && tar -xf ${WIN_RELEASE.file} -C gf && gf\\GestFlow\\GestFlow.exe`} />
        </div>
      </section>
    </main>
  );
}
