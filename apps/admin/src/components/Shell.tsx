import { useMemo, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { navigation } from '../nav/navigation';
import './Shell.css';

const DEFAULT_OPEN = new Set(['Overview', 'Administration']);

export function Shell() {
  const { user, logout, hasPermission } = useAuth();
  const location = useLocation();
  const [open, setOpen] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      navigation.map((g) => [g.section, DEFAULT_OPEN.has(g.section)]),
    ),
  );
  const [mobileNav, setMobileNav] = useState(false);
  const [q, setQ] = useState('');
  const [collapsed, setCollapsed] = useState(false);

  const can = (perm: string) =>
    !!user &&
    (user.isSuperAdmin ||
      user.permissions.includes('system.superadmin') ||
      hasPermission(perm));

  const filtered = useMemo(() => {
    return navigation
      .map((group) => ({
        ...group,
        items: group.items.filter((i) => {
          if (!can(i.perm)) return false;
          if (!q.trim()) return true;
          return (
            i.label.toLowerCase().includes(q.toLowerCase()) ||
            group.section.toLowerCase().includes(q.toLowerCase())
          );
        }),
      }))
      .filter((g) => g.items.length);
  }, [hasPermission, q, user]);

  // Auto-open section that contains the active route
  const activeSection = useMemo(() => {
    for (const g of navigation) {
      if (
        g.items.some(
          (i) =>
            location.pathname === i.to ||
            (i.to !== '/' && location.pathname.startsWith(i.to)),
        )
      ) {
        return g.section;
      }
    }
    return null;
  }, [location.pathname]);

  const crumb =
    navigation
      .flatMap((g) => g.items.map((i) => ({ ...i, section: g.section })))
      .find(
        (i) =>
          location.pathname === i.to ||
          (i.to !== '/' && location.pathname.startsWith(i.to)),
      ) || null;

  return (
    <div
      className={[
        'shell',
        mobileNav ? 'shell--nav-open' : '',
        collapsed ? 'shell--collapsed' : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <aside className="shell__sidebar">
        <div className="shell__brand">
          <div className="shell__mark" aria-hidden />
          <div className="shell__brand-text">
            <p className="shell__eyebrow">Neptune Quest</p>
            <h1>Administration</h1>
          </div>
          <button
            type="button"
            className="shell__icon-btn shell__collapse"
            onClick={() => setCollapsed((v) => !v)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand' : 'Collapse'}
          >
            {collapsed ? '»' : '«'}
          </button>
          <button
            type="button"
            className="shell__icon-btn shell__mobile-toggle"
            onClick={() => setMobileNav((v) => !v)}
            aria-label="Toggle navigation"
          >
            ☰
          </button>
        </div>

        <div className="shell__search-wrap">
          <input
            className="shell__search"
            placeholder="Find a module…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Filter navigation"
          />
        </div>

        <nav className="shell__nav" aria-label="Primary">
          {filtered.map((group) => {
            const isOpen =
              !!q.trim() ||
              open[group.section] ||
              activeSection === group.section;
            return (
              <div
                key={group.section}
                className={`shell__group ${isOpen ? 'is-open' : ''} ${
                  activeSection === group.section ? 'is-active-section' : ''
                }`}
              >
                <button
                  type="button"
                  className="shell__group-title"
                  onClick={() =>
                    setOpen((s) => ({
                      ...s,
                      [group.section]: !s[group.section],
                    }))
                  }
                >
                  <span>{group.section}</span>
                  <span className="shell__chevron" aria-hidden>
                    {isOpen ? '▾' : '▸'}
                  </span>
                </button>
                {isOpen ? (
                  <div className="shell__links">
                    {group.items.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === '/'}
                        className={({ isActive }) =>
                          isActive ? 'shell__link is-active' : 'shell__link'
                        }
                        onClick={() => setMobileNav(false)}
                        title={item.label}
                      >
                        <span className="shell__link-dot" aria-hidden />
                        <span className="shell__link-label">{item.label}</span>
                      </NavLink>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>

        <div className="shell__footer">
          <div className="shell__user">
            <div className="shell__avatar" aria-hidden>
              {(user?.fullName || '?')
                .split(' ')
                .map((p) => p[0])
                .slice(0, 2)
                .join('')
                .toUpperCase()}
            </div>
            <div className="shell__user-meta">
              <p className="shell__user-name">{user?.fullName}</p>
              <p className="shell__muted">{user?.roles?.[0] || 'Staff'}</p>
            </div>
          </div>
          <button type="button" className="shell__signout" onClick={() => void logout()}>
            Sign out
          </button>
        </div>
      </aside>

      <div className="shell__workspace">
        <header className="shell__topbar">
          <div className="shell__topbar-left">
            <p className="shell__crumb">
              {crumb ? (
                <>
                  <span>{crumb.section}</span>
                  <span className="shell__crumb-sep">/</span>
                  <span className="shell__crumb-current">{crumb.label}</span>
                </>
              ) : (
                <span className="shell__crumb-current">Workspace</span>
              )}
            </p>
          </div>
          <div className="shell__topbar-right">
            <span className="shell__env">Local DXP</span>
            <span className="shell__topbar-email">{user?.email}</span>
          </div>
        </header>
        <main className="shell__main">
          <div className="shell__content">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
