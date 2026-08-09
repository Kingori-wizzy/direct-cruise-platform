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
  workforceServices,
  workforceWhyChoose,
  workforceProcess,
  workforceFaqs,
  workforceTestimonials,
  employerServices,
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

  return (
    <>
      <SEO
        title="Global Workforce Mobility"
        description="Neptune Quest Global Workforce Mobility — travel, relocation and arrival support for professionals who have already secured employment abroad. Not a recruitment agency."
        path="/workforce"
      />

      <PageHero
        eyebrow="Global Workforce Mobility"
        title="Travel & Relocation Support for Working Professionals"
        subtitle="Helping international workers fly, arrive and settle after employment is secured — flights, insurance orientation, transfers, temporary stays and corporate mobility. Neptune Quest does not recruit or place candidates."
        slideSet="workforce"
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=900&fit=crop"
        align="center"
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton href="#consultation" variant="primary">Request consultation</MagneticButton>
          <MagneticButton href="#services" variant="ghost">Our services</MagneticButton>
          <MagneticButton href="#employers" variant="ghost">For employers</MagneticButton>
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
                Important scope notice
              </p>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
                Travel logistics — not recruitment
              </h2>
              <p style={{ marginBottom: '0.5rem' }}>
                Global Workforce Mobility supports professionals and families who already hold a confirmed job offer
                or employment contract abroad. We coordinate travel and relocation logistics with the same care as our
                cruise, flight and student pathways.
              </p>
              <p style={{ margin: 0 }}>
                <strong>{brand.name} is not a recruitment or employment agency.</strong> We do not find jobs, match
                candidates, process work visas as counsel, or guarantee employment outcomes.
              </p>
            </div>
          </Reveal>

          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Introduction</p>
              <h2 id="intro-heading" className="section__title">
                Move with clarity, arrive with confidence
              </h2>
              <p className="section__lead">
                Crossing borders for work should feel deliberate — not improvised. From Nairobi and partner hubs, we
                design enquiry-led travel plans that respect contract start dates, family needs and employer timelines.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="why-heading">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Why Neptune Quest</p>
            <h2 id="why-heading" className="section__title">Why choose us for workforce travel</h2>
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
              <p className="section__eyebrow">Our services</p>
              <h2 id="services-heading" className="section__title">Travel support for working movers</h2>
              <p className="section__lead">
                Choose the logistics layers you need — then request a consultation. Every service is quote-led.
              </p>
            </div>
          </Reveal>
          <Stagger className="grid-3">
            {workforceServices.map((service) => (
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
              <p className="section__eyebrow">Corridors</p>
              <h2 id="countries-heading" className="section__title">Countries we support</h2>
              <p className="section__lead">
                Published mobility corridors today — structured so additional destinations can be added without
                redesigning this module.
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
            <p className="section__eyebrow">Worker journey</p>
            <h2 id="journey-heading" className="section__title">A simple enquiry pathway</h2>
            <p className="section__lead">
              Learn → select destination → explore support → request a quote → receive advisor follow-up.
            </p>
          </Reveal>
          <Stagger className="grid-3" style={{ marginTop: '2rem' }}>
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
              <p className="section__eyebrow">Employer services</p>
              <h2 id="employers-heading" className="section__title">Corporate mobility coordination</h2>
              <p className="section__lead">
                Organisations use Neptune Quest as a travel logistics partner for assignees — not as a staffing firm.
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
                Tell us destination countries, headcount and target arrival windows. We respond within 24–48 hours.
              </p>
              <QuoteForm
                packageName="Corporate Mobility Consultation"
                packagePrice="Custom"
                productType="workforce-employer"
                cabinOptions={cabinOptions}
                submitLabel="Request employer consultation"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-heading">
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
          <div className="grid-2" style={{ alignItems: 'start', gap: '2rem' }}>
            <Reveal>
              <p className="section__eyebrow">Consultation</p>
              <h2 id="consult-heading" className="section__title">Request a mobility quote</h2>
              <p className="section__lead">
                Share your destination, travel window and number of travellers. Advisors follow up by email or WhatsApp
                within 24–48 hours.
              </p>
              <ul style={{ marginTop: '1rem', color: 'var(--nq-muted)' }}>
                <li>Individual professionals and accompanying families</li>
                <li>Connected to Flights, Arrival Logistics and temporary stays</li>
                <li>
                  Prefer chat?{' '}
                  <a href={brand.whatsappHref} target="_blank" rel="noopener noreferrer">WhatsApp {brand.whatsapp}</a>
                </li>
              </ul>
              <p style={{ marginTop: '1.25rem' }}>
                <Link to="/arrival" className="section__eyebrow">Also see Arrival Logistics →</Link>
              </p>
            </Reveal>
            <Reveal className="nq-glass-panel">
              <QuoteForm
                packageName="Global Workforce Mobility Consultation"
                packagePrice="Custom"
                productType="workforce"
                cabinOptions={cabinOptions}
                submitLabel="Request mobility quote"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-mobility-heading">
        <div className="container">
          <Reveal className="home-contact-cta">
            <h2 id="contact-mobility-heading">Speak with a mobility advisor</h2>
            <p>
              Email {brand.email}, call {brand.phone}, or message us on WhatsApp — the same concierge team behind
              Neptune Quest travel.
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
        lead="Global Workforce Mobility sits beside Flights, Cruises, Tourism and Arrival — so every leg of the journey stays in one trusted ecosystem."
      />
    </>
  );
}
