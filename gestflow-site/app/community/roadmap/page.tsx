import type { Metadata } from "next";
import Link from "next/link";
import RoadmapBoard from "../../components/community/RoadmapBoard";

export const metadata: Metadata = { title: "Roadmap – GestFlow", description: "What is ready, what is being built and what comes next for GestFlow." };

export default function RoadmapPage() {
  return (
    <main className="dl">
      <div className="cpage">
        <nav aria-label="Breadcrumb" className="crumbs mono"><Link href="/community">community</Link><span>/</span><span aria-current="page">roadmap</span></nav>
        <h1 className="dp__title">Roadmap</h1>
        <p className="dp__lead">GestFlow is built in versions. Version 1 is ready, and your votes help decide what goes into the next one.</p>
        <RoadmapBoard />
      </div>
    </main>
  );
}
