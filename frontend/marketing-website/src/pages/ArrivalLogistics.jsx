import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ProductCard from '../components/ui/ProductCard';
import QuoteForm from '../components/forms/QuoteForm';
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
        subtitle="End-to-end landing coordination: flight touchdown → verified transfer → safe delivery to your accommodation."
        image="https://images.unsplash.com/photo-1569154941061-e2311f0c4d0d?w=1920&h=900&fit=crop"
      />

      <section className="section">
        <div className="container">
          <p className="section__eyebrow">The problem</p>
          <h2>Why arrival protection matters</h2>
          <div className="grid-2">
            <p>
              International travellers — especially students and first-time visitors — face real risks at arrival:
              unlicensed taxi touts, inflated fares, miscommunication and payment disputes. Neptune Quest built
              the Scam-Shield protocol to address these gaps with transparent, verifiable coordination.
            </p>
            <p>
              Whether you are joining a Mediterranean cruise, landing for a business scout trip or arriving as an
              admitted student, our arrival logistics layer ensures you are met by a company-coordinated, verified
              driver with pricing agreed before you travel.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <p className="section__eyebrow">Scam-Shield</p>
          <h2 className="section__title">The landing protocol</h2>
          <p className="section__lead">
            Four coordinated steps from booking to safe handover — applicable to cruise passengers, students and
            business travellers alike.
          </p>
          <div className="grid-2" style={{ marginTop: '2rem' }}>
            {scamShieldSteps.map((step, index) => (
              <article
                key={step.title}
                style={{
                  padding: '1.5rem',
                  background: 'rgba(255,255,255,0.06)',
                  borderRadius: 'var(--nq-radius-md)',
                  border: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <p className="section__eyebrow">Step {index + 1}</p>
                <h3>{step.title}</h3>
                <p style={{ margin: 0 }}>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section__eyebrow">Escrow &amp; QR</p>
          <h2>Escrow hold &amp; QR verification</h2>
          <div className="grid-2">
            <div>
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
            <div
              style={{
                padding: '1.5rem',
                background: 'var(--nq-off-white)',
                borderRadius: 'var(--nq-radius-md)',
                borderLeft: '4px solid var(--nq-gold)',
              }}
            >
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
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <p className="section__eyebrow">Transfer options</p>
          <h2 className="section__title">Verified transfer tiers</h2>
          <div className="grid-3" style={{ marginTop: '2rem' }}>
            {transferOptions.map((option) => (
              <ProductCard
                key={option.id}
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
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div>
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
                <Link to="/business">Path C — Business scouts</Link> requiring verified corporate transfers
              </li>
            </ul>
          </div>
          <div>
            <h2>Request arrival logistics quote</h2>
            <QuoteForm
              productType="arrival-logistics"
              packageName="Scam-Shield Arrival Logistics"
              packagePrice="Quote within 24–48 hours"
              cabinOptions={arrivalCabins}
              submitLabel="Request arrival quote"
            />
          </div>
        </div>
      </section>
    </>
  );
}
