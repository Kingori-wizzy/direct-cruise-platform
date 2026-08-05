import { useState } from 'react';
import { useParams } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import QuoteForm from '../components/forms/QuoteForm';
import InstallmentPreview from '../components/booking/InstallmentPreview';
import { Reveal, Stagger, RevealItem } from '../components/motion/Reveal';
import MagneticButton from '../components/ui/MagneticButton';
import { getCruiseById } from '../data/cruises';

export default function CruiseDetails() {
  const { id } = useParams();
  const cruise = getCruiseById(id);
  const [selectedCabin, setSelectedCabin] = useState(null);

  if (!cruise) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Cruise not found</h1>
          <p>This sailing may no longer be available. Browse current Mediterranean cruises or request a quote.</p>
          <MagneticButton to="/cruises" variant="primary">Browse cruises</MagneticButton>
        </div>
      </section>
    );
  }

  const activeCabin = selectedCabin || cruise.cabinTypes[0];
  const priceLabel = `${activeCabin.price.toLocaleString()} ${cruise.currency} per person`;

  return (
    <>
      <SEO
        title={cruise.name}
        description={cruise.description}
        path={`/cruises/${cruise.id}`}
        image={cruise.image}
      />

      <PageHero
        eyebrow={cruise.cruiseLine}
        title={cruise.name}
        subtitle={`${cruise.durationLabel} · ${cruise.ship} · Departs ${cruise.departurePort}`}
        image={cruise.images?.[0] || cruise.image}
        videoKey="cruise"
        compact
      />

      <section className="section home-band">
        <div className="container">
          <div className="nq-detail-shell">
            <div>
              <Reveal>
                <div className="nq-glass-panel" style={{ marginBottom: '1.5rem' }}>
                  <h2>About This Sailing</h2>
                  <p>{cruise.description}</p>
                  <h3>Ports of Call</h3>
                  <ul>
                    {cruise.destinations.map((port) => (
                      <li key={port}>{port}</li>
                    ))}
                  </ul>
                  <h3>Departure Dates</h3>
                  <ul>
                    {cruise.departureDates.map((date) => (
                      <li key={date}>{new Date(date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {cruise.images?.length > 1 && (
                <Stagger className="grid-2" style={{ marginBottom: '1.5rem' }}>
                  {cruise.images.slice(1).map((img) => (
                    <RevealItem key={img}>
                      <img
                        src={img}
                        alt=""
                        loading="lazy"
                        style={{ borderRadius: 'var(--nq-radius-lg)', width: '100%', aspectRatio: '16/10', objectFit: 'cover', boxShadow: 'var(--nq-shadow-soft)' }}
                      />
                    </RevealItem>
                  ))}
                </Stagger>
              )}

              <Reveal>
                <h2>Select Your Cabin</h2>
                <p className="section__lead">Choose a category to see indicative pricing. Final availability confirmed in your quote.</p>
              </Reveal>

              <Stagger style={{ display: 'grid', gap: '0.85rem', marginTop: '1.25rem' }}>
                {cruise.cabinTypes.map((cabin) => (
                  <RevealItem key={cabin.id}>
                    <button
                      type="button"
                      className={`nq-cabin-option${activeCabin.id === cabin.id ? ' is-active' : ''}`}
                      onClick={() => setSelectedCabin(cabin)}
                      aria-pressed={activeCabin.id === cabin.id}
                    >
                      <div className="nq-cabin-option__row">
                        <strong>{cabin.name}</strong>
                        <span className="nq-cabin-option__price">
                          {cabin.price.toLocaleString()} {cruise.currency}
                        </span>
                      </div>
                      <p>{cabin.description}</p>
                    </button>
                  </RevealItem>
                ))}
              </Stagger>

              <Reveal>
                <InstallmentPreview amount={activeCabin.price} currency={cruise.currency} passengers={1} />
              </Reveal>

              <Reveal className="nq-glass-panel" style={{ marginTop: '1.5rem' }}>
                <h3>Onboard Amenities</h3>
                <ul style={{ columns: 2, gap: '1rem' }}>
                  {cruise.amenities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <h3 style={{ marginTop: '1.25rem' }}>Typically Included</h3>
                <ul>
                  {cruise.included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <aside className="nq-detail-shell__aside">
              <Reveal>
                <div className="nq-glass-panel">
                  <h2>Request a Quote</h2>
                  <QuoteForm
                    productType="cruises"
                    packageName={`${cruise.name} — ${activeCabin.name}`}
                    packagePrice={priceLabel}
                    cabinOptions={cruise.cabinTypes.map((c) => ({ value: c.id, label: c.name }))}
                    showInstallmentOption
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
