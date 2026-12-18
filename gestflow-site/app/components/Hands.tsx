/** Stylised gesture hands used by the hero scene. */
export function Fist() {
  return (
    <svg viewBox="0 0 64 64" className="hand" aria-hidden="true">
      <rect x="15" y="27" width="34" height="26" rx="11" />
      <circle cx="22" cy="29" r="6.5" />
      <circle cx="30" cy="27" r="6.5" />
      <circle cx="38" cy="27" r="6.5" />
      <circle cx="45" cy="30" r="6" />
      <rect x="12" y="35" width="24" height="10" rx="5" />
    </svg>
  );
}

export function Palm() {
  return (
    <svg viewBox="0 0 64 64" className="hand" aria-hidden="true">
      <rect x="18" y="29" width="30" height="27" rx="12" />
      <rect x="18.5" y="10" width="6.5" height="26" rx="3.25" />
      <rect x="26.5" y="5" width="6.5" height="31" rx="3.25" />
      <rect x="34.5" y="7" width="6.5" height="29" rx="3.25" />
      <rect x="42" y="14" width="6" height="23" rx="3" />
      <rect x="6" y="31" width="22" height="7.5" rx="3.75" transform="rotate(-38 17 35)" />
    </svg>
  );
}
