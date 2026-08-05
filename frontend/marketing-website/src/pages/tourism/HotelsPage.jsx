import { useMemo, useState } from 'react';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import MagneticButton from '../../components/ui/MagneticButton';
import TravelBridge from '../../components/travel/TravelBridge';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import { EmptyState } from '../../components/ui/StateBlocks';
import { filterAccommodations, tourismCategories, getFlagshipCountry } from '../../data/tourism';
import './tourism.css';

const HOTEL_TYPES = ['luxury-hotel', 'boutique', 'conference-hotel', 'beach-resort', 'spa-resort', 'family-resort'];

export default function HotelsPage() {
  const flagship = getFlagshipCountry();
  const countrySlug = flagship?.slug || 'kenya';
  const base = `/tourism/${countrySlug}`;
  const [filters, setFilters] = useState({ q: '', type: 'all', category: 'all' });

  const results = useMemo(() => {
    const all = filterAccommodations(countrySlug, filters);
    return all.filter((a) => HOTEL_TYPES.includes(a.type) || (a.categoryIds || []).some((c) => ['luxury-hotels', 'beach-resorts', 'conference', 'wellness', 'spa-resort', 'boutique'].includes(c)));
  }, [filters, countrySlug]);

  const update = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <>
      <SEO
        title="Hotels · Tourism"
        description="Luxury hotels, boutique stays, beach resorts and conference hotels across Kenya — curated under Neptune Quest Tourism."
        path="/tourism/hotels"
      />

      <PageHero
        eyebrow="Tourism · Hotels"
        title="Hotels Across Kenya"
        subtitle="City luxury in Nairobi, harbour hotels in Mombasa, boutique coastal hideaways and spa resorts — bookable as enquiry-led stays with flight and cruise connections."
        slideSet="hotels"
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton to="/flights" variant="primary">Add flights</MagneticButton>
          <MagneticButton to="/cruises" variant="ghost">Pair with a cruise</MagneticButton>
        </div>
      </PageHero>

      <section className="section home-band">
        <div className="container">
          <Reveal className="nq-glass-panel" style={{ marginBottom: '2rem' }}>
            <p className="section__eyebrow">How hotel booking works</p>
            <h2>Premium stays, concierge confirmation</h2>
            <p>
              Neptune Quest presents curated hotels with indicative rates. Submit a quote with your travel dates,
              room preferences and whether you need flights from Nairobi, a safari extension, or a Mediterranean cruise
              combination. Our advisors confirm availability and package the journey.
            </p>
            <ul>
              <li>Luxury and boutique properties vetted for service standards</li>
              <li>Optional airport transfers and Scam-Shield arrival logistics</li>
              <li>Combine with safari lodges, beach resorts or cruise embarkation cities</li>
              <li>Business and conference hotels with meeting-space guidance</li>
            </ul>
          </Reveal>

          <Reveal>
            <form className="nq-filter-bar nq-filter-bar--3" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="hotel-q">Search</label>
                <input id="hotel-q" className="form-input" value={filters.q} onChange={(e) => update('q', e.target.value)} placeholder="Hotel, city, amenity…" />
              </div>
              <div>
                <label htmlFor="hotel-type">Hotel type</label>
                <select id="hotel-type" className="form-input" value={filters.type} onChange={(e) => update('type', e.target.value)}>
                  <option value="all">All types</option>
                  <option value="luxury-hotel">Luxury hotel</option>
                  <option value="boutique">Boutique</option>
                  <option value="beach-resort">Beach resort</option>
                  <option value="conference-hotel">Conference hotel</option>
                  <option value="family-resort">Family resort</option>
                </select>
              </div>
              <div>
                <label htmlFor="hotel-cat">Focus</label>
                <select id="hotel-cat" className="form-input" value={filters.category} onChange={(e) => update('category', e.target.value)}>
                  <option value="all">Any focus</option>
                  {tourismCategories.filter((c) => ['luxury-hotels', 'beach-resorts', 'wellness', 'business-travel', 'honeymoon', 'swahili-coast'].includes(c.id)).map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </form>
          </Reveal>

          <Reveal className="nq-toolbar">
            <p className="nq-toolbar__count">{results.length} hotel{results.length !== 1 ? 's' : ''} found</p>
            <MagneticButton to={`${base}/stays`} variant="outline">Also browse lodges &amp; camps</MagneticButton>
          </Reveal>

          {results.length === 0 ? (
            <EmptyState title="No hotels match" message="Try another type or request a bespoke hotel shortlist." action={<MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>} />
          ) : (
            <Stagger className="grid-3">
              {results.map((hotel) => (
                <RevealItem key={hotel.id}>
                  <ProductCard
                    to={`${base}/stays/${hotel.slug}`}
                    image={hotel.heroImage}
                    title={hotel.name}
                    subtitle={hotel.location}
                    meta={`${hotel.type.replace(/-/g, ' ')} · ★ ${hotel.rating}`}
                    price={hotel.priceFrom}
                    currency={hotel.currency}
                    badge="Hotel"
                  />
                </RevealItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>

      <TravelBridge
        title="Flying in or sailing out?"
        lead="Pair your Kenya hotel stay with Nairobi flights, a safari circuit, or a Mediterranean cruise embarkation — one enquiry can cover the full arc."
      />
    </>
  );
}
