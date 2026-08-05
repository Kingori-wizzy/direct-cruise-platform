export const cruises = [
  {
    id: 'msc-world-europa',
    name: 'MSC World Europa Mediterranean',
    cruiseLine: 'MSC Cruises',
    ship: 'MSC World Europa',
    duration: 8,
    durationLabel: '8 Days',
    price: 3200,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=1200&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1555126631-4615dda7c5d1?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1578574577315-3fbeb0cecd3c?w=1200&h=800&fit=crop',
    ],
    description:
      'A contemporary flagship experience across the Western Mediterranean — premium dining, entertainment, and curated shore days.',
    destinations: ['Genoa', 'Palermo', 'Barcelona', 'Marseille', 'Valletta'],
    departurePort: 'Genoa',
    departureMonth: '2026-07',
    departureDates: ['2026-07-15', '2026-07-22', '2026-07-29', '2026-08-05'],
    cabinTypes: [
      { id: 'interior', name: 'Interior', price: 3200, description: 'Comfortable interior stateroom with modern amenities.' },
      { id: 'oceanview', name: 'Ocean View', price: 4400, description: 'Natural light and ocean vistas.' },
      { id: 'balcony', name: 'Balcony', price: 6000, description: 'Private balcony overlooking the sea.' },
      { id: 'suite', name: 'Suite', price: 10000, description: 'Spacious suite with elevated service.' },
    ],
    amenities: ['13 Dining Venues', '7 Pools', 'Waterpark', 'Theatre', 'Spa', 'Kids Clubs'],
    included: ['Return flights coordination', 'Hotel night option', 'Full board', 'Entertainment', 'Port taxes guidance', 'Transfers support'],
    featured: true,
  },
  {
    id: 'costa-smeralda',
    name: 'Costa Smeralda Greek Isles',
    cruiseLine: 'Costa Cruises',
    ship: 'Costa Smeralda',
    duration: 10,
    durationLabel: '10 Days',
    price: 3600,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1570077186676-e87ec83bf23b?w=1200&h=800&fit=crop',
    ],
    description:
      'An Italian-inspired voyage through the Greek Islands — Santorini, Mykonos, Crete and more with Costa hospitality.',
    destinations: ['Athens', 'Santorini', 'Mykonos', 'Crete', 'Rhodes'],
    departurePort: 'Athens',
    departureMonth: '2026-07',
    departureDates: ['2026-07-10', '2026-07-20', '2026-07-30', '2026-08-10'],
    cabinTypes: [
      { id: 'interior', name: 'Interior', price: 3600, description: 'Smart interior cabin for restful nights at sea.' },
      { id: 'oceanview', name: 'Ocean View', price: 4950, description: 'Window views of Aegean light.' },
      { id: 'balcony', name: 'Balcony', price: 6750, description: 'Private outdoor space for island approaches.' },
      { id: 'suite', name: 'Suite', price: 11250, description: 'Suite living with preferential amenities.' },
    ],
    amenities: ['Italian cuisine', 'Spa', 'Theatre', 'Pools', 'Kids Club', 'Shopping'],
    included: ['Flight planning', 'Hotel options', 'Full board', 'Select excursions guidance', 'Travel insurance options'],
    featured: true,
  },
  {
    id: 'royal-adriatic',
    name: 'Adriatic Explorer',
    cruiseLine: 'Royal Caribbean',
    ship: 'Explorer of the Seas',
    duration: 8,
    durationLabel: '8 Days',
    price: 3040,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1578574577315-3fbeb0cecd3c?w=1200&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1578574577315-3fbeb0cecd3c?w=1200&h=800&fit=crop',
      'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=1200&h=800&fit=crop',
    ],
    description:
      'Sail the Adriatic coastline — Venice, Dubrovnik, Kotor, Corfu and Bari — with signature Royal Caribbean experiences onboard.',
    destinations: ['Venice', 'Dubrovnik', 'Kotor', 'Corfu', 'Bari'],
    departurePort: 'Venice',
    departureMonth: '2026-08',
    departureDates: ['2026-08-05', '2026-08-13', '2026-08-21', '2026-08-29'],
    cabinTypes: [
      { id: 'interior', name: 'Interior', price: 3040, description: 'Value-focused interior stateroom.' },
      { id: 'oceanview', name: 'Ocean View', price: 4180, description: 'Classic ocean window cabin.' },
      { id: 'balcony', name: 'Balcony', price: 5700, description: 'Balcony for Adriatic sunsets.' },
      { id: 'suite', name: 'Suite', price: 9500, description: 'Suite category with elevated perks.' },
    ],
    amenities: ['Shows', 'Pools', 'Fitness', 'Kids programs', 'Specialty dining'],
    included: ['Flight coordination', 'Full board', 'Entertainment', 'Port guidance'],
    featured: true,
  },
  {
    id: 'norwegian-riviera',
    name: 'French & Italian Riviera',
    cruiseLine: 'Norwegian Cruise Line',
    ship: 'Norwegian Escape',
    duration: 7,
    durationLabel: '7 Days',
    price: 2890,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=1200&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=1200&h=800&fit=crop',
    ],
    description:
      'Freestyle cruising along the Riviera — Nice, Florence/Pisa access, Rome and Barcelona highlights.',
    destinations: ['Barcelona', 'Nice', 'Livorno', 'Civitavecchia', 'Naples'],
    departurePort: 'Barcelona',
    departureMonth: '2026-09',
    departureDates: ['2026-09-04', '2026-09-11', '2026-09-18'],
    cabinTypes: [
      { id: 'interior', name: 'Interior', price: 2890, description: 'Efficient interior cabin.' },
      { id: 'oceanview', name: 'Ocean View', price: 3650, description: 'Ocean-facing window.' },
      { id: 'balcony', name: 'Balcony', price: 4890, description: 'Private balcony living.' },
      { id: 'suite', name: 'Suite', price: 8200, description: 'Suite with concierge touches.' },
    ],
    amenities: ['Specialty dining', 'Broadway-style shows', 'Pools', 'Spa'],
    included: ['Quote planning', 'Dining guidance', 'Transfer options'],
    featured: false,
  },
  {
    id: 'celebrity-edge',
    name: 'Celebrity Edge Western Med',
    cruiseLine: 'Celebrity Cruises',
    ship: 'Celebrity Edge',
    duration: 9,
    durationLabel: '9 Days',
    price: 4100,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=1200&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=1200&h=800&fit=crop',
    ],
    description:
      'Design-forward Celebrity Edge sailing with elevated culinary programmes across iconic Western Mediterranean ports.',
    destinations: ['Rome', 'Barcelona', 'Palma', 'Provence', 'Florence'],
    departurePort: 'Civitavecchia',
    departureMonth: '2026-06',
    departureDates: ['2026-06-12', '2026-06-21', '2026-06-30'],
    cabinTypes: [
      { id: 'interior', name: 'Interior', price: 4100, description: 'Edge-series interior comfort.' },
      { id: 'oceanview', name: 'Ocean View', price: 5200, description: 'Bright ocean category.' },
      { id: 'balcony', name: 'Infinite Veranda', price: 6800, description: 'Signature Infinite Veranda experience.' },
      { id: 'suite', name: 'Suite', price: 12500, description: 'The Retreat suite living.' },
    ],
    amenities: ['Fine dining', 'Spa', 'Eden venue', 'Pools', 'Art collections'],
    included: ['Premium planning', 'Hotel options', 'Escrow arrival support'],
    featured: true,
  },
  {
    id: 'princess-mediterranean',
    name: 'Princess Mediterranean Classics',
    cruiseLine: 'Princess Cruises',
    ship: 'Sky Princess',
    duration: 12,
    durationLabel: '12 Days',
    price: 4550,
    currency: 'EUR',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200&h=800&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200&h=800&fit=crop',
    ],
    description:
      'A longer classic Mediterranean circuit for travellers who want more ports, more pacing, and Princess hospitality.',
    destinations: ['Barcelona', 'Marseille', 'Genoa', 'Naples', 'Santorini', 'Athens'],
    departurePort: 'Barcelona',
    departureMonth: '2026-08',
    departureDates: ['2026-08-02', '2026-08-14'],
    cabinTypes: [
      { id: 'interior', name: 'Interior', price: 4550, description: 'Classic interior stateroom.' },
      { id: 'oceanview', name: 'Ocean View', price: 5600, description: 'Ocean window cabin.' },
      { id: 'balcony', name: 'Balcony', price: 7200, description: 'Balcony category.' },
      { id: 'suite', name: 'Suite', price: 13800, description: 'Suite with premium benefits.' },
    ],
    amenities: ['Movies Under the Stars', 'Specialty dining', 'Pools', 'Enrichment'],
    included: ['Itinerary planning', 'Flight options', 'Arrival protection guidance'],
    featured: false,
  },
];

export function getCruiseById(id) {
  return cruises.find((c) => c.id === id);
}

export function filterCruises(filters = {}) {
  return cruises.filter((cruise) => {
    if (filters.destination && filters.destination !== 'all') {
      const match = cruise.destinations.some((d) =>
        d.toLowerCase().includes(String(filters.destination).toLowerCase())
      );
      if (!match && !cruise.departurePort.toLowerCase().includes(String(filters.destination).toLowerCase())) {
        return false;
      }
    }
    if (filters.departurePort && filters.departurePort !== 'all') {
      if (!cruise.departurePort.toLowerCase().includes(String(filters.departurePort).toLowerCase())) return false;
    }
    if (filters.cruiseLine && filters.cruiseLine !== 'all') {
      if (!cruise.cruiseLine.toLowerCase().includes(String(filters.cruiseLine).toLowerCase())) return false;
    }
    if (filters.duration && filters.duration !== 'all') {
      const max = Number(filters.duration);
      if (cruise.duration > max) return false;
    }
    if (filters.cabinType && filters.cabinType !== 'all') {
      if (!cruise.cabinTypes.some((c) => c.id === filters.cabinType)) return false;
    }
    if (filters.departureMonth && filters.departureMonth !== 'all') {
      if (cruise.departureMonth !== filters.departureMonth) return false;
    }
    if (filters.maxPrice) {
      if (cruise.price > Number(filters.maxPrice)) return false;
    }
    return true;
  });
}
