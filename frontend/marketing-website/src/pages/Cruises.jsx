import { useMemo, useState } from 'react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ProductCard from '../components/ui/ProductCard';
import SortSelect from '../components/ui/SortSelect';
import { EmptyState } from '../components/ui/StateBlocks';
import { Reveal, Stagger, RevealItem } from '../components/motion/Reveal';
import MagneticButton from '../components/ui/MagneticButton';
import TravelBridge from '../components/travel/TravelBridge';
import InventoryNotice from '../components/ui/InventoryNotice';
import { filterCruises } from '../data/cruises';
import { sortItems } from '../utils/sortItems';

export default function Cruises() {
  const [filters, setFilters] = useState({
    destination: 'all',
    departurePort: 'all',
    cruiseLine: 'all',
    duration: 'all',
    cabinType: 'all',
    departureMonth: 'all',
  });
  const [sortBy, setSortBy] = useState('featured');

  const results = useMemo(() => {
    const filtered = filterCruises(filters);
    if (sortBy === 'featured') {
      return [...filtered].sort((a, b) => Number(b.featured) - Number(a.featured) || a.price - b.price);
    }
    return sortItems(filtered, sortBy, {
      price: (c) => c.price,
      name: (c) => c.name,
      duration: (c) => c.duration,
    });
  }, [filters, sortBy]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <>
      <SEO
        title="Cruises"
        description="Browse luxury Mediterranean cruises from MSC, Costa, Royal Caribbean and more. Premium cabins with Neptune Quest coordination from Nairobi."
        path="/cruises"
      />

      <PageHero
        eyebrow="Cruises"
        title="Mediterranean Cruises"
        subtitle="8-day sailings and beyond — Interior, Ocean View, Balcony and Suite categories with Africa-to-Europe planning."
        slideSet="cruise"
      />

      <section className="section home-band">
        <div className="container">
          <Reveal className="nq-glass-panel" style={{ marginBottom: '1.5rem' }}>
            <InventoryNotice />
          </Reveal>
          <Reveal>
            <form className="nq-filter-bar nq-filter-bar--6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="cruise-dest">Destination</label>
                <select id="cruise-dest" className="form-input" value={filters.destination} onChange={(e) => updateFilter('destination', e.target.value)}>
                  <option value="all">Any destination</option>
                  <option value="Mediterranean">Mediterranean</option>
                  <option value="Greek">Greek Islands</option>
                  <option value="Adriatic">Adriatic</option>
                  <option value="Barcelona">Barcelona</option>
                  <option value="Athens">Athens</option>
                  <option value="Venice">Venice</option>
                </select>
              </div>
              <div>
                <label htmlFor="cruise-port">Departure port</label>
                <select id="cruise-port" className="form-input" value={filters.departurePort} onChange={(e) => updateFilter('departurePort', e.target.value)}>
                  <option value="all">Any port</option>
                  <option value="Genoa">Genoa</option>
                  <option value="Athens">Athens</option>
                  <option value="Venice">Venice</option>
                  <option value="Barcelona">Barcelona</option>
                  <option value="Civitavecchia">Civitavecchia</option>
                </select>
              </div>
              <div>
                <label htmlFor="cruise-line">Cruise line</label>
                <select id="cruise-line" className="form-input" value={filters.cruiseLine} onChange={(e) => updateFilter('cruiseLine', e.target.value)}>
                  <option value="all">Any line</option>
                  <option value="MSC">MSC Cruises</option>
                  <option value="Costa">Costa Cruises</option>
                  <option value="Royal">Royal Caribbean</option>
                  <option value="Norwegian">Norwegian</option>
                  <option value="Celebrity">Celebrity</option>
                  <option value="Princess">Princess</option>
                </select>
              </div>
              <div>
                <label htmlFor="cruise-duration">Max duration</label>
                <select id="cruise-duration" className="form-input" value={filters.duration} onChange={(e) => updateFilter('duration', e.target.value)}>
                  <option value="all">Any</option>
                  <option value="7">Up to 7 days</option>
                  <option value="8">Up to 8 days</option>
                  <option value="10">Up to 10 days</option>
                  <option value="14">Up to 14 days</option>
                </select>
              </div>
              <div>
                <label htmlFor="cruise-cabin">Cabin type</label>
                <select id="cruise-cabin" className="form-input" value={filters.cabinType} onChange={(e) => updateFilter('cabinType', e.target.value)}>
                  <option value="all">Any cabin</option>
                  <option value="interior">Interior</option>
                  <option value="oceanview">Ocean View</option>
                  <option value="balcony">Balcony</option>
                  <option value="suite">Suite</option>
                </select>
              </div>
              <div>
                <label htmlFor="cruise-month">Departure month</label>
                <select id="cruise-month" className="form-input" value={filters.departureMonth} onChange={(e) => updateFilter('departureMonth', e.target.value)}>
                  <option value="all">Any month</option>
                  <option value="2026-06">June 2026</option>
                  <option value="2026-07">July 2026</option>
                  <option value="2026-08">August 2026</option>
                  <option value="2026-09">September 2026</option>
                </select>
              </div>
            </form>
          </Reveal>

          <Reveal className="nq-toolbar">
            <p className="nq-toolbar__count">
              {results.length} sailing{results.length !== 1 ? 's' : ''} found
            </p>
            <SortSelect
              value={sortBy}
              onChange={setSortBy}
              options={[
                { value: 'featured', label: 'Featured' },
                { value: 'price-asc', label: 'Price: low to high' },
                { value: 'price-desc', label: 'Price: high to low' },
                { value: 'duration-asc', label: 'Duration: short to long' },
                { value: 'name-asc', label: 'Name A–Z' },
              ]}
            />
          </Reveal>

          {results.length === 0 ? (
            <EmptyState
              title="No cruises match your filters"
              message="Adjust your search criteria or speak with an advisor for bespoke sailings."
              action={<MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>}
            />
          ) : (
            <Stagger className="grid-3">
              {results.map((cruise) => (
                <RevealItem key={cruise.id}>
                  <ProductCard
                    to={`/cruises/${cruise.id}`}
                    image={cruise.image}
                    title={cruise.name}
                    subtitle={cruise.cruiseLine}
                    meta={`${cruise.durationLabel} · ${cruise.departurePort} · ${cruise.ship}`}
                    price={cruise.price}
                    currency={cruise.currency}
                    badge={cruise.durationLabel}
                  />
                </RevealItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>

      <section className="section section--immersive">
        <div className="container" style={{ textAlign: 'center' }}>
          <Reveal>
            <p className="section__eyebrow">Need a bespoke sailing?</p>
            <h2 className="section__title">Your cabin, your horizon</h2>
            <p className="section__lead" style={{ marginInline: 'auto' }}>
              Request a quote for suite upgrades, group departures, or installment-ready Mediterranean itineraries.
            </p>
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>
              <MagneticButton to="/tourism/packages" variant="ghost">Holiday Packages</MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      <TravelBridge
        title="Cruises connect to flights and tourism"
        lead="Add Nairobi or European flights, Kenya safari packages, or Scam-Shield arrival before embarkation — keep air and land in the same quote."
        showPackages={false}
      />
    </>
  );
}
