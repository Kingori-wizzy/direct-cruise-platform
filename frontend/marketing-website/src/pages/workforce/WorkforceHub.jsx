import { Link } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import QuoteForm from '../../components/forms/QuoteForm';
import TravelBridge from '../../components/travel/TravelBridge';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import MagneticButton from '../../components/ui/MagneticButton';
import { brand } from '../../brand/brand';
import {
  workforcePositioning,
  workforcePartnerships,
  workforceServices,
  workforceWhyChoose,
  whyKenya,
  workforceProcess,
  workforceFaqs,
  workforceTestimonials,
  employerServices,
  candidateServices,
  workforceStats,
  getPublishedWorkforceCountries,
} from '../../data/workforce';

const cabinOptions = [
  { value: 'economy', label: 'Economy' },
  { value: 'premium', label: 'Premium Economy' },
  { value: 'business', label: 'Business' },
  { value: 'flexible', label: 'Advise me' },
];

export default function WorkforceHub() {
  const countries = getPublishedWorkforceCountries();
  const recruitmentServices = workforceServices.filter((s) =>
    ['Recruitment', 'Candidates', 'Compliance', 'Partnership', 'Employers'].includes(s.category),
  );
  const mobilityServices = workforceServices.filter((s) => s.category === 'Mobility');

  return (
    <>
      <SEO
        title="Global Workforce Solutions"
        description="Neptune Quest Global Workforce Solutions — ethical recruitment connecting Kenya’s skilled professionals with reputable employers in Cyprus, Europe and cruise programmes. Currently onboarding with Royal Caribbean Group."
        path="/workforce"
      />

      <PageHero
        eyebrow={workforcePositioning.division}
        title="Ethical Recruitment & Workforce Solutions"
        subtitle={workforcePositioning.statement}
        slideSet="workforce"
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=900&fit=crop"
        align="center"
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton href="#employer-consultation" variant="primary">Employer enquiry</MagneticButton>
          <MagneticButton href="#candidate-consultation" variant="ghost">Candidate enquiry</MagneticButton>
          <MagneticButton href="#partnerships" variant="ghost">Partnerships</MagneticButton>
        </div>
      </PageHero>

      <section className="section home-band" aria-labelledby="intro-heading">
        <div className="container">
          <Reveal>
            <div
              className="nq-glass-panel alert"
              role="note"
              style={{ marginBottom: '2.5rem', borderLeft: '4px solid var(--nq-gold)' }}
            >
              <p className="section__eyebrow" style={{ marginBottom: '0.5rem' }}>
                Who we are
              </p>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
                A recruitment agency with premium mobility care
              </h2>
              <p style={{ marginBottom: '0.5rem' }}>
                {brand.name} operates Global Workforce Solutions as an ethical recruitment partner — sourcing,
                screening and presenting Kenyan talent to reputable international employers. We have already
                recruited for companies in Cyprus, and we are currently completing supplier onboarding with
                Royal Caribbean Group.
              </p>
              <p style={{ margin: 0 }}>
                Placement outcomes always depend on employer requirements and selection. Candidates are never
                promised a job; employers receive transparent, verified shortlists.
              </p>
            </div>
          </Reveal>

          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Introduction</p>
              <h2 id="intro-heading" className="section__title">
                Kenya talent. International employers. One trusted partner.
              </h2>
              <p className="section__lead">
                From workforce planning through interviews, documentation guidance and post-placement travel —
                we keep recruitment professional and mobility seamless under the Neptune Quest brand.
              </p>
            </div>
          </Reveal>

          <Stagger className="grid-4" style={{ marginTop: '2rem' }}>
            {workforceStats.map((stat) => (
              <RevealItem key={stat.label}>
                <div className="home-why-item" style={{ textAlign: 'center' }}>
                  <p className="section__eyebrow">{stat.label}</p>
                  <h3 style={{ fontSize: '1.75rem', margin: '0.35rem 0' }}>{stat.value}</h3>
                  <p style={{ margin: 0 }}>{stat.note}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="partnerships" className="section" aria-labelledby="partners-heading">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Track record & partnerships</p>
              <h2 id="partners-heading" className="section__title">Where we are building trust</h2>
              <p className="section__lead">
                Proven placements in Cyprus, with cruise workforce capability expanding through Royal Caribbean Group onboarding.
              </p>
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

      <section className="section home-band" aria-labelledby="why-kenya-heading">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Why Kenya</p>
            <h2 id="why-kenya-heading" className="section__title">A workforce employers can rely on</h2>
          </Reveal>
          <Stagger className="grid-3" style={{ marginTop: '2rem' }}>
            {whyKenya.map((item) => (
              <RevealItem key={item.title}>
                <div className="home-why-item">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section" aria-labelledby="why-heading">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Why Neptune Quest</p>
            <h2 id="why-heading" className="section__title">Why employers and candidates choose us</h2>
          </Reveal>
          <Stagger className="grid-2" style={{ marginTop: '2rem' }}>
            {workforceWhyChoose.map((item) => (
              <RevealItem key={item.title}>
                <div className="home-why-item">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="services" className="section home-band" aria-labelledby="services-heading">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Recruitment services</p>
              <h2 id="services-heading" className="section__title">How we place talent ethically</h2>
              <p className="section__lead">
                End-to-end recruitment for employers — and preparation support for candidates — without promising jobs.
              </p>
            </div>
          </Reveal>
          <Stagger className="grid-3">
            {recruitmentServices.map((service) => (
              <RevealItem key={service.id}>
                <ProductCard
                  to={`/workforce/${service.slug}`}
                  image={service.image}
                  title={service.name}
                  subtitle={service.category}
                  meta={service.summary}
                  cta="Explore service"
                />
              </RevealItem>
            ))}
          </Stagger>

          <Reveal className="home-section-header" style={{ marginTop: '3rem' }}>
            <div>
              <p className="section__eyebrow">Workforce mobility</p>
              <h2 className="section__title">Travel support after placement</h2>
              <p className="section__lead">
                Once hired, candidates move through the same Neptune Quest flights, transfers and arrival care.
              </p>
            </div>
          </Reveal>
          <Stagger className="grid-3">
            {mobilityServices.map((service) => (
              <RevealItem key={service.id}>
                <ProductCard
                  to={`/workforce/${service.slug}`}
                  image={service.image}
                  title={service.name}
                  subtitle={service.category}
                  meta={service.summary}
                  cta="Explore service"
                />
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="countries" className="section" aria-labelledby="countries-heading">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Markets</p>
              <h2 id="countries-heading" className="section__title">Countries we support</h2>
              <p className="section__lead">
                Cyprus is our proven placement corridor today. Additional European and cruise markets expand as partnerships mature.
              </p>
            </div>
          </Reveal>
          <Stagger className="grid-3">
            {countries.map((country) => (
              <RevealItem key={country.id}>
                <article className="home-dest-card">
                  <div className="home-dest-card__media">
                    <img src={country.image} alt="" loading="lazy" />
                    <div className="home-dest-card__veil" />
                  </div>
                  <div className="home-dest-card__body">
                    <p className="section__eyebrow">{country.role}</p>
                    <h3>{country.name}</h3>
                    <p>{country.summary}</p>
                  </div>
                </article>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="journey" className="section section--immersive" aria-labelledby="journey-heading">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Recruitment process</p>
            <h2 id="journey-heading" className="section__title">From planning to post-placement</h2>
            <p className="section__lead">
              A clear eight-step pathway for employers — and a professional journey for every candidate we present.
            </p>
          </Reveal>
          <Stagger className="grid-4" style={{ marginTop: '2rem' }}>
            {workforceProcess.map((item) => (
              <RevealItem key={item.step}>
                <div className="home-path-card" style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.12)' }}>
                  <p className="section__eyebrow">{item.step}</p>
                  <h3 style={{ color: 'var(--nq-white)' }}>{item.title}</h3>
                  <p style={{ color: 'rgba(255,255,255,0.75)' }}>{item.text}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="employers" className="section home-band" aria-labelledby="employers-heading">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Employer solutions</p>
              <h2 id="employers-heading" className="section__title">Hire Kenya talent with confidence</h2>
              <p className="section__lead">
                Workforce planning, sourcing, screening, interviews, documentation guidance and mobility — one partner.
              </p>
            </div>
            <MagneticButton href="#employer-consultation" variant="outline">
              Employer consultation
            </MagneticButton>
          </Reveal>
          <Stagger className="grid-3">
            {employerServices.map((item) => (
              <RevealItem key={item.title}>
                <div className="home-why-item">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>

          <div id="employer-consultation">
            <Reveal className="nq-glass-panel" style={{ marginTop: '2.5rem' }}>
              <p className="section__eyebrow">Organisations</p>
              <h3>Request an employer consultation</h3>
              <p className="section__lead">
                Share destination, roles and headcount. We respond within 24–48 hours with a recruitment plan.
              </p>
              <QuoteForm
                packageName="Employer Recruitment Consultation"
                packagePrice="Custom"
                productType="workforce-employer"
                cabinOptions={cabinOptions}
                submitLabel="Request employer consultation"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section id="candidates" className="section" aria-labelledby="candidates-heading">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Candidate services</p>
              <h2 id="candidates-heading" className="section__title">Prepare for international opportunities</h2>
              <p className="section__lead">
                We support your readiness for employer-led openings. Opportunities always depend on employer requirements — we do not promise employment.
              </p>
            </div>
          </Reveal>
          <Stagger className="grid-3">
            {candidateServices.map((item) => (
              <RevealItem key={item.title}>
                <div className="home-why-item">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </RevealItem>
            ))}
          </Stagger>

          <div id="candidate-consultation">
            <Reveal className="nq-glass-panel" style={{ marginTop: '2.5rem' }}>
              <p className="section__eyebrow">Candidates</p>
              <h3>Submit a candidate enquiry</h3>
              <p className="section__lead">
                Tell us your profession, experience and preferred destination. We review against active employer needs.
              </p>
              <QuoteForm
                packageName="Candidate Workforce Enquiry"
                packagePrice="Custom"
                productType="workforce-candidate"
                cabinOptions={cabinOptions}
                submitLabel="Submit candidate enquiry"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section home-band" aria-labelledby="faq-heading">
        <div className="container" style={{ maxWidth: '48rem' }}>
          <Reveal>
            <p className="section__eyebrow">FAQ</p>
            <h2 id="faq-heading" className="section__title">Frequently asked questions</h2>
          </Reveal>
          <div style={{ marginTop: '1.5rem' }}>
            {workforceFaqs.map((faq) => (
              <details key={faq.question} className="nq-faq-item">
                <summary>{faq.question}</summary>
                <div className="nq-faq-item__body">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--immersive" aria-labelledby="stories-heading">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Testimonials</p>
            <h2 id="stories-heading" className="section__title">Voices from the journey</h2>
          </Reveal>
          <Stagger className="grid-3" style={{ marginTop: '2rem' }}>
            {workforceTestimonials.map((t) => (
              <RevealItem key={t.id}>
                <figure className="home-testimonial">
                  <div className="home-testimonial__stars" aria-label={`${t.rating} out of 5 stars`}>
                    {'★'.repeat(t.rating)}
                  </div>
                  <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
                  <figcaption>
                    <cite>{t.name} — {t.location}</cite>
                  </figcaption>
                </figure>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section id="consultation" className="section home-band" aria-labelledby="consult-heading">
        <div className="container">
          <Reveal className="home-contact-cta">
            <h2 id="consult-heading">Speak with a workforce advisor</h2>
            <p>
              Employers, candidates and recruitment partners — email {brand.email}, call {brand.phone}, or WhatsApp us.
            </p>
            <div className="home-contact-cta__actions">
              <MagneticButton href={brand.whatsappHref} variant="primary">WhatsApp</MagneticButton>
              <MagneticButton href={brand.phoneHref} variant="ghost">{brand.phone}</MagneticButton>
              <MagneticButton to="/about#contact" variant="ghost">Contact form</MagneticButton>
            </div>
            <p style={{ marginTop: '1.25rem' }}>
              <Link to="/arrival" className="section__eyebrow">Also see Arrival Logistics →</Link>
            </p>
          </Reveal>
        </div>
      </section>

      <TravelBridge
        lead="Global Workforce Solutions sits beside Flights, Cruises, Tourism and Arrival — recruitment and travel in one trusted Neptune Quest ecosystem."
      />
    </>
  );
}
