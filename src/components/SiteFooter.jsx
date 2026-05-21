import Image from 'next/image';
import Link from 'next/link';
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-row">
        <div className="footer-copy">
          <p className="footer-heading">Full stack web and mobile app development for products that need to ship cleanly.</p>
          <p>
            Focused on React, Node.js, and mobile product systems for clients in Murrieta,
            Temecula, the Inland Empire, Los Angeles, San Diego, and Southern California.
          </p>
          <div className="footer-link-groups" aria-label="SEO content links">
            <div className="footer-link-group">
              <span className="store-presence-label">Services</span>
              <div className="footer-inline-links">
                <Link href="/services">All services</Link>
                <Link href="/services/full-stack-web-development">Web development</Link>
                <Link href="/services/mobile-app-development">Mobile app development</Link>
              </div>
            </div>
            <div className="footer-link-group">
              <span className="store-presence-label">Service areas</span>
              <div className="footer-inline-links">
                <Link href="/locations">All locations</Link>
                <Link href="/locations/murrieta-web-developer">Murrieta</Link>
                <Link href="/locations/temecula-web-developer">Temecula</Link>
                <Link href="/locations/inland-empire-mobile-app-developer">Inland Empire</Link>
              </div>
            </div>
          </div>
          <div className="store-presence" aria-label="Published platforms">
            <span className="store-presence-label">Shipped to</span>
            <div className="store-badge-row">
              <Image
                src="/apple-app-store-logo.png"
                alt="Apple App Store"
                className="store-badge"
                width={180}
                height={56}
              />
              <Image
                src="/google-play-store-logo.png"
                alt="Google Play"
                className="store-badge"
                width={180}
                height={56}
              />
            </div>
          </div>
        </div>

        <div className="footer-socials" aria-label="Social links">
          <a href="https://github.com/JWeeks90038" target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/jonas-weeks-447136a4" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href="https://www.instagram.com/treecastle82/" target="_blank" rel="noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="mailto:jonasweeks.dev@gmail.com" aria-label="Email">
            <FaEnvelope />
          </a>
        </div>
      </div>
      <p className="footer-meta">© {new Date().getFullYear()} Jonas Weeks. Built as a mobile-first portfolio system.</p>
    </footer>
  );
}