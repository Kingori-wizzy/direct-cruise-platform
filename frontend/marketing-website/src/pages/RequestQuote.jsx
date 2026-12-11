import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import SEO from '../components/ui/SEO';
import PageHero from '../components/ui/PageHero';
import QuoteForm from '../components/forms/QuoteForm';
import InventoryNotice from '../components/ui/InventoryNotice';
import MagneticButton from '../components/ui/MagneticButton';
import { Reveal } from '../components/motion/Reveal';
import { brand } from '../brand/brand';
import { whatsappHref } from '../utils/whatsapp';
import { trackEvent, AnalyticsEvents } from '../utils/analytics';

const TYPE_COPY = {
  safari: {
    title: 'Request a Kenya Safari Quote',
    description: 'Share dates and travellers for a Kenya safari itinerary quote from Neptune Quest advisors in Nairobi.',
    productType: 'safari',
    packageName: 'Kenya Safari Enquiry',
    intent: 'safari',
  },
  cruise: {
    title: 'Request a Cruise Quote',
    description: 'Enquire about Mediterranean cruise options planned from Nairobi — cabin guidance before you commit.',
    productType: 'cruise',
    packageName: 'Cruise Enquiry',
    intent: 'cruise',
  },
  packages: {
    title: 'Request a Holiday Package Quote',
    description: 'Safari + beach or combined holiday packages — quote-led planning from Neptune Quest.',
    productType: 'packages',
    packageName: 'Holiday Package Enquiry',
    intent: 'packages',
  },
  general: {
    title: 'Request a Quote',
    description: 'Request a personalised travel quote from Neptune Quest. Response within 24–48 hours.',
    productType: 'general',
    packageName: '',
    intent: 'default',
  },
};

export default function RequestQuote() {
  const [params] = useSearchParams();
  const type = (params.get('type') || 'general').toLowerCase();
  const copy = TYPE_COPY[type] || TYPE_COPY.general;

  const cabinOptions = useMemo(() => {
    if (copy.productType === 'safari') {
      return [
        { value: 'midrange', label: 'Mid-range lodges' },
        { value: 'luxury', label: 'Luxury camps' },
        { value: 'mixed', label: 'Mixed / advise me' },
      ];
    }
    return undefined;
  }, [copy.productType]);

  return (
    <>
      <SEO
        title={copy.title}
        description={copy.description}
        path={`/request-quote${type !== 'general' ? `?type=${type}` : ''}`}
      />

      <PageHero
        eyebrow="Quote"
        title={copy.title}
        subtitle="Tell us the basics — our Westlands advisors respond with options within 24–48 hours. This is a quote request, not an instant booking."
        image="https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&h=900&fit=crop"
        compact
        videoKey={copy.productType === 'cruise' ? 'cruise' : 'safari'}
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton
            href={whatsappHref(copy.intent)}
            variant="ghost"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent(AnalyticsEvents.WHATSAPP_CLICK, { intent: copy.intent, page: 'request_quote' })}
          >
            Prefer WhatsApp? {brand.whatsapp}
          </MagneticButton>
        </div>
      </PageHero>

      <section className="section home-band">
        <div className="container" style={{ maxWidth: '720px' }}>
          <Reveal style={{ marginBottom: '1.25rem' }}>
            <InventoryNotice />
          </Reveal>
          <Reveal>
            <div className="nq-glass-panel">
              <QuoteForm
                productType={copy.productType}
                packageName={copy.packageName}
                submitLabel="Submit quote request"
                cabinOptions={cabinOptions}
                dateLabel={copy.productType === 'safari' ? 'Preferred travel start *' : 'Travel date *'}
                notesPlaceholder={
                  copy.productType === 'safari'
                    ? 'Mara / Amboseli / coast, lodge band, celebrations…'
                    : 'Dietary needs, mobility assistance, celebrations, connecting flights…'
                }
              />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
