import { Link, useParams } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import MagneticButton from '../../components/ui/MagneticButton';
import TravelBridge from '../../components/travel/TravelBridge';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import {
  getCountryBySlug,
  getDestinationsByCountry,
  getSafarisByCountry,
  getAccommodationsByCountry,
  tourismCategories,
} from '../../data/tourism';
import './tourism.css';

export default function CountryHub() {
  const { countrySlug } = useParams();
  const country = getCountryBySlug(countrySlug);

  if (!country) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Country not found</h1>
          <p>This destination country is not yet available. Explore our tourism hub or contact us for bespoke planning.</p>
          <MagneticButton to="/tourism" variant="primary">Back to tourism</MagneticButton>
        </div>
      </section>
    );
  }

  const base = `/tourism/${countrySlug}`;
  const featuredDestinations = getDestinationsByCountry(countrySlug).filter((d) => d.featured).slice(0, 6);
  const featuredSafaris = getSafarisByCountry(countrySlug).filter((s) => s.featured).slice(0, 3);
  const featuredStays = getAccommodationsByCountry(countrySlug).filter((a) => a.featured).slice(0, 3);
  const categories = tourismCategories.slice(0, 16);

  return (
    <>
      <SEO
        title={country.name}
        description={country.summary}
        path={base}
        image={country.heroImage}
      />

      <PageHero
        eyebrow={country.tagline}
        title={country.headline}
        subtitle={country.summary}
        image={country.heroImage}
        videoKey={country.heroVideoKey}
      >
        <div className="tourism-stat-row">
          {country.stats.map((stat) => (
            <div key={stat.label} className="tourism-stat">
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
        <div className="nq-cine-hero__actions">
          <MagneticButton to={`${base}/destinations`} variant="primary">Explore destinations</MagneticButton>
          <MagneticButton to={`${base}/safaris`} variant="ghost">View safaris</MagneticButton>
          <MagneticButton to="/flights" variant="ghost">Flights</MagneticButton>
          <MagneticButton to="/cruises" variant="ghost">Cruises</MagneticButton>
        </div>
      </PageHero>

      <section className="section home-band">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">{country.name}</p>
              <h2 className="section__title">Overview</h2>
            </div>
          </Reveal>
          <Reveal>
            <div className="grid-2">
              <div className="nq-glass-panel">
                <p>{country.overview}</p>
                <p style={{ marginTop: '1rem' }}>
                  <strong>Capital:</strong> {country.capital} · <strong>Best time:</strong> {country.bestTimeToVisit}
                </p>
                {country.practicalNotes?.length ? (
                  <>
                    <h3 style={{ marginTop: '1.25rem' }}>Practical notes</h3>
                    <ul>
                      {country.practicalNotes.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </div>
              <div className="nq-glass-panel">
                <h3>Country highlights</h3>
                <ul>
                  {country.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {country.regions?.length ? (
                  <>
                    <h3 style={{ marginTop: '1.25rem' }}>Regions at a glance</h3>
                    <ul>
                      {country.regions.map((region) => (
                        <li key={region.name}>
                          <strong>{region.name}:</strong> {region.text}
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Destinations</p>
              <h2 className="section__title">Featured places to explore</h2>
            </div>
            <MagneticButton to={`${base}/destinations`} variant="outline">All destinations</MagneticButton>
          </Reveal>
          <Stagger className="grid-3">
            {featuredDestinations.map((d) => (
              <RevealItem key={d.id}>
                <ProductCard
                  to={`${base}/destinations/${d.slug}`}
                  image={d.heroImage}
                  title={d.name}
                  subtitle={d.county}
                  meta={d.tagline}
                  price={d.priceFrom}
                  currency={d.currency}
                  badge={d.region}
                />
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--immersive">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Safaris</p>
              <h2 className="section__title">Curated safari journeys</h2>
            </div>
            <MagneticButton to={`${base}/safaris`} variant="ghost">All safaris</MagneticButton>
          </Reveal>
          <Stagger className="grid-3">
            {featuredSafaris.map((s) => (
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

      <section className="section">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Stays</p>
              <h2 className="section__title">Luxury lodges & coastal resorts</h2>
            </div>
            <MagneticButton to={`${base}/stays`} variant="outline">All stays</MagneticButton>
          </Reveal>
          <Stagger className="grid-3">
            {featuredStays.map((a) => (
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

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Categories</p>
            <h2 className="section__title">Explore by interest</h2>
          </Reveal>
          <div className="tourism-category-cloud">
            {categories.map((c) => (
              <Link key={c.id} to={`${base}/categories/${c.id}`} className="tourism-chip">
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="nq-glass-panel">
            <p className="section__eyebrow">How to plan {country.name}</p>
            <h2 className="section__title">A practical sequence</h2>
            <div className="grid-3" style={{ marginTop: '1.25rem' }}>
              <div>
                <h3>1. Choose your story</h3>
                <p>
                  Decide whether wildlife, coast, highlands or city culture leads. Many travellers combine
                  safari + beach; others add Nairobi or Amboseli for shorter windows.
                </p>
              </div>
              <div>
                <h3>2. Lock stays &amp; safaris</h3>
                <p>
                  Browse lodges, hotels and safari itineraries under Tourism, then request a quote so advisors
                  can confirm seasonal availability and park fees.
                </p>
              </div>
              <div>
                <h3>3. Add flights &amp; cruises</h3>
                <p>
                  Connect inbound Nairobi flights, domestic light-aircraft legs, or continue to a Mediterranean
                  cruise embarkation — all from the same Neptune Quest journey.
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
              <MagneticButton to={`${base}/destinations`} variant="primary">Destinations</MagneticButton>
              <MagneticButton to={`${base}/stays`} variant="outline">Stays</MagneticButton>
              <MagneticButton to={`${base}/safaris`} variant="outline">Safaris</MagneticButton>
              <MagneticButton to={`${base}/guides`} variant="ghost">Travel guides</MagneticButton>
              <MagneticButton to="/tourism/hotels" variant="ghost">Hotels</MagneticButton>
              <MagneticButton to="/tourism/packages" variant="ghost">Holiday packages</MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      <TravelBridge
        title={`From ${country.name} to the skies and the sea`}
        lead={`Planning ${country.name}? Keep Flights and Cruises open in the same journey — Nairobi connections, safari airstrips and Mediterranean embarkation cities.`}
      />
    </>
  );
}
