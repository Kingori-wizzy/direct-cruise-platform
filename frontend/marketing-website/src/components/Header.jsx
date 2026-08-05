import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { brand } from '../brand/brand';
import { primaryNav } from '../brand/navigation';
import './Header.css';

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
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
    <header className={`nq-header ${scrolled ? 'nq-header--scrolled' : ''}`}>
      <div className="nq-header__inner container">
        <Link to="/" className="nq-header__brand" aria-label={`${brand.name} home`}>
          <img src={brand.assets.icon} alt="" className="nq-header__icon" width="44" height="44" />
          <span className="nq-header__wordmark">
            <span className="nq-header__name-neptune">Neptune</span>
            <span className="nq-header__name-quest">Quest</span>
          </span>
        </Link>

        <nav className="nq-header__nav" aria-label="Primary">
          {primaryNav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `nq-header__link${isActive ? ' nq-header__link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nq-header__actions">
          <Link to="/request-quote" className="btn btn--primary nq-header__cta">
            Request Quote
          </Link>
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

      <div
        id="nq-mobile-nav"
        className={`nq-header__mobile${menuOpen ? ' is-open' : ''}`}
        hidden={!menuOpen}
      >
        <nav aria-label="Mobile">
          {primaryNav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className="nq-header__mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/request-quote"
            className="btn btn--primary"
            onClick={() => setMenuOpen(false)}
          >
            Request Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
