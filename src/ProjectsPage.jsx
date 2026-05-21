import AppCard from './components/AppCard';
import { appProjects } from './portfolioData';

export default function ProjectsPage() {
  return (
    <div className="page page-apps">
      <section className="page-panel page-header-panel">
        <span className="section-label">Apps</span>
        <h1>Mobile apps and startup products built to solve real problems, not just look good in a portfolio.</h1>
        <p className="page-intro">
          Each project is presented as a product story: what needed to be solved, how the system was
          designed, what technologies supported it, and why the outcome matters for real users or operators.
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