"use client";

import { useState } from "react";

export default function CopyCode({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="cmd__box cmd__box--block">
      <pre className="cmd__code cmd__code--block">{text}</pre>
      <button
        className="cmd__copy"
        onClick={() => {
          navigator.clipboard?.writeText(text).catch(() => {});
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}
