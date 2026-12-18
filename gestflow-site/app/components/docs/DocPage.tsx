import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "../Icons";
import Toc from "./Toc";
import { DOC_ORDER, DOC_PAGES } from "../../docs-data";

export default function DocPage({ slug, children }: { slug: string; children: ReactNode }) {
  const page = DOC_PAGES[slug];
  const i = DOC_ORDER.indexOf(slug);
  const prev = i > 0 ? DOC_PAGES[DOC_ORDER[i - 1]] : null;
  const next = i < DOC_ORDER.length - 1 ? DOC_PAGES[DOC_ORDER[i + 1]] : null;

  return (
    <div className="dp">
      <article className="dp__article">
        <nav aria-label="Breadcrumb" className="crumbs mono">
          <Link href="/docs">docs</Link><span>/</span><span aria-current="page">{page.title.toLowerCase()}</span>
        </nav>
        <header className="dp__head">
          <h1 className="dp__title">{page.title}</h1>
          <p className="dp__lead">{page.summary}</p>
        </header>
        <div className="dp__body">{children}</div>
        <nav className="pager" aria-label="Pagination">
          {prev ? <Link href={prev.href} className="pager__link"><small>Previous</small><b><Icon name="arrow" size={14} className="pager__flip" /> {prev.title}</b></Link> : <span />}
          {next ? <Link href={next.href} className="pager__link pager__link--next"><small>Next</small><b>{next.title} <Icon name="arrow" size={14} /></b></Link> : <span />}
        </nav>
      </article>
      <div className="dp__toc"><Toc items={page.toc} /></div>
    </div>
  );
}
