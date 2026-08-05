import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import { Stagger, RevealItem } from '../components/motion/Reveal';
import MagneticButton from '../components/ui/MagneticButton';
import { offers } from '../data/content';

export default function Offers() {
  return (
    <>
      <SEO
        title="Special Offers"
        description="Early bird Mediterranean sailings, couples balcony upgrades, family rates and escrow-protected arrival bundles."
        path="/offers"
      />

      <PageHero
        eyebrow="Offers"
        title="Special Offers"
        subtitle="Seasonal promotions and preferential cabin guidance for Nairobi departures."
        image="https://images.unsplash.com/photo-1570077186676-e87ec83bf23b?w=1920&h=900&fit=crop"
        videoKey="luxury"
      />

      <section className="section home-band">
        <div className="container">
          <Stagger style={{ display: 'grid', gap: '2rem' }}>
            {offers.map((offer) => (
              <RevealItem key={offer.id}>
                <article className="home-offer-card">
                  <img src={offer.image} alt="" loading="lazy" />
                  <div className="home-offer-card__body">
                    <span className="home-offer-card__badge">{offer.discountLabel}</span>
                    <h2 style={{ fontSize: '1.5rem' }}>{offer.title}</h2>
                    <p>{offer.subtitle}</p>
                    <p>{offer.description}</p>
                    <p style={{ fontSize: '0.875rem', color: 'var(--nq-muted)' }}>
                      Valid until {new Date(offer.validUntil).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </p>
                    <p style={{ fontSize: '0.8rem', color: 'var(--nq-muted)', fontStyle: 'italic' }}>{offer.terms}</p>
                    <MagneticButton to="/request-quote" variant="primary" style={{ marginTop: '1rem', alignSelf: 'flex-start' }}>
                      {offer.cta}
                    </MagneticButton>
                  </div>
                </article>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
