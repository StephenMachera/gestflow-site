import { Palm } from "../Hands";
import { LINUX_RELEASE, type Distro } from "../../linux-data";

/** A looping desktop that re-skins itself per distro and shows either the installer or terminal flow. */
export default function LinuxDesk({ d, method }: { d: Distro; method: "installer" | "cmd" }) {
  return (
    <div
      className={`desk desk--${d.id} desk--${d.layout} desk--${method}`}
      role="img"
      aria-label={`${d.name} desktop: ${method === "installer" ? `extracting ${LINUX_RELEASE.file} in ${d.fm} and opening GestFlow` : "extracting and starting GestFlow from the terminal"}.`}
    >
      <div className="desk__top"><b /><i /><i /><span>{d.name}</span><em /></div>
      <div className="desk__dock"><i /><i /><i /><i /><i /></div>

      {method === "installer" ? (
        <div className="dw">
          <div className="dw__bar"><i /><i /><i /><span>Downloads — {d.fm}</span></div>
          <div className="dw__body">
            <div className="dw__side"><s /><s /><s /><s /></div>
            <div className="dw__grid">
              <div className="dw__tile dw__tile--zip"><b />{LINUX_RELEASE.file}</div>
              <div className="dw__tile dw__tile--dir"><b />GestFlow</div>
            </div>
            <div className="dw__menu"><span>Open</span><span className="is-pick">{d.extract}</span><span>Copy</span></div>
          </div>
        </div>
      ) : (
        <div className="tw">
          <div className="tw__bar"><i /><i /><i /><span>{d.host}: ~/Downloads</span></div>
          <div className="tw__body">
            <p className="tw__line tw__type tw__t1"><u>$</u> cd ~/Downloads &amp;&amp; tar -xzf {LINUX_RELEASE.file}</p>
            <p className="tw__line tw__type tw__t2"><u>$</u> ./GestFlow/GestFlow</p>
            <p className="tw__line tw__out tw__o1">camera /dev/video0 <u>ok</u></p>
            <p className="tw__line tw__out tw__o2">GestFlow v{LINUX_RELEASE.version} ready. Waiting for a gesture…</p>
          </div>
        </div>
      )}

      <svg className="desk__cursor" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 1l11 6-5 1.500L10.500 14 8.500 15 6 9.500 2 13z" /></svg>

      <div className="gapp">
        <div className="gapp__bar"><span className="gapp__logo">&gt;_</span> gestflow</div>
        <div className="gapp__body">
          <span className="gapp__ring" />
          <div className="gapp__hand"><Palm /></div>
          <div className="gapp__txt"><b>Waiting for a gesture</b><small>Same WiFi · camera on</small></div>
        </div>
      </div>
      <div className="desk__toast"><i />GestFlow is running</div>
    </div>
  );
}
