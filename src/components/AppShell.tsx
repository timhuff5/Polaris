import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { AmyMark } from './ui';

const NAV = [
  { to: '/', label: 'Command', end: true },
  { to: '/shipments/PLR-48213', label: 'Shipments' },
  { to: '/network', label: 'Network' },
  { to: '/agents', label: 'Agents' },
  { to: '/audit', label: 'Audit' },
];

/** Placeholder text for the Ask Amy bar, per screen. Screens without one hide the bar. */
function askPlaceholder(path: string) {
  if (path === '/') return 'Ask Amy: “Where is lot A-7713 right now?”';
  if (path.startsWith('/shipments/')) return `Ask Amy about ${path.split('/')[2]}`;
  return null;
}

export function AppShell() {
  const { pathname } = useLocation();
  const ask = askPlaceholder(pathname);
  return (
    <div className="shell">
      <header className="topbar">
        <Link to="/" className="brand" aria-label="Polaris home">
          <span className="brand-mark" aria-hidden="true">+</span>POLARIS
        </Link>
        <nav className="mainnav" aria-label="Main">
          {NAV.map((n) => (
            <NavLink
              key={n.label}
              to={n.to}
              end={n.end}
              className={({ isActive }) =>
                isActive || (n.label === 'Command' && pathname.startsWith('/decisions')) ? 'active' : undefined
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        {ask && (
          <label className="ask-amy">
            <AmyMark size={20} fontSize={13} variant="inverse" />
            <span className="sr-only">Ask Amy</span>
            <input type="search" placeholder={ask} />
            <kbd>⌘K</kbd>
          </label>
        )}
        <div className={`user-chip${ask ? '' : ' user-chip--push'}`}>
          <span className="avatar" aria-hidden="true">MQ</span>Michelle Q.
        </div>
      </header>
      <main className="page">
        <Outlet />
      </main>
    </div>
  );
}
