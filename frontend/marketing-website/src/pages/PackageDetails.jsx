import { useParams } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import QuoteForm from '../components/forms/QuoteForm';
import InstallmentPreview from '../components/booking/InstallmentPreview';
import { Reveal } from '../components/motion/Reveal';
import MagneticButton from '../components/ui/MagneticButton';
import { getPackageById } from '../data/packages';

export default function PackageDetails() {
  const { id } = useParams();
  const pkg = getPackageById(id);

  if (!pkg) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Package not found</h1>
          <p>This package may have been updated. Browse current holiday packages or request a custom quote.</p>
          <MagneticButton to="/tourism/packages" variant="primary">View packages</MagneticButton>
        </div>
      </section>
    );
  }

  const priceLabel = `From ${pkg.priceFrom.toLocaleString()} ${pkg.currency} per person`;

  return (
    <>
      <SEO
        title={pkg.name}
        description={pkg.description}
        path={`/packages/${pkg.id}`}
        image={pkg.image}
      />

      <PageHero
        eyebrow={pkg.destination}
        title={pkg.name}
        subtitle={`${pkg.durationLabel} · ${pkg.travellers} travellers · ${pkg.budget} tier`}
        image={pkg.image}
        videoKey="coastline"
        compact
      />

      <section className="section home-band">
        <div className="container">
          <div className="nq-detail-shell">
            <div>
              <Reveal>
                <div className="nq-glass-panel" style={{ marginBottom: '1.5rem' }}>
                  <h2>Package Overview</h2>
                  <p>{pkg.description}</p>

                  <h3>Highlights</h3>
                  <ul>
                    {pkg.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <h3>What&apos;s Included</h3>
                  <ul>
                    {pkg.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <p style={{ fontSize: '0.875rem', color: 'var(--nq-muted)', marginTop: '1.5rem' }}>
                    Package type: {pkg.type.replace(/-/g, ' + ')} · Indicative pricing from {pkg.priceFrom.toLocaleString()} {pkg.currency}
                  </p>
                </div>
              </Reveal>

              <Reveal>
                <InstallmentPreview amount={pkg.priceFrom} currency={pkg.currency} passengers={1} />
              </Reveal>
            </div>

            <aside className="nq-detail-shell__aside">
              <Reveal>
                <div className="nq-glass-panel">
                  <h2>Request a Quote</h2>
                  <QuoteForm
                    productType="packages"
                    packageName={pkg.name}
                    packagePrice={priceLabel}
                    showInstallmentOption
                  />
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
