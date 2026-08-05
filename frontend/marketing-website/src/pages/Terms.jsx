import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import { Reveal } from '../components/motion/Reveal';
import MagneticButton from '../components/ui/MagneticButton';
import { brand } from '../brand/brand';

export default function Terms() {
  const lastUpdated = '4 August 2026';

  return (
    <>
      <SEO
        title="Terms & Conditions"
        description="Neptune Quest terms and conditions for travel agency services, quote requests, bookings and escrow arrangements."
        path="/terms"
      />

      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        subtitle={`Last updated: ${lastUpdated}`}
        compact
        videoKey="luxury"
      />

      <section className="section home-band">
        <div className="container" style={{ maxWidth: '800px' }}>
          <Reveal>
            <div className="nq-glass-panel">
              <p>
                These Terms and Conditions (&ldquo;Terms&rdquo;) govern your use of the {brand.name} website at{' '}
                {brand.websiteDisplay} and the travel agency services provided by {brand.name}, registered and operating
                from {brand.location}, Kenya (&ldquo;Neptune Quest&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;).
              </p>
              <p>
                By accessing our website, submitting a quote request, or engaging our services, you agree to these Terms.
                If you do not agree, please do not use our services.
              </p>

              <h2>1. Our Services</h2>
              <p>
                Neptune Quest is a travel agency specialising in luxury Mediterranean cruises, coordinated flights, holiday
                packages and related travel planning for clients departing from Kenya and East Africa. We act as an
                intermediary between you and third-party suppliers including cruise lines, airlines, hotels and transport
                providers.
              </p>

              <h2>2. Quote-Led Booking Model</h2>
              <p>
                Unless explicitly stated otherwise, all prices displayed on our website are indicative and subject to
                availability. Submitting a quote request does not constitute a confirmed booking. A binding arrangement
                is formed only when you accept a formal quote and satisfy any deposit or payment requirements specified
                in that quote.
              </p>

              <h2>3. Accuracy of Information</h2>
              <p>
                We endeavour to ensure that cruise, flight and package information on our website is accurate. However,
                suppliers may change schedules, prices, cabin categories and inclusions without notice. We will confirm
                final details in your personalised quote before you commit.
              </p>

              <h2>4. Payments</h2>
              <p>
                Payment terms, currencies, deposit amounts and balance due dates will be specified in your formal quote.
                Payments may be processed in EUR, KES or other currencies as agreed. You are responsible for any bank
                charges, currency conversion fees or card processing fees unless otherwise stated.
              </p>

              <h2>5. Escrow-Protected Arrival</h2>
              <p>
                Where offered, escrow-protected arrival arrangements involve specific custody and release terms explained
                during your consultation. These terms form part of your booking agreement when accepted. Escrow services do
                not replace travel insurance or supplier contractual obligations.
              </p>

              <h2>6. Cancellations and Refunds</h2>
              <p>
                Cancellation and refund policies depend on the terms of the relevant cruise line, airline, hotel or package
                supplier, as well as any Neptune Quest service fees. These will be disclosed in your quote. We recommend
                comprehensive travel insurance covering cancellation, medical emergencies and travel disruption.
              </p>

              <h2>7. Travel Documents and Visas</h2>
              <p>
                You are responsible for ensuring valid passports, visas, health certificates and any other documentation
                required for your itinerary. Neptune Quest provides general guidance but does not guarantee visa approval.
                Requirements vary by nationality and destination.
              </p>

              <h2>8. Travel Insurance</h2>
              <p>
                We strongly recommend adequate travel insurance for all international journeys. Insurance may be offered
                as an optional add-on during your quote consultation.
              </p>

              <h2>9. Limitation of Liability</h2>
              <p>
                To the fullest extent permitted by Kenyan law, Neptune Quest shall not be liable for any indirect,
                incidental or consequential losses arising from supplier failures, travel delays, force majeure events,
                or circumstances beyond our reasonable control. Our total liability for any claim relating to our agency
                services shall not exceed the agency fees paid to us for the relevant booking.
              </p>
              <p>
                Nothing in these Terms excludes liability for death or personal injury caused by negligence, fraud, or
                any liability that cannot be excluded by law.
              </p>

              <h2>10. Third-Party Suppliers</h2>
              <p>
                Your contract for cruise, flight, hotel or other travel services is ultimately with the relevant supplier.
                We assist in coordination but are not responsible for the acts, omissions or insolvency of third-party
                suppliers.
              </p>

              <h2>11. Intellectual Property</h2>
              <p>
                All content on this website — including text, images, logos and design — is owned by or licensed to
                Neptune Quest and protected by copyright and trademark law. You may not reproduce or distribute content
                without our written permission.
              </p>

              <h2>12. Governing Law</h2>
              <p>
                These Terms are governed by the laws of the Republic of Kenya. Any disputes shall be subject to the
                exclusive jurisdiction of the courts of Kenya, unless mandatory consumer protection laws in your country
                of residence provide otherwise.
              </p>

              <h2>13. Changes to Terms</h2>
              <p>
                We may revise these Terms at any time. Updated Terms will be posted on this page with a revised
                &ldquo;Last updated&rdquo; date. Your continued use of our website constitutes acceptance of the revised Terms.
              </p>

              <h2>14. Contact</h2>
              <p>
                {brand.name}<br />
                {brand.location}<br />
                Email: <a href={`mailto:${brand.email}`}>{brand.email}</a><br />
                Phone: <a href={brand.phoneHref}>{brand.phone}</a>
              </p>

              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                <MagneticButton to="/privacy" variant="ghost">Privacy Policy</MagneticButton>
                <MagneticButton to="/about#contact" variant="primary">Contact Us</MagneticButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
