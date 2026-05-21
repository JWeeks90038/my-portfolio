import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

export default function CaseStudyCard({ study }) {
  return (
    <article className="case-study-card page-panel" id={study.id}>
      <span className="section-label">Case Study</span>
      <h2>{study.title}</h2>
      <p className="page-intro">{study.subtitle}</p>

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

      <div className="case-study-content">
        <section className="case-study-section">
          <h3>Problem Statement</h3>
          <p>{study.problem}</p>
        </section>
        <section className="case-study-section">
          <h3>Design Thinking</h3>
          <p>{study.designThinking}</p>
        </section>
        <section className="case-study-section">
          <h3>Architecture / Tech Stack</h3>
          <p>{study.architecture}</p>
        </section>
        <section className="case-study-section">
          <h3>Shipping Experience</h3>
          <p>{study.shipping}</p>
        </section>
      </div>

      <div className="case-study-summary">
        <section className="case-study-section">
          <h3>Development Challenges</h3>
          <div className="seo-bullet-list" role="list">
            {study.challenges.map((challenge) => (
              <p key={challenge} role="listitem">
                {challenge}
              </p>
            ))}
          </div>
        </section>
        <section className="case-study-section">
          <h3>Lessons Learned</h3>
          <p>{study.lessons}</p>
        </section>
      </div>

      <Link href={`/case-studies/${study.slug}`} className="app-card-link">
        Read full case study page
        <FaArrowRight />
      </Link>
    </article>
  );
}