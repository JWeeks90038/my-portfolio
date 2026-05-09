import { NavLink } from 'react-router-dom';
import { FaBookOpen, FaGlobe, FaHome, FaMobileAlt, FaRegEnvelope, FaUserAlt } from 'react-icons/fa';

const dockItems = [
  { to: '/', label: 'Home', icon: FaHome },
  { to: '/apps', label: 'Apps', icon: FaMobileAlt },
  { to: '/websites', label: 'Websites', icon: FaGlobe },
  { to: '/case-studies', label: 'Case Studies', icon: FaBookOpen },
  { to: '/about', label: 'About', icon: FaUserAlt },
  { to: '/contact', label: 'Contact', icon: FaRegEnvelope },
];

export default function BottomDock() {
  return (
    <nav className="bottom-dock" aria-label="Primary navigation">
      <div className="dock-list">
        {dockItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `dock-link${isActive ? ' active' : ''}`}
            >
              <Icon />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}