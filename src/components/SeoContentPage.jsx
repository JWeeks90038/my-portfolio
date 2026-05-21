import Link from 'next/link';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';

export default function SeoContentPage({ page }) {
  return (
    <div className="page page-seo-content">
      <section className="page-panel page-header-panel seo-hero-panel">
        <span className="section-label">{page.sectionLabel}</span>
        <h1>{page.heroTitle}</h1>
        <p className="page-intro seo-intro-copy">{page.intro}</p>
      </section>

      <section className="signal-grid page-panel seo-signal-grid">
        {page.signals.map((signal) => (
          <article key={signal.label} className="signal-card">
            <span>{signal.label}</span>
            <strong>{signal.value}</strong>
            <p>{signal.note}</p>
          </article>
        ))}
      </section>

      <section className="page-section seo-outline-grid">
        {page.sections.map((section) => (
          <article key={section.title} className="page-panel seo-copy-card">
            <span className="section-label">Overview</span>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </article>
        ))}
      </section>

      <section className="page-section seo-list-grid">
        {page.lists.map((list) => (
          <article key={list.title} className="page-panel seo-list-card">
            <span className="section-label">Details</span>
            <h2>{list.title}</h2>
            <ul className="seo-bullet-list">
              {list.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="contact-banner page-panel seo-cta-panel">
        <div>
          <span className="section-label">Next Step</span>
          <h2>Need this kind of build done cleanly and without unnecessary overhead?</h2>
        </div>
        <Link href="/contact" className="primary-action">
          Start a Conversation
          <FaCheckCircle />
        </Link>
      </section>

      <section className="page-section page-panel seo-related-links">
        <div className="section-heading compact-heading">
          <div>
            <span className="section-label">Explore More</span>
            <h2>Related pages for deeper context.</h2>
          </div>
        </div>
        <div className="seo-link-grid">
          <Link href="/apps" className="secondary-action">
            Mobile app portfolio
            <FaArrowRight />
          </Link>
          <Link href="/websites" className="secondary-action">
            Web project portfolio
            <FaArrowRight />
          </Link>
          <Link href="/case-studies" className="secondary-action">
            Case studies
            <FaArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}