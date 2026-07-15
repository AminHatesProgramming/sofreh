import { fa } from "@sofreh/i18n";
import { NavLink } from 'react-router-dom';
const links = [
    { to: '/', icon: '⌂', label: fa.personalGenerated.bottomnav_3 },
    { to: '/log', icon: '＋', label: fa.personalGenerated.bottomnav_4 },
    { to: '/assistant', icon: '✦', label: fa.personalGenerated.bottomnav_5 },
    { to: '/reports', icon: '↗', label: fa.personalGenerated.bottomnav_6 },
    { to: '/profile', icon: '◉', label: fa.personalGenerated.bottomnav_7 },
];
export function BottomNav() {
    return <nav className="bottom-nav" aria-label={fa.personalGenerated.bottomnav_8}>{links.map((link) => <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}><span className="nav-icon" aria-hidden="true">{link.icon}</span><span>{link.label}</span></NavLink>)}</nav>;
}
