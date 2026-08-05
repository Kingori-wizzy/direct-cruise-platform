import { Link } from 'react-router-dom';
import { brand } from '../brand/brand';
import { footerNav } from '../brand/navigation';
import { Reveal } from './motion/Reveal';
import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="nq-footer">
      <div className="nq-footer__glow" aria-hidden="true" />
      <div className="container">
        <Reveal className="nq-footer__grid">
          <div className="nq-footer__brand">
            <Link to="/" className="nq-footer__logo">
              <img src={brand.assets.icon} alt="" width="56" height="56" />
              <span>
                <strong>Neptune</strong>
                <em>Quest</em>
              </span>
            </Link>
            <p className="nq-footer__tagline">{brand.tagline}</p>
            <p className="nq-footer__promise">{brand.valueProposition}</p>
            <ul className="nq-footer__features">
              {brand.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              {footerNav.explore.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Company</h4>
            <ul>
              {footerNav.company.map((item) => (
                <li key={`${item.label}-${item.path}`}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul className="nq-footer__contact">
              <li>
                <span>Email</span>
                <a href={`mailto:${brand.email}`}>{brand.email}</a>
              </li>
              <li>
                <span>Phone</span>
                <a href={brand.phoneHref}>{brand.phone}</a>
              </li>
              <li>
                <span>WhatsApp</span>
                <a href={brand.whatsappHref} target="_blank" rel="noopener noreferrer">
                  {brand.whatsapp}
                </a>
              </li>
              <li>
                <span>Web</span>
                <a href={brand.website} target="_blank" rel="noreferrer">
                  {brand.websiteDisplay}
                </a>
              </li>
              <li>
                <span>Studio</span>
                <span>{brand.location}</span>
              </li>
            </ul>
          </div>
        </Reveal>

        <div className="nq-footer__bottom">
          <p>© {year} {brand.name}. All rights reserved.</p>
          <div className="nq-footer__legal">
            {footerNav.legal.map((item) => (
              <Link key={item.path} to={item.path}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
