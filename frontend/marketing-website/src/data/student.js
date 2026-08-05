export const studentServices = [
  {
    id: 'student-flights',
    name: 'Student-Rate Flights',
    category: 'flights',
    path: '/student/flights',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&h=800&fit=crop',
    description:
      'Coordinated flight options for admitted students travelling from Kenya to European study destinations — Genoa, Milan, Rome, Barcelona, Athens and more.',
    includes: ['Student fare guidance', 'Flexible date windows', 'Baggage advisory', 'Quote within 24–48h'],
  },
  {
    id: 'travel-insurance',
    name: 'International Travel Insurance',
    category: 'insurance',
    path: '/student/insurance',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&h=800&fit=crop',
    description:
      'Mandatory international travel insurance guidance for students crossing borders — medical cover, trip interruption and document support notes.',
    includes: ['Cover comparison guidance', 'Schengen-ready options', 'Quote request', 'Policy checklist'],
  },
  {
    id: 'airport-transfers',
    name: 'Airport Transfers',
    category: 'transfers',
    path: '/student/transfers',
    image: 'https://images.unsplash.com/photo-1549317661-b5a3d1ef7ab1?w=1200&h=800&fit=crop',
    description:
      'Secure airport routing on arrival so admitted students are never left stranded — verified drivers, fixed transparent pricing.',
    includes: ['Meet & greet', 'Fixed pricing', 'Escrow-protected arrival option', 'University / housing drop-off'],
  },
  {
    id: 'arrival-logistics',
    name: 'Arrival Logistics',
    category: 'arrival',
    path: '/arrival',
    image: 'https://images.unsplash.com/photo-1569154941061-e2311f0c4d0d?w=1200&h=800&fit=crop',
    description:
      'End-to-end landing protocol: flight touchdown → verified transfer → safe delivery to accommodation.',
    includes: ['Scam-Shield protocol', 'Driver assignment workflow', 'QR verification architecture', '24–48h quote'],
  },
];

export const studentDestinations = [
  { city: 'Milan', country: 'Italy', code: 'MXP' },
  { city: 'Rome', country: 'Italy', code: 'FCO' },
  { city: 'Barcelona', country: 'Spain', code: 'BCN' },
  { city: 'Athens', country: 'Greece', code: 'ATH' },
  { city: 'Berlin', country: 'Germany', code: 'BER' },
  { city: 'Amsterdam', country: 'Netherlands', code: 'AMS' },
];

export const insurancePlans = [
  {
    id: 'schengen-essential',
    name: 'Schengen Essential',
    priceFrom: 45,
    currency: 'EUR',
    duration: 'Per month indicative',
    cover: ['Medical expenses', 'Emergency assistance', 'Repatriation'],
  },
  {
    id: 'student-plus',
    name: 'Student Plus',
    priceFrom: 72,
    currency: 'EUR',
    duration: 'Per month indicative',
    cover: ['Medical', 'Baggage', 'Trip interruption', 'Personal liability'],
  },
  {
    id: 'annual-study',
    name: 'Annual Study Cover',
    priceFrom: 380,
    currency: 'EUR',
    duration: '12 months indicative',
    cover: ['Extended medical', 'Multi-trip', 'Study abroad support'],
  },
];
