import AppCard from './components/AppCard';
import { appProjects } from './portfolioData';

export default function ProjectsPage() {
  return (
    <div className="page page-apps">
      <section className="page-panel page-header-panel">
        <span className="section-label">Apps</span>
        <h1>Mobile products built with release discipline, system thinking, and platform awareness.</h1>
        <p className="page-intro">
          Each project is presented like a product system, not a gallery item. The emphasis is on
          platform coverage, technical architecture, operating constraints, and outcomes that matter
          once an app is live.
        </p>
      </section>

      <section className="card-grid app-list-grid">
        {appProjects.map((project) => (
          <AppCard key={project.id} project={project} />
        ))}
      </section>
    </div>
  );
}