import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import SortSelect from '../components/ui/SortSelect';
import { EmptyState } from '../components/ui/StateBlocks';
import { filterFlights, airports } from '../data/flights';
import { sortItems } from '../utils/sortItems';

export default function Flights() {
  const [filters, setFilters] = useState({
    origin: 'NBO',
    destination: 'all',
    cabinClass: 'all',
  });
  const [sortBy, setSortBy] = useState('featured');

  const results = useMemo(() => {
    const filtered = filterFlights(filters);
    if (sortBy === 'featured') {
      return [...filtered].sort((a, b) => Number(b.featured) - Number(a.featured) || a.cabinClasses.economy - b.cabinClasses.economy);
    }
    return sortItems(filtered, sortBy, {
      price: (f) => f.cabinClasses.economy,
      name: (f) => `${f.airline} ${f.flightNumber}`,
    });
  }, [filters, sortBy]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <>
      <SEO
        title="Flights"
        description="Search flights from Nairobi to Mediterranean embarkation cities. Coordinated air travel for your Neptune Quest voyage."
        path="/flights"
      />

      <PageHero
        eyebrow="Flights"
        title="Flights to the Mediterranean"
        subtitle="Nairobi connections to Genoa, Barcelona, Athens, Rome and beyond — coordinated with your cruise or package."
        image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=900&fit=crop"
      />

      <section className="section">
        <div className="container">
          <form className="grid-3" style={{ marginBottom: '2rem', alignItems: 'end' }} onSubmit={(e) => e.preventDefault()}>
            <div>
              <label htmlFor="filter-origin">Origin</label>
              <select
                id="filter-origin"
                className="form-input"
                value={filters.origin}
                onChange={(e) => updateFilter('origin', e.target.value)}
              >
                {airports.filter((a) => a.code === 'NBO').map((a) => (
                  <option key={a.code} value={a.code}>{a.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="filter-destination">Destination</label>
              <select
                id="filter-destination"
                className="form-input"
                value={filters.destination}
                onChange={(e) => updateFilter('destination', e.target.value)}
              >
                <option value="all">All destinations</option>
                {airports.filter((a) => a.code !== 'NBO').map((a) => (
                  <option key={a.code} value={a.code}>{a.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="filter-cabin">Cabin class</label>
              <select
                id="filter-cabin"
                className="form-input"
                value={filters.cabinClass}
                onChange={(e) => updateFilter('cabinClass', e.target.value)}
              >
                <option value="all">All classes</option>
                <option value="economy">Economy</option>
                <option value="premium">Premium</option>
                <option value="business">Business</option>
              </select>
            </div>
          </form>

          <div className="nq-toolbar">
            <p className="nq-toolbar__count">
              {results.length} flight{results.length !== 1 ? 's' : ''} found
            </p>
            <SortSelect value={sortBy} onChange={setSortBy} />
          </div>

          {results.length === 0 ? (
            <EmptyState
              title="No flights match your filters"
              message="Try adjusting destination or cabin class, or request a custom quote."
              action={<Link to="/request-quote" className="btn btn--primary">Request Quote</Link>}
            />
          ) : (
            <div className="grid-2">
              {results.map((flight) => (
                <Link key={flight.id} to={`/flights/${flight.id}`} className="home-flight-card">
                  <div className="home-flight-card__route">
                    <strong>{flight.originCity} ({flight.origin})</strong>
                    <span className="home-flight-card__arrow" aria-hidden="true">→</span>
                    <strong>{flight.destinationCity} ({flight.destination})</strong>
                  </div>
                  <p className="home-flight-card__meta">
                    {flight.airline} · {flight.flightNumber} · Departs {flight.departureTime} · {flight.duration}
                    {flight.stops === 0 ? ' · Direct' : ` · ${flight.stops} stop`}
                  </p>
                  <p className="home-flight-card__meta">{flight.aircraft} · Baggage: {flight.baggage}</p>
                  <div className="home-flight-card__footer">
                    <span className="home-flight-card__price">
                      From {flight.cabinClasses.economy.toLocaleString()} {flight.currency}
                    </span>
                    <span className="section__eyebrow">View &amp; quote</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
