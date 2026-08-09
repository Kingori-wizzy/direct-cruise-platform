import { Link } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import QuoteForm from '../../components/forms/QuoteForm';
import TravelBridge from '../../components/travel/TravelBridge';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import { transferOptions } from '../../data/transfers';

const transferCabins = [
  { value: 'private-sedan', label: 'Private Sedan' },
  { value: 'shared-shuttle', label: 'Shared Shuttle (student-friendly)' },
  { value: 'executive-suv', label: 'Executive SUV' },
  { value: 'unsure', label: 'Not sure — advise me' },
];

export default function StudentTransfers() {
  const studentTransfers = transferOptions.filter(
    (t) => t.id === 'private-sedan' || t.id === 'shared-shuttle' || t.id === 'executive-suv',
  );

  return (
    <>
      <SEO
        title="Student Airport Transfers"
        description="Secure airport transfers for admitted students — verified drivers, fixed pricing and university drop-off. Neptune Quest Scam-Shield protocol."
        path="/student/transfers"
      />

      <PageHero
        eyebrow="Path B · Student Logistics"
        title="Airport Transfers"
        subtitle="Secure routing on arrival so admitted students are never left stranded — verified drivers and transparent fixed pricing."
        image="https://images.unsplash.com/photo-1549317661-b5a3d1ef7ab1?w=1920&h=900&fit=crop"
        compact
        videoKey="transfer"
        align="center"
      />

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <div className="nq-glass-panel">
              <p className="section__eyebrow">Scam-Shield ready</p>
              <h2>Transfers you can trust</h2>
              <p className="section__lead" style={{ marginBottom: 0 }}>
                First arrivals in a new country are vulnerable to unlicensed drivers and inflated fares. Our student
                transfer options follow the Neptune Quest Scam-Shield landing protocol — background-checked drivers,
                fixed quotes and optional escrow-protected coordination.{' '}
                <Link to="/arrival">Learn about arrival logistics</Link>.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--immersive">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Options</p>
            <h2 className="section__title">Student transfer tiers</h2>
          </Reveal>
          <Stagger className="grid-3" style={{ marginTop: '2rem' }}>
            {studentTransfers.map((option) => (
              <RevealItem key={option.id}>
                <ProductCard
                  to="/arrival"
                  image={option.image}
                  title={option.name}
                  subtitle={option.capacity}
                  meta={option.description}
                  price={option.priceFrom}
                  currency={option.currency}
                  badge={option.verified ? 'Verified' : undefined}
                  cta="View protocol"
                />
              </RevealItem>
            ))}
          </Stagger>
          <Reveal>
            <ul style={{ marginTop: '2rem', maxWidth: '36rem' }}>
              {studentTransfers[0]?.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section home-band">
        <div className="container">
          <div className="nq-detail-shell">
            <Reveal>
              <div className="nq-glass-panel">
                <p className="section__eyebrow">Drop-off</p>
                <h2>University &amp; housing delivery</h2>
                <p>
                  Transfers can be coordinated to your university campus, student residence or temporary accommodation.
                  Provide your exact address and arrival flight number when requesting a quote.
                </p>
                <p style={{ fontSize: '0.875rem', color: 'var(--nq-muted)' }}>
                  <Link to="/student">Back to Student Hub</Link>
                </p>
              </div>
            </Reveal>
            <aside className="nq-detail-shell__aside">
              <Reveal>
                <div className="nq-glass-panel">
                  <h2>Request a transfer quote</h2>
                  <QuoteForm
                    productType="student-transfers"
                    packageName="Student Airport Transfer"
                    packagePrice="From 45 EUR indicative"
                    cabinOptions={transferCabins}
                    submitLabel="Request transfer quote"
                  />
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <TravelBridge
        title="Transfers connect to Flights, Cruises & Arrival"
        lead="Book or quote your flight first, then attach verified transfers — or upgrade to full Scam-Shield arrival logistics."
      />
    </>
  );
}
