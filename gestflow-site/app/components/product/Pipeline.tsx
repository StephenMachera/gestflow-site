import Icon from "../Icons";
import Reveal from "../Reveal";
import { PIPELINE } from "../../product-data";

export default function Pipeline() {
  return (
    <ol className="pipe4">
      {PIPELINE.map((s, i) => (
        <li key={s.n}>
          <Reveal className="pipe4__card" delay={i + 1}>
            <span className="pipe4__n mono">{s.n}</span>
            <span className="acc__icon"><Icon name={s.icon} /></span>
            <h3 className="first__t">{s.title}</h3>
            <p className="first__x">{s.text}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
