import { useParams } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import QuoteForm from '../../components/forms/QuoteForm';
import MapPlaceholder from '../../components/tourism/MapPlaceholder';
import MagneticButton from '../../components/ui/MagneticButton';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import { getCountryBySlug, getAccommodation } from '../../data/tourism';
import './tourism.css';

export default function StayDetail() {
  const { countrySlug, slug } = useParams();
  const country = getCountryBySlug(countrySlug);
  const stay = getAccommodation(slug, countrySlug);

  if (!stay || !country) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Stay not found</h1>
          <p>This property may not yet be listed. Browse our curated stays or contact us for alternatives.</p>
          <MagneticButton to={country ? `/tourism/${countrySlug}/stays` : '/tourism'} variant="primary">
            View stays
          </MagneticButton>
        </div>
      </section>
    );
  }

  const priceLabel = `From ${stay.priceFrom.toLocaleString()} ${stay.currency} per night`;
  const typeLabel = stay.type.replace(/-/g, ' ');

  return (
    <>
      <SEO
        title={stay.name}
        description={stay.summary}
        path={`/tourism/${countrySlug}/stays/${stay.slug}`}
        image={stay.heroImage}
      />

      <PageHero
        eyebrow={`${typeLabel} · ${stay.location}`}
        title={stay.name}
        subtitle={stay.summary}
        image={stay.heroImage}
        videoKey="safari"
        compact
      />

      {stay.gallery?.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <Reveal>
              <div className="tourism-gallery">
                {stay.gallery.map((img) => (
                  <img key={img} src={img} alt="" loading="lazy" />
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <section className="section home-band">
        <div className="container">
          <div className="nq-detail-shell">
            <div>
              <Reveal>
                <div className="nq-glass-panel" style={{ marginBottom: '1.5rem' }}>
                  <h2>About this property</h2>
                  <p>{stay.description}</p>
                  {stay.rating && (
                    <p style={{ marginTop: '1rem' }}>
                      Guest rating: <strong>{stay.rating} / 5</strong>
                    </p>
                  )}
                </div>
              </Reveal>

              <Reveal>
                <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
                  <div className="nq-glass-panel">
                    <h3>Amenities</h3>
                    <ul>
                      {(stay.amenities || []).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="nq-glass-panel">
                    <h3>Facilities</h3>
                    <ul>
                      {(stay.facilities || []).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              {stay.roomTypes?.length > 0 && (
                <>
                  <Reveal>
                    <h2>Room types</h2>
                    <p className="section__lead">Select a category when requesting your quote.</p>
                  </Reveal>
                  <Stagger style={{ display: 'grid', gap: '0.85rem', marginTop: '1.25rem', marginBottom: '1.5rem' }}>
                    {stay.roomTypes.map((room) => (
                      <RevealItem key={room.name}>
                        <div className="nq-glass-panel" style={{ padding: '1.1rem 1.25rem' }}>
                          <strong>{room.name}</strong>
                          <p style={{ marginTop: '0.35rem', marginBottom: 0 }}>{room.description}</p>
                        </div>
                      </RevealItem>
                    ))}
                  </Stagger>
                </>
              )}

              {stay.map && (
                <Reveal>
                  <MapPlaceholder
                    map={stay.map}
                    title={stay.name}
                    points={[{ id: stay.id, name: stay.location }]}
                  />
                </Reveal>
              )}
            </div>

            <aside className="nq-detail-shell__aside">
              <Reveal>
                <div className="nq-glass-panel">
                  <h2>Book this stay</h2>
                  <p style={{ marginBottom: '1rem' }}>
                    Indicative rates from <strong>{priceLabel}</strong>
                  </p>
                  <QuoteForm
                    productType="tourism"
                    packageName={stay.name}
                    packagePrice={priceLabel}
                    cabinOptions={(stay.roomTypes || []).map((r) => ({ value: r.name, label: r.name }))}
                    submitLabel="Enquire about this stay"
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
