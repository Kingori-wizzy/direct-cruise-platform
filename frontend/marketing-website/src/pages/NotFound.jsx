import SEO from '../components/ui/SEO';
import CinematicHero from '../components/media/CinematicHero';
import MagneticButton from '../components/ui/MagneticButton';
import { brand } from '../brand/brand';
import { getMedia } from '../data/media';

export default function NotFound() {
  const media = getMedia('ocean');

  return (
    <>
      <SEO
        title="Page Not Found"
        description="The page you are looking for could not be found. Return to Neptune Quest to explore Mediterranean cruises and travel."
        path="/404"
        noindex
      />

      <CinematicHero
        videoSrc={media.video}
        poster={media.poster}
        eyebrow="404"
        title="Lost at Sea"
        subtitle="The page you requested does not exist or may have been moved. Let us guide you back to calmer waters."
        compact
        align="center"
      >
        <div className="nq-cine-hero__actions" style={{ justifyContent: 'center' }}>
          <MagneticButton to="/" variant="primary">Home</MagneticButton>
          <MagneticButton to="/cruises" variant="ghost">Cruises</MagneticButton>
          <MagneticButton to="/about#contact" variant="ghost">Contact</MagneticButton>
        </div>
        <p style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
          Need help? Call <a href={brand.phoneHref} style={{ color: 'var(--nq-gold-light)' }}>{brand.phone}</a>
        </p>
      </CinematicHero>
    </>
  );
}
