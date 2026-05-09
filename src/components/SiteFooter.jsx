import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-row">
        <div className="footer-copy">
          <p className="footer-heading">Mobile app development for products that need to ship cleanly.</p>
          <p>
            Focused on calm interfaces, strong systems, and release-ready execution across iOS and
            Android.
          </p>
          <div className="store-presence" aria-label="Published platforms">
            <span className="store-presence-label">Shipped to</span>
            <div className="store-badge-row">
              <img src="/apple-app-store-logo.png" alt="Apple App Store" className="store-badge" />
              <img src="/google-play-store-logo.png" alt="Google Play" className="store-badge" />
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