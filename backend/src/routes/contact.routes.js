const express = require('express');
const router = express.Router();
const { Lead } = require('../models');

router.post('/', async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      success: false,
      message: 'Please provide name, email, subject, and message',
    });
  }

  try {
    const lead = await Lead.create({
      fullName: name,
      email,
      phone: phone || 'Not provided',
      packageName: `Contact: ${subject}`,
      packagePrice: 'N/A',
      travelDate: new Date().toISOString().slice(0, 10),
      passengers: 1,
      specialRequests: message,
      status: 'pending',
    });

    console.log('CONTACT MESSAGE:', lead.id, email, subject);

    res.status(201).json({
      success: true,
      message: 'Message received',
      leadId: lead.id,
    });
  } catch (error) {
    console.error('Contact error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to send message. Please try again later.',
    });
  }
});

module.exports = router;
