import { Link } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import QuoteForm from '../../components/forms/QuoteForm';
import TravelBridge from '../../components/travel/TravelBridge';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import { studentDestinations } from '../../data/student';

const flightCabins = [
  { value: 'economy', label: 'Economy' },
  { value: 'premium', label: 'Premium Economy' },
  { value: 'business', label: 'Business' },
];

export default function StudentFlights() {
  return (
    <>
      <SEO
        title="Student Flights"
        description="Student-rate flight coordination from Kenya to European study destinations — Milan, Rome, Barcelona, Athens and more. Quote within 24–48 hours."
        path="/student/flights"
      />

      <PageHero
        eyebrow="Path B · Student Logistics"
        title="Student-Rate Flights"
        subtitle="Coordinated flight options for admitted students travelling from Kenya to European study destinations."
        image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=900&fit=crop"
        compact
        videoKey="aviation"
      />

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <div className="nq-glass-panel">
              <p className="section__eyebrow">Eligibility</p>
              <p style={{ margin: 0, color: 'var(--nq-muted)' }}>
                For students who are <strong>already admitted</strong> to a programme abroad. Neptune Quest does not verify
                admission documents — you confirm eligibility when submitting your quote request.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--immersive">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Destinations</p>
            <h2 className="section__title">Popular study arrival airports</h2>
            <p className="section__lead">
              Indicative European gateways we coordinate for Kenyan students. Your advisor will confirm routing and
              fare options for your specific university city.
            </p>
          </Reveal>
          <Stagger className="grid-3" style={{ marginTop: '2rem' }}>
            {studentDestinations.map((dest) => (
              <RevealItem key={dest.code}>
                <article className="nq-step-card">
                  <p className="section__eyebrow">{dest.country}</p>
                  <h3>{dest.city}</h3>
                  <p style={{ margin: 0, color: 'var(--nq-text-on-dark-muted)' }}>
                    Airport code: <strong>{dest.code}</strong>
                  </p>
                </article>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section home-band">
        <div className="container">
          <div className="nq-detail-shell">
            <Reveal>
              <div className="nq-glass-panel">
                <p className="section__eyebrow">Included guidance</p>
                <h2>What your flight quote covers</h2>
                <ul>
                  <li>Student fare guidance and flexible date windows</li>
                  <li>Baggage allowance advisory for long-haul study travel</li>
                  <li>Connecting flight coordination where needed</li>
                  <li>Integration with insurance and arrival transfer planning</li>
                </ul>
                <p style={{ fontSize: '0.875rem', color: 'var(--nq-muted)' }}>
                  Pricing is indicative until confirmed by our advisors.{' '}
                  <Link to="/student">Back to Student Hub</Link>
                </p>
              </div>
            </Reveal>
            <aside className="nq-detail-shell__aside">
              <Reveal>
                <div className="nq-glass-panel">
                  <h2>Request a flight quote</h2>
                  <QuoteForm
                    productType="student-flights"
                    packageName="Student-Rate Flights"
                    packagePrice="Quote within 24–48 hours"
                    cabinOptions={flightCabins}
                    submitLabel="Request flight quote"
                  />
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <TravelBridge
        title="Student flights stay linked to Cruises & Tourism"
        lead="Family visitors can add Mediterranean cruises or Kenya holiday packages around your study calendar — open them from here."
      />
    </>
  );
}
