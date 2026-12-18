import DocsSidebar from "../components/docs/DocsSidebar";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="docs">
      <DocsSidebar />
      <main className="docs__main">{children}</main>
    </div>
  );
}
