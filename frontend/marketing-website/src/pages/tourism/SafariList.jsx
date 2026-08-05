import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import MagneticButton from '../../components/ui/MagneticButton';
import TravelBridge from '../../components/travel/TravelBridge';
import { EmptyState } from '../../components/ui/StateBlocks';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import {
  getCountryBySlug,
  filterSafaris,
  tourismCategories,
} from '../../data/tourism';
import './tourism.css';

const TAG_OPTIONS = [
  { value: 'all', label: 'All interests' },
  { value: 'wildlife', label: 'Wildlife' },
  { value: 'luxury', label: 'Luxury' },
  { value: 'family', label: 'Family' },
  { value: 'adventure', label: 'Adventure' },
  { value: 'honeymoon', label: 'Honeymoon' },
];

export default function SafariList() {
  const { countrySlug } = useParams();
  const country = getCountryBySlug(countrySlug);

  const [filters, setFilters] = useState({
    q: '',
    category: 'all',
    tag: 'all',
    duration: 'all',
  });

  const experienceCategories = useMemo(
    () => tourismCategories.filter((c) => c.group === 'experiences' || c.group === 'traveller'),
    []
  );

  const results = useMemo(
    () => filterSafaris(countrySlug, filters),
    [countrySlug, filters]
  );

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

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

  return (
    <>
      <SEO
        title={`Safaris in ${country.name}`}
        description={`Immersive safari packages across ${country.name} — migration circuits, private conservancies and family adventures.`}
        path={`${base}/safaris`}
        image={country.heroImage}
      />

      <PageHero
        eyebrow={country.name}
        title="Safari Journeys"
        subtitle="From Great Migration classics to private conservancy escapes — every itinerary curated for unforgettable wildlife."
        image={country.heroImage}
        videoKey="safari"
        compact
      />

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <form className="nq-filter-bar nq-filter-bar--4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="safari-q">Search</label>
                <input
                  id="safari-q"
                  type="search"
                  className="form-input"
                  placeholder="Safari name, wildlife…"
                  value={filters.q}
                  onChange={(e) => updateFilter('q', e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="safari-category">Category</label>
                <select
                  id="safari-category"
                  className="form-input"
                  value={filters.category}
                  onChange={(e) => updateFilter('category', e.target.value)}
                >
                  <option value="all">All categories</option>
                  {experienceCategories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="safari-tag">Interest</label>
                <select
                  id="safari-tag"
                  className="form-input"
                  value={filters.tag}
                  onChange={(e) => updateFilter('tag', e.target.value)}
                >
                  {TAG_OPTIONS.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="safari-duration">Max days</label>
                <select
                  id="safari-duration"
                  className="form-input"
                  value={filters.duration}
                  onChange={(e) => updateFilter('duration', e.target.value)}
                >
                  <option value="all">Any length</option>
                  <option value="3">Up to 3 days</option>
                  <option value="4">Up to 4 days</option>
                  <option value="5">Up to 5 days</option>
                  <option value="7">Up to 7 days</option>
                </select>
              </div>
            </form>
          </Reveal>

          <Reveal className="nq-toolbar">
            <p className="nq-toolbar__count">
              {results.length} safar{results.length !== 1 ? 'is' : 'i'} found
            </p>
          </Reveal>

          {results.length === 0 ? (
            <EmptyState
              title="No safaris match your filters"
              message="Our safari specialists can design a private vehicle itinerary for your dates and group size."
              action={<MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>}
            />
          ) : (
            <Stagger className="grid-3">
              {results.map((s) => (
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
          )}
        </div>
      </section>

      <TravelBridge
        title="Safaris pair with flights and cruises"
        lead="After you choose a safari, open Flights for Nairobi connections or Cruises if Kenya is part of a wider Africa–Europe holiday."
      />
    </>
  );
}
