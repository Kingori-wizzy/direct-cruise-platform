import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import { brand } from '../brand/brand';
import { whyChoose } from '../data/content';

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Neptune Quest — luxury Mediterranean cruise specialists based in Nairobi, Kenya. Sail Beyond Horizons with Africa-to-Europe expertise."
        path="/about"
      />

      <PageHero
        eyebrow="About"
        title="About Neptune Quest"
        subtitle="Luxury Mediterranean cruising for travellers departing from Africa — coordinated, considered, and trust-first."
        image="https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=1920&h=900&fit=crop"
      />

      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <p className="section__eyebrow">Our Story</p>
              <h2>Sail Beyond Horizons</h2>
              <p>
                {brand.name} is a Nairobi-based travel agency specialising in luxury Mediterranean cruises for travellers
                across Africa. We design quote-led journeys that connect Nairobi departures with Europe&apos;s finest
                embarkation ports — Genoa, Barcelona, Athens, Venice and beyond.
              </p>
              <p>
                Our identity is maritime luxury: deep navy precision, gold-accented service, and itineraries that
                respect both the grandeur of the Mediterranean and the practical realities of cross-continental travel.
              </p>
            </div>
            <div>
              <p className="section__eyebrow">Leadership</p>
              <h2>Directors</h2>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {brand.directors.map((director) => (
                  <div key={director.name} style={{ padding: '1.25rem', background: 'var(--nq-white)', borderRadius: 'var(--nq-radius-md)', boxShadow: 'var(--nq-shadow-card)' }}>
                    <h3 style={{ marginBottom: '0.25rem' }}>{director.name}</h3>
                    <p style={{ margin: 0, color: 'var(--nq-muted)' }}>{director.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <p className="section__eyebrow">Mission</p>
          <h2 className="section__title">Our Mission</h2>
          <p className="section__lead" style={{ maxWidth: '48rem' }}>
            To make Mediterranean luxury cruising accessible and assured for African travellers — through premium cabin
            guidance, all-inclusive planning, and transparent arrival protection.
          </p>
          <ul style={{ marginTop: '1.5rem', maxWidth: '36rem' }}>
            {brand.features.map((feature) => (
              <li key={feature} style={{ marginBottom: '0.5rem' }}>{feature}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section__eyebrow">Trust</p>
          <h2>Escrow-Protected Arrival</h2>
          <div className="grid-2">
            <div>
              <p>
                International travel demands more than beautiful itineraries — it requires confidence that commitments
                made in Nairobi are honoured in Europe. Neptune Quest&apos;s escrow-protected arrival approach is
                designed to give travellers that confidence.
              </p>
              <p>
                When you package your cruise with our arrival coordination, key travel funds and service confirmations
                follow a clear custody pathway discussed during your quote consultation. This is not a gimmick; it is
                how we build trust into every cross-border journey we plan.
              </p>
            </div>
            <div style={{ padding: '1.5rem', background: 'var(--nq-off-white)', borderRadius: 'var(--nq-radius-md)', borderLeft: '4px solid var(--nq-gold)' }}>
              <h3>What this means for you</h3>
              <ul>
                <li>Transparent payment milestones explained before you commit</li>
                <li>Arrival logistics coordinated alongside cruise and flight planning</li>
                <li>Direct advisor access throughout your journey preparation</li>
                <li>Peace of mind for first-time Europe travellers from Kenya</li>
              </ul>
              <Link to="/request-quote" className="btn btn--primary" style={{ marginTop: '1rem' }}>
                Discuss Escrow Options
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <p className="section__eyebrow">Why Us</p>
          <h2 className="section__title">What Sets Us Apart</h2>
          <div className="home-why-grid" style={{ marginTop: '2rem' }}>
            {whyChoose.map((item) => (
              <div key={item.title} className="home-why-item">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2>Begin Your Voyage</h2>
          <p className="section__lead">
            Based in {brand.location}. Serving travellers across Kenya and East Africa.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
            <Link to="/request-quote" className="btn btn--primary">Request Quote</Link>
            <Link to="/contact" className="btn btn--secondary">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
