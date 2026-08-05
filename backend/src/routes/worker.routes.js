// src/routes/worker.routes.js

const express = require('express');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

const demoOpportunities = [
  {
    id: '1',
    title: 'SEASONAL FRUIT HARVESTER',
    category: 'agriculture',
    country: 'Spain',
    region: 'Valencia',
    employer: 'AgroEspaña Cooperative',
    salary: '€1,800/month',
    duration: '3 months',
    startDate: '2026-07-01',
    requirements: ['Physical fitness', 'Basic Spanish', 'Previous farm work'],
    benefits: ['Accommodation provided', 'Meals included', 'Transport to farm'],
    verified: true,
    applications: 12,
    spotsAvailable: 25
  },
  {
    id: '2',
    title: 'CAREGIVER FOR ELDERLY',
    category: 'healthcare',
    country: 'Italy',
    region: 'Milan',
    employer: 'Famiglia Bianchi',
    salary: '€2,200/month',
    duration: '12 months',
    startDate: '2026-08-01',
    requirements: ['Caregiver certificate', 'Basic Italian', 'First aid training'],
    benefits: ['Room and board', 'Health insurance', 'Paid vacation'],
    verified: true,
    applications: 8,
    spotsAvailable: 3
  },
  {
    id: '3',
    title: 'HOTEL HOUSEKEEPING STAFF',
    category: 'hospitality',
    country: 'Greece',
    region: 'Santorini',
    employer: 'Luxury Santorini Resorts',
    salary: '€1,600/month',
    duration: '6 months',
    startDate: '2026-07-15',
    requirements: ['Hotel experience', 'English proficiency', 'Flexible hours'],
    benefits: ['Staff accommodation', 'Meals during shifts', 'Staff events'],
    verified: true,
    applications: 20,
    spotsAvailable: 10
  },
  {
    id: '4',
    title: 'CONSTRUCTION LABORER',
    category: 'construction',
    country: 'Germany',
    region: 'Berlin',
    employer: 'BauGroup GmbH',
    salary: '€2,500/month',
    duration: '12 months',
    startDate: '2026-09-01',
    requirements: ['Construction experience', 'Safety certification', 'Team player'],
    benefits: ['Tools provided', 'Training included', 'Overtime pay'],
    verified: true,
    applications: 15,
    spotsAvailable: 8
  },
  {
    id: '5',
    title: 'WAREHOUSE LOGISTICS ASSOCIATE',
    category: 'logistics',
    country: 'Netherlands',
    region: 'Rotterdam',
    employer: 'Logistics Plus BV',
    salary: '€2,000/month',
    duration: '6 months',
    startDate: '2026-08-15',
    requirements: ['Forklift license', 'Basic Dutch', 'Organized'],
    benefits: ['Transport allowance', 'Training provided', 'Performance bonus'],
    verified: true,
    applications: 10,
    spotsAvailable: 15
  }
];

router.get('/opportunities', authenticate, async (req, res) => {
  try {
    res.json({ success: true, data: demoOpportunities });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/credentials', authenticate, async (req, res) => {
  try {
    res.json({ 
      success: true, 
      data: {
        certificates: [],
        languages: [],
        passportUrl: null
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/apply', authenticate, async (req, res) => {
  const { opportunityId, application } = req.body;
  
  try {
    console.log('Job application received:', {
      userId: req.user.id,
      opportunityId,
      application
    });
    
    res.json({ 
      success: true, 
      message: 'Application submitted successfully',
      data: { applicationId: Date.now() }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;