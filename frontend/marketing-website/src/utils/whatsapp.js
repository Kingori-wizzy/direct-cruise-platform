/**
 * Service-specific WhatsApp deep links.
 * Click ≠ enquiry — track separately in analytics when enabled.
 */
import { brand } from '../brand/brand';

const MESSAGES = {
  default: 'Hello Neptune Quest — I would like help planning a trip.',
  safari: 'Hello Neptune Quest — I want a Kenya safari quote (dates, travellers, budget).',
  cruise: 'Hello Neptune Quest — I want a Mediterranean cruise enquiry.',
  flights: 'Hello Neptune Quest — I need flight options from Nairobi.',
  hotels: 'Hello Neptune Quest — I need hotel / stay options in Kenya.',
  packages: 'Hello Neptune Quest — I want a holiday package quote.',
  student: 'Hello Neptune Quest — I need student travel logistics support (already admitted).',
  workforceEmployer: 'Hello Neptune Quest — Employer enquiry: Kenyan talent recruitment.',
  workforceCandidate: 'Hello Neptune Quest — Candidate enquiry: international work opportunities (no job guarantee expected).',
  corporate: 'Hello Neptune Quest — Corporate travel / group enquiry.',
  arrival: 'Hello Neptune Quest — I need Scam-Shield arrival / transfer support.',
};

export function whatsappHref(intent = 'default') {
  const text = MESSAGES[intent] || MESSAGES.default;
  return `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function intentFromPath(pathname = '') {
  if (pathname.startsWith('/workforce')) {
    if (pathname.includes('candidate') || pathname.includes('industries')) return 'workforceEmployer';
    return 'workforceEmployer';
  }
  if (pathname.startsWith('/tourism') && pathname.includes('safari')) return 'safari';
  if (pathname.startsWith('/tourism/hotels') || pathname.includes('/stays')) return 'hotels';
  if (pathname.startsWith('/tourism/packages') || pathname.startsWith('/packages')) return 'packages';
  if (pathname.startsWith('/tourism')) return 'safari';
  if (pathname.startsWith('/cruises')) return 'cruise';
  if (pathname.startsWith('/flights')) return 'flights';
  if (pathname.startsWith('/student')) return 'student';
  if (pathname.startsWith('/business')) return 'corporate';
  if (pathname.startsWith('/arrival')) return 'arrival';
  return 'default';
}

export { MESSAGES };
