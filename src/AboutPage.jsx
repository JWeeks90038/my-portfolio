import { shippingSignals } from './portfolioData';

export default function AboutPage() {
  return (
    <div className="page page-about">
      <section className="page-panel page-header-panel">
        <span className="section-label">About</span>
        <h1>Product-minded full stack development for startups, AI tools, and modern digital products.</h1>
      </section>

      <section className="about-page-grid">
        <article className="about-copy page-panel">
          <p>
            I am a full stack web and mobile app developer based in Murrieta, California, focused on
            building products that feel modern, useful, and commercially real. I care about the work
            living beyond a launch announcement, which means thinking through product structure,
            usability, technical tradeoffs, performance, and what the software needs to do once real
            users start depending on it.
          </p>
          <p>
            I enjoy working with founders, startup teams, and ambitious businesses that need more than
            a developer who simply follows tickets. My best work happens where product thinking,
            design sensitivity, and engineering execution need to stay connected. That includes SaaS
            platforms, AI-enabled workflows, responsive websites, and mobile products that need to be
            launch-ready instead of half-finished prototypes.
          </p>
          <p>
            I am drawn to products that solve real-world problems cleanly. That means combining
            creativity with systems thinking, polish with practicality, and strong visual direction
            with the backend logic and release discipline that make the experience trustworthy.
          </p>
        </article>

        <article className="about-system-panel page-panel">
          <span className="section-label">What I Bring</span>
          <div className="home-signal-list">
            {shippingSignals.map((signal) => (
              <div key={signal.label} className="signal-card">
                <span>{signal.label}</span>
                <strong>{signal.value}</strong>
                <p>{signal.note}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="about-matrix page-panel">
        <div className="about-matrix-header">
          <span className="section-label">How I Work</span>
          <p>
            The work spans product thinking, engineering depth, release execution, and practical
            collaboration with the people running the business.
          </p>
        </div>

        <div className="about-matrix-grid">
          <article className="about-matrix-item">
            <span className="outcome-label">Product</span>
            <h3>Founder-oriented product thinking</h3>
            <p>Clarifying the offer, the user path, and the product decisions that actually move the business.</p>
          </article>

          <article className="about-matrix-item">
            <span className="outcome-label">Engineering</span>
            <h3>Full stack systems that hold up</h3>
            <p>Web, mobile, APIs, and backend services built with maintainability, speed, and real usage in mind.</p>
          </article>

          <article className="about-matrix-item">
            <span className="outcome-label">Shipping</span>
            <h3>Launch readiness with polish</h3>
            <p>Performance, responsive UX, release prep, and the production discipline that keeps a build feeling premium.</p>
          </article>

          <article className="about-matrix-item">
            <span className="outcome-label">Collaboration</span>
            <h3>Clear collaboration with fast-moving teams</h3>
            <p>Strong fit for founders, operators, and clients who need practical delivery without excess process overhead.</p>
          </article>
        </div>
      </section>
    </div>
  );
}