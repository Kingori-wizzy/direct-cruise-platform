import { useParams } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import QuoteForm from '../components/forms/QuoteForm';
import { Reveal, Stagger, RevealItem } from '../components/motion/Reveal';
import MagneticButton from '../components/ui/MagneticButton';
import { getFlightById } from '../data/flights';

export default function FlightDetails() {
  const { id } = useParams();
  const flight = getFlightById(id);

  if (!flight) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Flight not found</h1>
          <p>The flight you are looking for may have been updated. Browse current options or request a quote.</p>
          <MagneticButton to="/flights" variant="primary">Back to flights</MagneticButton>
        </div>
      </section>
    );
  }

  const routeLabel = `${flight.originCity} (${flight.origin}) to ${flight.destinationCity} (${flight.destination})`;

  return (
    <>
      <SEO
        title={`${flight.airline} ${flight.flightNumber}`}
        description={`${routeLabel} — ${flight.duration}. Request a quote for Economy, Premium or Business class with Neptune Quest.`}
        path={`/flights/${flight.id}`}
      />

      <PageHero
        eyebrow={flight.airline}
        title={`${flight.originCity} → ${flight.destinationCity}`}
        subtitle={`${flight.flightNumber} · ${flight.duration} · ${flight.stops === 0 ? 'Direct' : `${flight.stops} stop`}`}
        image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=900&fit=crop"
        videoKey="aviation"
        compact
      />

      <section className="section home-band">
        <div className="container">
          <div className="nq-detail-shell">
            <div>
              <Reveal>
                <div className="nq-glass-panel" style={{ marginBottom: '1.5rem' }}>
                  <h2>Flight Details</h2>
                  <dl style={{ display: 'grid', gap: '0.75rem' }}>
                    <div>
                      <dt className="section__eyebrow">Route</dt>
                      <dd>{routeLabel}</dd>
                    </div>
                    <div>
                      <dt className="section__eyebrow">Schedule</dt>
                      <dd>Departs {flight.departureTime} · Arrives {flight.arrivalTime}</dd>
                    </div>
                    <div>
                      <dt className="section__eyebrow">Aircraft</dt>
                      <dd>{flight.aircraft}</dd>
                    </div>
                    <div>
                      <dt className="section__eyebrow">Baggage</dt>
                      <dd>{flight.baggage}</dd>
                    </div>
                  </dl>
                </div>
              </Reveal>

              <Reveal>
                <h3>Fare Guidance</h3>
                <p className="section__lead">Indicative per-person fares — confirmed pricing in your personalised quote.</p>
              </Reveal>

              <Stagger style={{ display: 'grid', gap: '0.85rem', marginTop: '1.25rem' }}>
                {Object.entries(flight.cabinClasses).map(([cls, price]) => (
                  <RevealItem key={cls}>
                    <div className="nq-glass-panel" style={{ padding: '1.1rem 1.25rem' }}>
                      <div className="nq-cabin-option__row">
                        <strong style={{ textTransform: 'capitalize' }}>{cls}</strong>
                        <span className="nq-cabin-option__price">
                          {price.toLocaleString()} {flight.currency}
                        </span>
                      </div>
                      <p style={{ margin: '0.4rem 0 0', fontSize: '0.875rem', color: 'var(--nq-muted)' }}>
                        Indicative per person
                      </p>
                    </div>
                  </RevealItem>
                ))}
              </Stagger>

              <Reveal>
                <p style={{ fontSize: '0.875rem', color: 'var(--nq-muted)', marginTop: '1rem' }}>
                  Fares are indicative and subject to availability. Submit a quote request for confirmed pricing.
                </p>
              </Reveal>
            </div>

            <aside className="nq-detail-shell__aside">
              <Reveal>
                <div className="nq-glass-panel">
                  <h2>Request a Quote</h2>
                  <QuoteForm
                    productType="flights"
                    packageName={`${flight.airline} ${flight.flightNumber} — ${routeLabel}`}
                    packagePrice={`From ${flight.cabinClasses.economy.toLocaleString()} ${flight.currency}`}
                    cabinOptions={[
                      { value: 'economy', label: 'Economy' },
                      { value: 'premium', label: 'Premium' },
                      { value: 'business', label: 'Business' },
                    ]}
                  />
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
