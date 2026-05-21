'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BottomDock from './BottomDock';
import SiteFooter from './SiteFooter';
import SplashScreen from './SplashScreen';

export default function AppShell({ children }) {
  const pathname = usePathname();
  const [theme, setTheme] = useState('dark');
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [splashPhase, setSplashPhase] = useState('visible');

  useEffect(() => {
    const storedTheme = window.localStorage.getItem('portfolio-theme');

    if (storedTheme === 'dark' || storedTheme === 'light') {
      setTheme(storedTheme);
    }
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionPreferenceChange = () => {
      setPrefersReducedMotion(mediaQuery.matches);
    };

    handleMotionPreferenceChange();
    mediaQuery.addEventListener('change', handleMotionPreferenceChange);

    return () => mediaQuery.removeEventListener('change', handleMotionPreferenceChange);
  }, []);

  useEffect(() => {
    if (!window.location.hash) {
      return undefined;
    }

    const targetId = window.location.hash.slice(1);
    const timeout = window.setTimeout(() => {
      const element = document.getElementById(targetId);

      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 40);

    return () => window.clearTimeout(timeout);
  }, [pathname]);

  useEffect(() => {
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (!showSplash) {
      return undefined;
    }

    const visibleDuration = prefersReducedMotion ? 220 : 5000;
    const exitDuration = prefersReducedMotion ? 180 : 420;
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    const exitTimer = window.setTimeout(() => {
      setSplashPhase('exiting');
    }, visibleDuration);

    const completeTimer = window.setTimeout(() => {
      setShowSplash(false);
      setSplashPhase('hidden');
      document.body.style.overflow = previousOverflow;
    }, visibleDuration + exitDuration);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(exitTimer);
      window.clearTimeout(completeTimer);
    };
  }, [prefersReducedMotion, showSplash]);

  const isSplashing = showSplash && splashPhase === 'visible';

  return (
    <div className={`app-shell${isSplashing ? ' is-splashing' : ''}`} data-theme={theme}>
      {showSplash ? <SplashScreen phase={splashPhase} reducedMotion={prefersReducedMotion} /> : null}
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-orb orb-a"></div>
        <div className="ambient-orb orb-b"></div>
        <div className="ambient-grid"></div>
      </div>

      <div className="shell-frame">
        <header className="shell-topbar">
          <Link href="/" className="brand-home" aria-label="Go to home page">
            <span className="brand-mark">JW</span>
            <div className="brand-copy">
              <strong>Jonas Weeks</strong>
              <span>Full stack web and mobile app developer in Murrieta, California</span>
            </div>
          </Link>
          <div className="topbar-controls">
            <div className="theme-switch" aria-label="Theme toggle">
              <button
                type="button"
                className={`theme-toggle${theme === 'dark' ? ' active' : ''}`}
                onClick={() => setTheme('dark')}
                aria-pressed={theme === 'dark'}
              >
                Dark
              </button>
              <button
                type="button"
                className={`theme-toggle${theme === 'light' ? ' active' : ''}`}
                onClick={() => setTheme('light')}
                aria-pressed={theme === 'light'}
              >
                Light
              </button>
            </div>
            <div className="topbar-status">
              <span className="status-dot"></span>
              Available for select projects
            </div>
          </div>
        </header>

        <main className="route-stage">{children}</main>

        <SiteFooter />
      </div>

      <BottomDock />
    </div>
  );
}