import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import SocialVideoCarousel from './SocialVideoCarousel';
import { educationEntries, healthcareVenture, socialLinks, workProjects } from '../profileContent';

const projectImages = {
  'wave-engine-studio': {
    src: '/wave engine thumbnail.png',
    alt: 'Wave Engine Studio homepage featuring independent music artwork and a patriotic banner',
  },
  'thriving-greens': { src: '/icon.png', alt: 'Thriving Greens brand artwork' },
  grubana: { src: '/grubana-thumbnail.png', alt: 'Grubana project artwork' },
  'mindful-gateway-therapy': { src: '/MGT-Screenshot.png', alt: 'Mindful Gateway Therapy website' },
  'stellar-merit-statuary': { src: '/stellar-merit-image.png', alt: 'Stellar Merit Statuary website' },
};

export default function HomePage() {
  const education = educationEntries[0];

  return (
    <div className="home-editorial">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero-copy">
          <p className="home-kicker"><span></span> Southern California &nbsp; / &nbsp; Jonas Weeks</p>
          <h1 id="home-title">Creative work.<br /><em>Social video.</em><br />A future in<br />healthcare.</h1>
          <p className="home-hero-summary">
            I&apos;m Jonas. I build digital experiences and study the systems behind healthcare.
            Different fields, one curiosity about how things work and how people connect.
          </p>
          <div className="home-actions">
            <a href="#selected-work" className="home-button home-button--red">Explore My Work <FaArrowRight aria-hidden="true" /></a>
            <Link href="/contact" className="home-button home-button--outline">Contact Me <FaArrowRight aria-hidden="true" /></Link>
          </div>
        </div>
        <div className="home-hero-portrait">
          <Image src="/jonas-img.png" alt="Jonas Weeks" fill priority sizes="(max-width: 760px) 100vw, 45vw" />
          <div className="home-portrait-caption"><span>JW / 01</span><span>Creative &amp; curious<br />California, USA</span></div>
        </div>
        <div className="home-hero-bottom"><span>Independent perspective. Purposeful work.</span><span>Scroll to explore ↓</span></div>
      </section>

      <nav className="home-section-nav" aria-label="Explore this page">
        <a href="#selected-work"><span>01</span> Portfolio &amp; creative <FaArrowRight aria-hidden="true" /></a>
        <a href="#social-video"><span>02</span> Facebook &amp; social video <FaArrowRight aria-hidden="true" /></a>
        <a href="#healthcare-focus"><span>03</span> Healthcare administration <FaArrowRight aria-hidden="true" /></a>
      </nav>

      <section className="home-about home-section" id="about-jonas">
        <div><p className="home-label">The person behind the work</p><h2>Different paths.<br /><em>Shared perspective.</em></h2></div>
        <div className="home-about-copy">
          <p>I come from a software development background, where I learned to think about people, systems, and the details that make an experience work.</p>
          <p>Now, alongside creative and digital work, I&apos;m studying Health Services Administration and exploring how technology and operations shape healthcare.</p>
          <Link href="/about" className="home-text-link">More about me <FaArrowRight aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="home-work home-section" id="selected-work">
        <div className="home-section-heading">
          <div><p className="home-label">01 / Portfolio &amp; creative</p><h2>Made with<br /><em>purpose.</em></h2></div>
          <div><p>A selection of digital products and websites, built around real people and practical needs.</p><Link href="/case-studies" className="home-text-link">All selected work <FaArrowRight aria-hidden="true" /></Link></div>
        </div>
        <div className="home-project-grid">
          {workProjects.map((project, index) => {
            const image = projectImages[project.id];
            return (
              <article className="home-project" key={project.id}>
                <div className="home-project-image">
                  {image ? <Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 100vw, 50vw" /> : null}
                  <span className="home-project-number">0{index + 1}</span>
                </div>
                <div className="home-project-copy">
                  <p className="home-project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p>{project.whatItIs}</p>
                  {project.href && (project.external ? (
                    <a href={project.href} target="_blank" rel="noreferrer" className="home-text-link">{project.linkLabel} <FaArrowRight aria-hidden="true" /></a>
                  ) : (
                    <Link href={project.href} className="home-text-link">{project.linkLabel} <FaArrowRight aria-hidden="true" /></Link>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="home-video home-section" id="social-video">
        <SocialVideoCarousel />
        <div className="home-video-copy">
          <p className="home-label">02 / Facebook &amp; social video</p>
          <h2>Stories made<br /><em>to move.</em></h2>
          <p>Browse one social video at a time. Each preview opens the original Facebook post.</p>
          <Link href="/contact" className="home-button home-button--outline">Get in touch <FaArrowRight aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="home-health home-section" id="healthcare-focus">
        <div className="home-health-heading">
          <p className="home-label">03 / Healthcare administration</p>
          <h2>Better systems.<br /><em>Human impact.</em></h2>
          <p>Healthcare is a distinct professional direction for me: a chance to learn about the people, information, and operations behind the delivery of care.</p>
          <Link href="/about" className="home-text-link">About my direction <FaArrowRight aria-hidden="true" /></Link>
        </div>
        <div className="home-health-details">
          <div><span>Education / In progress</span><h3>{education.program}</h3><p>{education.institution}<br />{education.timeframe}</p></div>
          <div><span>Current direction</span><h3>{healthcareVenture.title}</h3><p>{healthcareVenture.summary}</p></div>
        </div>
      </section>

      <section className="home-contact home-section" id="connect">
        <div><p className="home-label">Let&apos;s connect</p><h2>Have something<br /><em>in mind?</em></h2><p>Whether it&apos;s creative work, technology, or healthcare, I&apos;d like to hear from you.</p></div>
        <div className="home-contact-actions">
          <a href={socialLinks.email} className="home-button home-button--red"><FaEnvelope aria-hidden="true" /> Email Jonas <FaArrowRight aria-hidden="true" /></a>
          <div><a href={socialLinks.linkedin} target="_blank" rel="noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn</a><a href={socialLinks.github} target="_blank" rel="noreferrer"><FaGithub aria-hidden="true" /> GitHub</a><Link href="/contact">Contact form</Link></div>
        </div>
      </section>
    </div>
  );
}
