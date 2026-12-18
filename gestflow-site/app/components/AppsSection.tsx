import AppWindow from "./AppWindow";
import Icon from "./Icons";
import Reveal from "./Reveal";
import type { AppId } from "../scenes";

const APPS: { app: AppId; name: string; text: string; carries: string }[] = [
  { app: "vscode", name: "VS Code", text: "Pick up your editor on another machine.", carries: "File and line" },
  { app: "vlc", name: "VLC", text: "Keep watching without hunting for the spot.", carries: "Video and time" },
  { app: "chrome", name: "Chrome and Brave", text: "Open the same page on any computer.", carries: "Tab and address" },
  { app: "explorer", name: "File Explorer", text: "Jump to the folder or file you were in, on Windows, macOS and Linux.", carries: "Folder and file" },
];

const SOON = ["Terminal", "Word processors", "Music players", "PDF readers"];

export default function AppsSection() {
  return (
    <section id="apps" className="apps">
      <div className="apps__inner">
        <Reveal className="section-head">
          <h2 className="section-title">Works with the apps you use</h2>
          <p className="section-lead">GestFlow keeps growing. These are ready today, and more are added with every release.</p>
        </Reveal>

        <div className="apps__grid">
          {APPS.map((a, i) => (
            <Reveal className="app-card" delay={Math.min(i + 1, 4)} key={a.name}>
              <div className="app-card__preview">
                <div className="win win--static"><AppWindow app={a.app} /></div>
              </div>
              <h3 className="app-card__title">{a.name}</h3>
              <p className="app-card__text">{a.text}</p>
              <span className="app-card__tag mono"><Icon name="arrow" size={14} /> {a.carries}</span>
            </Reveal>
          ))}

          <Reveal className="app-card app-card--soon" delay={4}>
            <h3 className="app-card__title">More on the way</h3>
            <p className="app-card__text">We are building support for more apps. Tell us which one you want next.</p>
            <ul className="chips">
              {SOON.map((n) => (
                <li className="badge badge-soon" key={n}>{n}</li>
              ))}
            </ul>
            <a href="#" className="app-card__link">Request an app</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
