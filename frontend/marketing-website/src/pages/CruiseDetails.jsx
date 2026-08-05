import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import QuoteForm from '../components/forms/QuoteForm';
import InstallmentPreview from '../components/booking/InstallmentPreview';
import { getCruiseById } from '../data/cruises';

export default function CruiseDetails() {
  const { id } = useParams();
  const cruise = getCruiseById(id);
  const [selectedCabin, setSelectedCabin] = useState(null);

  if (!cruise) {
    return (
      <section className="section">
        <div className="container">
          <h1>Cruise not found</h1>
          <p>This sailing may no longer be available. Browse current Mediterranean cruises or request a quote.</p>
          <Link to="/cruises" className="btn btn--primary">Browse cruises</Link>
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
        compact
      />

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ marginBottom: '3rem' }}>
            <div>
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
            <div>
              {cruise.images?.length > 1 && (
                <div style={{ display: 'grid', gap: '0.75rem' }}>
                  {cruise.images.slice(1).map((img) => (
                    <img key={img} src={img} alt="" loading="lazy" style={{ borderRadius: 'var(--nq-radius-md)' }} />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="grid-2">
            <div>
              <h2>Select Your Cabin</h2>
              <p className="section__lead">Choose a category to see indicative pricing. Final availability confirmed in your quote.</p>
              <div style={{ display: 'grid', gap: '0.75rem', marginTop: '1.5rem' }}>
                {cruise.cabinTypes.map((cabin) => (
                  <button
                    key={cabin.id}
                    type="button"
                    className="form-input"
                    style={{
                      textAlign: 'left',
                      cursor: 'pointer',
                      border: activeCabin.id === cabin.id ? '2px solid var(--nq-gold)' : '1px solid var(--nq-border)',
                      background: activeCabin.id === cabin.id ? 'rgba(180, 133, 60, 0.08)' : 'var(--nq-white)',
                      padding: '1rem 1.25rem',
                    }}
                    onClick={() => setSelectedCabin(cabin)}
                    aria-pressed={activeCabin.id === cabin.id}
                  >
                    <strong>{cabin.name}</strong>
                    <span style={{ float: 'right', color: 'var(--nq-royal)' }}>
                      {cabin.price.toLocaleString()} {cruise.currency}
                    </span>
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.875rem', color: 'var(--nq-muted)' }}>{cabin.description}</p>
                  </button>
                ))}
              </div>

              <InstallmentPreview amount={activeCabin.price} currency={cruise.currency} passengers={1} />

              <h3 style={{ marginTop: '2rem' }}>Onboard Amenities</h3>
              <ul style={{ columns: 2, gap: '1rem' }}>
                {cruise.amenities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h3 style={{ marginTop: '1.5rem' }}>Typically Included</h3>
              <ul>
                {cruise.included.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h2>Request a Quote</h2>
              <QuoteForm
                productType="cruises"
                packageName={`${cruise.name} — ${activeCabin.name}`}
                packagePrice={priceLabel}
                cabinOptions={cruise.cabinTypes.map((c) => ({ value: c.id, label: c.name }))}
                showInstallmentOption
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
