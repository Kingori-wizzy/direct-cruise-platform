/**
 * Global tourism category taxonomy — country-agnostic.
 * Kenya (and future countries) tag entities with these ids.
 */
export const tourismCategories = [
  { id: 'luxury-hotels', name: 'Luxury Hotels', group: 'lodging', icon: 'hotel' },
  { id: 'beach-resorts', name: 'Beach Resorts', group: 'lodging', icon: 'beach' },
  { id: 'safari-lodges', name: 'Safari Lodges', group: 'lodging', icon: 'lodge' },
  { id: 'national-parks', name: 'National Parks', group: 'nature', icon: 'park' },
  { id: 'national-reserves', name: 'National Reserves', group: 'nature', icon: 'reserve' },
  { id: 'game-conservancies', name: 'Game Conservancies', group: 'nature', icon: 'conservancy' },
  { id: 'wildlife-safaris', name: 'Wildlife Safaris', group: 'experiences', icon: 'wildlife' },
  { id: 'mountain-adventures', name: 'Mountain Adventures', group: 'experiences', icon: 'mountain' },
  { id: 'hiking', name: 'Hiking Experiences', group: 'experiences', icon: 'hike' },
  { id: 'camping', name: 'Camping Sites', group: 'lodging', icon: 'camp' },
  { id: 'luxury-camps', name: 'Luxury Camps', group: 'lodging', icon: 'glamp' },
  { id: 'lakes', name: 'Lakes', group: 'nature', icon: 'lake' },
  { id: 'waterfalls', name: 'Waterfalls', group: 'nature', icon: 'falls' },
  { id: 'beaches', name: 'Beaches', group: 'nature', icon: 'beach' },
  { id: 'historical-sites', name: 'Historical Sites', group: 'culture', icon: 'history' },
  { id: 'unesco', name: 'UNESCO Heritage Sites', group: 'culture', icon: 'unesco' },
  { id: 'museums', name: 'Museums', group: 'culture', icon: 'museum' },
  { id: 'cultural-villages', name: 'Cultural Villages', group: 'culture', icon: 'village' },
  { id: 'maasai', name: 'Traditional Maasai Experiences', group: 'culture', icon: 'culture' },
  { id: 'samburu', name: 'Samburu Experiences', group: 'culture', icon: 'culture' },
  { id: 'swahili-coast', name: 'Swahili Coast Experiences', group: 'culture', icon: 'coast' },
  { id: 'adventure', name: 'Adventure Activities', group: 'experiences', icon: 'adventure' },
  { id: 'marine-parks', name: 'Marine Parks', group: 'nature', icon: 'marine' },
  { id: 'viewpoints', name: 'Scenic Viewpoints', group: 'nature', icon: 'view' },
  { id: 'road-trips', name: 'Road Trips', group: 'experiences', icon: 'road' },
  { id: 'family', name: 'Family Experiences', group: 'traveller', icon: 'family' },
  { id: 'luxury', name: 'Luxury Experiences', group: 'traveller', icon: 'luxury' },
  { id: 'honeymoon', name: 'Honeymoon Packages', group: 'traveller', icon: 'romance' },
  { id: 'photography', name: 'Photography Tours', group: 'experiences', icon: 'photo' },
  { id: 'birdwatching', name: 'Bird Watching', group: 'experiences', icon: 'bird' },
  { id: 'eco', name: 'Eco Tourism', group: 'experiences', icon: 'eco' },
  { id: 'wellness', name: 'Wellness Retreats', group: 'experiences', icon: 'wellness' },
  { id: 'business-travel', name: 'Business Travel', group: 'traveller', icon: 'business' },
  { id: 'conference', name: 'Conference Destinations', group: 'traveller', icon: 'conference' },
  { id: 'weekend', name: 'Weekend Getaways', group: 'traveller', icon: 'weekend' },
  { id: 'hidden-gems', name: 'Hidden Gems', group: 'experiences', icon: 'gem' },
  { id: 'travel-guides', name: 'Travel Guides', group: 'guides', icon: 'guide' },
  /** Lodging subtype aliases used by accommodation.type / filters */
  { id: 'boutique', name: 'Boutique Hotels', group: 'lodging', icon: 'hotel' },
  { id: 'guest-houses', name: 'Guest Houses', group: 'lodging', icon: 'hotel' },
  { id: 'spa-resort', name: 'Spa Resorts', group: 'lodging', icon: 'wellness' },
];

export function getCategoryById(id) {
  return tourismCategories.find((c) => c.id === id);
}

export function getCategoriesByGroup(group) {
  return tourismCategories.filter((c) => c.group === group);
}
