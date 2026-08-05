/**
 * Public Tourism API — CMS-shaped catalogue endpoints.
 * Kenya is the seed country; additional countries publish via the same schema.
 * Frontend seed modules remain authoritative until a CMS/DB sync is connected.
 */
const express = require('express');
const router = express.Router();

const countries = [
  {
    id: 'kenya',
    slug: 'kenya',
    name: 'Kenya',
    tagline: 'The Original Safari',
    featured: true,
    published: true,
  },
  {
    id: 'tanzania',
    slug: 'tanzania',
    name: 'Tanzania',
    tagline: 'Coming soon',
    featured: false,
    published: false,
  },
];

const taxonomy = [
  'luxury-hotels', 'beach-resorts', 'safari-lodges', 'national-parks', 'national-reserves',
  'game-conservancies', 'wildlife-safaris', 'mountain-adventures', 'hiking', 'camping',
  'luxury-camps', 'lakes', 'waterfalls', 'beaches', 'historical-sites', 'unesco', 'museums',
  'cultural-villages', 'maasai', 'samburu', 'swahili-coast', 'adventure', 'marine-parks',
  'viewpoints', 'road-trips', 'family', 'luxury', 'honeymoon', 'photography', 'birdwatching',
  'eco', 'wellness', 'business-travel', 'conference', 'weekend', 'hidden-gems', 'travel-guides',
];

router.get('/countries', (_req, res) => {
  res.json({ success: true, data: countries, cms: { editable: true, entity: 'country' } });
});

router.get('/countries/:slug', (req, res) => {
  const country = countries.find((c) => c.slug === req.params.slug);
  if (!country) return res.status(404).json({ success: false, message: 'Country not found' });
  res.json({ success: true, data: country });
});

router.get('/:countrySlug/destinations', (req, res) => {
  res.json({
    success: true,
    data: [],
    source: 'cms-ready',
    message: 'Serve destinations from CMS/DB. Frontend catalogue (31+ Kenya destinations) is authoritative until CMS sync.',
    filters: ['q', 'county', 'category', 'budget', 'tag', 'familyFriendly', 'featured'],
    schema: ['hero', 'gallery', 'overview', 'history', 'highlights', 'activities', 'bestTimeToVisit', 'nearby', 'tips', 'stays', 'airports', 'map', 'itineraries', 'weather', 'cta', 'related'],
    countrySlug: req.params.countrySlug,
  });
});

router.get('/:countrySlug/stays', (req, res) => {
  res.json({
    success: true,
    data: [],
    source: 'cms-ready',
    message: 'Accommodation catalogue ready for CMS sync (hotels, lodges, camps, spa, camping).',
    countrySlug: req.params.countrySlug,
  });
});

router.get('/:countrySlug/safaris', (req, res) => {
  res.json({
    success: true,
    data: [],
    source: 'cms-ready',
    message: 'Safari packages ready for CMS sync.',
    countrySlug: req.params.countrySlug,
  });
});

router.get('/:countrySlug/guides', (req, res) => {
  res.json({
    success: true,
    data: [],
    source: 'cms-ready',
    countrySlug: req.params.countrySlug,
  });
});

router.get('/:countrySlug/categories', (req, res) => {
  res.json({
    success: true,
    data: taxonomy.map((id) => ({ id, countrySlug: req.params.countrySlug })),
    source: 'cms-ready',
    note: 'Global taxonomy; assign per country entity in CMS.',
    countrySlug: req.params.countrySlug,
  });
});

router.post('/enquiry', async (req, res) => {
  try {
    const { Lead } = require('../models');
    const {
      fullName,
      email,
      phone,
      countrySlug = 'kenya',
      entityType = 'tourism',
      entityName = 'Tourism enquiry',
      travelDate,
      passengers = 2,
      specialRequests = '',
    } = req.body;

    if (!fullName || !email || !phone) {
      return res.status(400).json({ success: false, message: 'Name, email and phone are required' });
    }

    const lead = await Lead.create({
      fullName,
      email,
      phone,
      packageName: `Tourism (${countrySlug}): ${entityName}`,
      packagePrice: 'Quote',
      travelDate: travelDate || new Date().toISOString().slice(0, 10),
      passengers,
      specialRequests: `[${entityType}] ${specialRequests}`.trim(),
    });

    res.status(201).json({ success: true, leadId: lead.id, message: 'Tourism enquiry received' });
  } catch (error) {
    console.error('Tourism enquiry error:', error);
    res.status(500).json({ success: false, message: 'Unable to save enquiry' });
  }
});

module.exports = router;
