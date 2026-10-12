import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import TravelSearch from '../components/search/TravelSearch';
import ProductCard from '../components/ui/ProductCard';
import CinematicHero from '../components/media/CinematicHero';
import MagneticButton from '../components/ui/MagneticButton';
import { Reveal, Stagger, RevealItem } from '../components/motion/Reveal';
import { brand } from '../brand/brand';
import { getHeroSlides } from '../data/media';
import { destinations } from '../data/destinations';
import { cruises } from '../data/cruises';
import { flights } from '../data/flights';
import { packages } from '../data/packages';
import { offers, blogPosts, testimonials, partners, whyChoose } from '../data/content';
import { subscribeNewsletter } from '../services/api';
import InventoryNotice from '../components/ui/InventoryNotice';
import './Home.css';

export default function Home() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState(null);
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const journeySlides = getHeroSlides('journey');

  const featuredDestinations = destinations.slice(0, 6);
  const featuredCruises = cruises.filter((c) => c.featured).slice(0, 3);
  const featuredFlights = flights.filter((f) => f.featured).slice(0, 4);
  const featuredOffers = offers.filter((o) => o.featured).slice(0, 3);
  const featuredPackages = packages.filter((p) => p.featured).slice(0, 3);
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

      <CinematicHero
        slides={journeySlides}
        slideInterval={5200}
        align="center"
        eyebrow={brand.tagline}
        brandTitle
        title={brand.name}
        subtitle="Premium travel from Nairobi — Kenya tourism, Mediterranean cruises, flights, student logistics, business travel and ethical Global Workforce Solutions. Explore, then request a quote or WhatsApp an advisor."
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton href="#journeys" variant="primary">
            Explore services
          </MagneticButton>
          <MagneticButton to="/request-quote" variant="ghost">
            Request a Quote
          </MagneticButton>
          <MagneticButton href={brand.whatsappHref} variant="ghost">
            WhatsApp advisor
          </MagneticButton>
        </div>
      </CinematicHero>

      <section className="section" style={{ paddingTop: '1.5rem', paddingBottom: '0.5rem' }} aria-label="Company trust signals">
        <div className="container">
          <div className="grid-4" style={{ gap: '1rem' }}>
            {[
              { label: 'Based in', value: brand.location },
              { label: 'Directors', value: brand.directors.map((d) => d.name).join(' · ') },
              { label: 'Response', value: 'Quote guidance in 24–48h' },
              { label: 'Contact', value: brand.whatsapp },
            ].map((item) => (
              <div key={item.label} className="home-why-item" style={{ textAlign: 'center', padding: '1rem' }}>
                <p className="section__eyebrow">{item.label}</p>
                <p style={{ margin: 0, fontWeight: 600 }}>{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="discover" className="container home-search-dock" aria-label="Open Entry discovery search">
        <TravelSearch initialTab="all" />
        <div className="nq-glass-panel" style={{ marginTop: '1rem' }}>
          <InventoryNotice />
        </div>
      </section>

      <section id="journeys" className="section home-paths" aria-labelledby="paths-heading">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Journeys</p>
              <h2 id="paths-heading" className="section__title">Choose Your Journey</h2>
              <p className="section__lead">Kenya tourism, Mediterranean cruises, student logistics, business travel and global workforce solutions — discover, then branch.</p>
            </div>
          </Reveal>
          <Stagger className="grid-3">
            {[
              { to: '/tourism', path: 'Tourism', title: 'Tourism Experiences', text: 'Kenya, hotels, holiday packages, safaris, stays & lodges and travel guides — our African tourism pillar.' },
              { to: '/cruises', path: 'Path A', title: 'Luxury Cruises', text: 'Cabin tiers, Mediterranean sailings and installment-ready quotes — plus Scam-Shield arrival protection.' },
              { to: '/student', path: 'Path B', title: 'Student Logistics', text: 'For already-admitted students: flights, insurance, airport routing and safe arrival — not admissions.' },
              { to: '/business', path: 'Path C', title: 'Business Directory', text: 'Search vetted companies across Africa and Europe, then request concierge business travel support.' },
              { to: '/workforce', path: 'Path D', title: 'Global Workforce Solutions', text: 'Unlocking Kenya’s world-class talent for global employers — ethical recruitment, Cyprus placements, and Royal Caribbean Group onboarding.' },
            ].map((item) => (
              <RevealItem key={item.to}>
                <Link to={item.to} className="home-path-card">
                  <p className="section__eyebrow">{item.path}</p>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <span className="home-path-card__cta">Enter path →</span>
                </Link>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section" aria-labelledby="destinations-heading">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Destinations</p>
              <h2 id="destinations-heading" className="section__title">Featured Destinations</h2>
              <p className="section__lead">Embarkation cities and iconic ports across the Mediterranean.</p>
            </div>
            <Link to="/destinations" className="btn btn--outline">View all</Link>
          </Reveal>
          <Stagger className="grid-3">
            {featuredDestinations.map((dest) => (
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

      <section className="section home-band" aria-labelledby="flights-heading">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Flights</p>
              <h2 id="flights-heading" className="section__title">Featured Flights</h2>
              <p className="section__lead">Nairobi connections to Mediterranean embarkation hubs.</p>
            </div>
            <Link to="/flights" className="btn btn--outline">Search flights</Link>
          </Reveal>
          <Stagger className="grid-2">
            {featuredFlights.map((flight) => (
              <RevealItem key={flight.id}>
                <Link to={`/flights/${flight.id}`} className="home-flight-card">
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
                    <span className="section__eyebrow">View</span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--immersive" aria-labelledby="cruises-heading">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Cruises</p>
              <h2 id="cruises-heading" className="section__title">Featured Sailings</h2>
              <p className="section__lead">Premium cabin options on the Mediterranean&apos;s finest lines.</p>
            </div>
            <Link to="/cruises" className="btn btn--ghost">Browse cruises</Link>
          </Reveal>
          <Stagger className="grid-3">
            {featuredCruises.map((cruise) => (
              <RevealItem key={cruise.id}>
                <ProductCard
                  to={`/cruises/${cruise.id}`}
                  image={cruise.image}
                  title={cruise.name}
                  subtitle={cruise.cruiseLine}
                  meta={`${cruise.durationLabel} · ${cruise.departurePort}`}
                  price={cruise.price}
                  currency={cruise.currency}
                  badge={cruise.durationLabel}
                />
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section" aria-labelledby="packages-heading">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Holiday Packages</p>
              <h2 id="packages-heading" className="section__title">Curated Experiences</h2>
              <p className="section__lead">Flight + cruise, hotel combinations and complete holiday packages.</p>
            </div>
            <Link to="/tourism/packages" className="btn btn--outline">View packages</Link>
          </Reveal>
          <Stagger className="grid-3">
            {featuredPackages.map((pkg) => (
              <RevealItem key={pkg.id}>
                <ProductCard
                  to={`/packages/${pkg.id}`}
                  image={pkg.image}
                  title={pkg.name}
                  subtitle={pkg.destination}
                  meta={pkg.durationLabel}
                  price={pkg.priceFrom}
                  currency={pkg.currency}
                  badge={pkg.type.replace(/-/g, ' + ')}
                />
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section home-band" aria-labelledby="experiences-heading">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Travel Experiences</p>
            <h2 id="experiences-heading" className="section__title">Why Travellers Choose Neptune Quest</h2>
          </Reveal>
          <Stagger className="home-why-grid" style={{ marginTop: '2rem' }}>
            {whyChoose.map((item) => (
              <RevealItem key={item.title}>
                <div className="home-why-item">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section" aria-labelledby="offers-heading">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Offers</p>
              <h2 id="offers-heading" className="section__title">Limited Season Moments</h2>
            </div>
            <Link to="/offers" className="btn btn--outline">All offers</Link>
          </Reveal>
          <Stagger className="grid-3">
            {featuredOffers.map((offer) => (
              <RevealItem key={offer.id}>
                <article className="home-offer-card">
                  <img src={offer.image} alt="" loading="lazy" />
                  <div className="home-offer-card__body">
                    <span className="home-offer-card__badge">{offer.discountLabel}</span>
                    <h3>{offer.title}</h3>
                    <p>{offer.subtitle}</p>
                    <MagneticButton to="/request-quote" variant="primary" className="home-offer-card__cta">
                      {offer.cta}
                    </MagneticButton>
                  </div>
                </article>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--immersive" aria-labelledby="testimonials-heading">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Testimonials</p>
            <h2 id="testimonials-heading" className="section__title">Stories from the Sea</h2>
          </Reveal>
          <Stagger className="grid-3" style={{ marginTop: '2rem' }}>
            {testimonials.map((t) => (
              <RevealItem key={t.id}>
                <figure className="home-testimonial">
                  <div className="home-testimonial__stars" aria-label={`${t.rating} out of 5 stars`}>
                    {'★'.repeat(t.rating)}
                  </div>
                  <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption>
                    <cite>{t.name} — {t.location}</cite>
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section" aria-labelledby="partners-heading">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Partners</p>
            <h2 id="partners-heading" className="section__title">Cruise &amp; Airline Brands We Work With</h2>
            <p className="section__lead">
              Brand names indicate travel categories we coordinate for clients. Royal Caribbean Group supplier onboarding is in progress — not presented as a live exclusive partnership.
            </p>
          </Reveal>
          <div className="home-partners" style={{ marginTop: '2rem' }}>
            {partners.map((partner) => (
              <div key={partner.name} className="home-partner" title={partner.name}>
                {partner.initials}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-band" aria-labelledby="blog-heading">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Inspiration</p>
              <h2 id="blog-heading" className="section__title">Travel Journal</h2>
            </div>
            <Link to="/blog" className="btn btn--outline">Read all</Link>
          </Reveal>
          <Stagger className="grid-3">
            {latestPosts.map((post) => (
              <RevealItem key={post.id}>
                <Link to={`/blog/${post.id}`} className="home-blog-card">
                  <img src={post.image} alt="" loading="lazy" />
                  <div className="home-blog-card__body">
                    <p className="home-blog-card__meta">{post.category} · {post.date}</p>
                    <h3>{post.title}</h3>
                    <p style={{ flex: 1 }}>{post.excerpt}</p>
                    <span className="section__eyebrow">Read article</span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--immersive" aria-labelledby="newsletter-heading">
        <div className="container">
          <Reveal className="home-newsletter">
            <p className="section__eyebrow">Newsletter</p>
            <h2 id="newsletter-heading" className="section__title">Sail Beyond Horizons</h2>
            <p className="section__lead">Mediterranean sailing inspiration, offers and planning tips — delivered with care.</p>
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
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="home-contact-cta">
            <h2>Ready to Plan Your Voyage?</h2>
            <p>
              Speak with our advisors for a personalised quote — cruises, flights and packages coordinated from Nairobi to the Mediterranean.
            </p>
            <div className="home-contact-cta__actions">
              <MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>
              <MagneticButton href={brand.whatsappHref} variant="ghost">WhatsApp</MagneticButton>
              <MagneticButton to="/about#contact" variant="ghost">Contact Us</MagneticButton>
              <MagneticButton href={brand.phoneHref} variant="ghost">{brand.phone}</MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
