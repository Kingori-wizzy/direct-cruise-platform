import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import { Reveal, Stagger, RevealItem } from '../components/motion/Reveal';
import MagneticButton from '../components/ui/MagneticButton';
import { brand } from '../brand/brand';
import { whyChoose } from '../data/content';
import { submitContact } from '../services/api';

export default function About() {
  const location = useLocation();
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (location.hash === '#contact') {
      const el = document.getElementById('contact');
      if (el) {
        window.requestAnimationFrame(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    }
  }, [location.hash, location.pathname]);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Name is required';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = 'A valid email is required';
    if (!form.subject.trim()) next.subject = 'Subject is required';
    if (!form.message.trim()) next.message = 'Message is required';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      await submitContact({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim() || undefined,
        subject: form.subject.trim(),
        message: form.message.trim(),
      });
      setStatus('success');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO
        title="About Us"
        description="Neptune Quest — luxury Mediterranean cruise specialists based in Nairobi, Kenya. Sail Beyond Horizons with Africa-to-Europe expertise. Contact our advisors."
        path="/about"
      />

      <PageHero
        eyebrow="About"
        title="About Neptune Quest"
        subtitle="Luxury Mediterranean cruising for travellers departing from Africa — coordinated, considered, and trust-first."
        slideSet="journey"
      />

      <section className="section home-band">
        <div className="container">
          <div className="grid-2">
            <Reveal>
              <div className="nq-glass-panel">
                <p className="section__eyebrow">Our Story</p>
                <h2>Sail Beyond Horizons</h2>
                <p>
                  {brand.name} is a Nairobi-based travel agency specialising in luxury Mediterranean cruises for travellers
                  across Africa. We design quote-led journeys that connect Nairobi departures with Europe&apos;s finest
                  embarkation ports — Genoa, Barcelona, Athens, Venice and beyond.
                </p>
                <p>
                  Our identity is maritime luxury: deep navy precision, gold-accented service, and itineraries that
                  respect both the grandeur of the Mediterranean and the practical realities of cross-continental travel.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="nq-glass-panel">
                <p className="section__eyebrow">Leadership</p>
                <h2>Directors</h2>
                <Stagger style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
                  {brand.directors.map((director) => (
                    <RevealItem key={director.name}>
                      <div className="nq-glass-panel" style={{ padding: '1.25rem' }}>
                        <h3 style={{ marginBottom: '0.25rem' }}>{director.name}</h3>
                        <p style={{ margin: 0, color: 'var(--nq-muted)' }}>{director.title}</p>
                      </div>
                    </RevealItem>
                  ))}
                </Stagger>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--immersive">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Mission</p>
            <h2 className="section__title">Our Mission</h2>
            <p className="section__lead" style={{ maxWidth: '48rem' }}>
              To make Mediterranean luxury cruising accessible and assured for African travellers — through premium cabin
              guidance, all-inclusive planning, and transparent arrival protection.
            </p>
            <ul style={{ marginTop: '1.5rem', maxWidth: '36rem' }}>
              {brand.features.map((feature) => (
                <li key={feature} style={{ marginBottom: '0.5rem' }}>{feature}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Trust</p>
            <h2>Escrow-Protected Arrival</h2>
          </Reveal>
          <div className="grid-2">
            <Reveal>
              <div className="nq-glass-panel">
                <p>
                  International travel demands more than beautiful itineraries — it requires confidence that commitments
                  made in Nairobi are honoured in Europe. Neptune Quest&apos;s escrow-protected arrival approach is
                  designed to give travellers that confidence.
                </p>
                <p>
                  When you package your cruise with our arrival coordination, key travel funds and service confirmations
                  follow a clear custody pathway discussed during your quote consultation. This is not a gimmick; it is
                  how we build trust into every cross-border journey we plan.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div className="nq-glass-panel" style={{ borderLeft: '4px solid var(--nq-gold)' }}>
                <h3>What this means for you</h3>
                <ul>
                  <li>Transparent payment milestones explained before you commit</li>
                  <li>Arrival logistics coordinated alongside cruise and flight planning</li>
                  <li>Direct advisor access throughout your journey preparation</li>
                  <li>Peace of mind for first-time Europe travellers from Kenya</li>
                </ul>
                <MagneticButton to="/request-quote" variant="primary" style={{ marginTop: '1rem' }}>
                  Discuss Escrow Options
                </MagneticButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--immersive">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">Why Us</p>
            <h2 className="section__title">What Sets Us Apart</h2>
          </Reveal>
          <Stagger className="home-why-grid" style={{ marginTop: '2rem' }}>
            {whyChoose.map((item) => (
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

      <section id="contact" className="section home-band" aria-labelledby="contact-heading">
        <div className="container">
          <Reveal className="home-section-header">
            <div>
              <p className="section__eyebrow">Contact</p>
              <h2 id="contact-heading" className="section__title">Get in Touch</h2>
              <p className="section__lead">
                Our advisors respond within 24–48 hours to cruise, flight, hotel and package enquiries.
              </p>
            </div>
            <MagneticButton to="/request-quote" variant="outline">Request a Quote</MagneticButton>
          </Reveal>

          <div className="grid-2">
            <Reveal>
              <div className="nq-glass-panel">
                <h3>Contact Information</h3>
                <dl className="nq-meta-card">
                  <dt>Email</dt>
                  <dd><a href={`mailto:${brand.email}`}>{brand.email}</a></dd>
                  <dt>Phone</dt>
                  <dd><a href={brand.phoneHref}>{brand.phone}</a></dd>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a href={brand.whatsappHref} target="_blank" rel="noopener noreferrer">
                      {brand.whatsapp}
                    </a>
                  </dd>
                  <dt>Location</dt>
                  <dd>{brand.location}</dd>
                  <dt>Website</dt>
                  <dd><a href={brand.website} rel="noopener noreferrer">{brand.websiteDisplay}</a></dd>
                  <dt>Hours</dt>
                  <dd>Monday – Saturday, 9:00 – 18:00 EAT</dd>
                </dl>
                <p style={{ marginTop: '1.5rem', color: 'var(--nq-muted)' }}>
                  For quote requests with travel dates and passenger details, use{' '}
                  <a href="/request-quote">Request Quote</a> for faster processing.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="nq-glass-panel">
                <h3>Send a Message</h3>
                {status === 'success' && (
                  <div className="alert alert-success" role="status">
                    Thank you for your message. We will respond within 24–48 hours.
                  </div>
                )}
                {status === 'error' && (
                  <div className="alert alert-error" role="alert">
                    Unable to send your message. Please email us directly at {brand.email} or call {brand.phone}.
                  </div>
                )}
                <form onSubmit={onSubmit} noValidate style={{ marginTop: '1rem' }}>
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    <div>
                      <label htmlFor="contact-name">Full name *</label>
                      <input id="contact-name" name="name" className="form-input" value={form.name} onChange={onChange} />
                      {errors.name ? <p className="nq-field-error">{errors.name}</p> : null}
                    </div>
                    <div>
                      <label htmlFor="contact-email">Email *</label>
                      <input id="contact-email" name="email" type="email" className="form-input" value={form.email} onChange={onChange} />
                      {errors.email ? <p className="nq-field-error">{errors.email}</p> : null}
                    </div>
                    <div>
                      <label htmlFor="contact-phone">Phone</label>
                      <input id="contact-phone" name="phone" type="tel" className="form-input" value={form.phone} onChange={onChange} />
                    </div>
                    <div>
                      <label htmlFor="contact-subject">Subject *</label>
                      <input id="contact-subject" name="subject" className="form-input" value={form.subject} onChange={onChange} />
                      {errors.subject ? <p className="nq-field-error">{errors.subject}</p> : null}
                    </div>
                    <div>
                      <label htmlFor="contact-message">Message *</label>
                      <textarea id="contact-message" name="message" className="form-input" rows="5" value={form.message} onChange={onChange} />
                      {errors.message ? <p className="nq-field-error">{errors.message}</p> : null}
                    </div>
                    <MagneticButton type="submit" variant="primary" disabled={submitting}>
                      {submitting ? 'Sending…' : 'Send Message'}
                    </MagneticButton>
                  </div>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--immersive">
        <div className="container" style={{ textAlign: 'center' }}>
          <Reveal>
            <h2>Begin Your Voyage</h2>
            <p className="section__lead">
              Based in {brand.location}. Serving travellers across Kenya and East Africa.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
              <MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>
              <MagneticButton href="#contact" variant="secondary">Contact Us</MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
