import { useParams } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import MagneticButton from '../../components/ui/MagneticButton';
import TravelBridge from '../../components/travel/TravelBridge';
import { EmptyState } from '../../components/ui/StateBlocks';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import { getCountryBySlug, getGuidesByCountry } from '../../data/tourism';
import './tourism.css';

export default function GuideList() {
  const { countrySlug } = useParams();
  const country = getCountryBySlug(countrySlug);
  const guides = getGuidesByCountry(countrySlug);

  if (!country) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Country not found</h1>
          <MagneticButton to="/tourism" variant="primary">Back to tourism</MagneticButton>
        </div>
      </section>
    );
  }

  const base = `/tourism/${countrySlug}`;
  const featured = guides.filter((g) => g.featured);
  const others = guides.filter((g) => !g.featured);

  return (
    <>
      <SEO
        title={`Travel Guides — ${country.name}`}
        description={`Expert travel guides for ${country.name} — timing, logistics, culture and insider tips from Neptune Quest.`}
        path={`${base}/guides`}
        image={country.heroImage}
      />

      <PageHero
        eyebrow={country.name}
        title="Travel Guides"
        subtitle="Practical advice, seasonal timing and slow-travel inspiration — written for first-time visitors and seasoned explorers."
        image={country.heroImage}
        videoKey={country.heroVideoKey}
        compact
      />

      <section className="section">
        <div className="container">
          <Reveal className="nq-glass-panel">
            <p className="section__eyebrow">Why guides matter</p>
            <h2 className="section__title">Read first, then enquire</h2>
            <p>
              Travel guides under Tourism give you seasonal timing, packing, ethics and sequencing advice before you
              request a quote. Use them alongside Hotels, Holiday Packages, Safari Experiences and Stays &amp; Lodges —
              then connect Flights and Cruises when you are ready to move.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section home-band">
        <div className="container">
          {guides.length === 0 ? (
            <EmptyState
              title="Guides coming soon"
              message={`We're preparing editorial content for ${country.name}. Contact our team for personalised advice in the meantime.`}
              action={<MagneticButton to="/request-quote" variant="primary">Speak to an advisor</MagneticButton>}
            />
          ) : (
            <>
              {featured.length > 0 && (
                <>
                  <Reveal className="home-section-header">
                    <div>
                      <p className="section__eyebrow">Featured</p>
                      <h2 className="section__title">Essential reading</h2>
                    </div>
                  </Reveal>
                  <Stagger className="grid-3" style={{ marginBottom: '2.5rem' }}>
                    {featured.map((g) => (
                      <RevealItem key={g.id}>
                        <ProductCard
                          to={`${base}/guides/${g.slug}`}
                          image={g.heroImage}
                          title={g.title}
                          subtitle={g.readTime}
                          meta={g.excerpt}
                          badge="Guide"
                        />
                      </RevealItem>
                    ))}
                  </Stagger>
                </>
              )}

              {others.length > 0 && (
                <>
                  <Reveal>
                    <h2 className="section__title">More guides</h2>
                  </Reveal>
                  <Stagger className="grid-3" style={{ marginTop: '1.25rem' }}>
                    {others.map((g) => (
                      <RevealItem key={g.id}>
                        <ProductCard
                          to={`${base}/guides/${g.slug}`}
                          image={g.heroImage}
                          title={g.title}
                          subtitle={g.readTime}
                          meta={g.excerpt}
                          badge="Guide"
                        />
                      </RevealItem>
                    ))}
                  </Stagger>
                </>
              )}
            </>
          )}
        </div>
      </section>

      <TravelBridge
        title="Inspired? Continue by air or sea"
        lead="Guides inform the story — Flights, Cruises and holiday packages turn it into a bookable journey."
      />
    </>
  );
}
