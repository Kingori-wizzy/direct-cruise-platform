import { useParams } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import ProductCard from '../components/ui/ProductCard';
import { Reveal, Stagger, RevealItem } from '../components/motion/Reveal';
import MagneticButton from '../components/ui/MagneticButton';
import { getDestinationById } from '../data/destinations';
import { cruises } from '../data/cruises';
import { packages } from '../data/packages';

export default function DestinationDetails() {
  const { id } = useParams();
  const destination = getDestinationById(id);

  if (!destination) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Destination not found</h1>
          <p>Explore our Mediterranean destinations or contact us for bespoke itinerary planning.</p>
          <MagneticButton to="/destinations" variant="primary">View destinations</MagneticButton>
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
        videoKey="city"
        compact
      />

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <div className="grid-2" style={{ marginBottom: '3rem' }}>
              <div className="nq-glass-panel">
                <h2>About {destination.name}</h2>
                <p>{destination.description}</p>
                <p>
                  Indicative flight or package guidance from{' '}
                  <strong>{destination.priceFrom.toLocaleString()} {destination.currency}</strong> per person.
                </p>
              </div>
              <div className="nq-glass-panel">
                <h3>Highlights</h3>
                <ul>
                  {destination.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <MagneticButton to="/request-quote" variant="primary" style={{ marginTop: '1.5rem' }}>
                  Plan a trip to {destination.name}
                </MagneticButton>
              </div>
            </div>
          </Reveal>

          {relatedCruises.length > 0 && (
            <>
              <Reveal>
                <h2>Cruises featuring {destination.name}</h2>
              </Reveal>
              <Stagger className="grid-3" style={{ marginTop: '1.5rem', marginBottom: '3rem' }}>
                {relatedCruises.map((cruise) => (
                  <RevealItem key={cruise.id}>
                    <ProductCard
                      to={`/cruises/${cruise.id}`}
                      image={cruise.image}
                      title={cruise.name}
                      subtitle={cruise.cruiseLine}
                      meta={cruise.durationLabel}
                      price={cruise.price}
                      currency={cruise.currency}
                    />
                  </RevealItem>
                ))}
              </Stagger>
            </>
          )}

          {relatedPackages.length > 0 && (
            <>
              <Reveal>
                <h2>Related Packages</h2>
              </Reveal>
              <Stagger className="grid-3" style={{ marginTop: '1.5rem' }}>
                {relatedPackages.map((pkg) => (
                  <RevealItem key={pkg.id}>
                    <ProductCard
                      to={`/packages/${pkg.id}`}
                      image={pkg.image}
                      title={pkg.name}
                      subtitle={pkg.destination}
                      meta={pkg.durationLabel}
                      price={pkg.priceFrom}
                      currency={pkg.currency}
                    />
                  </RevealItem>
                ))}
              </Stagger>
            </>
          )}
        </div>
      </section>
    </>
  );
}
