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
  workforceIndustries,
  workforceWhyChoose,
  whyKenya,
  youngWorkforce,
  languageAdvantage,
  whyEuropeChoosesKenya,
  partnerBenefits,
  longTermPartnership,
  workforceProcess,
  workforceFaqs,
  workforceTestimonials,
  employerServices,
  candidateServices,
  workforceStats,
  getPublishedWorkforceCountries,
} from '../../data/workforce';

const cabinOptions = [
  { value: 'healthcare', label: 'Healthcare roles' },
  { value: 'hospitality', label: 'Hospitality roles' },
  { value: 'construction', label: 'Construction / trades' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'other', label: 'Other / advise me' },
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
        description="Neptune Quest Limited — unlocking Kenya’s world-class talent for global employers. Ethical recruitment for Europe and international markets. Cyprus placements; Royal Caribbean Group onboarding in progress."
        path="/workforce"
        image={workforcePartnerships[0].image}
      />

      <PageHero
        eyebrow={workforcePositioning.division}
        title={workforcePositioning.headline}
        subtitle={`${workforcePositioning.subhead}. ${workforcePositioning.statement}`}
        slideSet="workforce"
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=900&fit=crop"
        align="center"
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton href="#employer-consultation" variant="primary">Employer enquiry</MagneticButton>
          <MagneticButton href="#industries" variant="ghost">Industries</MagneticButton>
          <MagneticButton href="#candidate-consultation" variant="ghost">Candidate enquiry</MagneticButton>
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
              <p className="section__eyebrow" style={{ marginBottom: '0.5rem' }}>Who we are</p>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
                {workforcePositioning.company}
              </h2>
              <p style={{ marginBottom: '0.75rem' }}>
                A Kenyan recruitment and workforce solutions company dedicated to connecting qualified African
                professionals with reputable employers across Europe and other international markets.
              </p>
              <p style={{ marginBottom: '0.75rem' }}>
                Our approach combines ethical recruitment, rigorous screening, skills verification, international
                compliance standards and long-term workforce partnerships. {workforcePositioning.belief}
              </p>
              <p style={{ margin: 0 }}>
                We have recruited for companies in <strong>Cyprus</strong>, and we are currently completing supplier
                onboarding with <strong>Royal Caribbean Group</strong>. Candidate opportunities always depend on
                employer requirements — we do not promise employment.
              </p>
            </div>
          </Reveal>

          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Introduction</p>
              <h2 id="intro-heading" className="section__title">
                Quality. Transparency. Trust.
              </h2>
              <p className="section__lead">
                From workforce planning through interviews, documentation guidance and post-placement mobility —
                we help employers build productive, reliable teams through Kenya’s exceptional talent.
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
              <p className="section__eyebrow">Track record</p>
              <h2 id="partners-heading" className="section__title">Where we are building trust</h2>
              <p className="section__lead">
                Proven Cyprus placements, with cruise workforce capability expanding through Royal Caribbean Group onboarding.
              </p>
            </div>
            <MagneticButton to="/workforce/partnerships" variant="outline">Strategic partnerships</MagneticButton>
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

      <section id="why-kenya" className="section home-band" aria-labelledby="why-kenya-heading">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Why Kenya?</p>
            <h2 id="why-kenya-heading" className="section__title">
              One of Africa’s strongest sources of internationally competitive talent
            </h2>
            <p className="section__lead">
              Kenyan professionals are increasingly sought after across healthcare, hospitality, engineering,
              logistics, construction, manufacturing, ICT and skilled trades.
            </p>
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

          <div className="grid-2" style={{ marginTop: '3rem', gap: '2rem', alignItems: 'start' }}>
            <Reveal className="nq-glass-panel">
              <p className="section__eyebrow">A young and dynamic workforce</p>
              <h3>A sustainable talent pipeline</h3>
              <ul>
                {youngWorkforce.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="nq-glass-panel">
              <p className="section__eyebrow">Language advantage</p>
              <h3>Communication that travels</h3>
              <p>{languageAdvantage.summary}</p>
              <p className="section__eyebrow" style={{ marginTop: '1rem' }}>Primary</p>
              <ul>
                {languageAdvantage.primary.map((lang) => (
                  <li key={lang.name}><strong>{lang.name}</strong> — {lang.note}</li>
                ))}
              </ul>
              <p className="section__eyebrow" style={{ marginTop: '1rem' }}>Growing proficiency</p>
              <p style={{ margin: 0 }}>{languageAdvantage.additional.join(' · ')}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="why-heading">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Why partner with Neptune Quest?</p>
            <h2 id="why-heading" className="section__title">Not simply recruiting workers — building workforce solutions</h2>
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
          <Reveal className="nq-glass-panel" style={{ marginTop: '2rem' }}>
            <p className="section__eyebrow">We provide</p>
            <ul className="grid-2" style={{ margin: 0, listStyle: 'none', padding: 0, gap: '0.65rem' }}>
              {partnerBenefits.map((item) => (
                <li key={item} style={{ padding: '0.35rem 0' }}>✓ {item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="industries" className="section home-band" aria-labelledby="industries-heading">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Recruitment areas</p>
              <h2 id="industries-heading" className="section__title">Industries we recruit for</h2>
              <p className="section__lead">
                Explore sector pages for available talent, typical roles and employer enquiries.
              </p>
            </div>
          </Reveal>
          <Stagger className="grid-3">
            {workforceIndustries.map((industry) => (
              <RevealItem key={industry.id}>
                <ProductCard
                  to={`/workforce/industries/${industry.slug}`}
                  image={industry.image}
                  title={industry.name}
                  subtitle="Recruitment area"
                  meta={industry.overview}
                  cta="View industry"
                />
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section" aria-labelledby="europe-heading">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Why European employers choose Kenya</p>
            <h2 id="europe-heading" className="section__title">Qualities that support lower turnover</h2>
          </Reveal>
          <Stagger className="grid-3" style={{ marginTop: '2rem' }}>
            {whyEuropeChoosesKenya.map((item) => (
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
              <p className="section__eyebrow">Our services</p>
              <h2 id="services-heading" className="section__title">Recruitment and mobility under one roof</h2>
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
                Cyprus is our proven placement corridor. Additional European and cruise markets expand as partnerships mature.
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
              Every stage is designed to ensure quality, compliance and successful placement.
            </p>
          </Reveal>
          <Stagger className="grid-4" style={{ marginTop: '2rem' }}>
            {workforceProcess.map((item) => (
              <RevealItem key={item.step}>
                <div className="home-path-card" style={{ background: 'rgba(255,255,255,0.08)', borderColor: 'rgba(255,255,255,0.12)', height: '100%' }}>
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
                Our objective is not simply to recruit workers but to build reliable long-term workforce solutions.
              </p>
            </div>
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
          <Reveal className="nq-glass-panel" style={{ marginTop: '2rem' }}>
            <p className="section__eyebrow">Long-term partnerships</p>
            <h3>Building productive, sustainable workforces</h3>
            <ul>
              {longTermPartnership.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
          <div id="employer-consultation">
            <Reveal className="nq-glass-panel" style={{ marginTop: '2.5rem' }}>
              <p className="section__eyebrow">Organisations</p>
              <h3>Request an employer consultation</h3>
              <QuoteForm
                packageName="Employer Recruitment Consultation"
                packagePrice="Custom"
                productType="workforce-employer"
                cabinOptions={cabinOptions}
                submitLabel="Request employer consultation"
                dateLabel="Target start window *"
                quantityLabel="Headcount"
                preferenceLabel="Primary industry / role focus"
                notesPlaceholder="Roles, destination country, skills required, timeline…"
                confirmNote="Employer enquiries receive a response within 24–48 hours. Placement depends on requirements and selection — this is not a guaranteed hire."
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
                Opportunities always depend on employer requirements — we do not promise employment.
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
              <QuoteForm
                packageName="Candidate Workforce Enquiry"
                packagePrice="Custom"
                productType="workforce-candidate"
                cabinOptions={cabinOptions}
                submitLabel="Submit candidate enquiry"
                dateLabel="Availability from *"
                quantityLabel="Candidates in party"
                preferenceLabel="Profession / sector"
                notesPlaceholder="Profession, experience, preferred destination, certifications…"
                confirmNote="We review profiles against active employer needs. Opportunities depend on employer requirements — Neptune Quest does not promise employment."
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
            <h2 id="consult-heading">{workforcePositioning.closing}</h2>
            <p style={{ fontStyle: 'italic', marginBottom: '1rem' }}>&ldquo;{workforcePositioning.tagline}&rdquo;</p>
            <p>
              Email {brand.email}, call {brand.phone}, or WhatsApp — employers, candidates and partners welcome.
            </p>
            <div className="home-contact-cta__actions">
              <MagneticButton href={brand.whatsappHref} variant="primary">WhatsApp</MagneticButton>
              <MagneticButton href={brand.phoneHref} variant="ghost">{brand.phone}</MagneticButton>
              <MagneticButton to="/about#contact" variant="ghost">Contact form</MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>

      <TravelBridge
        lead="Global Workforce Solutions sits beside Flights, Cruises, Tourism and Arrival — recruitment and travel in one trusted Neptune Quest ecosystem."
      />
    </>
  );
}
