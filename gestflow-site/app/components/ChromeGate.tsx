"use client";

import { usePathname } from "next/navigation";

/** Hides the public header and footer on the admin area. */
export default function ChromeGate({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path === "/admin" || path.startsWith("/admin/")) return null;
  return <>{children}</>;
}
