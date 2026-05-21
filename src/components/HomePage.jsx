import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaCheckCircle, FaMobileAlt, FaRegCircle, FaRocket } from 'react-icons/fa';
import AppCard from './AppCard';
import { appProjects, operatingPrinciples, shippingSignals } from '../portfolioData';

export default function HomePage() {
  const featuredApps = appProjects.slice(0, 2);

  return (
    <div className="page page-home">
      <section className="hero-panel page-panel">
        <div className="eyebrow-row">
          <span className="eyebrow-pill">Full Stack Web + Mobile Developer</span>
          <span className="eyebrow-copy">React, Next.js, Node.js, and mobile product delivery across Southern California</span>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">Murrieta-based developer building performant web platforms and store-ready mobile apps.</p>
            <h1>Full stack web and mobile products built to ship cleanly and perform in the real world.</h1>
            <p className="hero-summary">
              I design and ship React, Next.js, Node.js, and mobile app experiences that connect
              product thinking, interface craft, backend systems, and release discipline. I work
              with founders and businesses in Murrieta, Temecula, the Inland Empire, Los Angeles,
              San Diego, and across Southern California.
            </p>
            <div className="hero-actions">
              <Link href="/apps" className="primary-action">
                Explore Apps
                <FaArrowRight />
              </Link>
              <Link href="/case-studies" className="secondary-action">
                View Case Studies
              </Link>
            </div>
          </div>

          <div className="hero-device-cluster" aria-hidden="true">
            <div className="device-shell device-primary">
              <div className="device-topline">
                <span>Live product system</span>
                <span>Shipping</span>
              </div>
              <div className="device-screen">
                <div className="status-chip status-chip-live">Release pipeline healthy</div>
                <div className="device-card-stack">
                  <div className="device-card">
                    <span>Realtime state</span>
                    <strong>Live mobile coordination</strong>
                    <p>Map, sync, notifications</p>
                  </div>
                  <div className="device-card">
                    <span>Store readiness</span>
                    <strong>Review-safe release paths</strong>
                    <p>Review-safe UX and submission workflows</p>
                  </div>
                  <div className="device-card">
                    <span>Operations</span>
                    <strong>Business-critical support loops</strong>
                    <p>Inventory, payments, and support loops</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="device-shell device-secondary">
              <div className="micro-list">
                {shippingSignals.map((signal) => (
                  <div key={signal.label} className="micro-list-row">
                    <span>{signal.label}</span>
                    <strong>{signal.value}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="signal-grid page-panel">
        {shippingSignals.map((signal) => (
          <article key={signal.label} className="signal-card">
            <span>{signal.label}</span>
            <strong>{signal.value}</strong>
            <p>{signal.note}</p>
          </article>
        ))}
      </section>

      <section className="page-section">
        <div className="section-heading">
          <div>
            <span className="section-label">Featured Apps</span>
            <h2>App experiences built for real operators, not portfolio theater.</h2>
          </div>
          <Link href="/apps" className="text-link">
            All apps
            <FaArrowRight />
          </Link>
        </div>
        <div className="card-grid two-up">
          {featuredApps.map((project) => (
            <AppCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section className="page-section">
        <div className="section-heading">
          <div>
            <span className="section-label">Approach</span>
            <h2>How I build and ship mobile products.</h2>
          </div>
        </div>
        <div className="principles-grid">
          {operatingPrinciples.map((principle) => (
            <article key={principle.title} className="principle-card">
              <div className="principle-icon">{principle.icon}</div>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section about-preview-panel" id="about-preview">
        <div className="section-heading compact-heading">
          <div>
            <span className="section-label">About</span>
            <h2>From product framing to App Store approval.</h2>
          </div>
        </div>
        <div className="about-preview-grid">
          <div className="editorial-copy">
            <p>
              My work sits at the point where mobile interface design, backend architecture, and
              shipping discipline meet. I like products that have to perform under real conditions:
              live state, fulfillment constraints, payments, release pressure, and platform rules.
            </p>
            <p>
              That means I do not treat mobile as a reskinned website. I think in flows, latency,
              session context, operating system behavior, and the realities of app review. The result
              is software that feels considered before it feels impressive.
            </p>
          </div>
          <div className="portrait-card page-panel about-preview-portrait">
            <div className="portrait-frame">
              <Image
                className="portrait-image"
                src="/jw-headshot.png"
                alt="Jonas Weeks, full stack web and mobile app developer"
                fill
                sizes="(max-width: 768px) 100vw, 320px"
              />
            </div>
          </div>
          <div className="timeline-card about-preview-timeline">
            <div className="timeline-row">
              <FaRegCircle />
              <div>
                <strong>Product framing</strong>
                <span>Clarify user jobs, operational constraints, and what must feel instant.</span>
              </div>
            </div>
            <div className="timeline-row">
              <FaMobileAlt />
              <div>
                <strong>Interface and system build</strong>
                <span>Design app flows, real-time data paths, permissions, and platform behavior.</span>
              </div>
            </div>
            <div className="timeline-row">
              <FaRocket />
              <div>
                <strong>Store submission and iteration</strong>
                <span>Prepare releases, resolve review issues, and support the product after launch.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-banner page-panel">
        <div>
          <span className="section-label">Available</span>
          <h2>Open to full stack web builds, mobile app development, and product modernization work.</h2>
        </div>
        <Link href="/contact" className="primary-action">
          Start a Conversation
          <FaCheckCircle />
        </Link>
      </section>
    </div>
  );
}