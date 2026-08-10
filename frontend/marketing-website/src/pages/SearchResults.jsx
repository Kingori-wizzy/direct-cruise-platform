import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ProductCard from '../components/ui/ProductCard';
import { EmptyState } from '../components/ui/StateBlocks';
import { Reveal } from '../components/motion/Reveal';
import MagneticButton from '../components/ui/MagneticButton';
import { filterFlights } from '../data/flights';
import { filterCruises } from '../data/cruises';
import { filterPackages } from '../data/packages';
import { discover, flattenDiscovery } from '../data/discovery';

const TYPE_LABELS = {
  all: 'Discover',
  tourism: 'Kenya Tourism',
  flights: 'Flights',
  cruises: 'Cruises',
  packages: 'Packages',
  destinations: 'Med Destinations',
  student: 'Student Logistics',
  business: 'Business Directory',
  workforce: 'Workforce Solutions',
  information: 'Travel Information',
};

export default function SearchResults() {
  const [searchParams] = useSearchParams();
  const type = searchParams.get('type') || 'all';
  const q = searchParams.get('q') || '';

  const flightFilters = useMemo(() => ({
    origin: searchParams.get('origin') || undefined,
    destination: searchParams.get('destination') || undefined,
    cabinClass: searchParams.get('cabinClass') || 'all',
  }), [searchParams]);

  const cruiseFilters = useMemo(() => ({
    destination: searchParams.get('destination') || 'all',
    departurePort: searchParams.get('departurePort') || 'all',
    cruiseLine: searchParams.get('cruiseLine') || 'all',
    duration: searchParams.get('duration') || 'all',
    cabinType: searchParams.get('cabinType') || 'all',
    departureMonth: searchParams.get('departureMonth') || 'all',
  }), [searchParams]);

  const packageFilters = useMemo(() => ({
    destination: searchParams.get('destination') || 'all',
    packageType: searchParams.get('packageType') || 'all',
    budget: searchParams.get('budget') || 'all',
  }), [searchParams]);

  const flightResults = useMemo(() => filterFlights(flightFilters), [flightFilters]);
  const cruiseResults = useMemo(() => filterCruises(cruiseFilters), [cruiseFilters]);
  const packageResults = useMemo(() => filterPackages(packageFilters), [packageFilters]);
  const discovery = useMemo(() => discover(q, type === 'flights' || type === 'cruises' || type === 'packages' ? 'none' : type), [q, type]);
  const omniResults = useMemo(() => {
    if (type === 'flights' || type === 'cruises' || type === 'packages') return [];
    if (type === 'all') return flattenDiscovery(discover(q, 'all'));
    return flattenDiscovery(discovery);
  }, [type, q, discovery]);

  const resultCount =
    type === 'flights'
      ? flightResults.length
      : type === 'cruises'
        ? cruiseResults.length
        : type === 'packages'
          ? packageResults.length
          : omniResults.length;

  const groupedOmniResults = useMemo(() => {
    const order = ['flights', 'cruises', 'packages', 'destinations', 'tourism', 'student', 'business', 'workforce', 'information'];
    const buckets = new Map();

    omniResults.forEach((item) => {
      if (!buckets.has(item.type)) buckets.set(item.type, []);
      buckets.get(item.type).push(item);
    });

    return [...buckets.entries()]
      .sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]))
      .map(([key, items]) => ({ key, label: TYPE_LABELS[key] || key, items }));
  }, [omniResults]);

  return (
    <>
      <SEO
        title={`Search — ${TYPE_LABELS[type] || 'Discover'}`}
        description="Neptune Quest Open Entry discovery across travel, student logistics and business directory."
        path={`/search?${searchParams.toString()}`}
        noindex
      />

      <PageHero
        eyebrow="Open Entry Search"
        title={TYPE_LABELS[type] || 'Search Results'}
        subtitle={
          q
            ? `${resultCount} result${resultCount !== 1 ? 's' : ''} for “${q}”`
            : `${resultCount} result${resultCount !== 1 ? 's' : ''} matching your criteria`
        }
        compact
        videoKey="ocean"
      />

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <nav className="nq-pill-tabs" aria-label="Search categories">
              {Object.entries(TYPE_LABELS).map(([key, label]) => (
                <Link
                  key={key}
                  to={q ? `/search?type=${key}&q=${encodeURIComponent(q)}` : `/search?type=${key}`}
                  className={`btn${type === key ? ' btn--primary' : ' btn--outline'}`}
                  aria-current={type === key ? 'page' : undefined}
                >
                  {label}
                </Link>
              ))}
            </nav>
          </Reveal>

          {type === 'flights' && (
            flightResults.length === 0 ? (
              <EmptyState title="No flights found" message="Adjust filters or request a custom quote." action={<MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>} />
            ) : (
              <div className="grid-2">
                {flightResults.map((flight) => (
                  <Link key={flight.id} to={`/flights/${flight.id}`} className="home-flight-card">
                    <div className="home-flight-card__route">
                      <strong>{flight.originCity}</strong>
                      <span className="home-flight-card__arrow" aria-hidden="true">→</span>
                      <strong>{flight.destinationCity}</strong>
                    </div>
                    <p className="home-flight-card__meta">{flight.airline} · {flight.flightNumber} · {flight.duration}</p>
                    <div className="home-flight-card__footer">
                      <span className="home-flight-card__price">From {flight.cabinClasses.economy.toLocaleString()} {flight.currency}</span>
                      <span className="section__eyebrow">View</span>
                    </div>
                  </Link>
                ))}
              </div>
            )
          )}

          {type === 'cruises' && (
            cruiseResults.length === 0 ? (
              <EmptyState title="No cruises found" action={<MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>} />
            ) : (
              <div className="grid-3">
                {cruiseResults.map((cruise) => (
                  <ProductCard key={cruise.id} to={`/cruises/${cruise.id}`} image={cruise.image} title={cruise.name} subtitle={cruise.cruiseLine} meta={cruise.durationLabel} price={cruise.price} currency={cruise.currency} />
                ))}
              </div>
            )
          )}

          {type === 'packages' && (
            packageResults.length === 0 ? (
              <EmptyState title="No packages found" action={<MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>} />
            ) : (
              <div className="grid-3">
                {packageResults.map((pkg) => (
                  <ProductCard key={pkg.id} to={`/packages/${pkg.id}`} image={pkg.image} title={pkg.name} subtitle={pkg.destination} meta={pkg.type} price={pkg.priceFrom} currency={pkg.currency} />
                ))}
              </div>
            )
          )}

          {!['flights', 'cruises', 'packages'].includes(type) && (
            omniResults.length === 0 ? (
              <EmptyState
                title="No matches yet"
                message="Try a broader phrase — for example “student flights”, “MSC cruise”, or “construction Nairobi”."
                action={<MagneticButton to="/" variant="primary">Back to discovery</MagneticButton>}
              />
            ) : (
              groupedOmniResults.map((group) => (
                <section key={group.key} className="nq-result-group" aria-labelledby={`group-${group.key}`}>
                  <div className="nq-result-group__header">
                    <h2 id={`group-${group.key}`} className="section__title">{group.label}</h2>
                    <span className="section__eyebrow">{group.items.length} result{group.items.length !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="grid-2">
                    {group.items.map((item) => (
                      <Link key={`${item.type}-${item.id}`} to={item.path} className="home-flight-card">
                        <p className="section__eyebrow">{item.type}</p>
                        <h3 style={{ marginBottom: '0.35rem' }}>{item.title}</h3>
                        <p className="home-flight-card__meta">{item.subtitle}</p>
                        <div className="home-flight-card__footer">
                          <span>{item.meta}</span>
                          <span className="section__eyebrow">Open</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              ))
            )
          )}
        </div>
      </section>
    </>
  );
}
