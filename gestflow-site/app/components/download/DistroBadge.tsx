import type { Distro } from "../../linux-data";

/** Colour-coded monogram badge (a stand-in for each distribution's logo). */
export default function DistroBadge({ d, size = "md" }: { d: Distro; size?: "sm" | "md" | "lg" }) {
  return (
    <span className={`dbadge dbadge--${d.id} dbadge--${size}`} aria-hidden="true">
      {d.mark}
    </span>
  );
}
