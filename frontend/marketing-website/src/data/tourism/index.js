/**
 * Tourism query layer — country-agnostic helpers for UI + future CMS API parity.
 */
import { countries, getCountryBySlug, getFeaturedCountries } from './countries';
import { tourismCategories, getCategoryById } from './categories';
import {
  tourismDestinations,
  getTourismDestination,
  getDestinationById,
  getDestinationsByCountry,
} from './destinations';
import {
  accommodations,
  getAccommodation,
  getAccommodationsByCountry,
} from './accommodations';
import { safaris, getSafari, getSafarisByCountry } from './safaris';
import { travelGuides, getGuide, getGuidesByCountry } from './guides';

export {
  countries,
  getCountryBySlug,
  getFeaturedCountries,
  tourismCategories,
  getCategoryById,
  tourismDestinations,
  getTourismDestination,
  getDestinationById,
  getDestinationsByCountry,
  accommodations,
  getAccommodation,
  getAccommodationsByCountry,
  safaris,
  getSafari,
  getSafarisByCountry,
  travelGuides,
  getGuide,
  getGuidesByCountry,
};

const TAG_ALIASES = {
  wildlife: ['wildlife', 'wildlife-safaris', 'national-parks', 'national-reserves', 'game-conservancies'],
  beach: ['beach', 'beaches', 'beach-resorts', 'swahili-coast', 'marine-parks'],
  mountain: ['mountain', 'mountain-adventures', 'hiking'],
  cultural: ['culture', 'cultural-villages', 'maasai', 'samburu', 'swahili-coast', 'historical-sites', 'museums'],
  luxury: ['luxury', 'luxury-hotels', 'luxury-camps', 'honeymoon'],
  adventure: ['adventure', 'hiking', 'mountain-adventures', 'road-trips'],
  family: ['family', 'family-friendly'],
  honeymoon: ['honeymoon'],
  business: ['business-travel', 'conference'],
  weekend: ['weekend'],
};

function textMatch(item, q) {
  if (!q) return true;
  const hay = JSON.stringify(item).toLowerCase();
  return hay.includes(q);
}

function hasCategory(item, categoryId) {
  if (!categoryId || categoryId === 'all') return true;
  return (item.categoryIds || []).includes(categoryId);
}

function matchesTagFilter(item, tag) {
  if (!tag || tag === 'all') return true;
  const aliases = TAG_ALIASES[tag] || [tag];
  const cats = item.categoryIds || [];
  const tags = item.tags || [];
  return aliases.some((a) => cats.includes(a) || tags.includes(a));
}

export function filterDestinations(countrySlug, filters = {}) {
  return getDestinationsByCountry(countrySlug).filter((d) => {
    if (filters.q && !textMatch(d, String(filters.q).toLowerCase())) return false;
    if (filters.county && filters.county !== 'all' && d.county !== filters.county) return false;
    if (!hasCategory(d, filters.category)) return false;
    if (filters.budget && filters.budget !== 'all' && d.budget !== filters.budget) return false;
    if (filters.familyFriendly === true && !d.familyFriendly) return false;
    if (filters.tag && !matchesTagFilter(d, filters.tag)) return false;
    if (filters.featured === true && !d.featured) return false;
    return true;
  });
}

export function filterAccommodations(countrySlug, filters = {}) {
  return getAccommodationsByCountry(countrySlug).filter((a) => {
    if (filters.q && !textMatch(a, String(filters.q).toLowerCase())) return false;
    if (filters.type && filters.type !== 'all' && a.type !== filters.type) return false;
    if (!hasCategory(a, filters.category)) return false;
    if (filters.destinationId && !(a.destinationIds || []).includes(filters.destinationId)) return false;
    return true;
  });
}

export function filterSafaris(countrySlug, filters = {}) {
  return getSafarisByCountry(countrySlug).filter((s) => {
    if (filters.q && !textMatch(s, String(filters.q).toLowerCase())) return false;
    if (!hasCategory(s, filters.category)) return false;
    if (filters.duration && filters.duration !== 'all' && s.duration > Number(filters.duration)) return false;
    if (filters.tag && !matchesTagFilter(s, filters.tag)) return false;
    return true;
  });
}

export function getRelatedDestinations(destination, limit = 3) {
  if (!destination) return [];
  return getDestinationsByCountry(destination.countrySlug)
    .filter((d) => d.id !== destination.id)
    .map((d) => ({
      d,
      score: (d.categoryIds || []).filter((c) => (destination.categoryIds || []).includes(c)).length + (d.region === destination.region ? 2 : 0),
    }))
    .sort((a, b) => b.score - a.score || Number(b.d.featured) - Number(a.d.featured))
    .slice(0, limit)
    .map((x) => x.d);
}

export function getStaysForDestination(destination) {
  if (!destination) return [];
  const ids = new Set(destination.accommodationIds || []);
  return getAccommodationsByCountry(destination.countrySlug).filter(
    (a) => ids.has(a.id) || (a.destinationIds || []).includes(destination.id)
  );
}

export function getSafarisForDestination(destination) {
  if (!destination) return [];
  return getSafarisByCountry(destination.countrySlug).filter((s) =>
    (s.destinationIds || []).includes(destination.id)
  );
}

export function getFlagshipCountry() {
  return getFeaturedCountries()[0] || getCountryBySlug('kenya') || countries[0];
}

export function filterGuides(countrySlug, filters = {}) {
  return getGuidesByCountry(countrySlug).filter((g) => {
    if (filters.q && !textMatch(g, String(filters.q).toLowerCase())) return false;
    if (!hasCategory(g, filters.category)) return false;
    return true;
  });
}

export function discoverTourism(query = '', countrySlug) {
  const q = String(query || '').trim().toLowerCase();
  const flagship = getFlagshipCountry();
  const countriesList = countrySlug ? [getCountryBySlug(countrySlug)].filter(Boolean) : countries;
  const categoryCountry = countrySlug || flagship?.slug || 'kenya';

  const results = {
    destinations: [],
    stays: [],
    safaris: [],
    guides: [],
    categories: [],
  };

  countriesList.forEach((country) => {
    if (!country) return;
    const cs = country.slug;
    results.destinations.push(
      ...filterDestinations(cs, { q }).map((d) => ({
        id: d.id,
        title: d.name,
        subtitle: `${d.county} · ${country.name}`,
        path: `/tourism/${cs}/destinations/${d.slug}`,
        meta: d.tagline,
        type: 'tourism',
        image: d.heroImage,
      }))
    );
    results.stays.push(
      ...filterAccommodations(cs, { q }).map((a) => ({
        id: a.id,
        title: a.name,
        subtitle: a.location,
        path: `/tourism/${cs}/stays/${a.slug}`,
        meta: a.type,
        type: 'tourism',
        image: a.heroImage,
      }))
    );
    results.safaris.push(
      ...filterSafaris(cs, { q }).map((s) => ({
        id: s.id,
        title: s.name,
        subtitle: s.durationLabel,
        path: `/tourism/${cs}/safaris/${s.slug}`,
        meta: `From ${s.priceFrom} ${s.currency}`,
        type: 'tourism',
        image: s.heroImage,
      }))
    );
    results.guides.push(
      ...filterGuides(cs, { q }).map((g) => ({
        id: g.id,
        title: g.title,
        subtitle: 'Travel guide',
        path: `/tourism/${cs}/guides/${g.slug}`,
        meta: g.readTime,
        type: 'tourism',
        image: g.heroImage,
      }))
    );
  });

  results.categories = tourismCategories
    .filter((c) => !q || c.name.toLowerCase().includes(q))
    .slice(0, 12)
    .map((c) => ({
      id: c.id,
      title: c.name,
      subtitle: c.group,
      path: `/tourism/${categoryCountry}/categories/${c.id}`,
      meta: 'Category',
      type: 'tourism',
    }));

  return results;
}

export function flattenTourismDiscovery(results) {
  return [
    ...results.destinations,
    ...results.stays,
    ...results.safaris,
    ...results.guides,
    ...results.categories,
  ];
}

export function getCounties(countrySlug) {
  return [...new Set(getDestinationsByCountry(countrySlug).map((d) => d.county).filter(Boolean))].sort();
}
