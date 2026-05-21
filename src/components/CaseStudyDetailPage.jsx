import Link from 'next/link';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';

export default function CaseStudyDetailPage({ study }) {
  return (
    <div className="page page-case-study-detail">
      <section className="page-panel page-header-panel seo-hero-panel">
        <span className="section-label">Case Study</span>
        <h1>{study.title}</h1>
        <p className="page-intro seo-intro-copy">{study.subtitle}</p>
        <div className="case-study-meta">
          {study.platforms.map((platform) => (
            <span key={platform} className="platform-pill">
              {platform}
            </span>
          ))}
          {study.meta.map((item) => (
            <span key={item} className="meta-chip">
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="page-section seo-outline-grid">
        <article className="page-panel seo-copy-card">
          <span className="section-label">Problem</span>
          <h2>What needed to be solved</h2>
          <p>{study.problem}</p>
        </article>
        <article className="page-panel seo-copy-card">
          <span className="section-label">Approach</span>
          <h2>How the product was shaped</h2>
          <p>{study.designThinking}</p>
        </article>
      </section>

      <section className="page-section seo-outline-grid">
        <article className="page-panel seo-copy-card">
          <span className="section-label">Architecture</span>
          <h2>System and implementation</h2>
          <p>{study.architecture}</p>
        </article>
        <article className="page-panel seo-copy-card">
          <span className="section-label">Shipping</span>
          <h2>Release and operational reality</h2>
          <p>{study.shipping}</p>
        </article>
      </section>

      <section className="page-section seo-list-grid">
        <article className="page-panel seo-list-card">
          <span className="section-label">Challenges</span>
          <h2>Development challenges</h2>
          <div className="seo-bullet-list" role="list">
            {study.challenges.map((challenge) => (
              <p key={challenge} role="listitem">
                {challenge}
              </p>
            ))}
          </div>
        </article>
        <article className="page-panel seo-list-card">
          <span className="section-label">Lessons</span>
          <h2>What the project clarified</h2>
          <p>{study.lessons}</p>
        </article>
      </section>

      <section className="contact-banner page-panel seo-cta-panel">
        <div>
          <span className="section-label">Need Similar Work?</span>
          <h2>Open to product builds that need real engineering depth and release discipline.</h2>
        </div>
        <Link href="/contact" className="primary-action">
          Discuss a Project
          <FaCheckCircle />
        </Link>
      </section>

      <section className="page-section page-panel seo-related-links">
        <div className="section-heading compact-heading">
          <div>
            <span className="section-label">Keep Browsing</span>
            <h2>Related portfolio paths.</h2>
          </div>
        </div>
        <div className="seo-link-grid">
          <Link href="/case-studies" className="secondary-action">
            All case studies
            <FaArrowRight />
          </Link>
          <Link href="/apps" className="secondary-action">
            Mobile app portfolio
            <FaArrowRight />
          </Link>
          <Link href="/services/mobile-app-development" className="secondary-action">
            Mobile app services
            <FaArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}