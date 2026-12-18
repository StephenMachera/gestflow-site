import type { Metadata } from "next";
import Link from "next/link";
import FeedbackForm from "../../components/community/FeedbackForm";

export const metadata: Metadata = { title: "Share feedback – GestFlow", description: "Help shape GestFlow with your ideas, praise and complaints." };

export default function FeedbackPage() {
  return (
    <main className="dl">
      <div className="cpage cpage--narrow">
        <nav aria-label="Breadcrumb" className="crumbs mono"><Link href="/community">community</Link><span>/</span><span aria-current="page">feedback</span></nav>
        <h1 className="dp__title">Share feedback</h1>
        <p className="dp__lead">Help shape version 2. Tell us what works, what does not and what you wish it did.</p>
        <FeedbackForm />
      </div>
    </main>
  );
}
