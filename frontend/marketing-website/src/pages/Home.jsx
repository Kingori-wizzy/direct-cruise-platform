import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import TravelSearch from '../components/search/TravelSearch';
import ProductCard from '../components/ui/ProductCard';
import { brand } from '../brand/brand';
import { destinations } from '../data/destinations';
import { cruises } from '../data/cruises';
import { flights } from '../data/flights';
import { packages } from '../data/packages';
import { offers, blogPosts, testimonials, partners, whyChoose } from '../data/content';
import { subscribeNewsletter } from '../services/api';
import './Home.css';

export default function Home() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState(null);
  const [newsletterLoading, setNewsletterLoading] = useState(false);

  const featuredDestinations = destinations.slice(0, 6);
  const featuredCruises = cruises.filter((c) => c.featured).slice(0, 4);
  const featuredFlights = flights.filter((f) => f.featured).slice(0, 4);
  const featuredOffers = offers.filter((o) => o.featured).slice(0, 3);
  const featuredPackages = packages.filter((p) => p.featured).slice(0, 4);
  const latestPosts = blogPosts.slice(0, 3);

  const handleNewsletter = async (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterLoading(true);
    setNewsletterStatus(null);
    try {
      await subscribeNewsletter(newsletterEmail.trim());
      setNewsletterStatus('success');
      setNewsletterEmail('');
    } catch {
      setNewsletterStatus('error');
    } finally {
      setNewsletterLoading(false);
    }
  };

  return (
    <>
      <SEO
        description={`${brand.tagline} — ${brand.valueProposition}. Premium Mediterranean cruises, flights and packages from Nairobi.`}
        path="/"
      />

      <section className="home-hero" aria-labelledby="home-hero-heading">
        <div className="home-hero__media" aria-hidden="true" />
        <div className="home-hero__overlay" aria-hidden="true" />
        <div className="container home-hero__content nq-fade-up">
          <p className="home-hero__brand" id="home-hero-heading">
            {brand.name}
            <span className="home-hero__tagline">{brand.tagline}</span>
          </p>
          <h2 className="home-hero__headline">{brand.valueProposition}</h2>
          <p className="home-hero__support">
            One Open Entry hub for cruises, flights, student logistics and cross-border business — discover what you need, then branch into the right path.
          </p>
          <div className="home-hero__actions">
            <a href="#discover" className="btn btn--primary">Start discovering</a>
            <Link to="/request-quote" className="btn btn--ghost">Request a Quote</Link>
          </div>
        </div>
      </section>

      <section id="discover" className="container home-hero__search" aria-label="Open Entry discovery search">
        <TravelSearch initialTab="all" />
      </section>

      <section className="section" aria-labelledby="paths-heading">
        <div className="container">
          <div className="home-section-header">
            <div>
              <p className="section__eyebrow">Three Paths</p>
              <h2 id="paths-heading" className="section__title">Choose Your Journey</h2>
              <p className="section__lead">After discovery, Neptune Quest branches into tailored tools for travel, students and business.</p>
            </div>
          </div>
          <div className="grid-3">
            <Link to="/cruises" className="home-path-card">
              <p className="section__eyebrow">Path A</p>
              <h3>Luxury Cruise & Tourism</h3>
              <p>Cabin tiers, holiday packages and 3-month installment-ready quotes — plus Scam-Shield arrival protection.</p>
              <span className="section__eyebrow">Explore travel</span>
            </Link>
            <Link to="/student" className="home-path-card">
              <p className="section__eyebrow">Path B</p>
              <h3>Student Logistics</h3>
              <p>For already-admitted students: flights, insurance, airport routing and safe arrival — not admissions.</p>
              <span className="section__eyebrow">Student hub</span>
            </Link>
            <Link to="/business" className="home-path-card">
              <p className="section__eyebrow">Path C</p>
              <h3>Business Directory</h3>
              <p>Search vetted companies across Africa and Europe, then request concierge business travel support.</p>
              <span className="section__eyebrow">Browse directory</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="destinations-heading">
        <div className="container">
          <div className="home-section-header">
            <div>
              <p className="section__eyebrow">Destinations</p>
              <h2 id="destinations-heading" className="section__title">Featured Destinations</h2>
              <p className="section__lead">Embarkation cities and iconic ports across the Mediterranean.</p>
            </div>
            <Link to="/destinations" className="btn btn--outline">View all</Link>
          </div>
          <div className="grid-3">
            {featuredDestinations.map((dest) => (
              <Link key={dest.id} to={`/destinations/${dest.id}`} className="home-dest-card">
                <img src={dest.image} alt={dest.name} loading="lazy" />
                <div className="home-dest-card__body">
                  <h3>{dest.name}</h3>
                  <p>{dest.tagline}</p>
                  <span className="section__eyebrow">From {dest.priceFrom.toLocaleString()} {dest.currency}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="cruises-heading">
        <div className="container">
          <div className="home-section-header">
            <div>
              <p className="section__eyebrow">Cruises</p>
              <h2 id="cruises-heading" className="section__title">Featured Sailings</h2>
              <p className="section__lead">Premium cabin options on the Mediterranean&apos;s finest lines.</p>
            </div>
            <Link to="/cruises" className="btn btn--ghost">Browse cruises</Link>
          </div>
          <div className="grid-3">
            {featuredCruises.map((cruise) => (
              <ProductCard
                key={cruise.id}
                to={`/cruises/${cruise.id}`}
                image={cruise.image}
                title={cruise.name}
                subtitle={cruise.cruiseLine}
                meta={`${cruise.durationLabel} · ${cruise.departurePort}`}
                price={cruise.price}
                currency={cruise.currency}
                badge={cruise.durationLabel}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="flights-heading">
        <div className="container">
          <div className="home-section-header">
            <div>
              <p className="section__eyebrow">Flights</p>
              <h2 id="flights-heading" className="section__title">Featured Flights</h2>
              <p className="section__lead">Nairobi connections to Mediterranean embarkation hubs.</p>
            </div>
            <Link to="/flights" className="btn btn--outline">Search flights</Link>
          </div>
          <div className="grid-2">
            {featuredFlights.map((flight) => (
              <Link key={flight.id} to={`/flights/${flight.id}`} className="home-flight-card">
                <div className="home-flight-card__route">
                  <strong>{flight.originCity}</strong>
                  <span className="home-flight-card__arrow" aria-hidden="true">→</span>
                  <strong>{flight.destinationCity}</strong>
                </div>
                <p className="home-flight-card__meta">
                  {flight.airline} · {flight.flightNumber} · {flight.duration}
                  {flight.stops === 0 ? ' · Direct' : ` · ${flight.stops} stop`}
                </p>
                <div className="home-flight-card__footer">
                  <span className="home-flight-card__price">
                    From {flight.cabinClasses.economy.toLocaleString()} {flight.currency}
                  </span>
                  <span className="section__eyebrow">View details</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="offers-heading">
        <div className="container">
          <div className="home-section-header">
            <div>
              <p className="section__eyebrow">Offers</p>
              <h2 id="offers-heading" className="section__title">Special Offers</h2>
              <p className="section__lead">Seasonal promotions and preferential cabin guidance.</p>
            </div>
            <Link to="/offers" className="btn btn--outline">All offers</Link>
          </div>
          <div className="grid-3" style={{ gap: '1.5rem' }}>
            {featuredOffers.map((offer) => (
              <article key={offer.id} className="home-offer-card">
                <img src={offer.image} alt="" loading="lazy" />
                <div className="home-offer-card__body">
                  <span className="home-offer-card__badge">{offer.discountLabel}</span>
                  <h3>{offer.title}</h3>
                  <p>{offer.subtitle}</p>
                  <Link to="/request-quote" className="btn btn--primary" style={{ marginTop: '1rem', alignSelf: 'flex-start' }}>
                    {offer.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="why-heading">
        <div className="container">
          <p className="section__eyebrow">Why Neptune Quest</p>
          <h2 id="why-heading" className="section__title">Why Choose Us</h2>
          <p className="section__lead">Africa-to-Europe expertise with a luxury maritime identity.</p>
          <div className="home-why-grid" style={{ marginTop: '2rem' }}>
            {whyChoose.map((item) => (
              <div key={item.title} className="home-why-item">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="packages-heading">
        <div className="container">
          <div className="home-section-header">
            <div>
              <p className="section__eyebrow">Packages</p>
              <h2 id="packages-heading" className="section__title">Popular Experiences</h2>
              <p className="section__lead">All-inclusive packages with flights, hotels and cruise coordination.</p>
            </div>
            <Link to="/packages" className="btn btn--outline">View packages</Link>
          </div>
          <div className="grid-3">
            {featuredPackages.map((pkg) => (
              <ProductCard
                key={pkg.id}
                to={`/packages/${pkg.id}`}
                image={pkg.image}
                title={pkg.name}
                subtitle={pkg.destination}
                meta={pkg.durationLabel}
                price={pkg.priceFrom}
                currency={pkg.currency}
                badge={pkg.budget}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="partners-heading">
        <div className="container">
          <p className="section__eyebrow">Partners</p>
          <h2 id="partners-heading" className="section__title">Trusted Cruise &amp; Airline Partners</h2>
          <div className="home-partners" style={{ marginTop: '2rem' }}>
            {partners.map((partner) => (
              <div key={partner.name} className="home-partner" title={partner.name}>
                {partner.initials}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="testimonials-heading">
        <div className="container">
          <p className="section__eyebrow">Testimonials</p>
          <h2 id="testimonials-heading" className="section__title">What Travellers Say</h2>
          <div className="grid-3" style={{ marginTop: '2rem' }}>
            {testimonials.map((t) => (
              <figure key={t.id} className="home-testimonial">
                <div className="home-testimonial__stars" aria-label={`${t.rating} out of 5 stars`}>
                  {'★'.repeat(t.rating)}
                </div>
                <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption>
                  <cite>{t.name} — {t.location}</cite>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="blog-heading">
        <div className="container">
          <div className="home-section-header">
            <div>
              <p className="section__eyebrow">Journal</p>
              <h2 id="blog-heading" className="section__title">Latest from the Blog</h2>
            </div>
            <Link to="/blog" className="btn btn--outline">Read all</Link>
          </div>
          <div className="grid-3">
            {latestPosts.map((post) => (
              <Link key={post.id} to={`/blog/${post.id}`} className="home-blog-card">
                <img src={post.image} alt="" loading="lazy" />
                <div className="home-blog-card__body">
                  <p className="home-blog-card__meta">{post.category} · {post.date}</p>
                  <h3>{post.title}</h3>
                  <p style={{ flex: 1 }}>{post.excerpt}</p>
                  <span className="section__eyebrow">Read article</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="newsletter-heading">
        <div className="container">
          <div className="home-newsletter">
            <p className="section__eyebrow">Newsletter</p>
            <h2 id="newsletter-heading" className="section__title">Sail Beyond Horizons</h2>
            <p className="section__lead">Receive Mediterranean sailing inspiration, offers and planning tips.</p>
            <form className="home-newsletter__form" onSubmit={handleNewsletter} noValidate>
              <label htmlFor="newsletter-email" className="visually-hidden">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                className="form-input"
                placeholder="your@email.com"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn btn--primary" disabled={newsletterLoading}>
                {newsletterLoading ? 'Subscribing…' : 'Subscribe'}
              </button>
            </form>
            {newsletterStatus === 'success' && (
              <p className="alert alert-success" role="status" style={{ marginTop: '1rem' }}>
                Thank you for subscribing. We will be in touch with curated updates.
              </p>
            )}
            {newsletterStatus === 'error' && (
              <p className="alert alert-error" role="alert" style={{ marginTop: '1rem' }}>
                Unable to subscribe right now. Please email us at {brand.email}.
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="home-contact-cta">
            <h2>Ready to Plan Your Voyage?</h2>
            <p>
              Speak with our advisors for a personalised quote — cruises, flights and packages coordinated from Nairobi to the Mediterranean.
            </p>
            <div className="home-contact-cta__actions">
              <Link to="/request-quote" className="btn btn--primary">Request Quote</Link>
              <Link to="/contact" className="btn btn--ghost">Contact Us</Link>
              <a href={brand.phoneHref} className="btn btn--ghost">{brand.phone}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
