import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import SEO from '../../components/ui/SEO';
import PageHero from '../../components/ui/PageHero';
import ProductCard from '../../components/ui/ProductCard';
import MagneticButton from '../../components/ui/MagneticButton';
import TravelBridge from '../../components/travel/TravelBridge';
import { EmptyState } from '../../components/ui/StateBlocks';
import InventoryNotice from '../../components/ui/InventoryNotice';
import QuoteForm from '../../components/forms/QuoteForm';
import { Reveal, Stagger, RevealItem } from '../../components/motion/Reveal';
import { brand } from '../../brand/brand';
import { whatsappHref } from '../../utils/whatsapp';
import { trackEvent, AnalyticsEvents } from '../../utils/analytics';
import {
  getCountryBySlug,
  filterSafaris,
  tourismCategories,
} from '../../data/tourism';
import './tourism.css';

const TAG_OPTIONS = [
  { value: 'all', label: 'All interests' },
  { value: 'wildlife', label: 'Wildlife' },
  { value: 'luxury', label: 'Luxury' },
  { value: 'family', label: 'Family' },
  { value: 'adventure', label: 'Adventure' },
  { value: 'honeymoon', label: 'Honeymoon' },
];

export default function SafariList() {
  const { countrySlug } = useParams();
  const country = getCountryBySlug(countrySlug);

  const [filters, setFilters] = useState({
    q: '',
    category: 'all',
    tag: 'all',
    duration: 'all',
  });

  const experienceCategories = useMemo(
    () => tourismCategories.filter((c) => c.group === 'experiences' || c.group === 'traveller'),
    []
  );

  const results = useMemo(
    () => filterSafaris(countrySlug, filters),
    [countrySlug, filters]
  );

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  if (!country) {
    return (
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <h1>Country not found</h1>
          <MagneticButton to="/tourism" variant="primary">Back to tourism</MagneticButton>
        </div>
      </section>
    );
  }

  const base = `/tourism/${countrySlug}`;

  return (
    <>
      <SEO
        title={`Safaris in ${country.name}`}
        description={`Immersive safari packages across ${country.name} — migration circuits, private conservancies and family adventures.`}
        path={`${base}/safaris`}
        image={country.heroImage}
      />

      <PageHero
        eyebrow={country.name}
        title={`${country.name} Safari Packages — Request a Quote`}
        subtitle="Wildlife itineraries planned by Nairobi advisors. Share your dates and travellers — we return a clear quote, not a fake instant booking."
        image={country.heroImage}
        videoKey="safari"
        compact
      >
        <div className="nq-cine-hero__actions">
          <MagneticButton to="/request-quote?type=safari" variant="primary">Request a Safari Quote</MagneticButton>
          <MagneticButton
            href={whatsappHref('safari')}
            variant="ghost"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent(AnalyticsEvents.WHATSAPP_CLICK, { intent: 'safari', page: 'safari_list' })}
          >
            WhatsApp an advisor
          </MagneticButton>
        </div>
      </PageHero>

      <section className="section home-band">
        <div className="container">
          <Reveal style={{ marginBottom: '1.5rem' }}>
            <InventoryNotice />
          </Reveal>

          <Reveal className="nq-glass-panel" style={{ marginBottom: '2rem' }}>
            <p className="section__eyebrow">How quoting works</p>
            <h2>Three steps to your safari itinerary</h2>
            <div className="grid-3" style={{ marginTop: '1rem' }}>
              <div>
                <h3>1. Tell us the basics</h3>
                <p>Preferred dates, travellers, Mara/coast/both, and a budget band.</p>
              </div>
              <div>
                <h3>2. Advisor options</h3>
                <p>We prepare indicative options within 24–48 hours, pending supplier confirmation.</p>
              </div>
              <div>
                <h3>3. Refine &amp; book</h3>
                <p>Adjust lodges and pace, then confirm when you are ready — no pressure checkout.</p>
              </div>
            </div>
            <p style={{ marginTop: '1rem', color: 'var(--nq-muted)' }}>
              Neptune Quest · Westlands, Nairobi · {brand.whatsapp} · {brand.email}
            </p>
          </Reveal>

          <Reveal>
            <form className="nq-filter-bar nq-filter-bar--4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="safari-q">Search</label>
                <input
                  id="safari-q"
                  type="search"
                  className="form-input"
                  placeholder="Safari name, wildlife…"
                  value={filters.q}
                  onChange={(e) => updateFilter('q', e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="safari-category">Category</label>
                <select
                  id="safari-category"
                  className="form-input"
                  value={filters.category}
                  onChange={(e) => updateFilter('category', e.target.value)}
                >
                  <option value="all">All categories</option>
                  {experienceCategories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="safari-tag">Interest</label>
                <select
                  id="safari-tag"
                  className="form-input"
                  value={filters.tag}
                  onChange={(e) => updateFilter('tag', e.target.value)}
                >
                  {TAG_OPTIONS.map((t) => (
                    <option key={t.value} value={t.value}>{t.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="safari-duration">Max days</label>
                <select
                  id="safari-duration"
                  className="form-input"
                  value={filters.duration}
                  onChange={(e) => updateFilter('duration', e.target.value)}
                >
                  <option value="all">Any length</option>
                  <option value="3">Up to 3 days</option>
                  <option value="4">Up to 4 days</option>
                  <option value="5">Up to 5 days</option>
                  <option value="7">Up to 7 days</option>
                </select>
              </div>
            </form>
          </Reveal>

          <Reveal className="nq-toolbar">
            <p className="nq-toolbar__count">
              {results.length} safar{results.length !== 1 ? 'is' : 'i'} found
            </p>
          </Reveal>

          {results.length === 0 ? (
            <EmptyState
              title="No safaris match your filters"
              message="Our safari specialists can design a private vehicle itinerary for your dates and group size."
              action={<MagneticButton to="/request-quote" variant="primary">Request Quote</MagneticButton>}
            />
          ) : (
            <Stagger className="grid-3">
              {results.map((s) => (
                <RevealItem key={s.id}>
                  <ProductCard
                    to={`${base}/safaris/${s.slug}`}
                    image={s.heroImage}
                    title={s.name}
                    subtitle={s.durationLabel}
                    meta={s.summary}
                    price={s.priceFrom}
                    currency={s.currency}
                    badge="Safari"
                  />
                </RevealItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>

      <section className="section home-band">
        <div className="container">
          <Reveal className="nq-glass-panel" style={{ marginBottom: '2rem' }}>
            <p className="section__eyebrow">FAQ</p>
            <h2>Before you enquire</h2>
            <div className="grid-2" style={{ marginTop: '1rem', gap: '1.25rem' }}>
              <div>
                <h3>Are prices on this page final?</h3>
                <p>No. Listings are indicative catalogues for planning. Confirmed pricing comes after an advisor quote.</p>
              </div>
              <div>
                <h3>How fast do you reply?</h3>
                <p>We aim to acknowledge enquiries quickly and return safari options within 24–48 hours on business days.</p>
              </div>
              <div>
                <h3>Can you combine safari and beach?</h3>
                <p>Yes — many travellers pair Maasai Mara or Amboseli with Diani or other coast days. Ask in your quote.</p>
              </div>
              <div>
                <h3>Is this an online booking engine?</h3>
                <p>No. Neptune Quest is quote-led. You talk to advisors, then confirm when ready.</p>
              </div>
            </div>
          </Reveal>

          <Reveal className="nq-glass-panel" style={{ maxWidth: '720px', margin: '0 auto' }}>
            <p className="section__eyebrow">Start here</p>
            <h2>Request a {country.name} safari quote</h2>
            <QuoteForm
              productType="safari"
              packageName={`${country.name} Safari Enquiry`}
              submitLabel="Request safari quote"
              dateLabel="Preferred travel start *"
              quantityLabel="Travellers"
              preferenceLabel="Trip style preference"
              notesPlaceholder="Mara / Amboseli / coast add-on, lodge band, special occasions…"
              cabinOptions={[
                { value: 'midrange', label: 'Mid-range lodges' },
                { value: 'luxury', label: 'Luxury camps' },
                { value: 'mixed', label: 'Mixed / advise me' },
                { value: 'camping', label: 'Camping / adventure' },
              ]}
            />
          </Reveal>
        </div>
      </section>

      <TravelBridge
        title="Safaris pair with flights and cruises"
        lead="After you choose a safari, open Flights for Nairobi connections or Cruises if Kenya is part of a wider Africa–Europe holiday."
      />
    </>
  );
}
