import Link from "next/link";
import Icon, { type IconName } from "../Icons";
import Reveal from "../Reveal";

const ITEMS: { name: string; icon: IconName; sub: string; href: string; soon?: boolean }[] = [
  { name: "Windows", icon: "windows", sub: "Windows 10 and 11", href: "/download/windows" },
  { name: "macOS", icon: "macos", sub: "Sequoia, Sonoma, Ventura", href: "/download/macos" },
  { name: "Linux", icon: "linux", sub: "Kali, Ubuntu, Mint and more", href: "/download/linux" },
  { name: "Android", icon: "android", sub: "Phone to computer", href: "/#download", soon: true },
];

export default function Platforms() {
  return (
    <ul className="plats">
      {ITEMS.map((p, i) => (
        <li key={p.name}>
          <Reveal className="plats__card" delay={i + 1}>
            <Link href={p.href} className="plats__link">
              <span className="plats__icon"><Icon name={p.icon} size={28} /></span>
              <span className="plats__top"><b className="mono">{p.name}</b>{p.soon ? <span className="badge badge-soon">Soon</span> : <span className="badge badge-detected">v1 ready</span>}</span>
              <small>{p.sub}</small>
              <span className="plats__go">{p.soon ? "Get notified" : "Download guide"} <Icon name="arrow" size={14} /></span>
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
