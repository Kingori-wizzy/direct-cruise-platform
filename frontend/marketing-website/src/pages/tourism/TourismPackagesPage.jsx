import { useMemo, useState } from 'react';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import MagneticButton from '../../components/ui/MagneticButton';
import TravelBridge from '../../components/travel/TravelBridge';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import { EmptyState } from '../../components/ui/StateBlocks';
import InventoryNotice from '../../components/ui/InventoryNotice';
import { filterPackages } from '../../data/packages';
import { getSafarisByCountry, getFlagshipCountry } from '../../data/tourism';
import './tourism.css';

export default function TourismPackagesPage() {
  const [filters, setFilters] = useState({ destination: 'all', packageType: 'all', budget: 'all' });
  const holidayPackages = useMemo(() => filterPackages(filters), [filters]);
  const flagship = getFlagshipCountry();
  const flagshipSlug = flagship?.slug || 'kenya';
  const safariPackages = getSafarisByCountry(flagshipSlug).filter((s) => s.featured);

  const update = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

  return (
    <>
      <SEO
        title="Holiday Packages · Tourism"
        description="Holiday packages under Neptune Quest Tourism — flight + cruise, safari + beach, complete Kenya itineraries and Mediterranean combinations."
        path="/tourism/packages"
      />

      <PageHero
        eyebrow="Tourism · Holiday Packages"
        title="Holiday Packages"
        subtitle="Modular journeys: Kenya safari and beach combinations, Mediterranean cruise packages, and flight-inclusive holidays designed as one seamless quote."
        image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=900&fit=crop&q=80"
        videoKey="coastline"
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton to="/request-quote" variant="primary">Build my package</MagneticButton>
          <MagneticButton to="/flights" variant="ghost">Flights</MagneticButton>
          <MagneticButton to="/cruises" variant="ghost">Cruises</MagneticButton>
        </div>
      </PageHero>

      <section className="section home-band">
        <div className="container">
          <Reveal style={{ marginBottom: '1.25rem' }}>
            <InventoryNotice />
          </Reveal>
          <Reveal className="nq-glass-panel" style={{ marginBottom: '2rem' }}>
            <p className="section__eyebrow">Package philosophy</p>
            <h2>One itinerary, many modules</h2>
            <p>
              Holiday packages at Neptune Quest are modular. Choose a Kenya safari + beach arc, a Mediterranean
              cruise with flights from Nairobi, or a complete holiday that layers hotels, transfers and Scam-Shield
              arrival protection. Every package remains quote-led so pricing reflects live cabin and lodge availability.
            </p>
            <div className="grid-3" style={{ marginTop: '1.25rem' }}>
              <div>
                <h3>Flight + Cruise</h3>
                <p>Nairobi air into Europe embarkation ports with cabin advisory.</p>
              </div>
              <div>
                <h3>Safari + Beach</h3>
                <p>Maasai Mara or Amboseli then Diani, Watamu or Lamu recovery days.</p>
              </div>
              <div>
                <h3>Complete Holiday</h3>
                <p>Flights, lodging, activities and arrival logistics in one plan.</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Mediterranean &amp; combined</p>
              <h2 className="section__title">Curated holiday packages</h2>
            </div>
          </Reveal>

          <Reveal>
            <form className="nq-filter-bar nq-filter-bar--3" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="pkg-dest">Destination</label>
                <select id="pkg-dest" className="form-input" value={filters.destination} onChange={(e) => update('destination', e.target.value)}>
                  <option value="all">Any destination</option>
                  <option value="Mediterranean">Western Mediterranean</option>
                  <option value="Greek">Greek Islands</option>
                  <option value="Adriatic">Adriatic</option>
                  <option value="Barcelona">Barcelona</option>
                </select>
              </div>
              <div>
                <label htmlFor="pkg-type">Package type</label>
                <select id="pkg-type" className="form-input" value={filters.packageType} onChange={(e) => update('packageType', e.target.value)}>
                  <option value="all">Any type</option>
                  <option value="flight-cruise">Flight + Cruise</option>
                  <option value="flight-hotel">Flight + Hotel</option>
                  <option value="cruise-hotel">Cruise + Hotel</option>
                  <option value="complete">Complete Holiday</option>
                </select>
              </div>
              <div>
                <label htmlFor="pkg-budget">Budget</label>
                <select id="pkg-budget" className="form-input" value={filters.budget} onChange={(e) => update('budget', e.target.value)}>
                  <option value="all">Any budget</option>
                  <option value="value">Value</option>
                  <option value="premium">Premium</option>
                  <option value="luxury">Luxury</option>
                </select>
              </div>
            </form>
          </Reveal>

          {holidayPackages.length === 0 ? (
            <EmptyState title="No packages match" action={<MagneticButton to="/request-quote" variant="primary">Request custom package</MagneticButton>} />
          ) : (
            <Stagger className="grid-3">
              {holidayPackages.map((pkg) => (
                <RevealItem key={pkg.id}>
                  <ProductCard
                    to={`/packages/${pkg.id}`}
                    image={pkg.image}
                    title={pkg.name}
                    subtitle={pkg.destination}
                    meta={`${pkg.durationLabel} · ${pkg.type.replace(/-/g, ' + ')}`}
                    price={pkg.priceFrom}
                    currency={pkg.currency}
                    badge={pkg.budget}
                  />
                </RevealItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>

      <section className="section section--immersive">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Kenya safari packages</p>
              <h2 className="section__title">Also explore safari experiences</h2>
              <p className="section__lead">Wildlife-focused packages live under Safari Experiences — ideal to combine with hotels and flights.</p>
            </div>
            <MagneticButton to={`/tourism/${flagshipSlug}/safaris`} variant="ghost">All safaris</MagneticButton>
          </Reveal>
          <Stagger className="grid-3">
            {safariPackages.map((s) => (
              <RevealItem key={s.id}>
                <ProductCard
                  to={`/tourism/${flagshipSlug}/safaris/${s.slug}`}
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

      <TravelBridge showPackages={false} />
    </>
  );
}
