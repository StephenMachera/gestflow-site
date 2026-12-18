import type { Metadata } from "next";
import Link from "next/link";
import DocPage from "../../components/docs/DocPage";
import Callout from "../../components/docs/Callout";
import Troubleshoot from "../../components/docs/Troubleshoot";
import Icon, { type IconName } from "../../components/Icons";

export const metadata: Metadata = { title: "Troubleshooting – GestFlow docs", description: "Fix camera, firewall, permission and warning problems with GestFlow." };

const QUICK: { t: string; x: string; icon: IconName }[] = [
  { t: "Same WiFi?", x: "Both machines on the same network, not a guest network.", icon: "globe" },
  { t: "Running on both?", x: "GestFlow must be open on the machine that grabs and the one that catches.", icon: "play" },
  { t: "Camera free?", x: "Close any app that is already using the camera.", icon: "shield" },
  { t: "Within 30 seconds?", x: "Offers close after 30 seconds. Make a fist again.", icon: "check" },
];

export default function Troubleshooting() {
  return (
    <DocPage slug="troubleshooting">
      <h2 id="quick">Quick checks</h2>
      <p>Most problems are one of these four. Check them first.</p>
      <ul className="quick">
        {QUICK.map((q) => (
          <li key={q.t}><span className="acc__icon"><Icon name={q.icon} /></span><div><b>{q.t}</b><p>{q.x}</p></div></li>
        ))}
      </ul>

      <h2 id="by-system">By system</h2>
      <p>Pick your system, or filter every problem by a word like “camera” or “firewall”.</p>
      <Troubleshoot />

      <h2 id="stuck">Still stuck?</h2>
      <Callout kind="note" title="Tell us what happened">Report a problem with your system, what you tried and what you saw. It helps us fix it in the next release.</Callout>
      <div className="dh__os">
        <Link href="/community/report" className="btn btn-primary">Report a problem</Link>
        <Link href="/community/feedback" className="btn btn-ghost">Share feedback</Link>
      </div>
    </DocPage>
  );
}
