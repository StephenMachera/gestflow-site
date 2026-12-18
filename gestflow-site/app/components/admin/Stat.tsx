export default function Stat({ label, value, delta, note }: { label: string; value: string; delta?: string; note?: string }) {
  const down = delta?.startsWith("-");
  return (
    <div className="stat">
      <span className="stat__l">{label}</span>
      <b className="stat__v mono">{value}</b>
      {delta && <span className={`stat__d${down ? " is-down" : ""}`}>{down ? "▼" : "▲"} {delta.replace(/^[+-]/, "")} {note ?? "vs last 14 days"}</span>}
    </div>
  );
}
