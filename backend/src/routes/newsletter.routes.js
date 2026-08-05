const express = require('express');
const router = express.Router();
const { Lead } = require('../models');

router.post('/', async (req, res) => {
  const { email } = req.body;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'A valid email is required',
    });
  }

  try {
    const lead = await Lead.create({
      fullName: 'Newsletter Subscriber',
      email,
      phone: 'N/A',
      packageName: 'Newsletter Subscription',
      packagePrice: 'N/A',
      travelDate: new Date().toISOString().slice(0, 10),
      passengers: 1,
      specialRequests: 'Newsletter signup',
      status: 'pending',
    });

    res.status(201).json({
      success: true,
      message: 'Subscribed',
      leadId: lead.id,
    });
  } catch (error) {
    console.error('Newsletter error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to subscribe',
    });
  }
});

module.exports = router;
