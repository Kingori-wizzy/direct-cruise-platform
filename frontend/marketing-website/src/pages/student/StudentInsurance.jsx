import { Link } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import QuoteForm from '../../components/forms/QuoteForm';
import TravelBridge from '../../components/travel/TravelBridge';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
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
        videoKey="luxury"
      />

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Why it matters</p>
            <h2>Insurance is not optional</h2>
            <p className="section__lead">
              Most European study destinations require proof of adequate medical cover before visa issuance or
              enrolment. Neptune Quest helps admitted students compare suitable plans and submit a coordinated quote
              request — we do not sell policies directly; we guide you to compliant options.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--immersive">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Plan tiers</p>
            <h2 className="section__title">Indicative insurance options</h2>
            <p className="section__lead">
              Final premiums depend on age, destination, duration and provider. Figures below are starting points
              for quote discussions.
            </p>
          </Reveal>
          <Stagger className="grid-3" style={{ marginTop: '2rem' }}>
            {insurancePlans.map((plan) => (
              <RevealItem key={plan.id}>
                <article className="nq-step-card">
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
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section home-band">
        <div className="container">
          <div className="nq-detail-shell">
            <Reveal>
              <div className="nq-glass-panel">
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
            </Reveal>
            <aside className="nq-detail-shell__aside">
              <Reveal>
                <div className="nq-glass-panel">
                  <h2>Request an insurance quote</h2>
                  <QuoteForm
                    productType="student-insurance"
                    packageName="Student Travel Insurance"
                    packagePrice="Indicative plans from 45 EUR/month"
                    cabinOptions={insuranceCabins}
                    submitLabel="Request insurance quote"
                  />
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <TravelBridge
        title="Insurance sits beside Flights & Cruises"
        lead="Align cover with your flight dates, then open Cruises or Tourism if family travel is part of the same season."
      />
    </>
  );
}
