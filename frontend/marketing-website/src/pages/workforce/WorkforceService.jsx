import { Link, useParams } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import QuoteForm from '../../components/forms/QuoteForm';
import TravelBridge from '../../components/travel/TravelBridge';
import { Reveal } from '../../components/motion/Reveal';
import MagneticButton from '../../components/ui/MagneticButton';
import { getWorkforceService, workforceServices } from '../../data/workforce';

const cabinOptions = [
  { value: 'economy', label: 'Economy' },
  { value: 'premium', label: 'Premium Economy' },
  { value: 'business', label: 'Business' },
  { value: 'flexible', label: 'Advise me' },
];

export default function WorkforceService() {
  const { slug } = useParams();
  const service = getWorkforceService(slug);

  if (!service) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <SEO title="Service not found" path={`/workforce/${slug}`} noindex />
          <h1>Service not found</h1>
          <p>This workforce mobility service is not available. Return to the hub to explore travel support options.</p>
          <MagneticButton to="/workforce" variant="primary">Back to Global Workforce Solutions</MagneticButton>
        </div>
      </section>
    );
  }

  const related = workforceServices.filter((s) => s.id !== service.id).slice(0, 3);

  return (
    <>
      <SEO
        title={service.name}
        description={`${service.summary} Neptune Quest Global Workforce Solutions — ethical recruitment and workforce mobility.`}
        path={`/workforce/${service.slug}`}
      />

      <PageHero
        eyebrow={`Global Workforce Solutions · ${service.category}`}
        title={service.name}
        subtitle={service.summary}
        image={service.image}
        videoKey={service.videoKey || 'corporate'}
        compact
        align="center"
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton href="#service-quote" variant="primary">Request quote</MagneticButton>
          <MagneticButton to="/workforce" variant="ghost">All mobility services</MagneticButton>
        </div>
      </PageHero>

      <section className="section home-band">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', gap: '2rem' }}>
            <Reveal>
              <p className="section__eyebrow">Overview</p>
              <h2 className="section__title">{service.name}</h2>
              <p className="section__lead">{service.description}</p>
              <h3 style={{ marginTop: '1.5rem' }}>Typically includes</h3>
              <ul>
                {service.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p style={{ marginTop: '1.25rem', color: 'var(--nq-muted)' }}>
                Neptune Quest is an ethical recruitment and workforce solutions partner. Candidate opportunities depend
                on employer requirements — we do not promise employment. Immigration filings remain with licensed
                advisors where required.
              </p>
            </Reveal>

            <div id="service-quote">
              <Reveal className="nq-glass-panel">
                <p className="section__eyebrow">Enquiry</p>
                <h3>Request this service</h3>
                <QuoteForm
                  packageName={`Workforce · ${service.name}`}
                  packagePrice="Custom"
                  productType="workforce"
                  cabinOptions={cabinOptions}
                  submitLabel="Request quote"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Related</p>
            <h2 className="section__title">Other mobility services</h2>
          </Reveal>
          <div className="grid-3" style={{ marginTop: '1.5rem' }}>
            {related.map((item) => (
              <Link key={item.id} to={`/workforce/${item.slug}`} className="home-path-card">
                <p className="section__eyebrow">{item.category}</p>
                <h3>{item.name}</h3>
                <p>{item.summary}</p>
                <span className="home-path-card__cta">View service →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TravelBridge lead="Connect this service to Flights, Arrival Logistics or a full Global Workforce Solutions consultation." />
    </>
  );
}
