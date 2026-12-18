import { Fist, Palm } from "../Hands";

/** Three panels light up in turn: fist (grab), packet in flight (throw), palm (catch). */
export default function GestureTriptych() {
  return (
    <div className="tri" role="img" aria-label="A fist grabs, the work is thrown across, an open palm catches it and you continue.">
      <div className="tri__panel tri__panel--1">
        <div className="tri__hand"><Fist /></div>
        <b className="mono">Grab</b><small>Make a fist</small>
      </div>
      <div className="tri__link" aria-hidden="true"><span className="tri__packet" /></div>
      <div className="tri__panel tri__panel--2">
        <div className="tri__hand"><Palm /></div>
        <b className="mono">Catch</b><small>Open palm</small>
      </div>
      <div className="tri__link" aria-hidden="true"><span className="tri__packet tri__packet--2" /></div>
      <div className="tri__panel tri__panel--3">
        <div className="tri__hand tri__hand--play"><span /></div>
        <b className="mono">Continue</b><small>Right where you were</small>
      </div>
    </div>
  );
}
