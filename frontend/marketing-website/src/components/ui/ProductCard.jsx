import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { hoverLift } from '../../motion/variants';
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
  cta = 'Explore',
}) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      className="nq-product-card"
      initial="rest"
      whileHover={reduce ? undefined : 'hover'}
      variants={hoverLift}
    >
      <Link to={to} className="nq-product-card__link">
        <div className="nq-product-card__media">
          <img src={image} alt="" loading="lazy" />
          <div className="nq-product-card__shade" aria-hidden="true" />
          {badge ? <span className="nq-product-card__badge">{badge}</span> : null}
          {price != null ? (
            <span className="nq-product-card__price-pill">
              From {Number(price).toLocaleString()} {currency}
            </span>
          ) : null}
        </div>
        <div className="nq-product-card__body">
          {subtitle ? <p className="nq-product-card__subtitle">{subtitle}</p> : null}
          <h3>{title}</h3>
          {meta ? <p className="nq-product-card__meta">{meta}</p> : null}
          <span className="nq-product-card__cta">
            {cta}
            <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
