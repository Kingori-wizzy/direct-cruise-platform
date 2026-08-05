import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { brand } from '../brand/brand';
import { primaryNav } from '../brand/navigation';
import MagneticButton from './ui/MagneticButton';
import './Header.css';
import './travel/TravelBridge.css';

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const reduce = useReducedMotion();
  const location = useLocation();
  const [prevPathname, setPrevPathname] = useState(location.pathname);

  if (location.pathname !== prevPathname) {
    setPrevPathname(location.pathname);
    setMenuOpen(false);
    setOpenDropdown(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header className={`nq-header${scrolled ? ' nq-header--scrolled' : ''}${menuOpen ? ' nq-header--open' : ''}`}>
      <div className="nq-header__shell container">
        <Link to="/" className="nq-header__brand" aria-label={`${brand.name} home`}>
          <img src={brand.assets.icon} alt="" className="nq-header__icon" width="44" height="44" />
          <span className="nq-header__wordmark">
            <span className="nq-header__name-neptune">Neptune</span>
            <span className="nq-header__name-quest">Quest</span>
          </span>
        </Link>

        <nav className="nq-header__nav" aria-label="Primary">
          {primaryNav.map((item) => {
            if (item.children?.length) {
              const childActive = item.children.some((c) => location.pathname === c.path || location.pathname.startsWith(`${c.path}/`) || (c.path !== '/tourism' && location.pathname.startsWith(c.path)));
              const isTourismActive = location.pathname === '/tourism' || location.pathname.startsWith('/tourism/');
              return (
                <div
                  key={item.path}
                  className={`nq-nav-dropdown${openDropdown === item.label ? ' is-open' : ''}`}
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <NavLink
                    to={item.path}
                    className={`nq-header__link nq-nav-dropdown__trigger${isTourismActive || childActive ? ' nq-header__link--active' : ''}`}
                    onFocus={() => setOpenDropdown(item.label)}
                  >
                    {item.label}
                    <span aria-hidden="true">▾</span>
                  </NavLink>
                  <div className="nq-nav-dropdown__panel" role="menu">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.path + child.label}
                        to={child.path}
                        role="menuitem"
                        className={({ isActive }) => `nq-nav-dropdown__link${isActive ? ' is-active' : ''}`}
                      >
                        <strong>{child.label}</strong>
                        {child.description ? <span>{child.description}</span> : null}
                      </NavLink>
                    ))}
                  </div>
                </div>
              );
            }

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `nq-header__link${isActive ? ' nq-header__link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="nq-header__actions">
          <MagneticButton to="/request-quote" className="nq-header__cta" variant="primary">
            Request Quote
          </MagneticButton>
          <button
            type="button"
            className={`nq-header__toggle${menuOpen ? ' is-open' : ''}`}
            aria-expanded={menuOpen}
            aria-controls="nq-mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="nq-mobile-nav"
            className="nq-header__mobile"
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav aria-label="Mobile">
              {primaryNav.map((item) => {
                if (item.children?.length) {
                  return (
                    <div key={item.path} className="nq-header__mobile-group">
                      <p className="nq-header__mobile-group-title">{item.label}</p>
                      {item.children.map((child) => (
                        <NavLink
                          key={child.path + child.label}
                          to={child.path}
                          className="nq-header__mobile-sublink"
                          onClick={() => setMenuOpen(false)}
                        >
                          {child.label}
                        </NavLink>
                      ))}
                    </div>
                  );
                }
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className="nq-header__mobile-link"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </NavLink>
                );
              })}
              <Link
                to="/request-quote"
                className="btn btn--primary"
                onClick={() => setMenuOpen(false)}
              >
                Request Quote
              </Link>
              <a
                href={brand.whatsappHref}
                className="btn btn--ghost"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
              >
                WhatsApp
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

export default Header;
