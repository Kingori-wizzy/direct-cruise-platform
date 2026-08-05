import { Link, useParams } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ProductCard from '../components/ui/ProductCard';
import { getDestinationById } from '../data/destinations';
import { cruises } from '../data/cruises';
import { packages } from '../data/packages';

export default function DestinationDetails() {
  const { id } = useParams();
  const destination = getDestinationById(id);

  if (!destination) {
    return (
      <section className="section">
        <div className="container">
          <h1>Destination not found</h1>
          <p>Explore our Mediterranean destinations or contact us for bespoke itinerary planning.</p>
          <Link to="/destinations" className="btn btn--primary">View destinations</Link>
        </div>
      </section>
    );
  }

  const relatedCruises = cruises.filter(
    (c) =>
      c.departurePort.toLowerCase().includes(destination.name.toLowerCase()) ||
      c.destinations.some((d) => d.toLowerCase().includes(destination.name.split(' ')[0].toLowerCase()))
  ).slice(0, 3);

  const relatedPackages = packages.filter(
    (p) => p.destination.toLowerCase().includes(destination.region.toLowerCase()) ||
      p.destination.toLowerCase().includes(destination.name.toLowerCase())
  ).slice(0, 3);

  return (
    <>
      <SEO
        title={destination.name}
        description={destination.description}
        path={`/destinations/${destination.id}`}
        image={destination.heroImage}
      />

      <PageHero
        eyebrow={destination.region}
        title={destination.name}
        subtitle={destination.tagline}
        image={destination.heroImage}
      />

      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ marginBottom: '3rem' }}>
            <div>
              <h2>About {destination.name}</h2>
              <p>{destination.description}</p>
              <p>
                Indicative flight or package guidance from{' '}
                <strong>{destination.priceFrom.toLocaleString()} {destination.currency}</strong> per person.
              </p>
            </div>
            <div>
              <h3>Highlights</h3>
              <ul>
                {destination.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link to="/request-quote" className="btn btn--primary" style={{ marginTop: '1.5rem' }}>
                Plan a trip to {destination.name}
              </Link>
            </div>
          </div>

          {relatedCruises.length > 0 && (
            <>
              <h2>Cruises featuring {destination.name}</h2>
              <div className="grid-3" style={{ marginTop: '1.5rem', marginBottom: '3rem' }}>
                {relatedCruises.map((cruise) => (
                  <ProductCard
                    key={cruise.id}
                    to={`/cruises/${cruise.id}`}
                    image={cruise.image}
                    title={cruise.name}
                    subtitle={cruise.cruiseLine}
                    meta={cruise.durationLabel}
                    price={cruise.price}
                    currency={cruise.currency}
                  />
                ))}
              </div>
            </>
          )}

          {relatedPackages.length > 0 && (
            <>
              <h2>Related Packages</h2>
              <div className="grid-3" style={{ marginTop: '1.5rem' }}>
                {relatedPackages.map((pkg) => (
                  <ProductCard
                    key={pkg.id}
                    to={`/packages/${pkg.id}`}
                    image={pkg.image}
                    title={pkg.name}
                    subtitle={pkg.destination}
                    meta={pkg.durationLabel}
                    price={pkg.priceFrom}
                    currency={pkg.currency}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
