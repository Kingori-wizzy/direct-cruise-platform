/**
 * Countries registry — add new countries here without code changes elsewhere.
 * Kenya is the flagship launch market.
 */
export const countries = [
  {
    id: 'kenya',
    slug: 'kenya',
    name: 'Kenya',
    tagline: 'The Original Safari',
    headline: 'Discover Kenya — Africa’s Premier Travel Destination',
    summary:
      'From the Maasai Mara’s great migration to Diani’s turquoise shores and Mount Kenya’s alpine peaks — Kenya is Neptune Quest’s flagship tourism experience.',
    overview:
      'Kenya offers one of the world’s most complete travel canvases: Big Five wildlife, UNESCO landscapes, Swahili coast heritage, highland lakes, luxury safari camps and vibrant cities. Neptune Quest curates journeys that begin or end in Kenya — or stand alone as immersive African holidays. Explore national parks and conservancies from the Maasai Mara and Amboseli to Tsavo and Laikipia; rest on Diani, Watamu or Lamu after dusty game drives; climb or day-hike around Mount Kenya; and use Nairobi as the safari capital gateway with hotels, museums and verified transfers. Under Tourism you will find hotels, holiday packages, safari experiences, stays & lodges and travel guides — each page stays connected to Flights and Mediterranean Cruises so an Africa–Europe itinerary never feels fragmented.',
    practicalNotes: [
      'International gateway: Nairobi JKIA (NBO); safari aviation via Wilson Airport.',
      'Currency: Kenyan Shilling (KES); major lodges often quote USD.',
      'Languages: English and Swahili widely spoken in tourism areas.',
      'Park fees, conservation levies and light-aircraft baggage limits apply — confirmed in your quote.',
    ],
    regions: [
      { name: 'Rift & Highlands', text: 'Naivasha, Nakuru, Mount Kenya and Laikipia — lakes, rhino sanctuaries and alpine horizons.' },
      { name: 'Southern savannahs', text: 'Amboseli and Tsavo — elephants, red earth and Kilimanjaro views on clear mornings.' },
      { name: 'Mara ecosystem', text: 'Maasai Mara National Reserve and neighbouring conservancies — migration and big cats.' },
      { name: 'Swahili Coast', text: 'Diani to Lamu — reefs, dhows, ruins and slow beach recovery after safari.' },
    ],
    heroImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&h=1080&fit=crop&q=80',
    heroVideoKey: 'safari',
    gallery: [
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&h=800&fit=crop&q=80',
      'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=1200&h=800&fit=crop&q=80',
      'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1200&h=800&fit=crop&q=80',
    ],
    capital: 'Nairobi',
    currency: 'KES',
    languages: ['English', 'Swahili'],
    bestTimeToVisit: 'July–October (migration) and January–February (calving / clear skies); coast is year-round with short rains Nov–Dec.',
    featured: true,
    published: true,
    map: {
      provider: 'mapbox',
      lat: -0.0236,
      lng: 37.9062,
      zoom: 6,
      label: 'Republic of Kenya',
    },
    highlights: [
      'Maasai Mara & the Great Migration',
      'Amboseli elephants beneath Kilimanjaro',
      'Swahili Coast — Diani, Watamu, Lamu',
      'Mount Kenya & highland adventures',
      'Nairobi — safari capital of the world',
    ],
    stats: [
      { label: 'National Parks & Reserves', value: '60+' },
      { label: 'UNESCO Sites', value: '8' },
      { label: 'Coastline', value: '536 km' },
      { label: 'Peak', value: '5,199 m' },
    ],
  },
  {
    id: 'tanzania',
    slug: 'tanzania',
    name: 'Tanzania',
    tagline: 'Coming soon',
    headline: 'Tanzania — Next on the horizon',
    summary:
      'Architecture-ready for Serengeti, Ngorongoro and Zanzibar. Publish destinations via CMS without frontend code changes.',
    overview:
      'Tanzania is scaffolded as the next country module. The same destination, stay, safari and guide schema used for Kenya will power Tanzania when content is published.',
    heroImage: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&h=1080&fit=crop&q=80',
    heroVideoKey: 'safari',
    gallery: [],
    capital: 'Dodoma',
    currency: 'TZS',
    languages: ['English', 'Swahili'],
    bestTimeToVisit: 'To be published with destination catalogue.',
    featured: false,
    published: false,
    map: { provider: 'mapbox', lat: -6.369, lng: 34.8888, zoom: 5, label: 'United Republic of Tanzania' },
    highlights: ['Serengeti', 'Ngorongoro', 'Zanzibar', 'Kilimanjaro'],
    stats: [
      { label: 'Status', value: 'CMS-ready' },
      { label: 'Schema', value: 'Shared' },
    ],
  },
];

export function getCountryBySlug(slug, { includeUnpublished = false } = {}) {
  const country = countries.find((c) => c.slug === slug);
  if (!country) return undefined;
  if (!includeUnpublished && country.published === false) return undefined;
  return country;
}

export function getFeaturedCountries() {
  return countries.filter((c) => c.featured && c.published !== false);
}
