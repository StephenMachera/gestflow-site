import Icon, { type IconName } from "./Icons";

const APPS: { name: string; icon: IconName }[] = [
  { name: "VLC", icon: "play" },
  { name: "Chrome", icon: "globe" },
  { name: "Brave", icon: "shield" },
  { name: "VS Code", icon: "code" },
  { name: "File Explorer", icon: "folder" },
];

export default function Marquee() {
  const row = (hidden: boolean) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined}>
      {[...APPS, ...APPS].map((a, i) => (
        <li className="marquee__item" key={i}>
          <Icon name={a.icon} size={20} />
          {a.name}
        </li>
      ))}
    </ul>
  );
  return (
    <section className="marquee" aria-label="Works with VLC, Chrome, Brave, VS Code and File Explorer">
      <span className="marquee__label mono">$ works-with</span>
      <div className="marquee__viewport">
        <div className="marquee__track">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
