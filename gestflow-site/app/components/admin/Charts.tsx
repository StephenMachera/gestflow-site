/** Small dependency-free SVG charts. */

export function LineChart({ data, labels, label }: { data: number[]; labels: string[]; label: string }) {
  const W = 600, H = 180, P = 8;
  const max = Math.max(...data) * 1.1;
  const x = (i: number) => P + (i * (W - P * 2)) / (data.length - 1);
  const y = (v: number) => H - P - (v / max) * (H - P * 2);
  const line = data.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
  const area = `${line} L${x(data.length - 1)} ${H} L${x(0)} ${H} Z`;
  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label={`${label}: from ${data[0]} to ${data[data.length - 1]} over ${labels.length} days`}>
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} className="chart__grid" />)}
        <path d={area} className="chart__area" />
        <path d={line} className="chart__line" vectorEffect="non-scaling-stroke" />
      </svg>
      <figcaption className="chart__axis mono"><span>{labels[0]}</span><span>{labels[Math.floor(labels.length / 2)]}</span><span>{labels[labels.length - 1]}</span></figcaption>
    </figure>
  );
}

export function Bars({ items, unit = "" }: { items: { label: string; value: number }[]; unit?: string }) {
  const max = Math.max(...items.map((i) => i.value));
  return (
    <ul className="bars">
      {items.map((i) => (
        <li key={i.label}>
          <span className="bars__l mono">{i.label}</span>
          <span className="bars__track"><span className={`bars__fill w-${Math.round((i.value / max) * 20) * 5}`} /></span>
          <b className="bars__v">{i.value.toLocaleString()}{unit}</b>
        </li>
      ))}
    </ul>
  );
}

export function Donut({ items }: { items: { label: string; value: number }[] }) {
  const total = items.reduce((a, b) => a + b.value, 0);
  const R = 15.9;
  return (
    <div className="donut">
      <svg viewBox="0 0 36 36" role="img" aria-label={items.map((i) => `${i.label} ${i.value}%`).join(", ")}>
        <circle cx="18" cy="18" r={R} className="donut__bg" />
        {items.map((it, n) => {
          const len = (it.value / total) * 100;
          const acc = (items.slice(0, n).reduce((a, b) => a + b.value, 0) / total) * 100;
          const el = <circle key={it.label} cx="18" cy="18" r={R} className={`donut__seg donut__seg--${n}`} strokeDasharray={`${len - 1} ${100 - len + 1}`} strokeDashoffset={-acc} />;
          return el;
        })}
      </svg>
      <ul className="donut__legend">
        {items.map((it, n) => (<li key={it.label}><i className={`donut__dot donut__seg--${n}`} />{it.label}<b>{it.value}%</b></li>))}
      </ul>
    </div>
  );
}
