const express = require('express');
const { authenticate } = require('../middleware/auth');
const { Lead } = require('../models');

const router = express.Router();

const demoCompanies = [
  {
    id: 'nairobi-construction',
    name: 'Nairobi Construction Ltd',
    industry: 'Construction',
    country: 'Kenya',
    city: 'Nairobi',
    description: 'Leading construction company specializing in commercial and residential projects.',
    verified: true,
    complianceScore: 98,
    founded: 2005,
    employees: 250,
  },
  {
    id: 'techsolutions-africa',
    name: 'TechSolutions Africa',
    industry: 'Technology',
    country: 'Kenya',
    city: 'Nairobi',
    description: 'Software development and IT consulting services.',
    verified: true,
    complianceScore: 95,
    founded: 2010,
    employees: 80,
  },
  {
    id: 'mediterranean-logistics',
    name: 'Mediterranean Logistics',
    industry: 'Logistics',
    country: 'Italy',
    city: 'Genoa',
    description: 'Shipping and freight forwarding across Europe and Africa.',
    verified: true,
    complianceScore: 100,
    founded: 2000,
    employees: 150,
  },
  {
    id: 'horizon-hotels',
    name: 'Horizon Hotels Group',
    industry: 'Hospitality',
    country: 'Spain',
    city: 'Barcelona',
    description: 'Luxury hotel chain across Mediterranean destinations.',
    verified: true,
    complianceScore: 92,
    founded: 1995,
    employees: 500,
  },
  {
    id: 'eastland-agro',
    name: 'Eastland Agro Exports',
    industry: 'Agriculture',
    country: 'Kenya',
    city: 'Nakuru',
    description: 'Export-oriented agribusiness for European buyers.',
    verified: true,
    complianceScore: 90,
    founded: 2012,
    employees: 120,
  },
  {
    id: 'alpine-engineering',
    name: 'Alpine Engineering Partners',
    industry: 'Engineering',
    country: 'Germany',
    city: 'Munich',
    description: 'Engineering consultancy — verification in progress.',
    verified: false,
    complianceScore: 84,
    founded: 2008,
    employees: 60,
  },
];

/** Public discovery — no auth required (Open Entry / Path C) */
router.get('/companies', async (req, res) => {
  try {
    const { industry, country, q, verified } = req.query;
    let data = [...demoCompanies];
    if (industry && industry !== 'all') data = data.filter((c) => c.industry.toLowerCase() === String(industry).toLowerCase());
    if (country && country !== 'all') data = data.filter((c) => c.country.toLowerCase() === String(country).toLowerCase());
    if (verified === 'true') data = data.filter((c) => c.verified);
    if (q) {
      const needle = String(q).toLowerCase();
      data = data.filter((c) => `${c.name} ${c.description} ${c.industry} ${c.city}`.toLowerCase().includes(needle));
    }
    res.json({ success: true, data });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/companies/:id', async (req, res) => {
  const company = demoCompanies.find((c) => c.id === req.params.id);
  if (!company) return res.status(404).json({ success: false, message: 'Company not found' });
  res.json({ success: true, data: company });
});

/** Public business enquiry (stores as lead) */
router.post('/enquiry', async (req, res) => {
  const { fullName, email, phone, companyId, serviceType, travelDate, specialRequests } = req.body;
  if (!fullName || !email || !phone) {
    return res.status(400).json({ success: false, message: 'Name, email and phone are required' });
  }
  try {
    const company = demoCompanies.find((c) => c.id === companyId);
    const lead = await Lead.create({
      fullName,
      email,
      phone,
      packageName: `Business Directory: ${company?.name || companyId || 'General'} — ${serviceType || 'Enquiry'}`,
      packagePrice: 'Concierge',
      travelDate: travelDate || new Date().toISOString().slice(0, 10),
      passengers: 1,
      specialRequests: specialRequests || '',
      status: 'pending',
    });
    res.status(201).json({ success: true, leadId: lead.id, message: 'Enquiry submitted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

/** Authenticated concierge (Architecture Ready for logged-in users) */
router.post('/concierge', authenticate, async (req, res) => {
  const { companyId, serviceType, date, passengerCount, specialRequests } = req.body;
  try {
    res.json({
      success: true,
      message: 'Concierge request submitted successfully',
      data: {
        requestId: Date.now(),
        userId: req.user?.id,
        companyId,
        serviceType,
        date,
        passengerCount,
        specialRequests,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
