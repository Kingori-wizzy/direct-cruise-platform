// src/types/unified.js

const CabinClass = {
  INTERIOR: 'INTERIOR',
  OCEAN_VIEW: 'OCEAN_VIEW',
  BALCONY: 'BALCONY',
  SUITE: 'SUITE'
};

const Currency = {
  USD: 'USD',
  EUR: 'EUR',
  GBP: 'GBP',
  KES: 'KES'
};

/**
 * UnifiedItinerary
 * Standardized cruise data structure
 */
const UnifiedItinerary = {
  id: null,
  provider: null,
  providerReference: null,
  shipName: null,
  cruiseLine: null,
  departurePort: null,
  arrivalPort: null,
  departureDate: null,
  arrivalDate: null,
  durationDays: null,
  ports: [],
  cabins: [],
  basePrice: { amount: 0, currency: 'USD' },
  amenities: [],
  images: [],
  createdAt: null,
  updatedAt: null
};

module.exports = {
  CabinClass,
  Currency,
  UnifiedItinerary
};