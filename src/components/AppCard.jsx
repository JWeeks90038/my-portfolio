import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaGithub, FaGlobe } from 'react-icons/fa';

export default function AppCard({ project }) {
  return (
    <article className="app-card page-panel">
      <span className="section-label app-card-category">{project.category}</span>
      <div className="app-card-header">
        <div className="app-icon" aria-hidden="true">
          {project.iconImage ? (
            <Image
              className="app-icon-image"
              src={project.iconImage}
              alt=""
              width={64}
              height={64}
            />
          ) : (
            project.icon
          )}
        </div>
        <div className="app-card-title-wrap">
          <span className="app-card-tagline">{project.tagline}</span>
          <h3>{project.name}</h3>
        </div>
      </div>

      <p className="app-card-summary">{project.summary}</p>

      <div className="app-card-story-grid">
        <div className="app-card-story-block">
          <span className="outcome-label">Problem</span>
          <p>{project.problem}</p>
        </div>
        <div className="app-card-story-block">
          <span className="outcome-label">Solution</span>
          <p>{project.solution}</p>
        </div>
      </div>

      <div className="app-card-platforms">
        {project.platforms.map((platform) => (
          <span key={platform} className="platform-pill">
            {platform}
          </span>
        ))}
      </div>

      <div className="app-card-stack">
        {project.stack.map((item) => (
          <span key={item} className="stack-chip">
            {item}
          </span>
        ))}
      </div>

      <div className="app-card-impact">
        <span className="outcome-label">Impact / Outcome</span>
        <p className="app-card-outcome">{project.outcome}</p>
        <p className="app-card-impact-copy">{project.impact}</p>
      </div>

      <div className="app-card-metrics" aria-label="Project highlights">
        {project.metrics.map((metric) => (
          <span key={metric} className="metric-chip">
            {metric}
          </span>
        ))}
      </div>

      <div className="app-card-footer">
        <span className="outcome-tag">Mobile-first product system</span>
        <div className="app-card-link-row">
          {project.links?.demoUrl ? (
            <a href={project.links.demoUrl} className="app-card-link" target="_blank" rel="noreferrer">
              Live demo
              <FaGlobe />
            </a>
          ) : null}
          {project.links?.githubUrl ? (
            <a href={project.links.githubUrl} className="app-card-link" target="_blank" rel="noreferrer">
              GitHub
              <FaGithub />
            </a>
          ) : null}
          <Link href={project.links?.caseStudy || `/case-studies/${project.id}`} className="app-card-link">
            Case study
            <FaArrowRight />
          </Link>
        </div>
      </div>
    </article>
  );
}