import { Link } from 'react-router-dom';
import './ProductCard.css';

export default function ProductCard({
  to,
  image,
  title,
  subtitle,
  meta,
  price,
  currency = 'EUR',
  badge,
  cta = 'View details',
}) {
  return (
    <article className="nq-product-card">
      <Link to={to} className="nq-product-card__media">
        <img src={image} alt="" loading="lazy" />
        {badge ? <span className="nq-product-card__badge">{badge}</span> : null}
      </Link>
      <div className="nq-product-card__body">
        {subtitle ? <p className="nq-product-card__subtitle">{subtitle}</p> : null}
        <h3>
          <Link to={to}>{title}</Link>
        </h3>
        {meta ? <p className="nq-product-card__meta">{meta}</p> : null}
        <div className="nq-product-card__footer">
          {price != null ? (
            <p className="nq-product-card__price">
              <span>From</span> {Number(price).toLocaleString()} {currency}
            </p>
          ) : (
            <span />
          )}
          <Link to={to} className="nq-product-card__cta">
            {cta}
          </Link>
        </div>
      </div>
    </article>
  );
}
