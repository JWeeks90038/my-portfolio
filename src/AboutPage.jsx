import { shippingSignals } from './portfolioData';

export default function AboutPage() {
  return (
    <div className="page page-about">
      <section className="page-panel page-header-panel">
        <span className="section-label">About</span>
        <h1>Mobile development with product maturity, not just technical range.</h1>
      </section>

      <section className="about-page-grid">
        <article className="about-copy page-panel">
          <p>
            I am a full stack web and mobile app developer based in Murrieta, focused on products
            that have to work in the real world, not just in a polished demo. My strength is
            connecting interface quality with the system decisions underneath it: data shape,
            permissions, release behavior, operational edge cases, and the realities of running
            software after launch.
          </p>
          <p>
            I have shipped apps across both Apple App Store and Google Play and built web products
            with React and Node.js, which means I think about development as a full lifecycle
            practice. Product structure, build hygiene, platform constraints, performance, review
            readiness, and post-release iteration are all part of the work.
          </p>
          <p>
            I work with clients across Temecula Valley, the Inland Empire, Riverside County, Los
            Angeles, San Diego, and the wider Southern California market. The visual direction I
            prefer mirrors how I build products: calm, spatial, precise, and quietly advanced.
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
            <h3>Mobile-first product structure</h3>
            <p>Feature framing, user flows, and interface priorities built for mobile behavior.</p>
          </article>

          <article className="about-matrix-item">
            <span className="outcome-label">Engineering</span>
            <h3>Systems that hold up in production</h3>
            <p>React Native and backend systems that support real-time state, inventory, and APIs.</p>
          </article>

          <article className="about-matrix-item">
            <span className="outcome-label">Shipping</span>
            <h3>Release readiness beyond the build</h3>
            <p>Release preparation, store review awareness, bug fixes, and production follow-through.</p>
          </article>

          <article className="about-matrix-item">
            <span className="outcome-label">Collaboration</span>
            <h3>Clear communication with operators</h3>
            <p>Clear communication with founders, operators, and clients who need practical delivery.</p>
          </article>
        </div>
      </section>
    </div>
  );
}