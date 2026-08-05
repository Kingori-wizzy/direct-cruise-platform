import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import { brand } from '../brand/brand';

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you are looking for could not be found. Return to Neptune Quest to explore Mediterranean cruises and travel."
        path="/404"
      />

      <section className="section">
        <div className="container" style={{ maxWidth: '560px', textAlign: 'center' }}>
          <p className="section__eyebrow">404</p>
          <h1>Page Not Found</h1>
          <p>
            The page you requested does not exist or may have been moved. Let us guide you back to calmer waters.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <Link to="/" className="btn btn--primary">Home</Link>
            <Link to="/cruises" className="btn btn--secondary">Cruises</Link>
            <Link to="/contact" className="btn btn--ghost">Contact</Link>
          </div>
          <p style={{ marginTop: '2rem', fontSize: '0.875rem', color: 'var(--nq-muted)' }}>
            Need help? Call <a href={brand.phoneHref}>{brand.phone}</a>
          </p>
        </div>
      </section>
    </>
  );
}
