import { Navigate, useLocation } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import { Reveal } from '../components/motion/Reveal';
import MagneticButton from '../components/ui/MagneticButton';
import { brand } from '../brand/brand';

export default function BookingConfirmation() {
  const location = useLocation();
  const { leadId, packageName, email } = location.state || {};

  if (!leadId && !email && !packageName) {
    return <Navigate to="/request-quote" replace />;
  }

  return (
    <>
      <SEO
        title="Request Received"
        description="Your Neptune Quest quote request has been received. We will respond within 24–48 hours."
        path="/booking-confirmation"
        noindex
      />

      <PageHero
        eyebrow="Confirmation"
        title="Request Received"
        subtitle={`Thank you for choosing ${brand.name}. Your quote request has been submitted successfully.`}
        compact
        videoKey="ocean"
      />

      <section className="section home-band">
        <div className="container" style={{ maxWidth: '640px' }}>
          <Reveal>
            <div className="nq-glass-panel nq-confirm-panel" style={{ textAlign: 'center' }}>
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
                className="nq-glass-panel"
                style={{
                  marginTop: '2rem',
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
                <MagneticButton to="/" variant="primary">Return Home</MagneticButton>
                <MagneticButton to="/cruises" variant="ghost">Browse Cruises</MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
