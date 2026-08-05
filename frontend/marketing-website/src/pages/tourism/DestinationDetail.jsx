import { Link, useParams } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import QuoteForm from '../../components/forms/QuoteForm';
import MapPlaceholder from '../../components/tourism/MapPlaceholder';
import WeatherPanel from '../../components/tourism/WeatherPanel';
import MagneticButton from '../../components/ui/MagneticButton';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import {
  getCountryBySlug,
  getTourismDestination,
  getDestinationsByCountry,
  getStaysForDestination,
  getSafarisForDestination,
  getRelatedDestinations,
} from '../../data/tourism';
import { resolveNearbyDestinations } from '../../data/tourism/schema';
import './tourism.css';

export default function DestinationDetail() {
  const { countrySlug, slug } = useParams();
  const country = getCountryBySlug(countrySlug);
  const destination = getTourismDestination(slug, countrySlug);

  if (!destination || !country) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Destination not found</h1>
          <p>This place may not yet be published. Browse our {country?.name || 'tourism'} destinations or request a bespoke itinerary.</p>
          <MagneticButton to={country ? `/tourism/${countrySlug}/destinations` : '/tourism'} variant="primary">
            View destinations
          </MagneticButton>
        </div>
      </section>
    );
  }

  const base = `/tourism/${countrySlug}`;
  const relatedStays = getStaysForDestination(destination);
  const relatedSafaris = getSafarisForDestination(destination);
  const relatedDestinations = getRelatedDestinations(destination, 3);
  const nearbyResolved = resolveNearbyDestinations(
    [
      ...(destination.nearbyAttractionIds || []),
      ...(destination.nearbyAttractions || []),
    ],
    countrySlug,
    getDestinationsByCountry(countrySlug)
  );
  const mapPoints = [
    ...nearbyResolved.map((d) => ({
      id: d.id,
      name: d.name,
      path: `${base}/destinations/${d.slug}`,
    })),
    ...(destination.nearbyAirports || []).map((a) => ({
      id: a.code,
      name: `${a.name} (${a.code})`,
    })),
  ];
  const priceLabel = destination.priceFrom
    ? `From ${destination.priceFrom.toLocaleString()} ${destination.currency} per person`
    : '';

  return (
    <>
      <SEO
        title={destination.name}
        description={destination.summary}
        path={`${base}/destinations/${destination.slug}`}
        image={destination.heroImage}
      />

      <PageHero
        eyebrow={`${destination.county} · ${destination.region}`}
        title={destination.name}
        subtitle={destination.tagline}
        image={destination.heroImage}
        videoKey={destination.heroVideoKey}
        compact
      />

      {destination.gallery?.length > 0 && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="container">
            <Reveal>
              <div className="tourism-gallery">
                {destination.gallery.map((img) => (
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
                  <h2>Overview</h2>
                  <p>{destination.overview}</p>
                  {destination.history && (
                    <>
                      <h3 style={{ marginTop: '1.25rem' }}>History & heritage</h3>
                      <p>{destination.history}</p>
                    </>
                  )}
                </div>
              </Reveal>

              <Reveal>
                <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
                  <div className="nq-glass-panel">
                    <h3>Highlights</h3>
                    <ul>
                      {(destination.highlights || []).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="nq-glass-panel">
                    <h3>Activities</h3>
                    <ul>
                      {(destination.activities || []).map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
                  <div className="nq-glass-panel">
                    <h3>Best time to visit</h3>
                    <p>{destination.bestTimeToVisit}</p>
                  </div>
                  <div className="nq-glass-panel">
                    <h3>Travel tips</h3>
                    <ul>
                      {(destination.travelTips || []).map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              {destination.nearbyAttractions?.length > 0 && (
                <Reveal>
                  <div className="nq-glass-panel" style={{ marginBottom: '1.5rem' }}>
                    <h3>Nearby attractions</h3>
                    <ul>
                      {destination.nearbyAttractions.map((item) => {
                        const linked = nearbyResolved.find(
                          (d) =>
                            d.name === item ||
                            d.id === item ||
                            item.toLowerCase().includes(d.name.toLowerCase().slice(0, 10))
                        );
                        return (
                          <li key={item}>
                            {linked ? (
                              <Link to={`${base}/destinations/${linked.slug}`}>{item}</Link>
                            ) : (
                              item
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </Reveal>
              )}

              {destination.nearbyAirports?.length > 0 && (
                <Reveal>
                  <div className="nq-glass-panel" style={{ marginBottom: '1.5rem' }}>
                    <h3>Getting there</h3>
                    <ul>
                      {destination.nearbyAirports.map((airport) => (
                        <li key={airport.code}>
                          <strong>{airport.name}</strong>
                          {airport.note ? ` — ${airport.note}` : ''}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}

              {destination.itineraries?.length > 0 && (
                <Reveal>
                  <h2>Suggested itineraries</h2>
                  <div className="tourism-itinerary" style={{ marginTop: '1rem', marginBottom: '1.5rem' }}>
                    {destination.itineraries.map((it) => (
                      <div key={it.title} className="tourism-itinerary__day">
                        <strong>{it.title}</strong>
                        <ol style={{ marginTop: '0.5rem', paddingLeft: '1.25rem' }}>
                          {it.days.map((day, i) => (
                            <li key={i}>{day}</li>
                          ))}
                        </ol>
                      </div>
                    ))}
                  </div>
                </Reveal>
              )}

              {destination.map && (
                <Reveal>
                  <MapPlaceholder
                    map={destination.map}
                    title={destination.name}
                    points={mapPoints}
                  />
                </Reveal>
              )}

              {destination.weather && (
                <Reveal>
                  <WeatherPanel
                    weather={destination.weather}
                    map={destination.map}
                    destinationName={destination.name}
                  />
                </Reveal>
              )}
            </div>

            <aside className="nq-detail-shell__aside">
              <Reveal>
                <div className="nq-glass-panel">
                  <h2>Plan your visit</h2>
                  {priceLabel && (
                    <p style={{ marginBottom: '1rem' }}>
                      Indicative packages from <strong>{priceLabel}</strong>
                    </p>
                  )}
                  <QuoteForm
                    productType="tourism"
                    packageName={destination.name}
                    packagePrice={priceLabel}
                    submitLabel="Enquire about this destination"
                  />
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      {relatedStays.length > 0 && (
        <section className="section">
          <div className="container">
            <Reveal className="home-section-header">
              <h2 className="section__title">Where to stay</h2>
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
                  />
                </RevealItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {relatedSafaris.length > 0 && (
        <section className="section section--immersive">
          <div className="container">
            <Reveal className="home-section-header">
              <h2 className="section__title">Safaris featuring {destination.name}</h2>
              <MagneticButton to={`${base}/safaris`} variant="ghost">All safaris</MagneticButton>
            </Reveal>
            <Stagger className="grid-3">
              {relatedSafaris.map((s) => (
                <RevealItem key={s.id}>
                  <ProductCard
                    to={`${base}/safaris/${s.slug}`}
                    image={s.heroImage}
                    title={s.name}
                    subtitle={s.durationLabel}
                    meta={s.summary}
                    price={s.priceFrom}
                    currency={s.currency}
                    badge="Safari"
                  />
                </RevealItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {relatedDestinations.length > 0 && (
        <section className="section home-band">
          <div className="container">
            <Reveal>
              <h2 className="section__title">Related destinations</h2>
            </Reveal>
            <Stagger className="grid-3" style={{ marginTop: '1.5rem' }}>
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
