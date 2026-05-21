import Image from 'next/image';
import { FaArrowRight } from 'react-icons/fa';
import { websiteProjects } from './portfolioData';

export default function WebsitesPage() {
  return (
    <div className="page page-websites">
      <section className="page-panel page-header-panel">
        <span className="section-label">Websites</span>
        <h1>Selected websites and full stack web builds for real businesses, client trust, and operational clarity.</h1>
        <p className="page-intro">
          These projects show the web side of my work: marketing sites, service businesses, and
          browser-based product surfaces built with modern React and full stack thinking to feel
          clear, credible, and ready to use.
        </p>
      </section>

      <section className="card-grid websites-grid">
        {websiteProjects.map((project) => (
          <article key={project.id} className="website-card page-panel">
            <div className="website-card-media">
              <Image
                className="website-card-image"
                src={project.image}
                alt={`${project.name} website preview`}
                width={1600}
                height={1000}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            <div className="website-card-body">
              <div className="website-card-heading">
                <span className="section-label">{project.category}</span>
                <h2>{project.name}</h2>
              </div>

              <p className="website-card-summary">{project.summary}</p>

              <div className="website-card-stack">
                {project.highlights.map((item) => (
                  <span key={item} className="stack-chip">
                    {item}
                  </span>
                ))}
              </div>

              <div className="website-card-impact">
                <span className="outcome-label">Outcome</span>
                <p>{project.outcome}</p>
              </div>

              {project.url ? (
                <a href={project.url} className="website-card-link" target="_blank" rel="noreferrer">
                  Visit website
                  <FaArrowRight />
                </a>
              ) : (
                <span className="website-card-note">Web platform shown as part of the product system.</span>
              )}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}