import { Palm } from "../Hands";
import { WIN_RELEASE, type Shell, type WinVersion } from "../../win-data";

/** Looping Windows desktop: Extract All, SmartScreen "Run anyway", then GestFlow starts. */
export default function WinDesk({ v, method, shell }: { v: WinVersion; method: "installer" | "cmd"; shell: Shell }) {
  const ps = shell === "ps";
  return (
    <div
      className={`wdesk wdesk--${v.id} wdesk--${method} wdesk--${shell}`}
      role="img"
      aria-label={`${v.name} desktop: ${method === "installer" ? `extracting ${WIN_RELEASE.file}, passing the SmartScreen prompt and opening GestFlow` : `${ps ? "PowerShell" : "Command Prompt"} extracting and starting GestFlow`}.`}
    >
      {method === "installer" ? (
        <>
          <div className="wx">
            <div className="wx__bar"><span>Downloads</span><em><i /><i /><i /></em></div>
            <div className="wx__tool"><b /><b /><b /><s /></div>
            <div className="wx__rows">
              <div className="wx__row wx__row--zip"><u className="ico ico--zip" />{WIN_RELEASE.file}<small>{WIN_RELEASE.size} MB</small></div>
              <div className="wx__row wx__row--dir"><u className="ico ico--dir" />GestFlow<small>File folder</small></div>
              <div className="wx__row wx__row--exe"><u className="ico ico--exe" />GestFlow.exe<small>Application</small></div>
            </div>
            <div className="wx__menu"><span>Open</span><span className="is-pick">{v.extract}</span><span>Properties</span></div>
          </div>

          <div className="wdlg wdlg--extract">
            <div className="wdlg__bar">Extract Compressed (Zipped) Folders</div>
            <div className="wdlg__body">
              <small>Files will be extracted to this folder:</small>
              <code>C:\Users\you\Downloads\GestFlow</code>
              <span className="wdlg__prog"><i /></span>
              <span className="wdlg__btn">Extract</span>
            </div>
          </div>

          <div className="wdlg wdlg--smart">
            <div className="smart__title">Windows protected your PC</div>
            <p className="smart__text">Microsoft Defender SmartScreen prevented an unrecognized app from starting.</p>
            <span className="smart__more">More info</span>
            <div className="smart__app"><span>App: GestFlow.exe</span><span>Publisher: Unknown</span></div>
            <div className="smart__btns"><span className="smart__run">Run anyway</span><span>Don&apos;t run</span></div>
          </div>
          <svg className="desk__cursor wcursor" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 1l11 6-5 1.500L10.500 14 8.500 15 6 9.500 2 13z" /></svg>
        </>
      ) : (
        <div className="wterm">
          <div className="wterm__bar"><span>{ps ? "Windows PowerShell" : "Command Prompt"}</span><em><i /><i /><i /></em></div>
          <div className="wterm__body">
            <p className="wterm__line wterm__type wterm__t1"><u>{ps ? "PS C:\\Users\\you>" : "C:\\Users\\you>"}</u> {ps ? "Expand-Archive GestFlow-windows.zip gf" : "tar -xf GestFlow-windows.zip -C gf"}</p>
            <p className="wterm__line wterm__type wterm__t2"><u>{ps ? "PS C:\\Users\\you>" : "C:\\Users\\you>"}</u> {ps ? ".\\gf\\GestFlow\\GestFlow.exe" : "gf\\GestFlow\\GestFlow.exe"}</p>
            <p className="wterm__line wterm__out wterm__o1">camera ok · private network ok</p>
            <p className="wterm__line wterm__out wterm__o2">GestFlow v{WIN_RELEASE.version} ready. Waiting for a gesture…</p>
          </div>
        </div>
      )}

      <div className="wtask">
        <span className="wtask__start" />
        <span className="wtask__search" />
        <i /><i /><i /><i />
        <span className="wtask__tray"><i /><i /><b>12:41</b></span>
      </div>

      <div className="gapp wgapp">
        <div className="gapp__bar"><span className="gapp__logo">&gt;_</span> gestflow</div>
        <div className="gapp__body">
          <span className="gapp__ring" />
          <div className="gapp__hand"><Palm /></div>
          <div className="gapp__txt"><b>Waiting for a gesture</b><small>Same WiFi · camera on</small></div>
        </div>
      </div>
      <div className="wtoast"><i />GestFlow is running</div>
    </div>
  );
}
