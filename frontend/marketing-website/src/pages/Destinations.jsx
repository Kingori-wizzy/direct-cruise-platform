import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import { destinations } from '../data/destinations';

export default function Destinations() {
  return (
    <>
      <SEO
        title="Destinations"
        description="Explore Mediterranean embarkation cities and iconic ports — Barcelona, Athens, Rome, Venice, Santorini and more."
        path="/destinations"
      />

      <PageHero
        eyebrow="Destinations"
        title="Mediterranean Destinations"
        subtitle="Embarkation hubs, island jewels and coastal gateways for your Neptune Quest voyage."
        image="https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=1920&h=900&fit=crop"
      />

      <section className="section">
        <div className="container">
          <p className="section__lead" style={{ marginBottom: '2rem' }}>
            From Nairobi to the Mediterranean — discover ports and cities that shape unforgettable sailings.
          </p>
          <div className="grid-3">
            {destinations.map((dest) => (
              <Link key={dest.id} to={`/destinations/${dest.id}`} className="home-dest-card">
                <img src={dest.image} alt={dest.name} loading="lazy" />
                <div className="home-dest-card__body">
                  <p className="section__eyebrow">{dest.region}</p>
                  <h3>{dest.name}, {dest.country}</h3>
                  <p>{dest.tagline}</p>
                  <span className="section__eyebrow">From {dest.priceFrom.toLocaleString()} {dest.currency}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
