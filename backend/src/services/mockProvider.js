// src/services/mockProvider.js

const mockCruises = [
  {
    id: 'cruise-001',
    provider: 'mock',
    providerReference: 'mock-001',
    shipName: 'MSC World Europa',
    cruiseLine: 'MSC Cruises',
    departurePort: 'Malta',
    arrivalPort: 'Genoa',
    departureDate: new Date('2026-07-15'),
    arrivalDate: new Date('2026-07-22'),
    durationDays: 7,
    ports: [
      { name: 'Malta', country: 'Malta', arrivalTime: new Date('2026-07-15T08:00:00'), departureTime: new Date('2026-07-15T18:00:00') },
      { name: 'Palermo', country: 'Italy', arrivalTime: new Date('2026-07-16T08:00:00'), departureTime: new Date('2026-07-16T18:00:00') },
      { name: 'Genoa', country: 'Italy', arrivalTime: new Date('2026-07-17T08:00:00'), departureTime: new Date('2026-07-17T18:00:00') }
    ],
    cabins: [
      { cabinClass: 'INTERIOR', deck: 'Deck 5', maxOccupancy: 2, price: { amount: 1200, currency: 'EUR' }, available: true },
      { cabinClass: 'OCEAN_VIEW', deck: 'Deck 7', maxOccupancy: 2, price: { amount: 1560, currency: 'EUR' }, available: true },
      { cabinClass: 'BALCONY', deck: 'Deck 9', maxOccupancy: 2, price: { amount: 2160, currency: 'EUR' }, available: true },
      { cabinClass: 'SUITE', deck: 'Deck 12', maxOccupancy: 4, price: { amount: 3600, currency: 'EUR' }, available: true }
    ],
    basePrice: { amount: 1200, currency: 'EUR' },
    amenities: ['Return Flights', '1-Night Hotel Stay', 'Full Board Dining', 'Entertainment Onboard', 'Port Taxes'],
    images: ['https://images.unsplash.com/photo-1548574505-5e239809ee19?w=800'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'cruise-002',
    provider: 'mock',
    providerReference: 'mock-002',
    shipName: 'Costa Smeralda',
    cruiseLine: 'Costa Cruises',
    departurePort: 'Athens',
    arrivalPort: 'Santorini',
    departureDate: new Date('2026-07-20'),
    arrivalDate: new Date('2026-07-27'),
    durationDays: 7,
    ports: [
      { name: 'Athens', country: 'Greece', arrivalTime: new Date('2026-07-20T08:00:00'), departureTime: new Date('2026-07-20T18:00:00') },
      { name: 'Mykonos', country: 'Greece', arrivalTime: new Date('2026-07-21T08:00:00'), departureTime: new Date('2026-07-21T18:00:00') },
      { name: 'Santorini', country: 'Greece', arrivalTime: new Date('2026-07-22T08:00:00'), departureTime: new Date('2026-07-22T18:00:00') }
    ],
    cabins: [
      { cabinClass: 'INTERIOR', deck: 'Deck 4', maxOccupancy: 2, price: { amount: 1500, currency: 'EUR' }, available: true },
      { cabinClass: 'OCEAN_VIEW', deck: 'Deck 6', maxOccupancy: 2, price: { amount: 1950, currency: 'EUR' }, available: true },
      { cabinClass: 'BALCONY', deck: 'Deck 8', maxOccupancy: 2, price: { amount: 2700, currency: 'EUR' }, available: true },
      { cabinClass: 'SUITE', deck: 'Deck 10', maxOccupancy: 4, price: { amount: 4500, currency: 'EUR' }, available: true }
    ],
    basePrice: { amount: 1500, currency: 'EUR' },
    amenities: ['Return Flights', '2-Night Hotel Stay', 'Full Board Dining', 'Excursions', 'Insurance'],
    images: ['https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800'],
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

module.exports = { mockCruises };