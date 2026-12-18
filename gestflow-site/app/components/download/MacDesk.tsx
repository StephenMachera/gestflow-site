import { Palm } from "../Hands";
import { MAC_RELEASE, type MacVersion } from "../../mac-data";

/** Looping macOS desktop: Finder, Gatekeeper block, Open Anyway, Touch ID, camera prompt, GestFlow starts. */
export default function MacDesk({ v, method }: { v: MacVersion; method: "installer" | "cmd" }) {
  return (
    <div
      className={`mdesk mdesk--${v.id} mdesk--${method}`}
      role="img"
      aria-label={`${v.name} desktop: ${method === "installer" ? `extracting ${MAC_RELEASE.file} in Finder, allowing GestFlow with Open Anyway, allowing the camera and opening GestFlow` : "extracting and starting GestFlow from Terminal"}.`}
    >
      <div className="mbar"><b /><strong>{method === "installer" ? "Finder" : "Terminal"}</strong><i /><i /><i /><em>Mon 12:41</em></div>

      {method === "installer" ? (
        <>
          <div className="mf">
            <div className="mf__bar"><span className="lights"><i /><i /><i /></span><strong>Downloads</strong></div>
            <div className="mf__body">
              <div className="mf__side"><s /><s /><s /><s /></div>
              <div className="mf__grid">
                <div className="mf__tile mf__tile--zip"><b />{MAC_RELEASE.file}</div>
                <div className="mf__tile mf__tile--dir"><b />GestFlow</div>
                <div className="mf__tile mf__tile--exe"><b />GestFlow</div>
              </div>
            </div>
          </div>

          <div className="mdlg mdlg--blocked">
            <span className="mdlg__icon mdlg__icon--warn">!</span>
            <strong>“GestFlow” Not Opened</strong>
            <p>Apple could not verify “GestFlow” is free of malware that may harm your Mac or compromise your privacy.</p>
            <div className="mdlg__btns"><span className="mdlg__done">Done</span><span>Move to Bin</span></div>
          </div>

          <div className="mset">
            <div className="mf__bar"><span className="lights"><i /><i /><i /></span><strong>Privacy &amp; Security</strong></div>
            <div className="mset__body">
              <div className="mf__side mset__side"><s /><s /><s /><s /><s /></div>
              <div className="mset__pane">
                <b>Security</b>
                <p>“GestFlow” was blocked to protect your Mac.</p>
                <span className="mset__open">Open Anyway</span>
              </div>
            </div>
          </div>

          <div className="mdlg mdlg--touch">
            <span className="mdlg__icon mdlg__icon--touch" />
            <strong>Touch ID or enter your password to allow this.</strong>
            <div className="mdlg__btns"><span>Cancel</span></div>
          </div>

          <div className="mdlg mdlg--cam">
            <span className="mdlg__icon mdlg__icon--cam" />
            <strong>“GestFlow” would like to access the camera.</strong>
            <p>GestFlow uses the camera to see your fist and open palm.</p>
            <div className="mdlg__btns"><span>Don&apos;t Allow</span><span className="mdlg__ok">OK</span></div>
          </div>

          <svg className="desk__cursor mcursor" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 1l11 6-5 1.500L10.500 14 8.500 15 6 9.500 2 13z" /></svg>
        </>
      ) : (
        <div className="mterm">
          <div className="mf__bar"><span className="lights"><i /><i /><i /></span><strong>you — zsh</strong></div>
          <div className="mterm__body">
            <p className="mterm__line mterm__type mterm__t1"><u>you@macbook ~ %</u> tar -xzf {MAC_RELEASE.file}</p>
            <p className="mterm__line mterm__type mterm__t2"><u>you@macbook ~ %</u> xattr -dr com.apple.quarantine GestFlow</p>
            <p className="mterm__line mterm__type mterm__t3"><u>you@macbook ~ %</u> ./GestFlow/GestFlow</p>
            <p className="mterm__line mterm__out mterm__o1">camera ok · network ok</p>
            <p className="mterm__line mterm__out mterm__o2">GestFlow v{MAC_RELEASE.version} ready. Waiting for a gesture…</p>
          </div>
        </div>
      )}

      <div className="mdock"><i /><i /><i /><i /><i /><i /></div>

      <div className="gapp mgapp">
        <div className="gapp__bar"><span className="gapp__logo">&gt;_</span> gestflow</div>
        <div className="gapp__body">
          <span className="gapp__ring" />
          <div className="gapp__hand"><Palm /></div>
          <div className="gapp__txt"><b>Waiting for a gesture</b><small>Same WiFi · camera on</small></div>
        </div>
      </div>
      <div className="mtoast"><i />GestFlow is running</div>
    </div>
  );
}
