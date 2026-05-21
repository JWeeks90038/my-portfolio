import Image from 'next/image';
import Link from 'next/link';
import {
  FaArrowRight,
  FaBrain,
  FaCheckCircle,
  FaCode,
  FaMobileAlt,
  FaPaintBrush,
  FaRegCircle,
  FaRocket,
  FaSearch,
  FaServer,
  FaTools,
} from 'react-icons/fa';
import AppCard from './AppCard';
import {
  appProjects,
  credibilityStats,
  operatingPrinciples,
  serviceOfferings,
  shippingSignals,
  techStackGroups,
  trustHighlights,
} from '../portfolioData';

const serviceIcons = {
  'custom-websites': FaCode,
  'mobile-apps': FaMobileAlt,
  'saas-mvp': FaRocket,
  'ai-integrations': FaBrain,
  'ui-ux': FaPaintBrush,
  'api-systems': FaServer,
  'seo-optimization': FaSearch,
  'startup-product': FaTools,
};

export default function HomePage() {
  const featuredApps = appProjects.slice(0, 2);
  const heroProof = [
    'SaaS MVPs and startup launches',
    'AI-powered app workflows',
    'Modern web and mobile delivery',
  ];

  return (
    <div className="page page-home">
      <section className="hero-panel page-panel">
        <div className="eyebrow-row">
          <span className="eyebrow-copy">Full stack developer for startups, SaaS products, AI tools, and modern business platforms.</span>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">Murrieta, California based. Working with founders, startups, and businesses that need real product execution.</p>
            <h1>Full Stack Web & Mobile App Developer</h1>
            <p className="hero-summary">
              I build modern websites, SaaS platforms, and AI-powered applications focused on
              performance, design, and user experience. My work connects product strategy,
              polished interfaces, backend systems, and launch-ready execution for ambitious teams.
            </p>
            <div className="hero-proof-row" aria-label="Core positioning highlights">
              {heroProof.map((item) => (
                <span key={item} className="hero-proof-pill">
                  {item}
                </span>
              ))}
            </div>
            <div className="hero-actions">
              <Link href="/apps" className="primary-action">
                View Projects
                <FaArrowRight />
              </Link>
              <Link href="/contact" className="secondary-action">
                Hire Me
              </Link>
              <Link href="/contact" className="secondary-action hero-action-emphasis">
                Let&apos;s Build Something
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
                    <span>Startup builds</span>
                    <strong>Launch-ready product systems</strong>
                    <p>SaaS, AI features, dashboards, and web apps</p>
                  </div>
                  <div className="device-card">
                    <span>Product quality</span>
                    <strong>Design and engineering working together</strong>
                    <p>Fast, polished UI backed by real implementation</p>
                  </div>
                  <div className="device-card">
                    <span>Trust and delivery</span>
                    <strong>Production-minded execution</strong>
                    <p>APIs, launch flows, SEO, and ongoing iteration</p>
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
        {credibilityStats.map((signal) => (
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
            <span className="section-label">Featured Projects</span>
            <h2>Selected products presented like real case studies, not portfolio filler.</h2>
          </div>
          <Link href="/apps" className="text-link">
            All projects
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
            <span className="section-label">Services</span>
            <h2>Hands-on product development for startups, business platforms, and ambitious app ideas.</h2>
          </div>
        </div>
        <div className="service-grid">
          {serviceOfferings.map((service) => {
            const Icon = serviceIcons[service.key] || FaCode;

            return (
              <article key={service.key} className="service-card page-panel">
                <div className="service-icon" aria-hidden="true">
                  <Icon />
                </div>
                <div className="service-card-copy">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="page-section page-panel trust-banner">
        <div className="section-heading compact-heading">
          <div>
            <span className="section-label">Credibility</span>
            <h2>Built for founders and teams that need modern products to ship, convert, and scale.</h2>
          </div>
        </div>
        <div className="trust-grid">
          {trustHighlights.map((item) => (
            <article key={item.quote} className="trust-card">
              <strong>{item.quote}</strong>
              <p>{item.context}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-section">
        <div className="section-heading">
          <div>
            <span className="section-label">Approach</span>
            <h2>How I think about product development, design, and technical execution.</h2>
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
            <h2>Entrepreneurial product thinking backed by real engineering execution.</h2>
          </div>
        </div>
        <div className="about-preview-grid">
          <div className="editorial-copy">
            <p>
              I like building products that solve real operational problems, not just look impressive
              in a mockup. That means thinking like a founder, designing like a product team, and
              implementing like the software will actually be used under pressure.
            </p>
            <p>
              My edge is the combination of design sensitivity, product judgment, and full stack
              execution. I build SaaS MVPs, AI-powered workflows, mobile apps, and business websites
              that feel sharper, more trustworthy, and more intentional than the average freelance build.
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
                <strong>Product strategy</strong>
                <span>Clarify the user problem, the business model, and what actually needs to feel effortless.</span>
              </div>
            </div>
            <div className="timeline-row">
              <FaMobileAlt />
              <div>
                <strong>Design and build</strong>
                <span>Translate the idea into a polished web or mobile product with strong UX and clean technical foundations.</span>
              </div>
            </div>
            <div className="timeline-row">
              <FaRocket />
              <div>
                <strong>Launch and iteration</strong>
                <span>Ship confidently, improve performance, and keep evolving the product as real usage reveals what matters.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="section-heading">
          <div>
            <span className="section-label">Tech Stack</span>
            <h2>Modern technologies for building products that feel current and stay maintainable.</h2>
          </div>
        </div>
        <div className="tech-grid">
          {techStackGroups.map((group) => (
            <article key={group.title} className="tech-card page-panel">
              <div className="tech-card-header">
                <span className="section-label">Tech Focus</span>
                <h3>{group.title}</h3>
              </div>
              <div className="tech-list" role="list">
                {group.items.map((item) => (
                  <span key={item} className="tech-list-item" role="listitem">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-banner page-panel">
        <div>
          <span className="section-label">Let&apos;s Build</span>
          <h2>Need a modern website, SaaS MVP, AI-powered app, or mobile product built with care?</h2>
        </div>
        <Link href="/contact" className="primary-action">
          Let&apos;s Build Something
          <FaCheckCircle />
        </Link>
      </section>
    </div>
  );
}