import { useParams } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import QuoteForm from '../../components/forms/QuoteForm';
import MapPlaceholder from '../../components/tourism/MapPlaceholder';
import MagneticButton from '../../components/ui/MagneticButton';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import {
  getCountryBySlug,
  getSafari,
  getDestinationById,
  getAccommodation,
} from '../../data/tourism';
import './tourism.css';

export default function SafariDetail() {
  const { countrySlug, slug } = useParams();
  const country = getCountryBySlug(countrySlug);
  const safari = getSafari(slug, countrySlug);

  if (!safari || !country) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Safari not found</h1>
          <p>This journey may not yet be published. Browse our safari collection or request a custom itinerary.</p>
          <MagneticButton to={country ? `/tourism/${countrySlug}/safaris` : '/tourism'} variant="primary">
            View safaris
          </MagneticButton>
        </div>
      </section>
    );
  }

  const base = `/tourism/${countrySlug}`;
  const relatedDestinations = (safari.destinationIds || [])
    .map((id) => getDestinationById(id, countrySlug))
    .filter(Boolean);
  const relatedStays = (safari.accommodationIds || [])
    .map((id) => getAccommodation(id, countrySlug))
    .filter(Boolean);
  const priceLabel = `From ${safari.priceFrom.toLocaleString()} ${safari.currency} per person`;

  return (
    <>
      <SEO
        title={safari.name}
        description={safari.summary}
        path={`${base}/safaris/${safari.slug}`}
        image={safari.heroImage}
      />

      <PageHero
        eyebrow={`Safari · ${safari.durationLabel}`}
        title={safari.name}
        subtitle={safari.summary}
        image={safari.heroImage}
        videoKey="wildlife"
        compact
      />

      {safari.gallery?.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <Reveal>
              <div className="tourism-gallery">
                {safari.gallery.map((img) => (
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
                  <h2>About this safari</h2>
                  <p>{safari.description}</p>
                  <div className="grid-3" style={{ marginTop: '1rem' }}>
                    {safari.bestSeason ? (
                      <div>
                        <strong>Best season</strong>
                        <p style={{ margin: '0.35rem 0 0' }}>{safari.bestSeason}</p>
                      </div>
                    ) : null}
                    {safari.difficulty ? (
                      <div>
                        <strong>Difficulty</strong>
                        <p style={{ margin: '0.35rem 0 0' }}>{safari.difficulty}</p>
                      </div>
                    ) : null}
                    {safari.groupSize ? (
                      <div>
                        <strong>Group size</strong>
                        <p style={{ margin: '0.35rem 0 0' }}>{safari.groupSize}</p>
                      </div>
                    ) : null}
                  </div>
                </div>
              </Reveal>

              {safari.wildlife?.length > 0 && (
                <Reveal>
                  <div className="nq-glass-panel" style={{ marginBottom: '1.5rem' }}>
                    <h3>Wildlife you may encounter</h3>
                    <div className="tourism-wildlife" style={{ marginTop: '0.75rem' }}>
                      {safari.wildlife.map((animal) => (
                        <span key={animal}>{animal}</span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

              {safari.highlights?.length > 0 && (
                <Reveal>
                  <div className="nq-glass-panel" style={{ marginBottom: '1.5rem' }}>
                    <h3>Journey highlights</h3>
                    <ul>
                      {safari.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}

              {safari.itinerary?.length > 0 && (
                <Reveal>
                  <h2>Day-by-day itinerary</h2>
                  <div className="tourism-itinerary" style={{ marginTop: '1rem', marginBottom: '1.5rem' }}>
                    {safari.itinerary.map((day) => (
                      <div key={day.day} className="tourism-itinerary__day">
                        <strong>Day {day.day}: {day.title}</strong>
                        <p style={{ marginTop: '0.35rem', marginBottom: 0 }}>{day.detail}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}

              {safari.includes?.length > 0 && (
                <Reveal>
                  <div className="nq-glass-panel" style={{ marginBottom: '1.5rem' }}>
                    <h3>Typically included</h3>
                    <ul>
                      {safari.includes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    {safari.excludes?.length > 0 ? (
                      <>
                        <h3 style={{ marginTop: '1rem' }}>Typically excluded</h3>
                        <ul>
                          {safari.excludes.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </>
                    ) : null}
                  </div>
                </Reveal>
              )}

              {safari.map && (
                <Reveal>
                  <MapPlaceholder
                    map={safari.map}
                    title={safari.name}
                    points={relatedDestinations.map((d) => ({ id: d.id, name: d.name }))}
                  />
                </Reveal>
              )}
            </div>

            <aside className="nq-detail-shell__aside">
              <Reveal>
                <div className="nq-glass-panel">
                  <h2>Request this safari</h2>
                  <p style={{ marginBottom: '1rem' }}>
                    Indicative pricing from <strong>{priceLabel}</strong>
                  </p>
                  <QuoteForm
                    productType="tourism"
                    packageName={safari.name}
                    packagePrice={priceLabel}
                    submitLabel="Enquire about this safari"
                  />
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {relatedStays.length > 0 && (
        <section className="section section--immersive">
          <div className="container">
            <Reveal className="home-section-header">
              <h2 className="section__title">Featured camps & lodges</h2>
              <MagneticButton to={`${base}/stays`} variant="outline">All stays</MagneticButton>
            </Reveal>
            <Stagger className="grid-3">
              {relatedStays.map((a) => (
                <RevealItem key={a.id}>
                  <ProductCard
                    to={`${base}/stays/${a.slug}`}
                    image={a.heroImage}
                    title={a.name}
                    subtitle={a.location}
                    meta={a.summary}
                    price={a.priceFrom}
                    currency={a.currency}
                    badge={a.type.replace(/-/g, ' ')}
                  />
                </RevealItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {relatedDestinations.length > 0 && (
        <section className="section">
          <div className="container">
            <Reveal className="home-section-header">
              <h2 className="section__title">Destinations on this journey</h2>
              <MagneticButton to={`${base}/destinations`} variant="outline">All destinations</MagneticButton>
            </Reveal>
            <Stagger className="grid-3">
              {relatedDestinations.map((d) => (
                <RevealItem key={d.id}>
                  <ProductCard
                    to={`${base}/destinations/${d.slug}`}
                    image={d.heroImage}
                    title={d.name}
                    subtitle={d.county}
                    meta={d.tagline}
                    price={d.priceFrom}
                    currency={d.currency}
                  />
                </RevealItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}
    </>
  );
}
