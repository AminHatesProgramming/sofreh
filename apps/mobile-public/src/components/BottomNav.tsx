import { faPublic as fa } from '@sofreh/i18n';
import { NavLink } from 'react-router-dom';

const items = [
  { to: '/', label: fa.navigation.dashboard, icon: '⌂' },
  { to: '/food', label: fa.navigation.food, icon: '+' },
  { to: '/guide', label: fa.navigation.assistant, icon: '◌' },
  { to: '/reports', label: fa.navigation.reports, icon: '↗' },
  { to: '/workout', label: fa.navigation.workout, icon: '◇' },
  { to: '/profile', label: fa.navigation.profile, icon: '⚙' },
] as const;

export function BottomNav() {
  return <nav className="bottom-nav" aria-label={fa.brand.name}>{items.map((item) => <NavLink key={item.to} to={item.to} end={item.to === '/'}><span aria-hidden="true">{item.icon}</span><b>{item.label}</b></NavLink>)}</nav>;
}
