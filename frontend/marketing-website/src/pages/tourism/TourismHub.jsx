import { Link } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import MagneticButton from '../../components/ui/MagneticButton';
import TravelBridge from '../../components/travel/TravelBridge';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import {
  getFeaturedCountries,
  getFlagshipCountry,
  getDestinationsByCountry,
  getSafarisByCountry,
  getAccommodationsByCountry,
  getGuidesByCountry,
  tourismCategories,
} from '../../data/tourism';
import { packages } from '../../data/packages';
import './tourism.css';

export default function TourismHub() {
  const flagship = getFlagshipCountry();
  const flagshipSlug = flagship?.slug || 'kenya';
  const flagshipBase = `/tourism/${flagshipSlug}`;

  const TOURISM_SECTIONS = [
    {
      to: flagshipBase,
      label: flagship?.name || 'Kenya',
      eyebrow: 'Flagship country',
      text: 'Parks, reserves, coast, highlands and cities — the complete travel canvas with cinematic destination pages.',
      image: flagship?.heroImage || 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop&q=80',
    },
    {
      to: '/tourism/hotels',
      label: 'Hotels',
      eyebrow: 'City & resort',
      text: 'Luxury hotels, boutique stays, beach resorts and conference properties with enquiry-led booking.',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop&q=80',
    },
    {
      to: '/tourism/packages',
      label: 'Holiday Packages',
      eyebrow: 'Combined journeys',
      text: 'Flight + cruise, safari + beach, and complete holidays modularly designed for one seamless quote.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop&q=80',
    },
    {
      to: `${flagshipBase}/safaris`,
      label: 'Safari Experiences',
      eyebrow: 'Wildlife',
      text: 'Migration classics, family Rift Valley adventures, private rhino escapes and photography safaris.',
      image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&h=600&fit=crop&q=80',
    },
    {
      to: `${flagshipBase}/stays`,
      label: 'Stays & Lodges',
      eyebrow: 'Camps & lodges',
      text: 'Safari lodges, luxury camps, eco lodges and lakeside resorts across conservation landscapes.',
      image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop&q=80',
    },
    {
      to: `${flagshipBase}/guides`,
      label: 'Travel Guides',
      eyebrow: 'Inspiration',
      text: 'First-timer advice, migration timing, coast slow travel and practical planning notes.',
      image: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=800&h=600&fit=crop&q=80',
    },
  ];

  const featuredCountries = getFeaturedCountries();
  const kenyaFeatured = getDestinationsByCountry(flagshipSlug).filter((d) => d.featured).slice(0, 9);
  const kenyaSafaris = getSafarisByCountry(flagshipSlug).filter((s) => s.featured).slice(0, 3);
  const featuredStays = getAccommodationsByCountry(flagshipSlug).filter((a) => a.featured).slice(0, 3);
  const guides = getGuidesByCountry(flagshipSlug).slice(0, 3);
  const holidayPreview = packages.filter((p) => p.featured).slice(0, 3);
  const categoryPreview = tourismCategories.slice(0, 24);

  return (
    <>
      <SEO
        title="Tourism"
        description="Neptune Quest Tourism — Kenya, hotels, holiday packages, safari experiences, stays & lodges and travel guides. Connected to flights and cruises."
        path="/tourism"
      />

      <PageHero
        eyebrow="Tourism"
        title="Tourism Experiences"
        subtitle="Kenya is our flagship. Explore hotels, holiday packages, safari experiences, stays & lodges and travel guides — then connect seamlessly to flights and Mediterranean cruises."
        image="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&h=1080&fit=crop&q=80"
        videoKey="savannah"
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton to={flagshipBase} variant="primary">Explore {flagship?.name || "Kenya"}</MagneticButton>
          <MagneticButton to="/flights" variant="ghost">Flights</MagneticButton>
          <MagneticButton to="/cruises" variant="ghost">Cruises</MagneticButton>
        </div>
      </PageHero>

      <section className="section home-band" aria-labelledby="tourism-sections-heading">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Under Tourism</p>
              <h2 id="tourism-sections-heading" className="section__title">Everything in one pillar</h2>
              <p className="section__lead">
                Kenya destinations, hotels, holiday packages, safaris, lodges and guides live here —
                so you never hunt across disconnected menus.
              </p>
            </div>
          </Reveal>
          <Stagger className="grid-3">
            {TOURISM_SECTIONS.map((section) => (
              <RevealItem key={section.to}>
                <Link to={section.to} className="tourism-country-card">
                  <img src={section.image} alt="" loading="lazy" />
                  <div className="tourism-country-card__body">
                    <p className="section__eyebrow">{section.eyebrow}</p>
                    <h3>{section.label}</h3>
                    <p>{section.text}</p>
                    <span className="section__eyebrow">Open {section.label} →</span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="nq-glass-panel">
            <p className="section__eyebrow">Why Tourism sits at the centre</p>
            <h2>Inspire first. Then fly, sail, or stay.</h2>
            <p>
              Neptune Quest is no longer only flights and cruises. Tourism is the storytelling layer —
              rich destinations, wildlife, coast and culture — while Flights and Cruises remain one click away
              from every tourism, student, business and arrival page. Plan a Maasai Mara safari, add a Diani hotel,
              request Nairobi flights, or continue to a Mediterranean cruise embarkation without leaving the ecosystem.
            </p>
            <div className="grid-3" style={{ marginTop: '1.5rem' }}>
              <div>
                <h3>Visual storytelling</h3>
                <p>Cinematic heroes, galleries and itineraries that make Kenya feel tangible before you enquire.</p>
              </div>
              <div>
                <h3>Modular packages</h3>
                <p>Safari + beach, flight + cruise, and complete holidays assembled around your dates.</p>
              </div>
              <div>
                <h3>Always connected</h3>
                <p>Student, business and arrival journeys share the same flight and cruise bridges.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="countries" className="section home-band">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Countries</p>
              <h2 className="section__title">Start with {flagship?.name || "Kenya"}</h2>
              <p className="section__lead">Architecture supports additional countries via CMS — Kenya ships first as the flagship.</p>
            </div>
            <MagneticButton to={flagshipBase} variant="outline">{flagship?.name || "Kenya"} hub</MagneticButton>
          </Reveal>
          <Stagger className="grid-3">
            {featuredCountries.map((country) => (
              <RevealItem key={country.id}>
                <Link to={`/tourism/${country.slug}`} className="tourism-country-card">
                  <img src={country.heroImage} alt="" loading="lazy" />
                  <div className="tourism-country-card__body">
                    <p className="section__eyebrow">{country.tagline}</p>
                    <h3>{country.name}</h3>
                    <p>{country.summary}</p>
                    <p style={{ fontSize: '0.9rem' }}>{country.overview?.slice(0, 160)}…</p>
                    <span className="section__eyebrow">Enter {country.name} →</span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">{flagship?.name || "Kenya"} destinations</p>
              <h2 className="section__title">Featured places to explore</h2>
            </div>
            <MagneticButton to={`${flagshipBase}/destinations`} variant="outline">All destinations</MagneticButton>
          </Reveal>
          <Stagger className="grid-3">
            {kenyaFeatured.map((d) => (
              <RevealItem key={d.id}>
                <ProductCard
                  to={`${flagshipBase}/destinations/${d.slug}`}
                  image={d.heroImage}
                  title={d.name}
                  subtitle={d.county}
                  meta={d.tagline}
                  price={d.priceFrom}
                  currency={d.currency}
                  badge={d.region}
                />
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section section--immersive">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Safari Experiences</p>
              <h2 className="section__title">Wildlife journeys</h2>
            </div>
            <MagneticButton to={`${flagshipBase}/safaris`} variant="ghost">All safaris</MagneticButton>
          </Reveal>
          <Stagger className="grid-3">
            {kenyaSafaris.map((s) => (
              <RevealItem key={s.id}>
                <ProductCard
                  to={`${flagshipBase}/safaris/${s.slug}`}
                  image={s.heroImage}
                  title={s.name}
                  subtitle={s.durationLabel}
                  meta={s.summary}
                  price={s.priceFrom}
                  currency={s.currency}
                  badge="Safari"
                />
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section home-band">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Hotels · Stays &amp; Lodges</p>
              <h2 className="section__title">Where you sleep matters</h2>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <MagneticButton to="/tourism/hotels" variant="outline">Hotels</MagneticButton>
              <MagneticButton to={`${flagshipBase}/stays`} variant="outline">Lodges</MagneticButton>
            </div>
          </Reveal>
          <Stagger className="grid-3">
            {featuredStays.map((a) => (
              <RevealItem key={a.id}>
                <ProductCard
                  to={`${flagshipBase}/stays/${a.slug}`}
                  image={a.heroImage}
                  title={a.name}
                  subtitle={a.location}
                  meta={a.summary}
                  price={a.priceFrom}
                  currency={a.currency}
                  badge={a.type.replace(/-/g, ' ')}
                />
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Holiday Packages</p>
              <h2 className="section__title">Combine air, sea and land</h2>
            </div>
            <MagneticButton to="/tourism/packages" variant="outline">All packages</MagneticButton>
          </Reveal>
          <Stagger className="grid-3">
            {holidayPreview.map((pkg) => (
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

      <section className="section home-band">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Travel Guides</p>
              <h2 className="section__title">Read before you roam</h2>
            </div>
            <MagneticButton to={`${flagshipBase}/guides`} variant="outline">All guides</MagneticButton>
          </Reveal>
          <Stagger className="grid-3">
            {guides.map((g) => (
              <RevealItem key={g.id}>
                <Link to={`${flagshipBase}/guides/${g.slug}`} className="tourism-country-card">
                  <img src={g.heroImage} alt="" loading="lazy" />
                  <div className="tourism-country-card__body">
                    <p className="section__eyebrow">{g.readTime}</p>
                    <h3>{g.title}</h3>
                    <p>{g.excerpt}</p>
                    <span className="section__eyebrow">Read guide →</span>
                  </div>
                </Link>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Categories</p>
            <h2 className="section__title">Browse by interest</h2>
          </Reveal>
          <div className="tourism-category-cloud">
            {categoryPreview.map((c) => (
              <Link key={c.id} to={`${flagshipBase}/categories/${c.id}`} className="tourism-chip">
                {c.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TravelBridge
        title="From tourism to flights and cruises"
        lead="Every tourism journey can continue by air or sea. Search Nairobi flights, browse Mediterranean cruises, or request a combined holiday quote."
      />
    </>
  );
}
