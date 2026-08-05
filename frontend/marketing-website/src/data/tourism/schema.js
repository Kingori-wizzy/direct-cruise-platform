/**
 * Tourism CMS schema (documentation + helpers).
 * Content is currently seeded in JSON modules; the same shape maps 1:1 to future CMS/DB.
 *
 * Country → Destinations / Accommodations / Safaris / Guides
 * Categories are global taxonomy tags applied per entity.
 */

export const TOURISM_ENTITY_TYPES = [
  'country',
  'destination',
  'accommodation',
  'safari',
  'guide',
  'category',
];

/** Destination record shape expected by the UI + future CMS */
export const destinationFields = [
  'id', 'slug', 'countrySlug', 'name', 'tagline', 'summary', 'overview', 'history',
  'highlights', 'activities', 'bestTimeToVisit', 'nearbyAttractions', 'travelTips',
  'accommodationIds', 'nearbyAirports', 'map', 'itineraries', 'weather', 'gallery',
  'heroImage', 'heroVideoKey', 'categoryIds', 'county', 'region', 'tags',
  'budget', 'familyFriendly', 'featured', 'priceFrom', 'currency', 'published',
];

export const accommodationFields = [
  'id', 'slug', 'countrySlug', 'name', 'type', 'summary', 'description', 'rating',
  'amenities', 'facilities', 'roomTypes', 'nearbyAttractionIds', 'gallery',
  'heroImage', 'location', 'map', 'destinationIds', 'categoryIds', 'priceFrom',
  'currency', 'featured', 'published',
];

export const safariFields = [
  'id', 'slug', 'countrySlug', 'name', 'summary', 'description', 'duration',
  'wildlife', 'highlights', 'itinerary', 'includes', 'excludes', 'bestSeason',
  'difficulty', 'groupSize', 'destinationIds', 'accommodationIds', 'categoryIds',
  'gallery', 'heroImage', 'map', 'priceFrom', 'currency', 'durationLabel',
  'featured', 'published',
];

/** Resolve nearby attraction name/id strings to destination records when possible */
export function resolveNearbyDestinations(namesOrIds = [], countrySlug, catalogue = []) {
  return namesOrIds
    .map((ref) => {
      const key = String(ref).toLowerCase();
      return catalogue.find(
        (d) =>
          d.countrySlug === countrySlug &&
          (d.id === ref ||
            d.slug === ref ||
            d.name.toLowerCase() === key ||
            d.name.toLowerCase().includes(key) ||
            key.includes(d.name.toLowerCase().slice(0, 12)))
      );
    })
    .filter(Boolean);
}

export function assertPublished(items = []) {
  return items.filter((item) => item.published !== false);
}
