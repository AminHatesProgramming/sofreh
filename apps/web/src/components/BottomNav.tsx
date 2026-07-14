import { NavLink } from 'react-router-dom';

const links = [
  { to: '/', icon: '⌂', label: 'خانه' },
  { to: '/log', icon: '＋', label: 'ثبت غذا' },
  { to: '/assistant', icon: '✦', label: 'دستیار' },
  { to: '/reports', icon: '↗', label: 'گزارش' },
  { to: '/profile', icon: '◉', label: 'پروفایل' },
];

export function BottomNav() {
  return <nav className="bottom-nav" aria-label="ناوبری اصلی">{links.map((link) => <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><span className="nav-icon" aria-hidden="true">{link.icon}</span><span>{link.label}</span></NavLink>)}</nav>;
}
