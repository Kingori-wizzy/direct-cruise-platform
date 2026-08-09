/**
 * Global Workforce Mobility — travel & relocation support content.
 * Neptune Quest is not a recruitment agency; this module is logistics-only.
 */

const img = (id, w = 1200, h = 800) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=80`;

export const workforceServices = [
  {
    id: 'work-abroad-travel',
    slug: 'work-abroad-travel-planning',
    name: 'Work Abroad Travel Planning',
    category: 'Planning',
    videoKey: 'corporate',
    image: img('1436491865332-7a61a109cc05'),
    summary: 'End-to-end itineraries for professionals relocating after a job offer is already secured.',
    description:
      'Once your employment is confirmed, our advisors design a calm, date-driven travel plan — outbound flights, buffers for documentation, and arrival windows that respect employer start dates.',
    includes: ['Itinerary design', 'Date coordination with employer', 'Baggage & layover guidance', 'Quote within 24–48h'],
  },
  {
    id: 'international-flights',
    slug: 'international-flight-arrangements',
    name: 'International Flight Arrangements',
    category: 'Air',
    videoKey: 'aviation',
    image: img('1529070538774-1843cb3265df'),
    summary: 'Coordinated long-haul and regional flights from Nairobi and partner hubs.',
    description:
      'We source and quote flights aligned to your contract start date, visa appointment windows and preferred cabin class — with clear fare notes and change-policy guidance.',
    includes: ['Multi-carrier options', 'Cabin-class guidance', 'Flexible date windows', 'Group & solo bookings'],
  },
  {
    id: 'travel-insurance',
    slug: 'travel-insurance',
    name: 'Travel Insurance',
    category: 'Protection',
    videoKey: 'luxury',
    image: img('1450101499163-c8848c66ca85'),
    summary: 'International medical and trip-protection orientation for working travellers.',
    description:
      'We help you compare suitable international travel insurance options for your relocation window — medical cover, trip interruption and document checklists. Final policy selection remains yours.',
    includes: ['Cover comparison guidance', 'Medical & trip options', 'Document checklist', 'Quote request'],
  },
  {
    id: 'visa-guidance',
    slug: 'visa-travel-guidance',
    name: 'Visa & Travel Guidance',
    category: 'Guidance',
    videoKey: 'terminal',
    image: img('1569154941061-e2311f0c4d0d'),
    summary: 'General travel and documentation orientation — not immigration or legal advice.',
    description:
      'We provide high-level checklists and travel timing notes so you arrive prepared. Neptune Quest does not file visas, guarantee outcomes or provide legal immigration counsel.',
    includes: ['Document checklists', 'Timing guidance', 'Embassy appointment buffers', 'Referral to licensed advisors when needed'],
  },
  {
    id: 'airport-transfers',
    slug: 'airport-transfers',
    name: 'Airport Transfers',
    category: 'Transfers',
    videoKey: 'transfer',
    image: img('1549317661-b5a3d1ef7ab1'),
    summary: 'Verified meet-and-greet and fixed-price transfers on arrival.',
    description:
      'First landings matter. We arrange meet-and-greet and verified drivers to housing, hotels or employer addresses — with transparent pricing and Scam-Shield arrival principles.',
    includes: ['Meet & greet', 'Fixed pricing', 'Verified drivers', 'Housing / office drop-off'],
  },
  {
    id: 'temporary-accommodation',
    slug: 'temporary-accommodation',
    name: 'Temporary Accommodation',
    category: 'Stay',
    videoKey: 'coastline',
    image: img('1566073771259-6a8506099945'),
    summary: 'Short-stay hotels and serviced options while you settle.',
    description:
      'Bridge the gap between arrival and permanent housing with curated temporary stays — airport-proximate hotels, serviced apartments and employer-preferred properties where available.',
    includes: ['Short-stay options', 'Airport-proximate hotels', 'Multi-night packages', 'Quote-led booking support'],
  },
  {
    id: 'relocation-support',
    slug: 'relocation-support',
    name: 'Relocation Support',
    category: 'Relocation',
    videoKey: 'city',
    image: img('1488646953014-85cb44e25828'),
    summary: 'Practical settling support around travel, transfers and first-week logistics.',
    description:
      'Beyond the flight: orientation for local transport, SIM/connectivity tips, and coordination of your first-week movements so the start of your assignment feels orderly.',
    includes: ['First-week logistics', 'Local transport notes', 'Welcome orientation pack', 'Advisor follow-up'],
  },
  {
    id: 'documentation-checklist',
    slug: 'travel-documentation-checklist',
    name: 'Travel Documentation Checklist',
    category: 'Documents',
    videoKey: 'terminal',
    image: img('1454165804606-c3d57bc86b40'),
    summary: 'Structured packing and paperwork lists for international movers.',
    description:
      'Receive a professional checklist covering passport validity, travel tickets, insurance certificates, employment confirmation copies and packing essentials — tailored to your corridor.',
    includes: ['Passport & ticket checks', 'Insurance reminders', 'Packing essentials', 'Digital copy guidance'],
  },
  {
    id: 'employer-coordination',
    slug: 'employer-travel-coordination',
    name: 'Employer Travel Coordination',
    category: 'Corporate',
    videoKey: 'corporate',
    image: img('1521737711867-e3b97375f902'),
    summary: 'Single point of contact between travellers and hiring organisations.',
    description:
      'We align flight windows, transfer times and accommodation with HR or mobility teams so employee arrivals stay on schedule without you managing every vendor yourself.',
    includes: ['HR liaison', 'Shared itineraries', 'Group coordination', 'Status updates'],
  },
  {
    id: 'family-relocation',
    slug: 'family-relocation-support',
    name: 'Family Relocation Support',
    category: 'Family',
    videoKey: 'family',
    image: img('1511895426328-dc8714191300'),
    summary: 'Travel plans for accompanying partners and dependents.',
    description:
      'When families relocate together, we coordinate multi-passenger flights, seating preferences, temporary stays and arrival transfers so everyone lands with clarity.',
    includes: ['Multi-passenger flights', 'Family seating notes', 'Dependent transfers', 'Shared accommodation options'],
  },
  {
    id: 'arrival-assistance',
    slug: 'arrival-assistance',
    name: 'Arrival Assistance',
    category: 'Arrival',
    videoKey: 'transfer',
    image: img('1464037866556-681362f42f5a'),
    summary: 'Landing-day support from touchdown to safe delivery.',
    description:
      'Scam-Shield style arrival support: flight tracking awareness, driver assignment, and handover to temporary housing or employer-designated addresses.',
    includes: ['Landing protocol', 'Driver assignment', 'Escrow-ready options', '24–48h quote'],
  },
  {
    id: 'corporate-mobility',
    slug: 'corporate-mobility-services',
    name: 'Corporate Mobility Services',
    category: 'Corporate',
    videoKey: 'city',
    image: img('1497366216548-37526070297c'),
    summary: 'Programmes for organisations moving teams across borders.',
    description:
      'For companies relocating cohorts or individual assignees: group flights, staggered arrivals, temporary housing blocks and a dedicated mobility contact at Neptune Quest.',
    includes: ['Cohort travel plans', 'Staggered arrivals', 'Housing blocks', 'Dedicated account contact'],
  },
];

/** CMS-ready country placeholders — expand without UI rewrites */
export const workforceCountries = [
  {
    id: 'kenya-outbound',
    slug: 'kenya',
    name: 'Kenya',
    role: 'Primary departure hub',
    summary: 'Nairobi JKIA as the main gateway for outbound professional travel.',
    published: true,
    image: img('1489392191049-fc10c97e64b6'),
  },
  {
    id: 'uae',
    slug: 'united-arab-emirates',
    name: 'United Arab Emirates',
    role: 'Gulf destination corridor',
    summary: 'Dubai and Abu Dhabi arrivals with hotel and transfer coordination.',
    published: true,
    image: img('1512453979798-5ea266f8880c'),
  },
  {
    id: 'saudi',
    slug: 'saudi-arabia',
    role: 'Gulf destination corridor',
    name: 'Saudi Arabia',
    summary: 'Riyadh, Jeddah and Dammam travel windows aligned to contract start dates.',
    published: true,
    image: img('1546412414-e1885259563a'),
  },
  {
    id: 'qatar',
    slug: 'qatar',
    name: 'Qatar',
    role: 'Gulf destination corridor',
    summary: 'Doha connections with temporary stay and airport transfer support.',
    published: true,
    image: img('1555881403-16967dbac5f1'),
  },
  {
    id: 'germany',
    slug: 'germany',
    name: 'Germany',
    role: 'European destination corridor',
    summary: 'Frankfurt, Munich and Berlin gateways for professional assignments.',
    published: true,
    image: img('1467261609480-2d70c3b1d2a0'),
  },
  {
    id: 'uk',
    slug: 'united-kingdom',
    name: 'United Kingdom',
    role: 'European destination corridor',
    summary: 'London Heathrow and Gatwick arrivals with family-friendly transfer options.',
    published: true,
    image: img('1513635269975-59663e0ac1ad'),
  },
  {
    id: 'cms-more',
    slug: 'more-corridors',
    name: 'Additional corridors',
    role: 'CMS-ready',
    summary: 'Further destination countries can be published from the mobility catalogue without redesigning this module.',
    published: true,
    image: img('1488086685191-dfb512047530'),
  },
];

export const workforceWhyChoose = [
  {
    title: 'Travel specialists, not recruiters',
    text: 'We support people who already have employment secured. Our craft is flights, lodging, transfers and calm arrival — never job placement.',
  },
  {
    title: 'Africa–Gulf–Europe corridors',
    text: 'Decades of Africa-to-Europe travel expertise, extended into professional mobility routes with the same Neptune Quest care.',
  },
  {
    title: 'Quote-led clarity',
    text: 'Transparent itineraries and pricing notes within 24–48 hours. You approve before anything is booked.',
  },
  {
    title: 'Scam-Shield arrival mindset',
    text: 'Verified transfers and structured landing protocols so first days abroad feel secure and orderly.',
  },
];

export const workforceProcess = [
  {
    step: '01',
    title: 'Learn about the service',
    text: 'Explore Global Workforce Mobility and confirm it matches your needs — travel and relocation support after employment is secured.',
  },
  {
    step: '02',
    title: 'Select destination country',
    text: 'Choose your corridor from our published destinations. More countries can be added as the catalogue grows.',
  },
  {
    step: '03',
    title: 'Explore travel support',
    text: 'Review flights, insurance, transfers, temporary stays and family options relevant to your move.',
  },
  {
    step: '04',
    title: 'Request consultation / quote',
    text: 'Share dates, passenger count and destination. Individuals and employers use the same concierge pathway.',
  },
  {
    step: '05',
    title: 'Receive Neptune Quest follow-up',
    text: 'Advisors respond within 24–48 hours with a personalised logistics proposal — no automated job matching.',
  },
];

export const workforceFaqs = [
  {
    question: 'Is Neptune Quest a recruitment agency?',
    answer:
      'No. Global Workforce Mobility helps international workers travel, relocate and settle after they have already secured employment. We do not recruit, place candidates or guarantee jobs.',
  },
  {
    question: 'Who is this service for?',
    answer:
      'Professionals and skilled workers with a confirmed offer or contract abroad, plus employers coordinating assignee travel. Families accompanying a relocating worker are also supported.',
  },
  {
    question: 'Do you process visas?',
    answer:
      'We provide general travel documentation checklists and timing guidance only. We do not file visas, act as immigration counsel or guarantee visa outcomes. Licensed immigration advisors remain the correct channel for legal filings.',
  },
  {
    question: 'How do quotes work?',
    answer:
      'Submit a consultation request with your destination, dates and traveller count. Our team responds within 24–48 hours with indicative logistics options. Nothing is booked without your approval.',
  },
  {
    question: 'Can employers book for groups?',
    answer:
      'Yes. Corporate Mobility Services covers group flights, staggered arrivals, temporary accommodation blocks and a dedicated coordination contact.',
  },
];

export const workforceTestimonials = [
  {
    id: 'wf-1',
    name: 'Daniel K.',
    location: 'Nairobi → Dubai',
    quote:
      'I already had my contract. Neptune Quest handled the flights, hotel for the first week and airport pickup — the landing day finally felt under control.',
    rating: 5,
  },
  {
    id: 'wf-2',
    name: 'HR Mobility Lead',
    location: 'Gulf employer partner',
    quote:
      'We needed staggered arrivals for a small cohort. One advisor coordinated tickets and transfers without turning it into a recruitment conversation — exactly what we wanted.',
    rating: 5,
  },
  {
    id: 'wf-3',
    name: 'Amina & family',
    location: 'Relocating to Germany',
    quote:
      'Family seats, temporary apartment near the airport and a clear checklist. It felt like travel expertise, not a job agency.',
    rating: 5,
  },
];

export const employerServices = [
  {
    title: 'Employee travel coordination',
    text: 'Single liaison for assignee flights, buffers and shared itineraries with your HR team.',
  },
  {
    title: 'Group flight bookings',
    text: 'Cohort or multi-city departures with aligned arrival windows and clear fare notes.',
  },
  {
    title: 'Airport transfers',
    text: 'Verified meet-and-greet to housing or workplace addresses on day one.',
  },
  {
    title: 'Temporary accommodation',
    text: 'Short-stay hotels and serviced options while permanent housing is arranged.',
  },
  {
    title: 'Corporate travel planning',
    text: 'Multi-leg and multi-passenger plans that respect start dates and compliance calendars.',
  },
  {
    title: 'Arrival logistics',
    text: 'Landing-day protocols so new hires are never left navigating unfamiliar terminals alone.',
  },
];

export function getWorkforceService(slug) {
  return workforceServices.find((s) => s.slug === slug || s.id === slug);
}

export function getPublishedWorkforceCountries() {
  return workforceCountries.filter((c) => c.published !== false);
}
