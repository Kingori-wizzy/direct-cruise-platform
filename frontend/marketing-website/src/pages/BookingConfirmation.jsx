import { Link, useLocation } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import { brand } from '../brand/brand';

export default function BookingConfirmation() {
  const location = useLocation();
  const { leadId, packageName, email } = location.state || {};

  return (
    <>
      <SEO
        title="Request Received"
        description="Your Neptune Quest quote request has been received. We will respond within 24–48 hours."
        path="/booking-confirmation"
      />

      <section className="section">
        <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
          <div
            style={{
              padding: '3rem 2rem',
              background: 'var(--nq-white)',
              borderRadius: 'var(--nq-radius-lg)',
              boxShadow: 'var(--nq-shadow-lg)',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: '4rem',
                height: '4rem',
                margin: '0 auto 1.5rem',
                borderRadius: '50%',
                background: 'rgba(180, 133, 60, 0.15)',
                color: 'var(--nq-gold)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
              }}
            >
              ✓
            </div>

            <p className="section__eyebrow">Confirmation</p>
            <h1>Request Received</h1>
            <p>
              Thank you for choosing {brand.name}. Your quote request has been submitted successfully.
            </p>

            {leadId && (
              <p style={{ fontSize: '0.875rem', color: 'var(--nq-muted)' }}>
                Reference: #{leadId}
              </p>
            )}

            {packageName && (
              <p style={{ marginTop: '0.5rem' }}>
                <strong>Enquiry:</strong> {packageName}
              </p>
            )}

            {email && (
              <p style={{ fontSize: '0.875rem', color: 'var(--nq-muted)' }}>
                Confirmation details will be sent to {email}
              </p>
            )}

            <div
              style={{
                marginTop: '2rem',
                padding: '1.5rem',
                background: 'var(--nq-off-white)',
                borderRadius: 'var(--nq-radius-md)',
                textAlign: 'left',
              }}
            >
              <h2 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>What happens next</h2>
              <ol style={{ paddingLeft: '1.25rem', color: 'var(--nq-muted)', lineHeight: 1.8 }}>
                <li>Our travel advisors review your request within 24–48 hours</li>
                <li>You receive a personalised quote with availability and pricing</li>
                <li>We may call you on {brand.phone} to confirm details</li>
                <li>Once approved, we guide you through booking and arrival coordination</li>
              </ol>
            </div>

            <p style={{ fontSize: '0.875rem', color: 'var(--nq-muted)', marginTop: '1.5rem' }}>
              Questions? Email{' '}
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
              {' '}or call{' '}
              <a href={brand.phoneHref}>{brand.phone}</a>
            </p>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '2rem' }}>
              <Link to="/" className="btn btn--primary">Return Home</Link>
              <Link to="/cruises" className="btn btn--ghost">Browse Cruises</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
