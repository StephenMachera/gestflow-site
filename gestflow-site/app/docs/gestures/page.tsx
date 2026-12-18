import type { Metadata } from "next";
import DocPage from "../../components/docs/DocPage";
import Callout from "../../components/docs/Callout";
import GestureSim from "../../components/docs/GestureSim";
import { Fist, Palm } from "../../components/Hands";

export const metadata: Metadata = { title: "Gesture guide – GestFlow docs", description: "GestFlow uses two hand signs: a fist to grab and an open palm to catch." };

export default function Gestures() {
  return (
    <DocPage slug="gestures">
      <h2 id="signs">The two signs</h2>
      <p>GestFlow only needs two hand signs, shown to the camera.</p>
      <div className="sign2">
        <div className="sign2__card">
          <div className="sign2__hand"><Fist /></div>
          <h3 className="first__t">Fist: grab</h3>
          <p>Make a fist in front of the machine you are working on. GestFlow reads what is open and starts an offer.</p>
          <span className="badge badge-soon">On the machine you grab from</span>
        </div>
        <div className="sign2__card sign2__card--palm">
          <div className="sign2__hand"><Palm /></div>
          <h3 className="first__t">Open palm: catch</h3>
          <p>Show an open palm to the camera of another machine. It catches the offer and opens the app where you left off.</p>
          <span className="badge badge-detected">On the machine that receives</span>
        </div>
      </div>

      <h2 id="try-it">Try it yourself</h2>
      <p>This is a simulation, not the real app. Make a fist on <b>work-pc</b>, then show a palm on <b>macbook-air</b> before the clock runs out.</p>
      <GestureSim />

      <h2 id="offer">The 30-second offer</h2>
      <p>A fist creates an <b>offer</b>. The offer waits 30 seconds for another machine to catch it, then closes.</p>
      <div className="tline" aria-label="Offer timeline: 0 seconds fist, up to 30 seconds to catch, then it closes">
        <div className="tline__bar"><i /></div>
        <ul>
          <li><b className="mono">0s</b><span>Fist: offer opens</span></li>
          <li><b className="mono">1 to 30s</b><span>Palm on another machine catches it</span></li>
          <li><b className="mono">30s</b><span>No catch: offer closes</span></li>
        </ul>
      </div>

      <h2 id="tips">Tips for reliable signs</h2>
      <div className="dodont">
        <div className="dodont__col dodont__col--do">
          <b className="mono">Do</b>
          <ul><li>Face the camera in good light</li><li>Keep your whole hand in view</li><li>Hold the sign steady for a moment</li><li>Show your palm only to the machine you want</li></ul>
        </div>
        <div className="dodont__col dodont__col--dont">
          <b className="mono">Avoid</b>
          <ul><li>Backlit windows behind your hand</li><li>Hiding your hand at the edge of the frame</li><li>Another app holding the camera</li><li>Waiting past 30 seconds</li></ul>
        </div>
      </div>
      <Callout kind="tip">If you started GestFlow from a terminal, you can watch it work: a <code>GRAB</code> line appears when it sees your fist, and <code>CATCH</code> and <code>RESUME</code> follow.</Callout>

      <h2 id="many">When many machines watch</h2>
      <p>If several machines are running GestFlow and one offer is open, the <b>first machine to catch it gets it</b>. Show your palm only to the camera you mean.</p>
    </DocPage>
  );
}
