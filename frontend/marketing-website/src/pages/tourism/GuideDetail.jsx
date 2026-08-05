import { useParams } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import MagneticButton from '../../components/ui/MagneticButton';
import { Reveal } from '../../components/motion/Reveal';
import { getCountryBySlug, getGuide } from '../../data/tourism';
import './tourism.css';

export default function GuideDetail() {
  const { countrySlug, slug } = useParams();
  const country = getCountryBySlug(countrySlug);
  const guide = getGuide(slug, countrySlug);

  if (!guide || !country) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Guide not found</h1>
          <p>This article may have been moved or is not yet published.</p>
          <MagneticButton to={country ? `/tourism/${countrySlug}/guides` : '/tourism'} variant="primary">
            View guides
          </MagneticButton>
        </div>
      </section>
    );
  }

  const base = `/tourism/${countrySlug}`;

  return (
    <>
      <SEO
        title={guide.title}
        description={guide.excerpt}
        path={`${base}/guides/${guide.slug}`}
        image={guide.heroImage}
        type="article"
      />

      <PageHero
        eyebrow={`${country.name} · Travel guide`}
        title={guide.title}
        subtitle={`${guide.readTime} read · ${guide.excerpt}`}
        image={guide.heroImage}
        compact
      />

      <article className="section home-band">
        <div className="container" style={{ maxWidth: '760px' }}>
          <Reveal>
            <div className="nq-glass-panel">
              {(guide.sections || []).map((section) => (
                <div key={section.heading} style={{ marginBottom: '1.75rem' }}>
                  <h2 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{section.heading}</h2>
                  <p style={{ marginBottom: 0 }}>{section.body}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal>
            <div className="nq-glass-panel" style={{ marginTop: '2rem' }}>
              <p className="section__eyebrow">Plan your trip</p>
              <p>Ready to turn this guide into an itinerary? Our advisors design safaris, coast extensions and city breaks across {country.name}.</p>
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1rem' }}>
                <MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>
                <MagneticButton to={`${base}/destinations`} variant="outline">Browse destinations</MagneticButton>
                <MagneticButton to={`${base}/guides`} variant="ghost">More guides</MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </article>
    </>
  );
}
