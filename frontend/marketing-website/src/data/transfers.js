export const transferOptions = [
  {
    id: 'private-sedan',
    name: 'Private Sedan',
    capacity: '1–3 passengers',
    priceFrom: 75,
    currency: 'EUR',
    verified: true,
    image: 'https://images.unsplash.com/photo-1549317661-b5a3d1ef7ab1?w=1200&h=700&fit=crop',
    features: ['Meet & greet', 'Luggage assistance', 'Fixed transparent pricing', 'Background-checked driver'],
    description: 'Airport or cruise-port pickup with fixed pricing under the Scam-Shield landing protocol.',
  },
  {
    id: 'executive-suv',
    name: 'Executive SUV',
    capacity: '1–4 passengers',
    priceFrom: 120,
    currency: 'EUR',
    verified: true,
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=1200&h=700&fit=crop',
    features: ['Premium vehicle', 'Meet & greet', 'Water onboard', 'Hotel / housing drop-off'],
    description: 'Elevated transfer for premium travellers and business scouts.',
  },
  {
    id: 'shared-shuttle',
    name: 'Shared Shuttle',
    capacity: '4–8 passengers',
    priceFrom: 45,
    currency: 'EUR',
    verified: true,
    image: 'https://images.unsplash.com/photo-1544620341-1adc1baa35ce?w=1200&h=700&fit=crop',
    features: ['Cost-efficient', 'Verified driver', 'Scheduled windows', 'Student-friendly'],
    description: 'Shared routing ideal for students and groups with coordinated arrival times.',
  },
  {
    id: 'safari-link',
    name: 'Safari / Inland Link',
    capacity: '1–6 passengers',
    priceFrom: 220,
    currency: 'EUR',
    verified: true,
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&h=700&fit=crop',
    features: ['Long-distance', 'Fixed quote', 'Escrow-ready', 'Experienced inland drivers'],
    description: 'Coordinated inland transfer examples such as Nairobi gateway to safari destinations (e.g. Maasai Mara corridors).',
  },
];

export const scamShieldSteps = [
  {
    title: 'Book & Confirm',
    text: 'Secure your cruise, flight or student arrival plan with a Neptune Quest quote.',
  },
  {
    title: 'Escrow Hold Architecture',
    text: 'Key arrival commitments can follow an escrow-protected custody model before release.',
  },
  {
    title: 'Verified Driver Assignment',
    text: 'A background-checked, company-coordinated driver is assigned with transparent fixed pricing.',
  },
  {
    title: 'QR Verification Ready',
    text: 'Architecture supports QR confirmation on arrival so funds/services release only after safe handover.',
  },
];
