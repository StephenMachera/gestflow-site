import type { AppId } from "../scenes";

type Tok = [string, number];

function Line({ t, hl }: { t: Tok[]; hl?: boolean }) {
  return (
    <p className={`vs__line${hl ? " is-hl" : ""}`}>
      {t.map(([k, w], i) => (
        <span key={i} className={`tok tok--${k} w${w}`} />
      ))}
    </p>
  );
}

function TitleBar({ children }: { children?: React.ReactNode }) {
  return (
    <div className="appw__bar">
      <i /><i /><i />
      {children && <span>{children}</span>}
    </div>
  );
}

function VsCode() {
  return (
    <div className="appw appw--vscode">
      <TitleBar>app.ts — VS Code</TitleBar>
      <div className="vs__body">
        <div className="vs__act"><i /><i /><i /></div>
        <div className="vs__side"><s /><s /><s /><s /><s /></div>
        <div className="vs__ed">
          <div className="vs__tab">app.ts</div>
          <Line t={[["k", 2], ["v", 3], ["k", 2], ["s", 4]]} />
          <Line t={[["c", 6]]} />
          <Line t={[["k", 2], ["f", 4], ["v", 2]]} />
          <Line t={[["v", 2], ["f", 5], ["s", 3]]} hl />
          <Line t={[["v", 3], ["k", 2], ["f", 3]]} />
          <Line t={[["f", 4], ["v", 4]]} />
          <Line t={[["k", 3], ["s", 5]]} />
        </div>
      </div>
      <div className="vs__status"><span>main</span><span>Ln 42, Col 8</span></div>
    </div>
  );
}

function Vlc() {
  return (
    <div className="appw appw--vlc">
      <TitleBar>movie.mkv — VLC</TitleBar>
      <div className="vlc__video">
        <span className="vlc__cone" />
        <span className="vlc__play" />
      </div>
      <div className="vlc__ctl">
        <span className="vlc__btn" />
        <span className="vlc__track"><i /></span>
        <em>12:41</em>
      </div>
    </div>
  );
}

function Browser({ brand }: { brand: "chrome" | "brave" }) {
  return (
    <div className={`appw appw--browser appw--${brand}`}>
      <div className="br__tabs">
        <i /><i /><i />
        <span className="br__tab is-on">GestFlow</span>
        <span className="br__tab">Docs</span>
      </div>
      <div className="br__url">
        <span className="br__lock" />
        <span>{brand === "brave" ? "docs.gestflow.app" : "gestflow.app/download"}</span>
      </div>
      <div className="br__page">
        <div className="br__hero" />
        <div className="br__cards"><i /><i /><i /></div>
      </div>
    </div>
  );
}

function Explorer() {
  return (
    <div className="appw appw--files">
      <TitleBar>Projects</TitleBar>
      <div className="fx__path"><span>Home</span><span>›</span><span>Projects</span></div>
      <div className="fx__body">
        <div className="fx__side"><s /><s /><s /><s /></div>
        <div className="fx__grid">
          <div className="fx__tile is-folder"><b />docs</div>
          <div className="fx__tile is-folder"><b />src</div>
          <div className="fx__tile is-file is-sel"><b />report.pdf</div>
          <div className="fx__tile is-file"><b />notes.md</div>
          <div className="fx__tile is-file"><b />logo.png</div>
          <div className="fx__tile is-folder"><b />assets</div>
        </div>
      </div>
    </div>
  );
}

export default function AppWindow({ app }: { app: AppId }) {
  switch (app) {
    case "vscode": return <VsCode />;
    case "vlc": return <Vlc />;
    case "chrome": return <Browser brand="chrome" />;
    case "brave": return <Browser brand="brave" />;
    case "explorer": return <Explorer />;
  }
}
