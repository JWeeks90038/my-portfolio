import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';

export default function AppCard({ project }) {
  return (
    <article className="app-card page-panel">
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

      <div className="app-card-footer">
        <span className="outcome-tag">Mobile-first product system</span>
        <Link href={`/case-studies/${project.id}`} className="app-card-link">
          Case study
          <FaArrowRight />
        </Link>
      </div>
    </article>
  );
}