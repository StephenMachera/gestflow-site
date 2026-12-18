import type { Metadata } from "next";
import Link from "next/link";
import Icon from "../components/Icons";
import Reveal from "../components/Reveal";
import GestureTriptych from "../components/product/GestureTriptych";
import Pipeline from "../components/product/Pipeline";
import AppTabs from "../components/product/AppTabs";
import OldVsNew from "../components/product/OldVsNew";
import Platforms from "../components/product/Platforms";
import { PRINCIPLES } from "../product-data";

export const metadata: Metadata = {
  title: "GestFlow product overview",
  description: "Make a fist to grab what you are working on and show an open palm to another machine to continue. See how GestFlow works, which apps it supports and where it runs.",
};

export default function ProductPage() {
  return (
    <main className="dl">
      <div className="dl-hero-wrap hero-wrap">
        <section className="dl-hero dl-hero--product">
          <div className="dl-hero__copy">
            <nav aria-label="Breadcrumb" className="crumbs mono">
              <Link href="/">gestflow</Link><span>/</span><span aria-current="page">product</span>
            </nav>
            <h1 className="dl-hero__title">Your work,<br /><span className="text-green">thrown</span> to any<br />machine<span className="cursor" aria-hidden="true">_</span></h1>
            <p className="dl-hero__text">GestFlow turns two hand signs into a handoff. Make a fist to pick up what you are doing, show an open palm to another machine, and carry on right where you stopped.</p>
            <div className="hero__actions">
              <Link href="/#download" className="btn btn-primary"><Icon name="download" size={18} /> Get GestFlow</Link>
              <a href="#how" className="btn btn-ghost">See how it works</a>
            </div>
          </div>
          <GestureTriptych />
        </section>
      </div>

      <section className="dl-sec">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">Why it feels different</h2>
            <p className="section-lead">Moving work between machines usually means a detour. GestFlow removes the detour.</p>
          </Reveal>
          <OldVsNew />
        </div>
      </section>

      <section id="how" className="dl-sec dl-sec--tint">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">How it works</h2>
            <p className="section-lead">Four moments, one smooth handoff.</p>
          </Reveal>
          <Pipeline />
          <Reveal className="offer">
            <span className="offer__ring" aria-hidden="true"><i /><b className="mono">30s</b></span>
            <div>
              <h3 className="panel__title">An offer lives for 30 seconds</h3>
              <p className="section-lead">After a grab, you have half a minute to show your palm to another machine. If nobody catches it, the offer simply closes.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="apps" className="dl-sec">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">What it carries across</h2>
            <p className="section-lead">Each app hands over exactly the state you need. Pick one to see it.</p>
          </Reveal>
          <AppTabs />
          <Reveal className="apps-more">
            <span className="badge badge-soon">More on the way</span>
            <p>GestFlow keeps growing, with more apps in every release.</p>
            <Link href="/#apps" className="app-card__link">See the full list</Link>
          </Reveal>
        </div>
      </section>

      <section className="dl-sec dl-sec--tint">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">Built to stay out of the way</h2>
            <p className="section-lead">Simple on purpose.</p>
          </Reveal>
          <ul className="prompts">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title}>
                <Reveal className="first__card" delay={Math.min(i + 1, 4)}>
                  <span className="acc__icon"><Icon name={p.icon} /></span>
                  <h3 className="first__t">{p.title}</h3>
                  <p className="first__x">{p.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="dl-sec">
        <div className="dl-sec__inner">
          <Reveal className="section-head">
            <h2 className="section-title">Runs where you work</h2>
            <p className="section-lead">Version 1 is ready on three platforms, and Android is next.</p>
          </Reveal>
          <Platforms />
          <Reveal className="dl-cta">
            <div>
              <h3 className="panel__title">Ready for your first catch?</h3>
              <p className="section-lead">Install it on two machines and try it in a minute.</p>
            </div>
            <div className="dl-cta__btns">
              <Link href="/#download" className="btn btn-primary">Download GestFlow</Link>
              <Link href="/#download" className="btn btn-ghost">Pick your system</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
