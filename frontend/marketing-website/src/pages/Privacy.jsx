import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import { Reveal } from '../components/motion/Reveal';
import MagneticButton from '../components/ui/MagneticButton';
import { brand } from '../brand/brand';

export default function Privacy() {
  const lastUpdated = '4 August 2026';

  return (
    <>
      <SEO
        title="Privacy Policy"
        description="Neptune Quest privacy policy — how we collect, use and protect your personal data as a Kenya-based travel agency."
        path="/privacy"
      />

      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle={`Last updated: ${lastUpdated}`}
        compact
        videoKey="luxury"
      />

      <section className="section home-band">
        <div className="container" style={{ maxWidth: '800px' }}>
          <Reveal>
            <div className="nq-glass-panel">
              <p>
                {brand.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;) operates {brand.websiteDisplay} and
                provides travel agency services from {brand.location}, Kenya. This Privacy Policy explains how we collect,
                use, disclose and safeguard your information when you visit our website or use our services.
              </p>

              <h2>1. Information We Collect</h2>
              <p>We may collect the following categories of personal information:</p>
              <ul>
                <li><strong>Identity and contact data:</strong> full name, email address, phone number, postal address</li>
                <li><strong>Travel enquiry data:</strong> preferred travel dates, passenger count, cabin preferences, destination interests, special requests</li>
                <li><strong>Communication data:</strong> messages sent via contact forms, email correspondence, phone call notes</li>
                <li><strong>Technical data:</strong> IP address, browser type, device information, pages visited (via standard web analytics where enabled)</li>
                <li><strong>Marketing preferences:</strong> newsletter subscription status</li>
              </ul>

              <h2>2. How We Use Your Information</h2>
              <p>We use personal information to:</p>
              <ul>
                <li>Process quote requests and travel enquiries</li>
                <li>Communicate with you about availability, pricing and booking arrangements</li>
                <li>Coordinate cruises, flights, hotels and related travel services with partner suppliers</li>
                <li>Send service-related communications and, where permitted, marketing updates</li>
                <li>Improve our website, services and customer experience</li>
                <li>Comply with legal obligations and protect our legitimate business interests</li>
              </ul>

              <h2>3. Legal Basis for Processing</h2>
              <p>
                We process personal data based on: (a) your consent (e.g. newsletter signup); (b) performance of a contract
                or steps prior to entering a contract (e.g. quote preparation); (c) our legitimate interests in operating
                a travel agency; and (d) compliance with applicable law.
              </p>

              <h2>4. Sharing Your Information</h2>
              <p>We may share information with:</p>
              <ul>
                <li>Cruise lines, airlines, hotels and ground transport providers necessary to fulfil your travel arrangements</li>
                <li>Payment processors and escrow service partners where applicable</li>
                <li>Technology providers hosting our website and CRM systems</li>
                <li>Regulatory or law enforcement authorities when required by law</li>
              </ul>
              <p>We do not sell your personal information to third parties.</p>

              <h2>5. International Transfers</h2>
              <p>
                As a travel agency arranging international journeys, your data may be transferred to suppliers and partners
                located outside Kenya, including within the European Union and United Kingdom. We take reasonable steps to
                ensure appropriate safeguards are in place.
              </p>

              <h2>6. Data Retention</h2>
              <p>
                We retain enquiry and booking records for as long as necessary to fulfil the purposes described in this
                policy, typically up to seven (7) years for financial and travel records, unless a longer period is required
                by law.
              </p>

              <h2>7. Your Rights</h2>
              <p>Subject to applicable Kenyan and international data protection law, you may have the right to:</p>
              <ul>
                <li>Access the personal data we hold about you</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your data (subject to legal retention requirements)</li>
                <li>Object to or restrict certain processing</li>
                <li>Withdraw consent where processing is consent-based</li>
              </ul>
              <p>
                To exercise these rights, contact us at{' '}
                <a href={`mailto:${brand.email}`}>{brand.email}</a>.
              </p>

              <h2>8. Cookies</h2>
              <p>
                Our website may use essential cookies for functionality and, where configured, analytics cookies to
                understand site usage. You can manage cookie preferences through your browser settings.
              </p>

              <h2>9. Security</h2>
              <p>
                We implement appropriate technical and organisational measures to protect personal information. However,
                no method of transmission over the Internet is completely secure, and we cannot guarantee absolute security.
              </p>

              <h2>10. Children</h2>
              <p>
                Our services are not directed at individuals under 18 years of age. We do not knowingly collect personal
                information from children without parental consent.
              </p>

              <h2>11. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. The &ldquo;Last updated&rdquo; date at the top will
                reflect the most recent revision. Continued use of our website after changes constitutes acceptance of the
                updated policy.
              </p>

              <h2>12. Contact Us</h2>
              <p>
                {brand.name}<br />
                {brand.location}<br />
                Email: <a href={`mailto:${brand.email}`}>{brand.email}</a><br />
                Phone: <a href={brand.phoneHref}>{brand.phone}</a>
              </p>

              <MagneticButton to="/about#contact" variant="primary" style={{ marginTop: '1.5rem' }}>
                Contact Us
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
