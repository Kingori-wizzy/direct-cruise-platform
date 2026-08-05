import { Link } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import QuoteForm from '../../components/forms/QuoteForm';
import { insurancePlans } from '../../data/student';

const insuranceCabins = [
  { value: 'schengen-essential', label: 'Schengen Essential' },
  { value: 'student-plus', label: 'Student Plus' },
  { value: 'annual-study', label: 'Annual Study Cover' },
  { value: 'unsure', label: 'Not sure — advise me' },
];

export default function StudentInsurance() {
  return (
    <>
      <SEO
        title="Student Travel Insurance"
        description="International travel insurance guidance for students — Schengen-ready options, medical cover and policy checklists. Neptune Quest Path B."
        path="/student/insurance"
      />

      <PageHero
        eyebrow="Path B · Student Logistics"
        title="International Travel Insurance"
        subtitle="Mandatory insurance guidance for students crossing borders — medical cover, trip interruption and document support."
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1920&h=900&fit=crop"
        compact
      />

      <section className="section">
        <div className="container">
          <p className="section__eyebrow">Why it matters</p>
          <h2>Insurance is not optional</h2>
          <p className="section__lead">
            Most European study destinations require proof of adequate medical cover before visa issuance or
            enrolment. Neptune Quest helps admitted students compare suitable plans and submit a coordinated quote
            request — we do not sell policies directly; we guide you to compliant options.
          </p>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <p className="section__eyebrow">Plan tiers</p>
          <h2 className="section__title">Indicative insurance options</h2>
          <p className="section__lead">
            Final premiums depend on age, destination, duration and provider. Figures below are starting points
            for quote discussions.
          </p>
          <div className="grid-3" style={{ marginTop: '2rem' }}>
            {insurancePlans.map((plan) => (
              <article
                key={plan.id}
                style={{
                  padding: '1.5rem',
                  background: 'rgba(255,255,255,0.06)',
                  borderRadius: 'var(--nq-radius-md)',
                  border: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <h3>{plan.name}</h3>
                <p style={{ fontSize: '1.5rem', fontFamily: 'var(--nq-font-display)', color: 'var(--nq-gold-light)', marginBottom: '0.25rem' }}>
                  From {plan.priceFrom} {plan.currency}
                </p>
                <p style={{ fontSize: '0.875rem', color: 'var(--nq-text-on-dark-muted)', marginBottom: '1rem' }}>
                  {plan.duration}
                </p>
                <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
                  {plan.cover.map((item) => (
                    <li key={item} style={{ marginBottom: '0.35rem' }}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid-2">
          <div>
            <p className="section__eyebrow">Checklist</p>
            <h2>Before you travel</h2>
            <ul>
              <li>Confirm minimum cover amounts required by your destination country</li>
              <li>Ensure repatriation and emergency medical evacuation are included</li>
              <li>Keep policy documents accessible at border control</li>
              <li>Align policy dates with your flight and enrolment schedule</li>
            </ul>
            <p style={{ fontSize: '0.875rem', color: 'var(--nq-muted)' }}>
              <Link to="/student">Back to Student Hub</Link>
            </p>
          </div>
          <div>
            <h2>Request an insurance quote</h2>
            <QuoteForm
              productType="student-insurance"
              packageName="Student Travel Insurance"
              packagePrice="Indicative plans from 45 EUR/month"
              cabinOptions={insuranceCabins}
              submitLabel="Request insurance quote"
            />
          </div>
        </div>
      </section>
    </>
  );
}
