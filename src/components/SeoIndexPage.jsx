import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

export default function SeoIndexPage({ sectionLabel, title, intro, items }) {
  return (
    <div className="page page-seo-index">
      <section className="page-panel page-header-panel seo-hero-panel">
        <span className="section-label">{sectionLabel}</span>
        <h1>{title}</h1>
        <p className="page-intro seo-intro-copy">{intro}</p>
      </section>

      <section className="card-grid two-up seo-index-grid">
        {items.map((item) => (
          <article key={item.pathname} className="page-panel seo-index-card">
            <span className="section-label">{item.sectionLabel}</span>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <Link href={item.pathname} className="text-link">
              View page
              <FaArrowRight />
            </Link>
          </article>
        ))}
      </section>
    </div>
  );
}