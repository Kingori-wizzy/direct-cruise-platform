/**
 * Public discovery / omni-search API for the Open Entry system.
 * Aggregates catalogue endpoints; ready for live provider adapters later.
 */
const express = require('express');
const router = express.Router();
const { Flight } = require('../models');

const demoCompanies = [
  { id: 'nairobi-construction', name: 'Nairobi Construction Ltd', industry: 'Construction', city: 'Nairobi', country: 'Kenya', verified: true },
  { id: 'techsolutions-africa', name: 'TechSolutions Africa', industry: 'Technology', city: 'Nairobi', country: 'Kenya', verified: true },
  { id: 'mediterranean-logistics', name: 'Mediterranean Logistics', industry: 'Logistics', city: 'Genoa', country: 'Italy', verified: true },
  { id: 'horizon-hotels', name: 'Horizon Hotels Group', industry: 'Hospitality', city: 'Barcelona', country: 'Spain', verified: true },
];

const studentServices = [
  { id: 'student-flights', name: 'Student-Rate Flights', path: '/student/flights' },
  { id: 'travel-insurance', name: 'Travel Insurance', path: '/student/insurance' },
  { id: 'airport-transfers', name: 'Airport Transfers', path: '/student/transfers' },
  { id: 'arrival-logistics', name: 'Arrival Logistics', path: '/arrival' },
];

router.get('/search', async (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  const type = String(req.query.type || 'all').toLowerCase();

  try {
    const payload = {
      query: q,
      type,
      results: {
        flights: [],
        business: [],
        student: [],
        information: [],
      },
      providers: {
        flights: 'catalogue+db',
        cruises: 'rapidapi+fallback',
        business: 'directory-v1',
        student: 'logistics-v1',
      },
    };

    if (type === 'all' || type === 'flights') {
      const flights = await Flight.findAll({ limit: 50 });
      payload.results.flights = flights
        .filter((f) => {
          if (!q) return true;
          const hay = `${f.airline || ''} ${f.origin || ''} ${f.destination || ''}`.toLowerCase();
          return hay.includes(q);
        })
        .map((f) => ({
          id: f.id,
          title: `${f.airline || 'Flight'} ${f.flightNumber || ''}`.trim(),
          subtitle: `${f.origin} → ${f.destination}`,
          type: 'flights',
        }));
    }

    if (type === 'all' || type === 'business') {
      payload.results.business = demoCompanies
        .filter((c) => !q || `${c.name} ${c.industry} ${c.city} ${c.country}`.toLowerCase().includes(q))
        .map((c) => ({ ...c, type: 'business', path: `/business/${c.id}` }));
    }

    if (type === 'all' || type === 'student') {
      payload.results.student = studentServices
        .filter((s) => !q || s.name.toLowerCase().includes(q))
        .map((s) => ({ ...s, type: 'student' }));
    }

    res.json({ success: true, data: payload });
  } catch (error) {
    console.error('Discovery search error:', error);
    res.status(500).json({ success: false, message: 'Discovery search failed' });
  }
});

module.exports = router;
