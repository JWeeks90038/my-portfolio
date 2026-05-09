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
            I am a mobile app developer focused on products that have to work in the real world,
            not just in a polished demo. My strength is connecting interface quality with the system
            decisions underneath it: data shape, permissions, release behavior, operational edge
            cases, and the realities of running software after launch.
          </p>
          <p>
            I have shipped apps across both Apple App Store and Google Play, which means I think
            about mobile development as a full lifecycle practice. Product structure, build hygiene,
            platform constraints, review readiness, and post-release iteration are all part of the
            work.
          </p>
          <p>
            The visual direction I prefer mirrors how I build products: calm, spatial, precise, and
            quietly advanced. I care about interfaces that feel natural enough to trust and refined
            enough to stand out without trying too hard.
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
        <div>
          <span className="outcome-label">Product</span>
          <strong>Feature framing, user flows, and interface priorities built for mobile behavior.</strong>
        </div>
        <div>
          <span className="outcome-label">Engineering</span>
          <strong>React Native and backend systems that support real-time state, inventory, and APIs.</strong>
        </div>
        <div>
          <span className="outcome-label">Shipping</span>
          <strong>Release preparation, store review awareness, bug fixes, and production follow-through.</strong>
        </div>
        <div>
          <span className="outcome-label">Collaboration</span>
          <strong>Clear communication with founders, operators, and clients who need practical delivery.</strong>
        </div>
      </section>
    </div>
  );
}