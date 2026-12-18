import type { Metadata } from "next";
import AdminShell from "../components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Admin – GestFlow",
  robots: { index: false, follow: false },
};

// TODO(backend): require an authenticated admin session before rendering.
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
