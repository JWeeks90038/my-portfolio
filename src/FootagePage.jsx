
import CaseStudyCard from './components/CaseStudyCard';
import { caseStudies } from './portfolioData';

export default function FootagePage() {
  return (
    <div className="page page-case-studies">
      <section className="page-panel page-header-panel">
        <span className="section-label">Case Studies</span>
        <h1>Detailed product breakdowns from problem framing through store submission.</h1>
        <p className="page-intro">
          The goal here is to show how the apps were shaped: what problem they solved, why the
          interaction model worked on mobile, how the architecture held up, and what shipping taught
          me in practice.
        </p>
      </section>

      <section className="case-study-list">
        {caseStudies.map((study) => (
          <CaseStudyCard key={study.id} study={study} />
        ))}
      </section>
    </div>
  );
}
