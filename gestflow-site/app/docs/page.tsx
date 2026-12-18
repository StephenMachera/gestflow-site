import type { Metadata } from "next";
import Link from "next/link";
import Icon, { type IconName } from "../components/Icons";
import Reveal from "../components/Reveal";
import DocsSearch from "../components/docs/DocsSearch";

export const metadata: Metadata = {
  title: "GestFlow documentation",
  description: "Install GestFlow, learn the gestures and fix common problems.",
};

const CARDS: { href: string; title: string; text: string; icon: IconName }[] = [
  { href: "/docs/getting-started", title: "Getting started", text: "Install it and make your first catch.", icon: "play" },
  { href: "/docs/command-line", title: "Command-line install", text: "Every step, copy and paste.", icon: "code" },
  { href: "/docs/gestures", title: "Gesture guide", text: "Which hand sign does what, with a simulator.", icon: "product" },
  { href: "/docs/troubleshooting", title: "Troubleshooting", text: "Firewall, camera, permissions and more.", icon: "shield" },
];

const POPULAR = [
  ["Camera not detected", "/docs/troubleshooting#by-system"],
  ["Windows protected your PC", "/docs/troubleshooting#by-system"],
  ["macOS says “Not Opened”", "/docs/troubleshooting#by-system"],
  ["Check the SHA-256 checksum", "/docs/command-line#verify"],
  ["The 30-second offer", "/docs/gestures#offer"],
  ["Remove GestFlow", "/docs/command-line#remove"],
];

export default function DocsHome() {
  return (
    <div className="dh">
      <header className="dh__hero">
        <span className="badge badge-detected">Docs for v1</span>
        <h1 className="dp__title">How can we help?</h1>
        <p className="dp__lead">Everything you need to install GestFlow, learn the two hand signs and get unstuck.</p>
        <DocsSearch big />
        <p className="dh__hint mono">Press <kbd>/</kbd> anywhere to search</p>
      </header>

      <ul className="dh__cards">
        {CARDS.map((c, i) => (
          <li key={c.href}>
            <Reveal className="dh__card" delay={i + 1}>
              <Link href={c.href} className="dh__link">
                <span className="acc__icon"><Icon name={c.icon} /></span>
                <h2 className="first__t">{c.title}</h2>
                <p className="first__x">{c.text}</p>
                <span className="plats__go">Read <Icon name="arrow" size={14} /></span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>

      <Reveal className="dh__split">
        <section>
          <h2 className="panel__title">Pick your system</h2>
          <div className="dh__os">
            <Link href="/download/windows" className="btn btn-ghost"><Icon name="windows" size={18} /> Windows</Link>
            <Link href="/download/macos" className="btn btn-ghost"><Icon name="macos" size={18} /> macOS</Link>
            <Link href="/download/linux" className="btn btn-ghost"><Icon name="linux" size={18} /> Linux</Link>
          </div>
        </section>
        <section>
          <h2 className="panel__title">Popular topics</h2>
          <ul className="dh__pop">
            {POPULAR.map(([t, h]) => (<li key={t}><Link href={h}>{t}</Link></li>))}
          </ul>
        </section>
      </Reveal>
    </div>
  );
}
