import Icon from "../Icons";
import Reveal from "../Reveal";
import { NEW_WAY, OLD_WAY } from "../../product-data";

export default function OldVsNew() {
  return (
    <div className="vs">
      <Reveal className="vs__col vs__col--old" delay={1}>
        <div className="vs__head"><h3 className="panel__title">Without GestFlow</h3><span className="badge badge-soon">{OLD_WAY.length} steps</span></div>
        <ol className="vs__list">
          {OLD_WAY.map((t, i) => (<li key={t}><span className="mono">{i + 1}</span>{t}</li>))}
        </ol>
      </Reveal>
      <Reveal className="vs__col vs__col--new" delay={2}>
        <div className="vs__head"><h3 className="panel__title">With GestFlow</h3><span className="badge badge-detected">{NEW_WAY.length} gestures</span></div>
        <ol className="vs__list">
          {NEW_WAY.map((t) => (<li key={t}><span className="mono"><Icon name="check" size={14} /></span>{t}</li>))}
        </ol>
        <p className="vs__foot mono">$ gestflow --grab --catch</p>
      </Reveal>
    </div>
  );
}
