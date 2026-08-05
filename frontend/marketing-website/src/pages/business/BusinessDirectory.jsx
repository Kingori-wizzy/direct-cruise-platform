import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import { EmptyState } from '../../components/ui/StateBlocks';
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
        subtitle="Discover vetted companies across East Africa and Europe for trade scouting, partnerships and secure business travel coordination."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=900&fit=crop"
      />

      <section className="section">
        <div className="container">
          <p className="section__eyebrow">Path C</p>
          <p className="section__lead" style={{ marginBottom: '2rem' }}>
            Browse verified and in-progress partners suitable for investor visits, supplier scouting and
            cross-border business development. Each profile includes services and concierge coordination options
            through Neptune Quest.
          </p>

          <form
            className="grid-3"
            style={{ marginBottom: '1.5rem' }}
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

          <div className="nq-toolbar">
            <p className="nq-toolbar__count">
              {results.length} compan{results.length !== 1 ? 'ies' : 'y'} found
            </p>
          </div>

          {results.length === 0 ? (
            <EmptyState
              title="No companies match your filters"
              message="Try broadening your search or contact our team for bespoke business scouting support."
              action={<Link to="/contact" className="btn btn--primary">Contact Us</Link>}
            />
          ) : (
            <div className="grid-3">
              {results.map((company) => (
                <ProductCard
                  key={company.id}
                  to={`/business/${company.id}`}
                  image={company.image}
                  title={company.name}
                  subtitle={`${company.city}, ${company.country}`}
                  meta={company.industry}
                  badge={company.verified ? 'Verified' : 'In review'}
                  cta="View profile"
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
