import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import MagneticButton from '../../components/ui/MagneticButton';
import TravelBridge from '../../components/travel/TravelBridge';
import { brand } from '../../brand/brand';
import { studentServices } from '../../data/student';

export default function StudentHub() {
  return (
    <>
      <SEO
        title="Student Logistics"
        description="Neptune Quest Path B — travel logistics for already-admitted international students. Flights, insurance, transfers and arrival coordination from Kenya to Europe — connected to cruises and tourism."
        path="/student"
      />

      <PageHero
        eyebrow="Path B · Student Logistics"
        title="Student Travel Logistics"
        subtitle="Coordinated flights, insurance, transfers and safe arrival for students who are already admitted to their programme abroad — with Flights and Cruises always one click away."
        image="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&h=900&fit=crop"
        videoKey="terminal"
        align="center"
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton to="/student/flights" variant="primary">Student flights</MagneticButton>
          <MagneticButton to="/flights" variant="ghost">All flights</MagneticButton>
          <MagneticButton to="/cruises" variant="ghost">Cruises</MagneticButton>
        </div>
      </PageHero>

      <section className="section home-band">
        <div className="container">
          <Reveal>
            <div
              className="nq-glass-panel alert"
              role="note"
              style={{ marginBottom: '2.5rem', borderLeft: '4px solid var(--nq-gold)' }}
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
          </Reveal>

          <Reveal>
            <p className="section__eyebrow">Services</p>
            <h2>What we coordinate</h2>
            <p className="section__lead">
              From Nairobi to European study hubs — transparent pricing, verified transfers and quote-led planning
              within 24–48 hours. Student logistics sits beside Flights, Cruises, Tourism and Arrival so your
              whole journey stays in one ecosystem.
            </p>
          </Reveal>

          <Stagger className="grid-3" style={{ marginTop: '2rem' }}>
            {studentServices.map((service) => (
              <RevealItem key={service.id}>
                <ProductCard
                  to={service.path}
                  image={service.image}
                  title={service.name}
                  subtitle={service.category}
                  meta={service.description}
                  cta="Explore service"
                />
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="nq-glass-panel">
            <p className="section__eyebrow">What Path B covers in depth</p>
            <h2 className="section__title">Logistics, not admissions</h2>
            <div className="grid-2" style={{ marginTop: '1.25rem' }}>
              <div>
                <h3>Included in typical student plans</h3>
                <ul>
                  <li>Outbound and return flight search with student-friendly fare guidance</li>
                  <li>Travel insurance orientation for study-abroad periods</li>
                  <li>Airport meet-and-greet and verified transfers to hall or housing</li>
                  <li>Scam-Shield arrival protocol for first landings in Europe</li>
                  <li>Optional links to tourism (Kenya farewell trips) or Mediterranean cruises for family visits</li>
                </ul>
              </div>
              <div>
                <h3>Explicitly out of scope</h3>
                <ul>
                  <li>University admissions, visa application filing, or scholarship matching</li>
                  <li>Transcript evaluation or enrolment verification</li>
                  <li>Guaranteed visa outcomes or immigration advice</li>
                  <li>On-campus housing contracts (we can transfer you to an address you provide)</li>
                </ul>
                <p style={{ marginTop: '1rem' }}>
                  Bring your admission confirmation and travel window; we build the logistics layer around your dates.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section--immersive">
        <div className="container">
          <Reveal>
            <p className="section__eyebrow">How Path B works</p>
            <h2 className="section__title">From quote to safe arrival</h2>
          </Reveal>
          <Stagger className="grid-3" style={{ marginTop: '2rem' }}>
            {[
              { title: 'Confirm admission', text: 'Ensure your university place is secured. We will ask for travel dates and destination details — not academic credentials.' },
              { title: 'Build your logistics plan', text: 'Choose flights, insurance guidance, airport transfers and our Scam-Shield arrival protocol for first-time landings in Europe.' },
              { title: 'Receive your quote', text: 'Our advisors respond within 24–48 hours with coordinated pricing. Escrow-protected arrival options are available where applicable.' },
              { title: 'Optional family travel', text: 'Parents can add Mediterranean cruise embarkation or Kenya tourism packages around drop-off or graduation windows.' },
              { title: 'Flight flexibility', text: 'Use dedicated student-rate flight pages or the main Flights search — both connect back to your quote request.' },
              { title: 'Arrival handover', text: 'Verified driver, QR-ready architecture and clear kerb instructions so you are never negotiating alone at the airport.' },
            ].map((step, index) => (
              <RevealItem key={step.title}>
                <article className="nq-step-card">
                  <span className="nq-step-card__num">{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p style={{ margin: 0 }}>{step.text}</p>
                </article>
              </RevealItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section home-band">
        <div className="container">
          <div className="grid-2">
            <Reveal>
              <div className="nq-glass-panel">
                <p className="section__eyebrow">Quick links</p>
                <h2>Explore student services</h2>
                <ul style={{ listStyle: 'none', display: 'grid', gap: '0.75rem' }}>
                  <li>
                    <MagneticButton to="/student/flights" variant="secondary">
                      Student-Rate Flights
                    </MagneticButton>
                  </li>
                  <li>
                    <MagneticButton to="/student/insurance" variant="secondary">
                      Travel Insurance
                    </MagneticButton>
                  </li>
                  <li>
                    <MagneticButton to="/student/transfers" variant="secondary">
                      Airport Transfers
                    </MagneticButton>
                  </li>
                  <li>
                    <MagneticButton to="/arrival" variant="secondary">
                      Arrival Logistics &amp; Scam-Shield
                    </MagneticButton>
                  </li>
                  <li>
                    <MagneticButton to="/tourism" variant="secondary">
                      Tourism (Kenya &amp; packages)
                    </MagneticButton>
                  </li>
                </ul>
              </div>
            </Reveal>
            <Reveal>
              <div className="nq-glass-panel" style={{ borderTop: '3px solid var(--nq-gold)' }}>
                <p className="section__eyebrow">Ready to start?</p>
                <h3>Request a student logistics quote</h3>
                <p>
                  Tell us your destination, travel window and service needs. We will coordinate flights, insurance,
                  transfers or full arrival support — and can connect family travel to cruises or Kenya tourism.
                </p>
                <MagneticButton to="/request-quote" variant="primary">
                  Request Quote
                </MagneticButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <TravelBridge
        title="Students stay connected to Flights & Cruises"
        lead="Search open-entry flights, browse Mediterranean cruises for family visits, or request a combined logistics quote without leaving Path B."
      />
    </>
  );
}
