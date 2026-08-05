import { Link, useParams } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import QuoteForm from '../components/forms/QuoteForm';
import { getFlightById } from '../data/flights';

export default function FlightDetails() {
  const { id } = useParams();
  const flight = getFlightById(id);

  if (!flight) {
    return (
      <section className="section">
        <div className="container">
          <h1>Flight not found</h1>
          <p>The flight you are looking for may have been updated. Browse current options or request a quote.</p>
          <Link to="/flights" className="btn btn--primary">Back to flights</Link>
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
        compact
      />

      <section className="section">
        <div className="container grid-2">
          <div>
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

            <h3 style={{ marginTop: '2rem' }}>Fare Guidance</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {Object.entries(flight.cabinClasses).map(([cls, price]) => (
                <li key={cls} style={{ padding: '0.75rem 0', borderBottom: '1px solid var(--nq-border)' }}>
                  <strong style={{ textTransform: 'capitalize' }}>{cls}</strong>
                  {' — '}
                  {price.toLocaleString()} {flight.currency} per person (indicative)
                </li>
              ))}
            </ul>
            <p style={{ fontSize: '0.875rem', color: 'var(--nq-muted)', marginTop: '1rem' }}>
              Fares are indicative and subject to availability. Submit a quote request for confirmed pricing.
            </p>
          </div>

          <div>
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
        </div>
      </section>
    </>
  );
}
