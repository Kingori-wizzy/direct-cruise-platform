export const offers = [
  {
    id: 'early-bird-summer',
    title: 'Early Bird Summer Mediterranean',
    subtitle: 'Secure July–August sailings with preferential cabin guidance',
    discountLabel: 'Save up to 15%',
    validUntil: '2026-05-31',
    image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=1200&h=700&fit=crop',
    description:
      'Book early for peak Mediterranean departures. Neptune Quest prioritises cabin inventory advice and flexible quote windows for Nairobi departures.',
    terms: 'Subject to availability. Quote-based. Not combinable with other promotions unless stated.',
    cta: 'Request Early Bird Quote',
    featured: true,
  },
  {
    id: 'couple-balcony',
    title: 'Couples Balcony Upgrade',
    subtitle: 'Complimentary upgrade consideration on select sailings',
    discountLabel: 'Balcony Focus',
    validUntil: '2026-08-31',
    image: 'https://images.unsplash.com/photo-1570077186676-e87ec83bf23b?w=1200&h=700&fit=crop',
    description:
      'Celebrate together with balcony-category planning on Greek Isles and Western Mediterranean itineraries.',
    terms: 'Upgrade subject to sailing and cabin availability at time of confirmation.',
    cta: 'Plan Couples Voyage',
    featured: true,
  },
  {
    id: 'family-value',
    title: 'Family Value Sailing',
    subtitle: 'Smart pricing for 3+ travellers',
    discountLabel: 'Family Rates',
    validUntil: '2026-09-30',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=700&fit=crop',
    description:
      'Family cabin configurations and kids-club sailings with coordinated flight options from Nairobi.',
    terms: 'Based on selected sailings and occupancy. Quote required.',
    cta: 'Get Family Quote',
    featured: false,
  },
  {
    id: 'escrow-peace',
    title: 'Escrow-Protected Arrival Bundle',
    subtitle: 'Travel with confidence from Africa to Europe',
    discountLabel: 'Trust Bundle',
    validUntil: '2026-12-31',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&h=700&fit=crop',
    description:
      'Package your cruise and arrival logistics with Neptune Quest’s escrow-protected arrival approach for added peace of mind.',
    terms: 'Escrow terms explained during quote consultation.',
    cta: 'Learn & Quote',
    featured: true,
  },
];

export const blogPosts = [
  {
    id: 'first-mediterranean-cruise',
    title: 'How to Plan Your First Mediterranean Cruise from Kenya',
    excerpt: 'Flights, embarkation ports, cabin types, and what “all-inclusive” really covers.',
    date: '2026-06-12',
    author: 'Neptune Quest Team',
    category: 'Planning',
    image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=1200&h=800&fit=crop',
    content: [
      'Crossing from Nairobi to a Mediterranean embarkation port is simpler when flights, hotels, and cabin choices are planned as one journey.',
      'Start with your preferred region — Western Med, Greek Isles, or Adriatic — then match duration and cabin category to your travel style.',
      'Neptune Quest coordinates quote-based planning with escrow-protected arrival guidance so your first sailing feels assured from departure to dock.',
    ],
  },
  {
    id: 'cabin-guide',
    title: 'Interior, Ocean View, Balcony or Suite: A Practical Cabin Guide',
    excerpt: 'What you gain at each tier — and when an upgrade is worth it.',
    date: '2026-05-28',
    author: 'Neptune Quest Team',
    category: 'Cruises',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&h=800&fit=crop',
    content: [
      'Interior cabins maximise value for guests who spend days ashore and evenings in venues.',
      'Balcony categories shine on scenic approaches — Santorini caldera, Adriatic coastlines, Riviera evenings.',
      'Suites add space and service. We help you weigh price-per-person against itinerary highlights before you request a quote.',
    ],
  },
  {
    id: 'best-ports',
    title: 'Five Mediterranean Ports Worth Building a Trip Around',
    excerpt: 'Barcelona, Athens, Rome, Venice and Genoa — and why they matter.',
    date: '2026-04-18',
    author: 'Neptune Quest Team',
    category: 'Destinations',
    image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=1200&h=800&fit=crop',
    content: [
      'Embarkation cities shape your whole experience. A night before sailing in Rome or Barcelona turns travel days into memories.',
      'We align flight arrivals with port logistics and hotel options so jet lag never dictates your first shore day.',
    ],
  },
  {
    id: 'escrow-explained',
    title: 'What Escrow-Protected Arrival Means for Travellers',
    excerpt: 'A clear look at how Neptune Quest builds trust into cross-border journeys.',
    date: '2026-03-09',
    author: 'Neptune Quest Team',
    category: 'Trust',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=1200&h=800&fit=crop',
    content: [
      'International travel works best when payments and arrival logistics are transparent.',
      'Escrow-protected arrival is part of our promise — funds and confirmations follow a clear custody approach discussed during your quote.',
      'Ask our advisors to walk you through the steps when you request a package quote.',
    ],
  },
  {
    id: 'packing-med',
    title: 'Packing for a Summer Mediterranean Sailing',
    excerpt: 'Light layers, evening attire, and shore-day essentials.',
    date: '2026-02-20',
    author: 'Neptune Quest Team',
    category: 'Tips',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=800&fit=crop',
    content: [
      'Pack breathable daywear, a light cover for air-conditioned venues, and smart-casual options for specialty dining.',
      'Comfortable walking shoes matter more than formalwear for most shore days — cobblestones are part of the charm.',
    ],
  },
  {
    id: 'why-neptune',
    title: 'Why Travellers Choose Neptune Quest',
    excerpt: 'Africa-to-Europe expertise with a luxury maritime identity.',
    date: '2026-01-15',
    author: 'Neptune Quest Team',
    category: 'Brand',
    image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=1200&h=800&fit=crop',
    content: [
      'We specialise in Mediterranean cruising for travellers departing from Africa — especially Kenya — with premium cabin guidance and all-inclusive package planning.',
      'Sail Beyond Horizons is not a slogan alone; it is how we design every itinerary consultation.',
    ],
  },
];

export function getPostById(id) {
  return blogPosts.find((p) => p.id === id);
}

export const faqs = [
  {
    category: 'Booking',
    question: 'Is booking online instant or quote-based?',
    answer:
      'Neptune Quest operates a premium quote-led model. You search and shortlist sailings or packages, then submit traveller details for a personalised quote and confirmation pathway.',
  },
  {
    category: 'Booking',
    question: 'How quickly will I receive a quote?',
    answer:
      'Most quote requests receive a response within 24–48 hours via email, with optional phone follow-up on +254 736 850 671.',
  },
  {
    category: 'Cruises',
    question: 'What is typically included in an all-inclusive package?',
    answer:
      'Packages commonly coordinate cruise fare guidance, cabin category advisory, flight options from Nairobi, hotel nights where relevant, and arrival support. Exact inclusions are confirmed in your quote.',
  },
  {
    category: 'Cruises',
    question: 'Can I choose my cabin type?',
    answer:
      'Yes. Interior, Ocean View, Balcony and Suite categories are available on most sailings. We advise based on itinerary, budget and availability.',
  },
  {
    category: 'Flights',
    question: 'Do you arrange flights from Nairobi?',
    answer:
      'Yes. We help coordinate flight options into embarkation cities such as Genoa, Barcelona, Athens, Rome and Milan as part of your travel plan.',
  },
  {
    category: 'Trust',
    question: 'What does escrow-protected arrival mean?',
    answer:
      'It is our approach to safeguarding key travel commitments around arrival and service confirmation. Full terms are explained during consultation.',
  },
  {
    category: 'Payments',
    question: 'What currencies do you quote in?',
    answer:
      'Cruise and package guidance is commonly presented in EUR. Flight segments may show airline currency notes. Your formal quote clarifies totals.',
  },
  {
    category: 'Travel',
    question: 'Do I need a visa for Mediterranean ports?',
    answer:
      'Visa requirements depend on nationality and itinerary. We provide general guidance and recommend confirming with the relevant consulate for your passport.',
  },
  {
    category: 'Payments',
    question: 'Do you offer installment payment plans?',
    answer:
      'Yes. Luxury cruise and holiday packages support a flexible 3-month installment schedule. Your quote form can request installment preference; formal activation happens when booking is confirmed.',
  },
  {
    category: 'Trust',
    question: 'What is the Scam-Shield arrival protocol?',
    answer:
      'Scam-Shield is our verified-driver landing protocol with fixed-price transfers and escrow/QR architecture so you are never stranded with unlicensed touts. See Arrival Logistics for the full flow.',
  },
  {
    category: 'Student',
    question: 'Does Neptune Quest process university admissions?',
    answer:
      'No. Path B Student Logistics assists travellers who are already admitted. We coordinate student-rate flights, insurance, airport transfers and arrival logistics only — we do not verify transcripts or process admissions.',
  },
  {
    category: 'Business',
    question: 'What is the Business Directory?',
    answer:
      'Path C is a searchable directory of vetted companies across Africa and Europe, with profiles, filtering and concierge business-travel enquiries for transport, lodging and safe passage.',
  },
  {
    category: 'Workforce',
    question: 'What is Global Workforce Solutions?',
    answer:
      'Neptune Quest’s ethical recruitment and workforce mobility division. We connect Kenya’s skilled professionals with reputable international employers — including proven placements for Cyprus companies — and coordinate travel after hire. We are currently completing supplier onboarding with Royal Caribbean Group. We do not promise employment to candidates.',
  },
  {
    category: 'Support',
    question: 'How can I contact Neptune Quest?',
    answer:
      'Email neptune.quest.marketing.sales@gmail.com, WhatsApp +254 736 850 671, call +254 736 850 671, or use the Contact / Request Quote forms on this website.',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Amina K.',
    location: 'Nairobi',
    quote:
      'From the first quote to stepping on board in Barcelona, Neptune Quest made the journey feel considered and calm.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Daniel & Grace M.',
    location: 'Mombasa',
    quote:
      'Our balcony cabin on the Greek Isles sailing was exactly what we hoped for. Clear communication throughout.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Samuel O.',
    location: 'Kisumu',
    quote:
      'The escrow-protected arrival conversation gave our family real confidence travelling to Europe for the first time.',
    rating: 5,
  },
];

export const partners = [
  { name: 'MSC Cruises', initials: 'MSC' },
  { name: 'Costa Cruises', initials: 'COSTA' },
  { name: 'Royal Caribbean', initials: 'RCL' },
  { name: 'Celebrity Cruises', initials: 'CEL' },
  { name: 'Norwegian Cruise Line', initials: 'NCL' },
  { name: 'Kenya Airways', initials: 'KQ' },
];

export const whyChoose = [
  {
    title: 'Africa–Europe Specialists',
    text: 'Itineraries designed around Nairobi departures and Mediterranean embarkation realities.',
  },
  {
    title: 'Premium Cabin Guidance',
    text: 'Clear advice across Interior, Ocean View, Balcony and Suite categories.',
  },
  {
    title: 'All-Inclusive Planning',
    text: 'Cruise, flights, hotels and transfers coordinated as one coherent journey.',
  },
  {
    title: 'Escrow-Protected Arrival',
    text: 'A trust-first approach for cross-border travel peace of mind.',
  },
];
