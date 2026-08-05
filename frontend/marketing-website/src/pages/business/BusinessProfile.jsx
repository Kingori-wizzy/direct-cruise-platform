import { Link, useParams } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import QuoteForm from '../../components/forms/QuoteForm';
import { Reveal } from '../../components/motion/Reveal';
import MagneticButton from '../../components/ui/MagneticButton';
import TravelBridge from '../../components/travel/TravelBridge';
import { getCompanyById } from '../../data/businesses';

const businessCabins = [
  { value: 'site-visit', label: 'Site / office visit' },
  { value: 'partnership', label: 'Partnership enquiry' },
  { value: 'investor-scout', label: 'Investor scouting trip' },
  { value: 'concierge', label: 'Concierge coordination' },
  { value: 'general', label: 'General enquiry' },
];

export default function BusinessProfile() {
  const { id } = useParams();
  const company = getCompanyById(id);

  if (!company) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Company not found</h1>
          <p>This business profile may have been updated. Browse the directory or contact our team for assistance.</p>
          <MagneticButton to="/business" variant="primary">View directory</MagneticButton>
        </div>
      </section>
    );
  }

  const badgeLabel = company.verified ? 'Neptune Quest Verified' : 'Verification in progress';
  const badgeStyle = company.verified
    ? { background: 'var(--nq-gold)', color: 'var(--nq-navy)' }
    : { background: 'var(--nq-muted)', color: 'var(--nq-white)' };

  return (
    <>
      <SEO
        title={company.name}
        description={`${company.description} — ${company.industry} in ${company.city}, ${company.country}. Business scouting via Neptune Quest Path C.`}
        path={`/business/${company.id}`}
        image={company.image}
      />

      <PageHero
        eyebrow={`${company.industry} · ${company.region}`}
        title={company.name}
        subtitle={`${company.city}, ${company.country} · Est. ${company.founded} · ${company.employees} employees`}
        image={company.image}
        videoKey="city"
        compact
      >
        <span
          style={{
            display: 'inline-block',
            marginTop: '1rem',
            padding: '0.4rem 1rem',
            borderRadius: '999px',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            ...badgeStyle,
          }}
        >
          {badgeLabel}
        </span>
      </PageHero>

      <section className="section home-band">
        <div className="container">
          <div className="nq-detail-shell">
            <div>
              <Reveal>
                <div className="nq-glass-panel" style={{ marginBottom: '1.5rem' }}>
                  <p className="section__eyebrow">Overview</p>
                  <h2>About {company.name}</h2>
                  <p>{company.description}</p>

                  <dl className="nq-meta-card" style={{ marginTop: '1.5rem' }}>
                    <dt>Industry</dt>
                    <dd>{company.industry}</dd>
                    <dt>Location</dt>
                    <dd>{company.city}, {company.country}</dd>
                    <dt>Region</dt>
                    <dd>{company.region}</dd>
                    <dt>Compliance score</dt>
                    <dd>{company.complianceScore}%</dd>
                    <dt>Founded</dt>
                    <dd>{company.founded}</dd>
                    <dt>Team size</dt>
                    <dd>{company.employees}</dd>
                  </dl>

                  <h3 style={{ marginTop: '2rem' }}>Core services</h3>
                  <ul>
                    {company.services.map((service) => (
                      <li key={service}>{service}</li>
                    ))}
                  </ul>

                  <h3>Concierge coordination</h3>
                  <p>
                    Through Neptune Quest Path C, we can arrange the following when you plan a scouting visit:
                  </p>
                  <ul>
                    {company.concierge.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  {!company.verified && (
                    <div
                      className="nq-glass-panel alert"
                      role="note"
                      style={{ marginTop: '1.5rem', borderLeft: '4px solid var(--nq-muted)' }}
                    >
                      <p style={{ margin: 0 }}>
                        This company&apos;s verification is in progress. Contact our team for the latest compliance status
                        before committing to travel.
                      </p>
                    </div>
                  )}

                  <p style={{ fontSize: '0.875rem', color: 'var(--nq-muted)', marginTop: '1.5rem' }}>
                    <Link to="/business">Back to Business Directory</Link>
                  </p>
                </div>
              </Reveal>
            </div>

            <aside className="nq-detail-shell__aside">
              <Reveal>
                <div className="nq-glass-panel">
                  <h2>Enquire about {company.name}</h2>
                  <p style={{ color: 'var(--nq-muted)', marginBottom: '1.25rem' }}>
                    Request a coordinated business scouting quote — site visits, verified transfers and concierge
                    support through Neptune Quest.
                  </p>
                  <QuoteForm
                    productType="business-enquiry"
                    packageName={`Business Enquiry — ${company.name}`}
                    packagePrice="Quote within 24–48 hours"
                    cabinOptions={businessCabins}
                    submitLabel="Submit enquiry"
                  />
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <TravelBridge
        title="From this company to Flights & Cruises"
        lead="Plan the visit: search flights, add Scam-Shield arrival, or host partners on a Mediterranean cruise incentive."
      />
    </>
  );
}
