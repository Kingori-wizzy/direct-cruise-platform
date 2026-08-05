import { useState } from 'react';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import { brand } from '../brand/brand';
import { submitContact } from '../services/api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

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
        title="Contact"
        description={`Contact Neptune Quest — ${brand.phone}, ${brand.email}. Westlands, Nairobi. Mediterranean cruise and travel enquiries.`}
        path="/contact"
      />

      <PageHero
        eyebrow="Contact"
        title="Get in Touch"
        subtitle="Our advisors respond within 24–48 hours to cruise, flight and package enquiries."
        image="https://images.unsplash.com/photo-1423666639043-560338c02e93?w=1920&h=900&fit=crop"
        compact
      />

      <section className="section">
        <div className="container grid-2">
          <div>
            <h2>Contact Information</h2>
            <dl style={{ display: 'grid', gap: '1.25rem' }}>
              <div>
                <dt className="section__eyebrow">Email</dt>
                <dd><a href={`mailto:${brand.email}`}>{brand.email}</a></dd>
              </div>
              <div>
                <dt className="section__eyebrow">Phone</dt>
                <dd><a href={brand.phoneHref}>{brand.phone}</a></dd>
              </div>
              <div>
                <dt className="section__eyebrow">Location</dt>
                <dd>{brand.location}</dd>
              </div>
              <div>
                <dt className="section__eyebrow">Website</dt>
                <dd><a href={brand.website} rel="noopener noreferrer">{brand.websiteDisplay}</a></dd>
              </div>
              <div>
                <dt className="section__eyebrow">Hours</dt>
                <dd>Monday – Saturday, 9:00 – 18:00 EAT</dd>
              </div>
            </dl>
            <p style={{ marginTop: '1.5rem', color: 'var(--nq-muted)' }}>
              For quote requests with travel dates and passenger details, use our{' '}
              <a href="/request-quote">Request Quote</a> form for faster processing.
            </p>
          </div>

          <div>
            <h2>Send a Message</h2>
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
                <button type="submit" className="btn btn--primary" disabled={submitting}>
                  {submitting ? 'Sending…' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
