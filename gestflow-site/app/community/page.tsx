import type { Metadata } from "next";
import Link from "next/link";
import Icon from "../components/Icons";
import Reveal from "../components/Reveal";
import Orbit from "../components/community/Orbit";
import Newsletter from "../components/Newsletter";
import { SOCIALS } from "../data";
import { GITHUB_URL, GUIDELINES, WAYS } from "../community-data";

export const metadata: Metadata = {
  title: "GestFlow community",
  description: "Chat with other GestFlow users, report problems, share feedback and vote on the roadmap.",
};

const BLURB: Record<string, string> = {
  Discord: "Chat live, ask for help and share setups.",
  WhatsApp: "Quick updates and a place to ask.",
  X: "News, releases and short tips.",
  Instagram: "Demos and behind the scenes.",
  GitHub: "Source code, releases and issues.",
};

export default function CommunityPage() {
  return (
    <main className="dl">
      <div className="dl-hero-wrap hero-wrap">
        <section className="dl-hero">
          <div className="dl-hero__copy">
            <nav aria-label="Breadcrumb" className="crumbs mono"><Link href="/">gestflow</Link><span>/</span><span aria-current="page">community</span></nav>
            <h1 className="dl-hero__title">Built with<br />the people who<br /><span className="text-green">use it</span><span className="cursor" aria-hidden="true">_</span></h1>
            <p className="dl-hero__text">GestFlow grows one version at a time, and you steer it. Say hello, report what broke and vote on what comes next.</p>
            <div className="hero__actions">
              <a href="#join" className="btn btn-primary"><Icon name="chat" size={18} /> Join the conversation</a>
              <Link href="/community/roadmap" className="btn btn-ghost">See the roadmap</Link>
            </div>
          </div>
          <Orbit />
        </section>
      </div>

      <section id="join" className="dl-sec">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">Find us</h2>
            <p className="section-lead">Pick the place you already hang out.</p>
          </Reveal>
          <ul className="chan">
            {SOCIALS.map((s, i) => (
              <li key={s.name} id={s.name === "GitHub" ? "github" : undefined}>
                <Reveal className="chan__card" delay={Math.min(i + 1, 4)}>
                  <a href={s.name === "GitHub" && GITHUB_URL ? GITHUB_URL : s.href} className="chan__link" target="_blank" rel="noopener noreferrer">
                    <span className="chan__icon"><Icon name={s.icon} size={26} /></span>
                    <b className="mono">{s.name}</b>
                    <small>{BLURB[s.name]}</small>
                    <span className="plats__go">Open <Icon name="arrow" size={14} /></span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="dl-sec dl-sec--tint">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">Four ways to help</h2>
            <p className="section-lead">You do not need to write code. Every one of these shapes the product.</p>
          </Reveal>
          <ul className="prompts">
            {WAYS.map((w, i) => (
              <li key={w.title}>
                <Reveal className="first__card" delay={i + 1}>
                  <Link href={w.href} className="way">
                    <span className="acc__icon"><Icon name={w.icon} /></span>
                    <h3 className="first__t">{w.title}</h3>
                    <p className="first__x">{w.text}</p>
                    <span className="plats__go">Start <Icon name="arrow" size={14} /></span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="dl-sec">
        <div className="dl-sec__inner">
          <div className="cgrid">
            <Reveal className="cgrid__col">
              <h2 className="section-title">House rules</h2>
              <ul className="rules">
                {GUIDELINES.map((g) => (<li key={g}><Icon name="check" size={16} />{g}</li>))}
              </ul>
            </Reveal>
            <Reveal className="cgrid__col cgrid__col--news" delay={1}>
              <h2 className="section-title">Stay in the loop</h2>
              <p className="section-lead">New versions and tips, straight to your inbox.</p>
              <Newsletter />
            </Reveal>
          </div>
          <Reveal className="dl-cta">
            <div>
              <h3 className="panel__title">Version 1 is ready</h3>
              <p className="section-lead">Download it, try it and tell us how it went.</p>
            </div>
            <div className="dl-cta__btns">
              <Link href="/#download" className="btn btn-primary">Get GestFlow</Link>
              <Link href="/docs" className="btn btn-ghost">Read the docs</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
