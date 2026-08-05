import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import { Reveal, Stagger, RevealItem } from '../components/motion/Reveal';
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
        videoKey="city"
      />

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <p className="section__lead" style={{ marginBottom: '2rem' }}>
              From Nairobi to the Mediterranean — discover ports and cities that shape unforgettable sailings.
            </p>
          </Reveal>
          <Stagger className="grid-3">
            {destinations.map((dest) => (
              <RevealItem key={dest.id}>
                <Link to={`/destinations/${dest.id}`} className="home-dest-card">
                  <div className="home-dest-card__media">
                    <img src={dest.image} alt={dest.name} loading="lazy" />
                    <div className="home-dest-card__veil" />
                  </div>
                  <div className="home-dest-card__body">
                    <h3>{dest.name}</h3>
                    <p>{dest.tagline}</p>
                    <span className="section__eyebrow">From {dest.priceFrom.toLocaleString()} {dest.currency}</span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
