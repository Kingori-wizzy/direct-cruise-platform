import { Link, useParams } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import QuoteForm from '../../components/forms/QuoteForm';
import TravelBridge from '../../components/travel/TravelBridge';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import MagneticButton from '../../components/ui/MagneticButton';
import {
  getWorkforceIndustry,
  getJobsByIndustry,
  workforceIndustries,
  workforceProcess,
} from '../../data/workforce';

const cabinOptions = [
  { value: 'immediate', label: 'Immediate hiring need' },
  { value: '3-months', label: 'Within 3 months' },
  { value: 'planning', label: 'Workforce planning' },
  { value: 'advise', label: 'Advise me' },
];

export default function WorkforceIndustry() {
  const { slug } = useParams();
  const industry = getWorkforceIndustry(slug);

  if (!industry) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <SEO title="Industry not found" path={`/workforce/industries/${slug}`} noindex />
          <h1>Industry not found</h1>
          <p>This recruitment area is not published yet. Browse industries from Global Workforce Solutions.</p>
          <MagneticButton to="/workforce#industries" variant="primary">View industries</MagneticButton>
        </div>
      </section>
    );
  }

  const jobs = getJobsByIndustry(industry.id);
  const related = workforceIndustries.filter((i) => i.id !== industry.id).slice(0, 3);

  return (
    <>
      <SEO
        title={`${industry.name} Recruitment`}
        description={`${industry.overview} Neptune Quest Limited recruits Kenyan ${industry.name.toLowerCase()} talent for Europe and international employers.`}
        path={`/workforce/industries/${industry.slug}`}
        image={industry.image}
      />

      <PageHero
        eyebrow={`Global Workforce Solutions · ${industry.name}`}
        title={`${industry.name} Recruitment`}
        subtitle={industry.overview}
        image={industry.image}
        videoKey={industry.videoKey}
        compact
        align="center"
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton href="#industry-enquiry" variant="primary">Employer enquiry</MagneticButton>
          <MagneticButton to="/workforce" variant="ghost">All workforce solutions</MagneticButton>
        </div>
      </PageHero>

      <section className="section home-band">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'start', gap: '2rem' }}>
            <Reveal>
              <p className="section__eyebrow">Overview</p>
              <h2 className="section__title">Available talent</h2>
              <p className="section__lead">{industry.talent}</p>
              <h3 style={{ marginTop: '1.5rem' }}>Typical roles</h3>
              <ul>
                {(jobs.length ? jobs.map((j) => j.name) : industry.roles).map((role) => (
                  <li key={role}>{role}</li>
                ))}
              </ul>
              <h3 style={{ marginTop: '1.5rem' }}>Recruitment process</h3>
              <p>{industry.processNote}</p>
              <ol style={{ marginTop: '0.75rem' }}>
                {workforceProcess.map((step) => (
                  <li key={step.step} style={{ marginBottom: '0.35rem' }}>
                    <strong>{step.title}</strong> — {step.text}
                  </li>
                ))}
              </ol>
            </Reveal>

            <div id="industry-enquiry">
              <Reveal className="nq-glass-panel">
                <p className="section__eyebrow">Employers</p>
                <h3>{industry.name} hiring enquiry</h3>
                <p className="section__lead">
                  Tell us roles, destination and headcount. We respond within 24–48 hours.
                </p>
                <QuoteForm
                  packageName={`Workforce Industry · ${industry.name}`}
                  packagePrice="Custom"
                  productType="workforce-employer"
                  cabinOptions={cabinOptions}
                  submitLabel="Request industry consultation"
                />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Related industries</p>
            <h2 className="section__title">Explore more sectors</h2>
          </Reveal>
          <Stagger className="grid-3" style={{ marginTop: '1.5rem' }}>
            {related.map((item) => (
              <RevealItem key={item.id}>
                <Link to={`/workforce/industries/${item.slug}`} className="home-path-card">
                  <p className="section__eyebrow">Recruitment area</p>
                  <h3>{item.name}</h3>
                  <p>{item.overview}</p>
                </Link>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <TravelBridge lead="Connect this industry hire to Flights, Arrival Logistics or a full Global Workforce Solutions consultation." />
    </>
  );
}
