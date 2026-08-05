import { useMemo, useState } from 'react';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import { EmptyState } from '../../components/ui/StateBlocks';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import MagneticButton from '../../components/ui/MagneticButton';
import TravelBridge from '../../components/travel/TravelBridge';
import { companies, filterCompanies } from '../../data/businesses';

const industries = [...new Set(companies.map((c) => c.industry))].sort();
const countries = [...new Set(companies.map((c) => c.country))].sort();

export default function BusinessDirectory() {
  const [filters, setFilters] = useState({
    industry: 'all',
    country: 'all',
    verified: 'all',
    q: '',
  });

  const results = useMemo(() => filterCompanies(filters), [filters]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <>
      <SEO
        title="Business Directory"
        description="Neptune Quest Path C — verified business directory for Africa–Europe trade scouting. Search companies by industry, country and verification status."
        path="/business"
      />

      <PageHero
        eyebrow="Path C · Business Scouting"
        title="Business Directory"
        subtitle="Discover vetted companies across East Africa and Europe for trade scouting, partnerships and secure business travel — then connect to Flights and Cruises for the same trip."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=900&fit=crop"
        videoKey="city"
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton to="/request-quote" variant="primary">Request concierge</MagneticButton>
          <MagneticButton to="/flights" variant="ghost">Flights</MagneticButton>
          <MagneticButton to="/cruises" variant="ghost">Cruises</MagneticButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container">
          <Reveal className="nq-glass-panel">
            <p className="section__eyebrow">How Path C works</p>
            <h2 className="section__title">Scout companies. Travel with protection.</h2>
            <p>
              The Business Directory is a discovery layer for Africa–Europe trade: filter by industry, country and
              verification status, open company profiles, then request concierge travel. Flights into Nairobi or
              European hubs, Mediterranean cruise embarkation for incentive travel, Kenya tourism for hosts, and
              Scam-Shield arrival all remain available from this path.
            </p>
            <div className="grid-3" style={{ marginTop: '1.25rem' }}>
              <div>
                <h3>Directory search</h3>
                <p>Find suppliers, partners and hosts by sector and geography with clear verification badges.</p>
              </div>
              <div>
                <h3>Profile depth</h3>
                <p>Read summaries, locations and engagement notes before you request an introduction or visit.</p>
              </div>
              <div>
                <h3>Travel bridge</h3>
                <p>Jump to Flights, Cruises, Tourism packages or Arrival logistics without leaving the ecosystem.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section home-band">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Path C</p>
              <h2 className="section__title">Search the directory</h2>
              <p className="section__lead">
                Verified and in-progress partners for investor visits, supplier scouting and cross-border development —
                with concierge travel coordination through Neptune Quest.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <form
              className="nq-filter-bar nq-filter-bar--4"
              onSubmit={(e) => e.preventDefault()}
              role="search"
            >
              <div>
                <label htmlFor="biz-q">Search</label>
                <input
                  id="biz-q"
                  type="search"
                  className="form-input"
                  placeholder="Company name, city, industry…"
                  value={filters.q}
                  onChange={(e) => updateFilter('q', e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="biz-industry">Industry</label>
                <select
                  id="biz-industry"
                  className="form-input"
                  value={filters.industry}
                  onChange={(e) => updateFilter('industry', e.target.value)}
                >
                  <option value="all">All industries</option>
                  {industries.map((ind) => (
                    <option key={ind} value={ind}>{ind}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="biz-country">Country</label>
                <select
                  id="biz-country"
                  className="form-input"
                  value={filters.country}
                  onChange={(e) => updateFilter('country', e.target.value)}
                >
                  <option value="all">All countries</option>
                  {countries.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="biz-verified">Verification</label>
                <select
                  id="biz-verified"
                  className="form-input"
                  value={filters.verified}
                  onChange={(e) => updateFilter('verified', e.target.value)}
                >
                  <option value="all">All companies</option>
                  <option value="verified">Verified only</option>
                </select>
              </div>
            </form>
          </Reveal>

          <Reveal className="nq-toolbar">
            <p className="nq-toolbar__count">
              {results.length} compan{results.length !== 1 ? 'ies' : 'y'} found
            </p>
          </Reveal>

          {results.length === 0 ? (
            <EmptyState
              title="No companies match your filters"
              message="Try broadening your search or contact our team for bespoke business scouting support."
              action={<MagneticButton to="/about#contact" variant="primary">Contact Us</MagneticButton>}
            />
          ) : (
            <Stagger className="grid-3">
              {results.map((company) => (
                <RevealItem key={company.id}>
                  <ProductCard
                    to={`/business/${company.id}`}
                    image={company.image}
                    title={company.name}
                    subtitle={`${company.city}, ${company.country}`}
                    meta={company.industry}
                    badge={company.verified ? 'Verified' : 'In review'}
                    cta="View profile"
                  />
                </RevealItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>

      <section className="section section--immersive">
        <div className="container" style={{ textAlign: 'center' }}>
          <Reveal>
            <p className="section__eyebrow">Concierge travel</p>
            <h2 className="section__title">Business travel, protected end-to-end</h2>
            <p className="section__lead" style={{ marginInline: 'auto' }}>
              Lodging, transfers and Scam-Shield arrival for trade visits — coordinated with your directory enquiry.
              Pair a Nairobi factory tour with flights, or host partners on a Mediterranean cruise incentive.
            </p>
            <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <MagneticButton to="/request-quote" variant="primary">Request concierge support</MagneticButton>
              <MagneticButton to="/arrival" variant="outline">Arrival logistics</MagneticButton>
              <MagneticButton to="/tourism" variant="ghost">Tourism</MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      <TravelBridge
        title="Business scouting stays linked to Flights & Cruises"
        lead="After you shortlist companies, search flights, browse cruises for incentive travel, or request a full concierge quote."
      />
    </>
  );
}
