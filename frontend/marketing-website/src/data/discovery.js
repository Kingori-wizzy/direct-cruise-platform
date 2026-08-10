import { flights } from './flights';
import { cruises } from './cruises';
import { packages } from './packages';
import { destinations } from './destinations';
import { studentServices } from './student';
import { companies } from './businesses';
import { blogPosts, faqs } from './content';
import { discoverTourism, flattenTourismDiscovery } from './tourism';
import { workforceServices, workforceIndustries } from './workforce';

/**
 * Client-side omni discovery across all System Concept verticals + tourism.
 */
export function discover(query = '', type = 'all') {
  const q = String(query || '').trim().toLowerCase();
  const match = (text) => !q || String(text).toLowerCase().includes(q);

  const results = {
    flights: [],
    cruises: [],
    packages: [],
    destinations: [],
    tourism: [],
    student: [],
    business: [],
    workforce: [],
    information: [],
  };

  if (type === 'all' || type === 'flights') {
    results.flights = flights
      .filter((f) => match(`${f.airline} ${f.originCity} ${f.destinationCity} ${f.origin} ${f.destination}`))
      .map((f) => ({
        id: f.id,
        title: `${f.airline} ${f.flightNumber}`,
        subtitle: `${f.originCity} → ${f.destinationCity}`,
        path: `/flights/${f.id}`,
        meta: `From ${f.cabinClasses.economy} ${f.currency}`,
        type: 'flights',
      }));
  }

  if (type === 'all' || type === 'cruises') {
    results.cruises = cruises
      .filter((c) => match(`${c.name} ${c.cruiseLine} ${c.ship} ${c.departurePort} ${c.destinations.join(' ')}`))
      .map((c) => ({
        id: c.id,
        title: c.name,
        subtitle: `${c.cruiseLine} · ${c.durationLabel}`,
        path: `/cruises/${c.id}`,
        meta: `From ${c.price} ${c.currency}`,
        type: 'cruises',
      }));
  }

  if (type === 'all' || type === 'packages') {
    results.packages = packages
      .filter((p) => match(`${p.name} ${p.destination} ${p.type} ${p.description}`))
      .map((p) => ({
        id: p.id,
        title: p.name,
        subtitle: p.destination,
        path: `/packages/${p.id}`,
        meta: `From ${p.priceFrom} ${p.currency}`,
        type: 'packages',
      }));
  }

  if (type === 'all' || type === 'destinations') {
    results.destinations = destinations
      .filter((d) => match(`${d.name} ${d.country} ${d.region} ${d.tagline}`))
      .map((d) => ({
        id: d.id,
        title: d.name,
        subtitle: `${d.country} · ${d.region}`,
        path: `/destinations/${d.id}`,
        meta: `From ${d.priceFrom} ${d.currency}`,
        type: 'destinations',
      }));
  }

  if (type === 'all' || type === 'tourism') {
    results.tourism = flattenTourismDiscovery(discoverTourism(q));
  }

  if (type === 'all' || type === 'student') {
    results.student = studentServices
      .filter((s) => match(`${s.name} ${s.description} ${s.category}`))
      .map((s) => ({
        id: s.id,
        title: s.name,
        subtitle: 'Student Logistics',
        path: s.path,
        meta: s.category,
        type: 'student',
      }));
  }

  if (type === 'all' || type === 'business') {
    results.business = companies
      .filter((c) => match(`${c.name} ${c.industry} ${c.city} ${c.country} ${c.description}`))
      .map((c) => ({
        id: c.id,
        title: c.name,
        subtitle: `${c.industry} · ${c.city}, ${c.country}`,
        path: `/business/${c.id}`,
        meta: c.verified ? `Verified · Score ${c.complianceScore}` : `Reviewing · Score ${c.complianceScore}`,
        type: 'business',
      }));
  }

  if (type === 'all' || type === 'workforce') {
    const services = workforceServices
      .filter((s) => match(`${s.name} ${s.summary} ${s.description} ${s.category}`))
      .map((s) => ({
        id: s.id,
        title: s.name,
        subtitle: 'Global Workforce Solutions',
        path: `/workforce/${s.slug}`,
        meta: s.category,
        type: 'workforce',
      }));
    const industries = workforceIndustries
      .filter((i) => match(`${i.name} ${i.overview} ${i.talent} ${(i.roles || []).join(' ')}`))
      .map((i) => ({
        id: `industry-${i.id}`,
        title: `${i.name} Recruitment`,
        subtitle: 'Workforce · Industry',
        path: `/workforce/industries/${i.slug}`,
        meta: 'Recruitment area',
        type: 'workforce',
      }));
    results.workforce = [...industries, ...services];
  }

  if (type === 'all' || type === 'information') {
    const posts = blogPosts
      .filter((p) => match(`${p.title} ${p.excerpt} ${p.category}`))
      .map((p) => ({
        id: p.id,
        title: p.title,
        subtitle: `Blog · ${p.category}`,
        path: `/blog/${p.id}`,
        meta: p.date,
        type: 'information',
      }));
    const faqItems = faqs
      .filter((f) => match(`${f.question} ${f.answer} ${f.category}`))
      .map((f, i) => ({
        id: `faq-${i}`,
        title: f.question,
        subtitle: `FAQ · ${f.category}`,
        path: '/faq',
        meta: 'Travel information',
        type: 'information',
      }));
    results.information = [...posts, ...faqItems];
  }

  return results;
}

export function flattenDiscovery(results) {
  return [
    ...results.flights,
    ...results.cruises,
    ...results.packages,
    ...results.destinations,
    ...(results.tourism || []),
    ...results.student,
    ...results.business,
    ...(results.workforce || []),
    ...results.information,
  ];
}
