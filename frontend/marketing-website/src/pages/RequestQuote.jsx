import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import QuoteForm from '../components/forms/QuoteForm';

export default function RequestQuote() {
  return (
    <>
      <SEO
        title="Request a Quote"
        description="Request a personalised Mediterranean cruise, flight or package quote from Neptune Quest. Response within 24–48 hours."
        path="/request-quote"
      />

      <PageHero
        eyebrow="Quote"
        title="Request a Quote"
        subtitle="Tell us about your voyage — our advisors will respond with availability and pricing within 24–48 hours."
        image="https://images.unsplash.com/photo-1548574505-5e239809ee19?w=1920&h=900&fit=crop"
        compact
      />

      <section className="section">
        <div className="container" style={{ maxWidth: '720px' }}>
          <QuoteForm productType="general" submitLabel="Submit quote request" />
        </div>
      </section>
    </>
  );
}
