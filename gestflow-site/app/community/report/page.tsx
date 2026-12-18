import type { Metadata } from "next";
import Link from "next/link";
import Callout from "../../components/docs/Callout";
import ReportForm from "../../components/community/ReportForm";

export const metadata: Metadata = { title: "Report a problem – GestFlow", description: "Tell us what broke. A guided form builds a clear report you can send." };

export default function ReportPage() {
  return (
    <main className="dl">
      <div className="cpage">
        <nav aria-label="Breadcrumb" className="crumbs mono"><Link href="/community">community</Link><span>/</span><span aria-current="page">report a problem</span></nav>
        <h1 className="dp__title">Report a problem</h1>
        <p className="dp__lead">Answer a few questions and we build the report for you. The more detail, the faster the fix.</p>
        <Callout kind="tip" title="Try these first">Many problems are solved in the <Link href="/docs/troubleshooting">troubleshooting guide</Link>.</Callout>
        <ReportForm />
      </div>
    </main>
  );
}
