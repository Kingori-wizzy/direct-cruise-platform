import './PageHero.css';

export default function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  compact = false,
  children,
}) {
  return (
    <section
      className={`nq-page-hero${compact ? ' nq-page-hero--compact' : ''}`}
      style={{ '--hero-image': image ? `url(${image})` : 'none' }}
    >
      <div className="nq-page-hero__media" aria-hidden="true" />
      <div className="nq-page-hero__overlay" aria-hidden="true" />
      <div className="container nq-page-hero__content nq-fade-up">
        {eyebrow ? <p className="section__eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {subtitle ? <p className="nq-page-hero__subtitle">{subtitle}</p> : null}
        {children}
      </div>
    </section>
  );
}
