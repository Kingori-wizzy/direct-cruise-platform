import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import MagneticButton from '../../components/ui/MagneticButton';
import { EmptyState } from '../../components/ui/StateBlocks';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import {
  getCountryBySlug,
  getCategoryById,
  getDestinationsByCountry,
  getAccommodationsByCountry,
  getSafarisByCountry,
  getGuidesByCountry,
} from '../../data/tourism';
import './tourism.css';

function matchesCategory(item, categoryId) {
  return (item.categoryIds || []).includes(categoryId);
}

export default function CategoryPage() {
  const { countrySlug, categorySlug } = useParams();
  const country = getCountryBySlug(countrySlug);
  const category = getCategoryById(categorySlug);

  const { destinations, stays, safaris, guides, total } = useMemo(() => {
    if (!country || !category) {
      return { destinations: [], stays: [], safaris: [], guides: [], total: 0 };
    }

    const dests = getDestinationsByCountry(countrySlug).filter((d) => matchesCategory(d, category.id));
    const acc = getAccommodationsByCountry(countrySlug).filter((a) => matchesCategory(a, category.id));
    const saf = getSafarisByCountry(countrySlug).filter((s) => matchesCategory(s, category.id));
    const gds = getGuidesByCountry(countrySlug).filter((g) => matchesCategory(g, category.id));

    return {
      destinations: dests,
      stays: acc,
      safaris: saf,
      guides: gds,
      total: dests.length + acc.length + saf.length + gds.length,
    };
  }, [country, category, countrySlug]);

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

  if (!category) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Category not found</h1>
          <p>This interest category is not available. Explore {country.name} from the country hub.</p>
          <MagneticButton to={`/tourism/${countrySlug}`} variant="primary">Back to {country.name}</MagneticButton>
        </div>
      </section>
    );
  }

  const base = `/tourism/${countrySlug}`;

  return (
    <>
      <SEO
        title={`${category.name} in ${country.name}`}
        description={`Explore ${category.name.toLowerCase()} across ${country.name} — destinations, stays and safaris curated by Neptune Quest.`}
        path={`${base}/categories/${category.id}`}
        image={country.heroImage}
      />

      <PageHero
        eyebrow={`${country.name} · ${category.group}`}
        title={category.name}
        subtitle={`Discover ${category.name.toLowerCase()} experiences across ${country.name}.`}
        image={country.heroImage}
        videoKey={country.heroVideoKey}
        compact
      />

      <section className="section home-band">
        <div className="container">
          <Reveal className="nq-toolbar">
            <p className="nq-toolbar__count">
              {total} experience{total !== 1 ? 's' : ''} in this category
            </p>
            <MagneticButton to={base} variant="ghost">Back to {country.name}</MagneticButton>
          </Reveal>

          {total === 0 ? (
            <EmptyState
              title="Nothing in this category yet"
              message="We're expanding our catalogue. Contact us for bespoke recommendations in this interest area."
              action={<MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>}
            />
          ) : (
            <>
              {destinations.length > 0 && (
                <>
                  <Reveal>
                    <h2 className="section__title">Destinations</h2>
                  </Reveal>
                  <Stagger className="grid-3" style={{ marginTop: '1.25rem', marginBottom: '2.5rem' }}>
                    {destinations.map((d) => (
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
                </>
              )}

              {stays.length > 0 && (
                <>
                  <Reveal>
                    <h2 className="section__title">Places to stay</h2>
                  </Reveal>
                  <Stagger className="grid-3" style={{ marginTop: '1.25rem', marginBottom: '2.5rem' }}>
                    {stays.map((a) => (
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
                </>
              )}

              {safaris.length > 0 && (
                <>
                  <Reveal>
                    <h2 className="section__title">Safari journeys</h2>
                  </Reveal>
                  <Stagger className="grid-3" style={{ marginTop: '1.25rem', marginBottom: '2.5rem' }}>
                    {safaris.map((s) => (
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
                </>
              )}

              {guides.length > 0 && (
                <>
                  <Reveal>
                    <h2 className="section__title">Travel guides</h2>
                  </Reveal>
                  <Stagger className="grid-3" style={{ marginTop: '1.25rem' }}>
                    {guides.map((g) => (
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
    </>
  );
}
