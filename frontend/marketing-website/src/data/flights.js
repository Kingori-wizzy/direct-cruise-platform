export const flights = [
  {
    id: 'kq-nbo-goa',
    airline: 'Kenya Airways',
    flightNumber: 'KQ 501',
    origin: 'NBO',
    originCity: 'Nairobi',
    destination: 'GOA',
    destinationCity: 'Genoa',
    departureTime: '23:45',
    arrivalTime: '08:20+1',
    duration: '8h 35m',
    stops: 1,
    cabinClasses: {
      economy: 650,
      premium: 1100,
      business: 2200,
    },
    currency: 'EUR',
    aircraft: 'Boeing 787',
    baggage: '2 × 23kg',
    featured: true,
  },
  {
    id: 'et-nbo-bcn',
    airline: 'Ethiopian Airlines',
    flightNumber: 'ET 718',
    origin: 'NBO',
    originCity: 'Nairobi',
    destination: 'BCN',
    destinationCity: 'Barcelona',
    departureTime: '22:10',
    arrivalTime: '07:05+1',
    duration: '9h 55m',
    stops: 1,
    cabinClasses: {
      economy: 600,
      premium: 1000,
      business: 2000,
    },
    currency: 'EUR',
    aircraft: 'Airbus A350',
    baggage: '2 × 23kg',
    featured: true,
  },
  {
    id: 'qr-nbo-ath',
    airline: 'Qatar Airways',
    flightNumber: 'QR 1341',
    origin: 'NBO',
    originCity: 'Nairobi',
    destination: 'ATH',
    destinationCity: 'Athens',
    departureTime: '21:30',
    arrivalTime: '06:40+1',
    duration: '10h 10m',
    stops: 1,
    cabinClasses: {
      economy: 720,
      premium: 1250,
      business: 2450,
    },
    currency: 'EUR',
    aircraft: 'Airbus A350',
    baggage: '2 × 32kg (Business)',
    featured: true,
  },
  {
    id: 'ba-nbo-lhr',
    airline: 'British Airways',
    flightNumber: 'BA 064',
    origin: 'NBO',
    originCity: 'Nairobi',
    destination: 'LHR',
    destinationCity: 'London',
    departureTime: '22:35',
    arrivalTime: '05:45+1',
    duration: '8h 10m',
    stops: 0,
    cabinClasses: {
      economy: 780,
      premium: 1350,
      business: 2650,
    },
    currency: 'EUR',
    aircraft: 'Boeing 777',
    baggage: '2 × 23kg',
    featured: false,
  },
  {
    id: 'tk-nbo-fco',
    airline: 'Turkish Airlines',
    flightNumber: 'TK 608',
    origin: 'NBO',
    originCity: 'Nairobi',
    destination: 'FCO',
    destinationCity: 'Rome',
    departureTime: '03:15',
    arrivalTime: '12:40',
    duration: '10h 25m',
    stops: 1,
    cabinClasses: {
      economy: 690,
      premium: 1180,
      business: 2350,
    },
    currency: 'EUR',
    aircraft: 'Boeing 787',
    baggage: '2 × 23kg',
    featured: true,
  },
  {
    id: 'ek-nbo-mxp',
    airline: 'Emirates',
    flightNumber: 'EK 722',
    origin: 'NBO',
    originCity: 'Nairobi',
    destination: 'MXP',
    destinationCity: 'Milan',
    departureTime: '16:40',
    arrivalTime: '05:55+1',
    duration: '12h 15m',
    stops: 1,
    cabinClasses: {
      economy: 740,
      premium: 1280,
      business: 2550,
    },
    currency: 'EUR',
    aircraft: 'Boeing 777',
    baggage: '2 × 25kg',
    featured: false,
  },
];

export const airports = [
  { code: 'NBO', city: 'Nairobi', label: 'Nairobi (NBO)' },
  { code: 'GOA', city: 'Genoa', label: 'Genoa (GOA)' },
  { code: 'BCN', city: 'Barcelona', label: 'Barcelona (BCN)' },
  { code: 'ATH', city: 'Athens', label: 'Athens (ATH)' },
  { code: 'FCO', city: 'Rome', label: 'Rome (FCO)' },
  { code: 'MXP', city: 'Milan', label: 'Milan (MXP)' },
  { code: 'LHR', city: 'London', label: 'London (LHR)' },
];

export function getFlightById(id) {
  return flights.find((f) => f.id === id);
}

export function filterFlights(filters = {}) {
  return flights.filter((flight) => {
    if (filters.origin && filters.origin !== 'all' && flight.origin !== filters.origin) return false;
    if (filters.destination && filters.destination !== 'all' && flight.destination !== filters.destination) {
      return false;
    }
    if (filters.cabinClass && filters.cabinClass !== 'all') {
      if (!flight.cabinClasses[filters.cabinClass]) return false;
    }
    return true;
  });
}
