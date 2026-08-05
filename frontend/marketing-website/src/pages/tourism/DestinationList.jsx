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
  filterDestinations,
  getCounties,
  tourismCategories,
} from '../../data/tourism';
import './tourism.css';

const TAG_OPTIONS = [
  { value: 'all', label: 'All interests' },
  { value: 'wildlife', label: 'Wildlife' },
  { value: 'beach', label: 'Beach' },
  { value: 'mountain', label: 'Mountain' },
  { value: 'cultural', label: 'Cultural' },
  { value: 'luxury', label: 'Luxury' },
  { value: 'adventure', label: 'Adventure' },
  { value: 'family', label: 'Family' },
  { value: 'honeymoon', label: 'Honeymoon' },
  { value: 'weekend', label: 'Weekend' },
];

export default function DestinationList() {
  const { countrySlug } = useParams();
  const country = getCountryBySlug(countrySlug);

  const [filters, setFilters] = useState({
    q: '',
    county: 'all',
    category: 'all',
    budget: 'all',
    tag: 'all',
    familyFriendly: false,
  });

  const counties = useMemo(() => getCounties(countrySlug), [countrySlug]);

  const results = useMemo(
    () => filterDestinations(countrySlug, filters),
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
        title={`Destinations in ${country.name}`}
        description={`Explore Neptune Quest destinations across ${country.name} — parks, coast, highlands and cultural landmarks.`}
        path={`${base}/destinations`}
        image={country.heroImage}
      />

      <PageHero
        eyebrow={country.name}
        title="Destinations"
        subtitle={`Discover parks, coastlines, cities and hidden gems across ${country.name}.`}
        image={country.heroImage}
        videoKey={country.heroVideoKey}
        compact
      />

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <form className="nq-filter-bar nq-filter-bar--6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="dest-q">Search</label>
                <input
                  id="dest-q"
                  type="search"
                  className="form-input"
                  placeholder="Name, region, activity…"
                  value={filters.q}
                  onChange={(e) => updateFilter('q', e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="dest-county">County</label>
                <select
                  id="dest-county"
                  className="form-input"
                  value={filters.county}
                  onChange={(e) => updateFilter('county', e.target.value)}
                >
                  <option value="all">All counties</option>
                  {counties.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="dest-category">Category</label>
                <select
                  id="dest-category"
                  className="form-input"
                  value={filters.category}
                  onChange={(e) => updateFilter('category', e.target.value)}
                >
                  <option value="all">All categories</option>
                  {tourismCategories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="dest-budget">Budget</label>
                <select
                  id="dest-budget"
                  className="form-input"
                  value={filters.budget}
                  onChange={(e) => updateFilter('budget', e.target.value)}
                >
                  <option value="all">Any budget</option>
                  <option value="value">Value</option>
                  <option value="premium">Premium</option>
                  <option value="luxury">Luxury</option>
                </select>
              </div>
              <div>
                <label htmlFor="dest-tag">Interest</label>
                <select
                  id="dest-tag"
                  className="form-input"
                  value={filters.tag}
                  onChange={(e) => updateFilter('tag', e.target.value)}
                >
                  {TAG_OPTIONS.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', alignItems: 'flex-end' }}>
                <label className="form-checkbox" style={{ marginBottom: '0.5rem' }}>
                  <input
                    type="checkbox"
                    checked={filters.familyFriendly}
                    onChange={(e) => updateFilter('familyFriendly', e.target.checked)}
                  />
                  Family friendly
                </label>
              </div>
            </form>
          </Reveal>

          <Reveal className="nq-toolbar">
            <p className="nq-toolbar__count">
              {results.length} destination{results.length !== 1 ? 's' : ''} found
            </p>
          </Reveal>

          {results.length === 0 ? (
            <EmptyState
              title="No destinations match your filters"
              message="Try broadening your search or contact our advisors for bespoke itinerary ideas."
              action={<MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>}
            />
          ) : (
            <Stagger className="grid-3">
              {results.map((d) => (
                <RevealItem key={d.id}>
                  <ProductCard
                    to={`${base}/destinations/${d.slug}`}
                    image={d.heroImage}
                    title={d.name}
                    subtitle={d.county}
                    meta={d.tagline}
                    price={d.priceFrom}
                    currency={d.currency}
                    badge={d.budget}
                  />
                </RevealItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>

      <TravelBridge
        title="Destinations lead to flights and cruises"
        lead="Pick your Kenya places, then open Flights for connections or Cruises if this trip continues into the Mediterranean."
      />
    </>
  );
}
