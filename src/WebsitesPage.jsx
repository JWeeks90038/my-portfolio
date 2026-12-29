import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaGithub, FaGlobe } from 'react-icons/fa';
import { websiteProjects } from './portfolioData';

export default function WebsitesPage() {
  return (
    <div className="page page-websites">
      <section className="page-panel page-header-panel">
        <span className="section-label">Websites</span>
        <h1>Business websites, SaaS surfaces, and startup-ready web builds designed to feel credible and convert.</h1>
        <p className="page-intro">
          These projects show the web side of my work: responsive business websites, product-facing
          interfaces, and full stack builds designed around trust, clarity, performance, and real conversion goals.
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

              <div className="website-story-grid">
                <div className="website-story-block">
                  <span className="outcome-label">Problem</span>
                  <p>{project.problem}</p>
                </div>
                <div className="website-story-block">
                  <span className="outcome-label">Solution</span>
                  <p>{project.solution}</p>
                </div>
              </div>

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

              {project.results.length ? (
                <div className="website-results-row" aria-label="Project results">
                  {project.results.map((item) => (
                    <span key={item} className="metric-chip">
                      {item}
                    </span>
                  ))}
                </div>
              ) : null}

              <div className="website-link-row">
                {project.url ? (
                  <a href={project.url} className="website-card-link" target="_blank" rel="noreferrer">
                    Live site
                    <FaGlobe />
                  </a>
                ) : null}
                {project.githubUrl ? (
                  <a href={project.githubUrl} className="website-card-link" target="_blank" rel="noreferrer">
                    GitHub
                    <FaGithub />
                  </a>
                ) : null}
                <Link href="/contact" className="website-card-link">
                  Hire me
                  <FaArrowRight />
                </Link>
              </div>
              {!project.url ? <span className="website-card-note">Web platform shown as part of the broader product system.</span> : null}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}