import { Link } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import { brand } from '../../brand/brand';
import { studentServices } from '../../data/student';

export default function StudentHub() {
  return (
    <>
      <SEO
        title="Student Logistics"
        description="Neptune Quest Path B — travel logistics for already-admitted international students. Flights, insurance, transfers and arrival coordination from Kenya to Europe."
        path="/student"
      />

      <PageHero
        eyebrow="Path B · Student Logistics"
        title="Student Travel Logistics"
        subtitle="Coordinated flights, insurance, transfers and safe arrival for students who are already admitted to their programme abroad."
        image="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&h=900&fit=crop"
      />

      <section className="section">
        <div className="container">
          <div
            className="alert"
            role="note"
            style={{
              marginBottom: '2.5rem',
              borderLeft: '4px solid var(--nq-gold)',
              background: 'var(--nq-white)',
            }}
          >
            <p className="section__eyebrow" style={{ marginBottom: '0.5rem' }}>
              Important eligibility notice
            </p>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>
              For already-admitted students only
            </h2>
            <p style={{ marginBottom: '0.5rem' }}>
              Neptune Quest Path B is designed exclusively for students who have already received formal admission
              to a university or study programme abroad. We coordinate travel logistics — not admissions consulting.
            </p>
            <p style={{ margin: 0 }}>
              <strong>We do not verify transcripts, admission letters or enrolment status.</strong> By requesting
              a quote, you confirm that you hold valid admission and accept responsibility for your documentation.
              {brand.name} is a travel logistics partner, not an education agency.
            </p>
          </div>

          <p className="section__eyebrow">Services</p>
          <h2>What we coordinate</h2>
          <p className="section__lead">
            From Nairobi to European study hubs — transparent pricing, verified transfers and quote-led planning
            within 24–48 hours.
          </p>

          <div className="grid-3" style={{ marginTop: '2rem' }}>
            {studentServices.map((service) => (
              <ProductCard
                key={service.id}
                to={service.path}
                image={service.image}
                title={service.name}
                subtitle={service.category}
                meta={service.description}
                cta="Explore service"
              />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <p className="section__eyebrow">How Path B works</p>
          <h2 className="section__title">From quote to safe arrival</h2>
          <div className="grid-3" style={{ marginTop: '2rem' }}>
            <div>
              <h3>1. Confirm admission</h3>
              <p>
                Ensure your university place is secured. We will ask for travel dates and destination details —
                not academic credentials.
              </p>
            </div>
            <div>
              <h3>2. Build your logistics plan</h3>
              <p>
                Choose flights, mandatory insurance guidance, airport transfers and our Scam-Shield arrival protocol
                for first-time landings in Europe.
              </p>
            </div>
            <div>
              <h3>3. Receive your quote</h3>
              <p>
                Our advisors respond within 24–48 hours with coordinated pricing. Escrow-protected arrival options
                are available where applicable.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <p className="section__eyebrow">Quick links</p>
              <h2>Explore student services</h2>
              <ul style={{ listStyle: 'none', display: 'grid', gap: '0.75rem' }}>
                <li>
                  <Link to="/student/flights" className="btn btn--secondary">
                    Student-Rate Flights
                  </Link>
                </li>
                <li>
                  <Link to="/student/insurance" className="btn btn--secondary">
                    Travel Insurance
                  </Link>
                </li>
                <li>
                  <Link to="/student/transfers" className="btn btn--secondary">
                    Airport Transfers
                  </Link>
                </li>
                <li>
                  <Link to="/arrival" className="btn btn--secondary">
                    Arrival Logistics &amp; Scam-Shield
                  </Link>
                </li>
              </ul>
            </div>
            <div
              style={{
                padding: '1.5rem',
                background: 'var(--nq-white)',
                borderRadius: 'var(--nq-radius-md)',
                boxShadow: 'var(--nq-shadow-card)',
                borderTop: '3px solid var(--nq-gold)',
              }}
            >
              <p className="section__eyebrow">Ready to start?</p>
              <h3>Request a student logistics quote</h3>
              <p>
                Tell us your destination, travel window and service needs. We will coordinate flights, insurance,
                transfers or full arrival support.
              </p>
              <Link to="/request-quote" className="btn btn--primary">
                Request Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
