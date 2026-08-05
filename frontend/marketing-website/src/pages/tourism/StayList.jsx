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
  filterAccommodations,
  tourismCategories,
} from '../../data/tourism';
import './tourism.css';

const STAY_TYPES = [
  { value: 'all', label: 'All types' },
  { value: 'luxury-hotel', label: 'Luxury hotel' },
  { value: 'safari-lodge', label: 'Safari lodge' },
  { value: 'beach-resort', label: 'Beach resort' },
  { value: 'luxury-camp', label: 'Luxury camp' },
  { value: 'eco-lodge', label: 'Eco lodge' },
  { value: 'boutique', label: 'Boutique' },
  { value: 'family-resort', label: 'Family resort' },
  { value: 'conference-hotel', label: 'Conference hotel' },
  { value: 'guest-house', label: 'Guest house' },
  { value: 'camping', label: 'Camping' },
  { value: 'spa-resort', label: 'Spa resort' },
];

export default function StayList() {
  const { countrySlug } = useParams();
  const country = getCountryBySlug(countrySlug);

  const [filters, setFilters] = useState({
    q: '',
    type: 'all',
    category: 'all',
  });

  const lodgingCategories = useMemo(
    () => tourismCategories.filter((c) => c.group === 'lodging' || c.group === 'traveller'),
    []
  );

  const results = useMemo(
    () => filterAccommodations(countrySlug, filters),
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
        title={`Stays in ${country.name}`}
        description={`Luxury lodges, beach resorts and safari camps across ${country.name} — curated by Neptune Quest.`}
        path={`${base}/stays`}
        image={country.heroImage}
      />

      <PageHero
        eyebrow={country.name}
        title="Places to Stay"
        subtitle="Safari lodges, coastal resorts, boutique hotels and luxury camps — handpicked for every journey."
        image={country.heroImage}
        videoKey={country.heroVideoKey}
        compact
      />

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <form className="nq-filter-bar nq-filter-bar--3" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="stay-q">Search</label>
                <input
                  id="stay-q"
                  type="search"
                  className="form-input"
                  placeholder="Name, location…"
                  value={filters.q}
                  onChange={(e) => updateFilter('q', e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="stay-type">Property type</label>
                <select
                  id="stay-type"
                  className="form-input"
                  value={filters.type}
                  onChange={(e) => updateFilter('type', e.target.value)}
                >
                  {STAY_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="stay-category">Category</label>
                <select
                  id="stay-category"
                  className="form-input"
                  value={filters.category}
                  onChange={(e) => updateFilter('category', e.target.value)}
                >
                  <option value="all">All categories</option>
                  {lodgingCategories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </form>
          </Reveal>

          <Reveal className="nq-toolbar">
            <p className="nq-toolbar__count">
              {results.length} propert{results.length !== 1 ? 'ies' : 'y'} found
            </p>
          </Reveal>

          {results.length === 0 ? (
            <EmptyState
              title="No stays match your filters"
              message="Our team can source private villas, tented camps and resort blocks on request."
              action={<MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>}
            />
          ) : (
            <Stagger className="grid-3">
              {results.map((a) => (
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
          )}
        </div>
      </section>

      <TravelBridge
        title="Stays & lodges connect to flights and cruises"
        lead="Lock your lodge or resort, then add Nairobi flights, domestic hops, or a Mediterranean cruise continuation from the same platform."
      />
    </>
  );
}
