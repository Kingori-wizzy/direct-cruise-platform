import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ProductCard from '../components/ui/ProductCard';
import QuoteForm from '../components/forms/QuoteForm';
import MagneticButton from '../components/ui/MagneticButton';
import TravelBridge from '../components/travel/TravelBridge';
import { Reveal, Stagger, RevealItem } from '../components/motion/Reveal';
import { brand } from '../brand/brand';
import { scamShieldSteps, transferOptions } from '../data/transfers';

const arrivalCabins = [
  { value: 'private-sedan', label: 'Private Sedan' },
  { value: 'shared-shuttle', label: 'Shared Shuttle' },
  { value: 'executive-suv', label: 'Executive SUV' },
  { value: 'safari-link', label: 'Safari / Inland Link' },
  { value: 'full-protocol', label: 'Full Scam-Shield protocol' },
];

export default function ArrivalLogistics() {
  return (
    <>
      <SEO
        title="Arrival Logistics"
        description="Neptune Quest Scam-Shield landing protocol — escrow-protected arrival, verified drivers and QR verification architecture for safe travel handover."
        path="/arrival"
      />

      <PageHero
        eyebrow="Scam-Shield Protocol"
        title="Arrival Logistics"
        subtitle="End-to-end landing coordination: flight touchdown → verified transfer → safe delivery to your accommodation — connected to Flights, Cruises, Student and Business paths."
        image="https://images.unsplash.com/photo-1569154941061-e2311f0c4d0d?w=1920&h=900&fit=crop"
        videoKey="terminal"
        align="center"
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton to="/request-quote" variant="primary">Request arrival quote</MagneticButton>
          <MagneticButton to="/flights" variant="ghost">Flights</MagneticButton>
          <MagneticButton to="/cruises" variant="ghost">Cruises</MagneticButton>
        </div>
      </PageHero>

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">The problem</p>
            <h2>Why arrival protection matters</h2>
          </Reveal>
          <div className="grid-2">
            <Reveal>
              <div className="nq-glass-panel">
                <p>
                  International travellers — especially students and first-time visitors — face real risks at arrival:
                  unlicensed taxi touts, inflated fares, miscommunication and payment disputes. Neptune Quest built
                  the Scam-Shield protocol to address these gaps with transparent, verifiable coordination.
                </p>
                <p>
                  The first hour after landing sets the tone for an entire trip. Without a named driver, agreed fare
                  and clear meeting point, travellers waste time negotiating in crowded arrivals halls — or worse,
                  accept unsafe transport.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="nq-glass-panel">
                <p>
                  Whether you are joining a Mediterranean cruise, landing for a business scout trip, arriving as an
                  admitted student, or continuing from a Kenya tourism itinerary into Europe, our arrival logistics
                  layer ensures you are met by a company-coordinated, verified driver with pricing agreed before you travel.
                </p>
                <p>
                  Arrival sits under the same Open Entry umbrella as Flights and Cruises: book or quote air and sea,
                  then attach Scam-Shield for the last mile.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="nq-glass-panel">
            <p className="section__eyebrow">Who it serves</p>
            <h2 className="section__title">One protocol, four journeys</h2>
            <div className="grid-2" style={{ marginTop: '1rem' }}>
              <div>
                <h3>Cruise passengers</h3>
                <p>Airport-to-port or hotel-to-embarkation transfers with luggage-aware vehicles and timed handovers.</p>
              </div>
              <div>
                <h3>Admitted students</h3>
                <p>First landing support into halls of residence or private housing — Path B’s safety layer.</p>
              </div>
              <div>
                <h3>Business scouts</h3>
                <p>Corporate transfers between airport, meetings and hotels with verification-ready drivers.</p>
              </div>
              <div>
                <h3>Tourism travellers</h3>
                <p>Nairobi or coastal arrivals before safari and lodge sequences — or European landings after Kenya.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--immersive">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Scam-Shield</p>
            <h2 className="section__title">The landing protocol</h2>
            <p className="section__lead">
              Four coordinated steps from booking to safe handover — applicable to cruise passengers, students and
              business travellers alike.
            </p>
          </Reveal>
          <Stagger className="grid-2" style={{ marginTop: '2rem' }}>
            {scamShieldSteps.map((step, index) => (
              <RevealItem key={step.title}>
                <article className="nq-step-card">
                  <span className="nq-step-card__num">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p style={{ margin: 0 }}>{step.text}</p>
                </article>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Escrow &amp; QR</p>
            <h2>Escrow hold &amp; QR verification</h2>
          </Reveal>
          <div className="grid-2">
            <Reveal>
              <div className="nq-glass-panel">
                <h3>Escrow-protected custody</h3>
                <p>
                  For eligible arrival packages, key service commitments can follow an escrow-protected custody model.
                  Funds or service confirmations are held until agreed milestones are met — discussed transparently
                  during your quote consultation with a {brand.name} advisor.
                </p>
                <p>
                  This is not instant booking; it is a trust architecture designed for cross-border travel where
                  promises made in Nairobi must be honoured in Europe.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="nq-glass-panel" style={{ borderLeft: '4px solid var(--nq-gold)' }}>
                <h3>QR verification on arrival</h3>
                <p>
                  Our architecture supports QR-based confirmation at handover. The assigned driver presents a
                  verifiable code; upon successful delivery to your accommodation or port, service release follows
                  the agreed protocol.
                </p>
                <ul>
                  <li>Reduces payment disputes and confusion at the kerb</li>
                  <li>Links driver assignment to your booking reference</li>
                  <li>Provides an auditable handover trail for peace of mind</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--immersive">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Transfer options</p>
            <h2 className="section__title">Verified transfer tiers</h2>
          </Reveal>
          <Stagger className="grid-3" style={{ marginTop: '2rem' }}>
            {transferOptions.map((option) => (
              <RevealItem key={option.id}>
                <ProductCard
                  to="/request-quote"
                  image={option.image}
                  title={option.name}
                  subtitle={option.capacity}
                  meta={option.description}
                  price={option.priceFrom}
                  currency={option.currency}
                  badge={option.verified ? 'Verified' : undefined}
                  cta="Request quote"
                />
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
                <p className="section__eyebrow">Related paths</p>
                <h2>Who uses arrival logistics?</h2>
                <ul>
                  <li>
                    <Link to="/student">Path B — Student logistics</Link> for admitted international students
                  </li>
                  <li>
                    <Link to="/cruises">Cruise passengers</Link> needing port-to-hotel coordination
                  </li>
                  <li>
                    <Link to="/flights">Flight travellers</Link> who want a verified last mile after touchdown
                  </li>
                  <li>
                    <Link to="/business">Path C — Business scouts</Link> requiring verified corporate transfers
                  </li>
                  <li>
                    <Link to="/tourism">Tourism guests</Link> connecting Kenya stays with European or coastal arrivals
                  </li>
                </ul>
              </div>
            </Reveal>
            <aside className="nq-detail-shell__aside">
              <Reveal>
                <div className="nq-glass-panel">
                  <h2>Request arrival logistics quote</h2>
                  <QuoteForm
                    productType="arrival-logistics"
                    packageName="Scam-Shield Arrival Logistics"
                    packagePrice="Quote within 24–48 hours"
                    cabinOptions={arrivalCabins}
                    submitLabel="Request arrival quote"
                  />
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <TravelBridge
        title="Arrival connects back to Flights & Cruises"
        lead="Quote your transfer, then open Flights or Cruises to complete the journey — or add a Kenya holiday package before you sail."
      />
    </>
  );
}
