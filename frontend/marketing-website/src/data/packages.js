export const packages = [
  {
    id: 'med-escape-8',
    name: 'Mediterranean Escape',
    type: 'complete',
    destination: 'Western Mediterranean',
    durationLabel: '8–10 Days',
    travellers: '2–4',
    budget: 'premium',
    priceFrom: 3900,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=1200&h=800&fit=crop',
    description:
      'Complete holiday package: flights from Nairobi, Mediterranean cruise, hotel nights and escrow-protected arrival support.',
    includes: ['Flights coordination', 'Cruise fare guidance', 'Cabin selection advisory', 'Hotel options', 'Transfers support', 'Escrow arrival'],
    highlights: ['8-day sailing', 'Premium cabin options', 'Group departure windows'],
    featured: true,
  },
  {
    id: 'greek-isles-prestige',
    name: 'Greek Isles Prestige',
    type: 'flight-cruise',
    destination: 'Greek Islands',
    durationLabel: '10 Days',
    travellers: '2–6',
    budget: 'luxury',
    priceFrom: 4800,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1570077186676-e87ec83bf23b?w=1200&h=800&fit=crop',
    description:
      'Flight + cruise combination featuring Santorini and Mykonos highlights with premium cabin categories and curated planning.',
    includes: ['Outbound/return flight options', 'Cruise planning', 'Premium cabin advisory', 'Athens embarkation guidance'],
    highlights: ['Santorini', 'Mykonos', 'Athens embarkation'],
    featured: true,
  },
  {
    id: 'adriatic-discovery',
    name: 'Adriatic Discovery',
    type: 'flight-cruise',
    destination: 'Adriatic Coast',
    durationLabel: '8 Days',
    travellers: '2–4',
    budget: 'premium',
    priceFrom: 4100,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=1200&h=800&fit=crop',
    description:
      'Flight + cruise from Nairobi to Venice and the Adriatic jewels — Dubrovnik and Kotor — packaged for seamless Africa-to-Europe travel.',
    includes: ['Flight options', 'Cruise coordination', 'Pre-cruise Venice night option'],
    highlights: ['Venice', 'Dubrovnik', 'Kotor'],
    featured: true,
  },
  {
    id: 'rome-riviera',
    name: 'Rome & Riviera Collection',
    type: 'cruise-hotel',
    destination: 'Italy & France',
    durationLabel: '9–12 Days',
    travellers: '2–4',
    budget: 'luxury',
    priceFrom: 5200,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1200&h=800&fit=crop',
    description:
      'Cruise + hotel: Rome sightseeing nights combined with a Riviera sailing — culture ashore and luxury at sea.',
    includes: ['City hotel nights', 'Cruise segment', 'Transfer planning'],
    highlights: ['Rome', 'French Riviera', 'Italian ports'],
    featured: false,
  },
  {
    id: 'barcelona-city-break',
    name: 'Barcelona Gateway Stay',
    type: 'flight-hotel',
    destination: 'Barcelona',
    durationLabel: '5–7 Days',
    travellers: '2–4',
    budget: 'premium',
    priceFrom: 2450,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1583422409516-2895a77efded?w=1200&h=800&fit=crop',
    description:
      'Flight + hotel package for Barcelona — ideal as a standalone city break or pre-cruise gateway stay.',
    includes: ['Flight coordination', 'Hotel nights', 'Arrival transfer options', 'City orientation notes'],
    highlights: ['Gothic Quarter', 'Seafront', 'Cruise embarkation ready'],
    featured: true,
  },
  {
    id: 'athens-precruise',
    name: 'Athens Pre-Cruise Stay',
    type: 'cruise-hotel',
    destination: 'Athens',
    durationLabel: '3–4 Nights + Cruise',
    travellers: '2–4',
    budget: 'premium',
    priceFrom: 1850,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1555993539-1732b0258235?w=1200&h=800&fit=crop',
    description:
      'Cruise + hotel: buffered Athens hotel nights before Aegean embarkation, with transfer planning to the cruise terminal.',
    includes: ['Hotel nights', 'Port transfer planning', 'Cruise embarkation guidance'],
    highlights: ['Acropolis area', 'Piraeus link', 'Buffer nights'],
    featured: false,
  },
  {
    id: 'family-med',
    name: 'Family Mediterranean',
    type: 'complete',
    destination: 'Western Mediterranean',
    durationLabel: '7–8 Days',
    travellers: '3–6',
    budget: 'value',
    priceFrom: 2850,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=800&fit=crop',
    description:
      'Complete family holiday: flights, family-friendly sailing, interconnecting cabin guidance and kids programming notes.',
    includes: ['Family cabin advisory', 'Kids club info', 'Flight coordination', 'Arrival support'],
    highlights: ['Family cabins', 'Kids clubs', 'Flexible dates'],
    featured: false,
  },
  {
    id: 'honeymoon-aegean',
    name: 'Aegean Honeymoon',
    type: 'complete',
    destination: 'Greek Islands',
    durationLabel: '8–10 Days',
    travellers: '2',
    budget: 'luxury',
    priceFrom: 5600,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&h=800&fit=crop',
    description:
      'Complete honeymoon package — flights, balcony/suite Aegean voyage, and private transfer options for couples.',
    includes: ['Flights coordination', 'Suite/balcony priority', 'Anniversary touches on request', 'Private transfer options'],
    highlights: ['Couples focus', 'Premium cabins', 'Island romance'],
    featured: true,
  },
];

export function getPackageById(id) {
  return packages.find((p) => p.id === id);
}

export function filterPackages(filters = {}) {
  return packages.filter((pkg) => {
    if (filters.destination && filters.destination !== 'all') {
      if (!pkg.destination.toLowerCase().includes(String(filters.destination).toLowerCase())) return false;
    }
    if (filters.packageType && filters.packageType !== 'all') {
      if (pkg.type !== filters.packageType) return false;
    }
    if (filters.budget && filters.budget !== 'all') {
      if (pkg.budget !== filters.budget) return false;
    }
    if (filters.maxPrice && pkg.priceFrom > Number(filters.maxPrice)) return false;
    return true;
  });
}
