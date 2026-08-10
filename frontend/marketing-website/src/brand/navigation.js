/**
 * Public navigation for Neptune Quest travel site.
 */

/** Top-level items. Tourism uses children for the mega submenu. */
export const primaryNav = [
  { label: 'Home', path: '/' },
  {
    label: 'Tourism',
    path: '/tourism',
    children: [
      { label: 'Tourism Hub', path: '/tourism', description: 'Overview of experiences' },
      { label: 'Kenya', path: '/tourism/kenya', description: 'Flagship African destination' },
      { label: 'Hotels', path: '/tourism/hotels', description: 'Luxury & boutique hotels' },
      { label: 'Holiday Packages', path: '/tourism/packages', description: 'Curated multi-day journeys' },
      { label: 'Safari Experiences', path: '/tourism/kenya/safaris', description: 'Wildlife & game drives' },
      { label: 'Stays & Lodges', path: '/tourism/kenya/stays', description: 'Camps, lodges & resorts' },
      { label: 'Travel Guides', path: '/tourism/kenya/guides', description: 'Tips & itineraries' },
    ],
  },
  { label: 'Flights', path: '/flights' },
  { label: 'Cruises', path: '/cruises' },
  { label: 'Student', path: '/student' },
  { label: 'Business', path: '/business' },
  { label: 'Workforce', path: '/workforce' },
  { label: 'Arrival', path: '/arrival' },
  { label: 'About', path: '/about' },
];

/** Quick links shown on Student / Business / Arrival / Tourism pages */
export const travelBridgeLinks = [
  {
    label: 'Search Flights',
    path: '/flights',
    eyebrow: 'Air',
    text: 'Nairobi connections to safari airstrips and Mediterranean embarkation cities.',
  },
  {
    label: 'Browse Cruises',
    path: '/cruises',
    eyebrow: 'Sea',
    text: 'Luxury Mediterranean sailings with cabin tiers and installment-ready quotes.',
  },
  {
    label: 'Holiday Packages',
    path: '/tourism/packages',
    eyebrow: 'Combined',
    text: 'Flight + cruise, safari + beach, and complete holiday combinations.',
  },
  {
    label: 'Request a Quote',
    path: '/request-quote',
    eyebrow: 'Concierge',
    text: 'Tell us your dates — advisors respond within 24–48 hours.',
  },
];

export const footerNav = {
  explore: [
    { label: 'Tourism Hub', path: '/tourism' },
    { label: 'Kenya', path: '/tourism/kenya' },
    { label: 'Hotels', path: '/tourism/hotels' },
    { label: 'Holiday Packages', path: '/tourism/packages' },
    { label: 'Safari Experiences', path: '/tourism/kenya/safaris' },
    { label: 'Stays & Lodges', path: '/tourism/kenya/stays' },
    { label: 'Travel Guides', path: '/tourism/kenya/guides' },
    { label: 'Flights', path: '/flights' },
    { label: 'Cruises', path: '/cruises' },
    { label: 'Student Logistics', path: '/student' },
    { label: 'Business Directory', path: '/business' },
    { label: 'Global Workforce Solutions', path: '/workforce' },
    { label: 'Workforce Industries', path: '/workforce#industries' },
    { label: 'Strategic Partnerships', path: '/workforce/partnerships' },
    { label: 'Arrival Logistics', path: '/arrival' },
  ],
  company: [
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/about#contact' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Blog', path: '/blog' },
    { label: 'Request Quote', path: '/request-quote' },
  ],
  legal: [
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms & Conditions', path: '/terms' },
  ],
};
