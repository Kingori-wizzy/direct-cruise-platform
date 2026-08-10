import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import QuoteForm from '../../components/forms/QuoteForm';
import TravelBridge from '../../components/travel/TravelBridge';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import MagneticButton from '../../components/ui/MagneticButton';
import {
  workforcePartnerships,
  strategicPartnerTypes,
  longTermPartnership,
  partnerBenefits,
  workforcePositioning,
} from '../../data/workforce';

const cabinOptions = [
  { value: 'employer', label: 'International employer' },
  { value: 'agency', label: 'Recruitment agency' },
  { value: 'cruise', label: 'Cruise company' },
  { value: 'corporate', label: 'Corporate client' },
  { value: 'other', label: 'Other partner type' },
];

export default function WorkforcePartnerships() {
  return (
    <>
      <SEO
        title="Strategic Partnerships"
        description="Partner with Neptune Quest Limited for ethical Kenyan talent pipelines — employers, agencies, cruise companies, healthcare and hospitality groups."
        path="/workforce/partnerships"
      />

      <PageHero
        eyebrow="Global Workforce Solutions"
        title="Strategic Partnerships"
        subtitle="Neptune Quest seeks long-term partnerships with organisations that value ethical recruitment, consistent talent pipelines and compliant workforce solutions."
        videoKey="corporate"
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=900&fit=crop"
        compact
        align="center"
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton href="#partner-enquiry" variant="primary">Partner enquiry</MagneticButton>
          <MagneticButton to="/workforce" variant="ghost">Workforce hub</MagneticButton>
        </div>
      </PageHero>

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Who we partner with</p>
            <h2 className="section__title">Building trusted workforce relationships</h2>
            <p className="section__lead">
              We welcome collaboration with organisations across Europe and international markets that need reliable Kenyan talent — and partners who share our commitment to ethics and quality.
            </p>
          </Reveal>
          <Stagger className="grid-3" style={{ marginTop: '2rem' }}>
            {strategicPartnerTypes.map((type) => (
              <RevealItem key={type}>
                <div className="home-why-item">
                  <h3>{type}</h3>
                  <p>Explore how Neptune Quest can support your hiring or placement programmes with screened Kenyan professionals.</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Active focus</p>
              <h2 className="section__title">Current partnership highlights</h2>
            </div>
          </Reveal>
          <Stagger className="grid-2">
            {workforcePartnerships.map((partner) => (
              <RevealItem key={partner.id}>
                <article className="home-dest-card">
                  <div className="home-dest-card__media">
                    <img src={partner.image} alt="" loading="lazy" />
                    <div className="home-dest-card__veil" />
                  </div>
                  <div className="home-dest-card__body">
                    <p className="section__eyebrow">{partner.status}</p>
                    <h3>{partner.name}</h3>
                    <p>{partner.summary}</p>
                  </div>
                </article>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section home-band">
        <div className="container">
          <div className="grid-2" style={{ gap: '2rem', alignItems: 'start' }}>
            <Reveal>
              <p className="section__eyebrow">What partners receive</p>
              <h2 className="section__title">Reliable pipelines. Responsive support.</h2>
              <ul>
                {partnerBenefits.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <h3 style={{ marginTop: '1.5rem' }}>Long-term commitment</h3>
              <ul>
                {longTermPartnership.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p style={{ marginTop: '1.25rem', fontStyle: 'italic' }}>
                &ldquo;{workforcePositioning.tagline}&rdquo;
              </p>
            </Reveal>
            <div id="partner-enquiry">
              <Reveal className="nq-glass-panel">
                <p className="section__eyebrow">Partnership enquiry</p>
                <h3>Start a conversation</h3>
                <QuoteForm
                  packageName="Workforce Strategic Partnership"
                  packagePrice="Custom"
                  productType="workforce-partner"
                  cabinOptions={cabinOptions}
                  submitLabel="Submit partnership enquiry"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <TravelBridge lead="Partnerships connect to employer recruitment, candidate preparation and Neptune Quest mobility services." />
    </>
  );
}
