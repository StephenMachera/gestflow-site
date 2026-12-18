"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Fades/slides its content in the first time it scrolls into view. */
export default function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number; // 0-5, maps to a CSS transition delay
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} data-d={delay} className={`reveal ${seen ? "is-in" : ""} ${className}`.trim()}>
      {children}
    </div>
  );
}
