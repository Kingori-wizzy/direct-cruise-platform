import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import SortSelect from '../components/ui/SortSelect';
import { EmptyState } from '../components/ui/StateBlocks';
import { Reveal, Stagger, RevealItem } from '../components/motion/Reveal';
import MagneticButton from '../components/ui/MagneticButton';
import TravelBridge from '../components/travel/TravelBridge';
import InventoryNotice from '../components/ui/InventoryNotice';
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
        subtitle="Nairobi connections to Genoa, Barcelona, Athens, Rome and beyond — coordinated with your cruise, tourism package, student journey or business trip."
        image="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=900&fit=crop"
        videoKey="aviation"
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton to="/cruises" variant="ghost">Browse cruises</MagneticButton>
          <MagneticButton to="/tourism" variant="ghost">Tourism</MagneticButton>
          <MagneticButton to="/request-quote" variant="primary">Request quote</MagneticButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <Reveal className="nq-glass-panel">
            <InventoryNotice />
            <p className="section__eyebrow" style={{ marginTop: '1.25rem' }}>How flights fit the platform</p>
            <h2 className="section__title">Air travel that links every path</h2>
            <p>
              Flights are Open Entry: search indicative routes, then request a quote so advisors can confirm live fares,
              baggage and connection buffers. Use the same journey to attach Mediterranean cruises, Kenya tourism packages,
              student logistics or Scam-Shield arrival — without hopping between disconnected sites.
            </p>
            <div className="grid-3" style={{ marginTop: '1.25rem' }}>
              <div>
                <h3>Cruise embarkation</h3>
                <p>Time air arrivals into Genoa, Barcelona, Athens, Rome and other Mediterranean ports.</p>
              </div>
              <div>
                <h3>Kenya tourism</h3>
                <p>Inbound NBO + Wilson safari hops for Mara, Amboseli and coast itineraries.</p>
              </div>
              <div>
                <h3>Student &amp; business</h3>
                <p>Study-hub arrivals and trade-scout itineraries with transfer and insurance options.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <form className="nq-filter-bar nq-filter-bar--3" onSubmit={(e) => e.preventDefault()}>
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
          </Reveal>

          <Reveal className="nq-toolbar">
            <p className="nq-toolbar__count">
              {results.length} flight{results.length !== 1 ? 's' : ''} found
            </p>
            <SortSelect value={sortBy} onChange={setSortBy} />
          </Reveal>

          {results.length === 0 ? (
            <EmptyState
              title="No flights match your filters"
              message="Try adjusting destination or cabin class, or request a custom quote."
              action={<MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>}
            />
          ) : (
            <Stagger className="grid-2">
              {results.map((flight) => (
                <RevealItem key={flight.id}>
                  <Link to={`/flights/${flight.id}`} className="home-flight-card">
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
                </RevealItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>

      <TravelBridge
        title="From flights to cruises, tourism and arrival"
        lead="Continue to Mediterranean cruises, Kenya tourism packages, student logistics or Scam-Shield arrival — all from the same Neptune Quest journey."
      />
    </>
  );
}
