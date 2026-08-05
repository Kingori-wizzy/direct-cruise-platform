import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ProductCard from '../components/ui/ProductCard';
import SortSelect from '../components/ui/SortSelect';
import { EmptyState } from '../components/ui/StateBlocks';
import { filterPackages } from '../data/packages';
import { sortItems } from '../utils/sortItems';

export default function Packages() {
  const [filters, setFilters] = useState({
    destination: 'all',
    packageType: 'all',
    budget: 'all',
  });
  const [sortBy, setSortBy] = useState('featured');

  const results = useMemo(() => {
    const filtered = filterPackages(filters);
    if (sortBy === 'featured') {
      return [...filtered].sort((a, b) => Number(b.featured) - Number(a.featured) || a.priceFrom - b.priceFrom);
    }
    return sortItems(filtered, sortBy, {
      price: (p) => p.priceFrom,
      name: (p) => p.name,
    });
  }, [filters, sortBy]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <>
      <SEO
        title="Holiday Packages"
        description="All-inclusive Mediterranean cruise packages with flight coordination, hotel options and escrow-protected arrival from Nairobi."
        path="/packages"
      />

      <PageHero
        eyebrow="Packages"
        title="Holiday Packages"
        subtitle="Cruise, flight and hotel coordination in one seamless Africa-to-Europe journey."
        image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=900&fit=crop"
      />

      <section className="section">
        <div className="container">
          <form className="grid-3" style={{ marginBottom: '2rem' }} onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="pkg-dest">Destination</label>
              <select id="pkg-dest" className="form-input" value={filters.destination} onChange={(e) => updateFilter('destination', e.target.value)}>
                <option value="all">Any destination</option>
                <option value="Mediterranean">Western Mediterranean</option>
                <option value="Greek">Greek Islands</option>
                <option value="Adriatic">Adriatic Coast</option>
                <option value="Italy">Italy</option>
              </select>
            </div>
            <div>
              <label htmlFor="pkg-type">Package type</label>
              <select id="pkg-type" className="form-input" value={filters.packageType} onChange={(e) => updateFilter('packageType', e.target.value)}>
                <option value="all">Any type</option>
                <option value="flight-cruise">Flight + Cruise</option>
                <option value="flight-hotel">Flight + Hotel</option>
                <option value="cruise-hotel">Cruise + Hotel</option>
                <option value="complete">Complete Holiday</option>
                <option value="family">Family</option>
                <option value="romance">Romance</option>
              </select>
            </div>
            <div>
              <label htmlFor="pkg-budget">Budget</label>
              <select id="pkg-budget" className="form-input" value={filters.budget} onChange={(e) => updateFilter('budget', e.target.value)}>
                <option value="all">Any budget</option>
                <option value="value">Value</option>
                <option value="premium">Premium</option>
                <option value="luxury">Luxury</option>
              </select>
            </div>
          </form>

          <div className="nq-toolbar">
            <p className="nq-toolbar__count">
              {results.length} package{results.length !== 1 ? 's' : ''} found
            </p>
            <SortSelect value={sortBy} onChange={setSortBy} />
          </div>

          {results.length === 0 ? (
            <EmptyState
              title="No packages match your filters"
              message="Our advisors can tailor a bespoke package for your travel dates and budget."
              action={<Link to="/request-quote" className="btn btn--primary">Request Quote</Link>}
            />
          ) : (
            <div className="grid-3">
              {results.map((pkg) => (
                <ProductCard
                  key={pkg.id}
                  to={`/packages/${pkg.id}`}
                  image={pkg.image}
                  title={pkg.name}
                  subtitle={pkg.destination}
                  meta={`${pkg.durationLabel} · ${pkg.travellers} travellers`}
                  price={pkg.priceFrom}
                  currency={pkg.currency}
                  badge={pkg.budget}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
