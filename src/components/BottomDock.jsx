'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaBookOpen, FaGlobe, FaHome, FaMobileAlt, FaRegEnvelope, FaUserAlt } from 'react-icons/fa';

const dockItems = [
  { href: '/', label: 'Home', icon: FaHome },
  { href: '/apps', label: 'Apps', icon: FaMobileAlt },
  { href: '/websites', label: 'Websites', icon: FaGlobe },
  { href: '/case-studies', label: 'Case Studies', icon: FaBookOpen },
  { href: '/about', label: 'About', icon: FaUserAlt },
  { href: '/contact', label: 'Contact', icon: FaRegEnvelope },
];

export default function BottomDock() {
  const pathname = usePathname();

  return (
    <nav className="bottom-dock" aria-label="Primary navigation">
      <div className="dock-list">
        {dockItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.href === '/' ? pathname === '/' : pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`dock-link${isActive ? ' active' : ''}`}
            >
              <Icon />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}