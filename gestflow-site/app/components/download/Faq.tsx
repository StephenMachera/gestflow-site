import type { FaqItem } from "../../linux-data";
import CopyCode from "./CopyCode";

export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq">
      {items.map((f) => (
        <details className="faq__item" key={f.q}>
          <summary className="faq__q">{f.q}</summary>
          <div className="faq__a">
            <p>{f.a}</p>
            {f.code && <CopyCode text={f.code} />}
          </div>
        </details>
      ))}
    </div>
  );
}
