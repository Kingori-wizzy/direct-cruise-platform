import { Link, useParams } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import QuoteForm from '../components/forms/QuoteForm';
import InstallmentPreview from '../components/booking/InstallmentPreview';
import { getPackageById } from '../data/packages';

export default function PackageDetails() {
  const { id } = useParams();
  const pkg = getPackageById(id);

  if (!pkg) {
    return (
      <section className="section">
        <div className="container">
          <h1>Package not found</h1>
          <p>This package may have been updated. Browse current holiday packages or request a custom quote.</p>
          <Link to="/packages" className="btn btn--primary">View packages</Link>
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
        compact
      />

      <section className="section">
        <div className="container grid-2">
          <div>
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

            <InstallmentPreview amount={pkg.priceFrom} currency={pkg.currency} passengers={1} />
          </div>

          <div>
            <h2>Request a Quote</h2>
            <QuoteForm
              productType="packages"
              packageName={pkg.name}
              packagePrice={priceLabel}
              showInstallmentOption
            />
          </div>
        </div>
      </section>
    </>
  );
}
