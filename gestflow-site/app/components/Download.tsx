"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import Icon from "./Icons";
import Reveal from "./Reveal";
import { INSTALL, OS_OPTIONS, RELEASE, type OsKey } from "../data";

function detectOs(): OsKey | null {
  const ua = navigator.userAgent;
  if (/android/i.test(ua)) return "android";
  if (/windows/i.test(ua)) return "windows";
  if (/mac/i.test(ua)) return "macos";
  if (/linux|x11/i.test(ua)) return "linux";
  return null;
}
const noopSubscribe = () => () => {};

function CommandBox({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="cmd__box">
      <code className="cmd__code">
        <span className="text-green">$ </span>
        {text}
      </code>
      <button
        className="cmd__copy"
        onClick={() => {
          navigator.clipboard?.writeText(text).catch(() => {});
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

function NotifyForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="notify"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true); // TODO: send the address to a mailing list / API
      }}
    >
      <label htmlFor="notify" className="notify__label">Email address</label>
      <div className="notify__row">
        <input id="notify" name="email" type="email" required placeholder="you@example.com" className="input" />
        <button type="submit" className="btn btn-primary">Notify me</button>
      </div>
      {sent && <p className="notify__done" role="status">Thanks, we will let you know.</p>}
    </form>
  );
}

export default function Download() {
  const detected = useSyncExternalStore(noopSubscribe, detectOs, () => null);
  const [os, setOs] = useState<OsKey | null>(null);
  const [method, setMethod] = useState<"installer" | "cmd">("installer");

  const info = os && os !== "android" ? INSTALL[os] : null;

  return (
    <section id="download" className="download">
      <div className="download__inner">
        <Reveal className="section-head">
          <h2 className="section-title">Download GestFlow</h2>
          <p className="section-lead">Pick your system to see the version and the steps.</p>
        </Reveal>

        <Reveal className="os-list" delay={1}>
          {OS_OPTIONS.map((o) => (
            <button
              key={o.key}
              className="os-card"
              aria-pressed={os === o.key}
              onClick={() => {
                setOs(os === o.key ? null : o.key);
                setMethod("installer");
              }}
            >
              <span className="os-card__top">
                <span className="os-card__name"><Icon name={o.icon} size={22} className="os-card__icon" />{o.label}</span>
                {detected === o.key && <span className="badge badge-detected">Detected</span>}
                {o.soon && <span className="badge badge-soon">Soon</span>}
              </span>
              <span className="os-card__sub">{o.sub}</span>
            </button>
          ))}
        </Reveal>

        {!os && (
          <div className="download__empty">$ choose a system above to see its version and install steps</div>
        )}

        {info && (
          <div className="panel">
            <div className="panel__main">
              <h3 className="panel__title">GestFlow for {info.label}</h3>
              <div className="tabs" role="tablist" aria-label="Install method">
                <button role="tab" className="tab" aria-selected={method === "installer"} onClick={() => setMethod("installer")}>
                  Use the installer
                </button>
                <button role="tab" className="tab" aria-selected={method === "cmd"} onClick={() => setMethod("cmd")}>
                  Use the command line
                </button>
              </div>

              {method === "installer" ? (
                <ol className="steps">
                  {info.steps.map((text, i) => (
                    <li className="step" key={text}>
                      <span className="step__num">{i + 1}</span>
                      <span className="step__text">{text}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <div className="cmd-list">
                  {info.cmds.map((c) => (
                    <div className="cmd" key={c.text}>
                      <span className="cmd__caption">{c.caption}</span>
                      <CommandBox text={c.text} />
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="info-card">
              <div className="info-card__row"><span className="info-card__label">Version</span><span className="mono">v{RELEASE.version}</span></div>
              <div className="info-card__row"><span className="info-card__label">Size</span><span className="mono">{RELEASE.size} MB</span></div>
              <div className="info-card__row"><span className="info-card__label">File</span><span className="mono info-card__file">{info.file}</span></div>
              <Link href={os !== "android" ? `/download/${os}` : "#"} className="btn btn-primary btn-block">Download {info.label}</Link>
              <Link href={os !== "android" ? `/download/${os}` : "#"} className="info-card__link">Read the full guide</Link>
            </div>
          </div>
        )}

        {os === "android" && (
          <div className="panel panel--center">
            <div className="notify__intro">
              <h3 className="panel__title">GestFlow for Android is coming soon</h3>
              <p>Send what is on your phone to your computer, and the other way round. Leave your email and we will tell you when it is ready.</p>
            </div>
            <NotifyForm />
          </div>
        )}
      </div>
    </section>
  );
}
