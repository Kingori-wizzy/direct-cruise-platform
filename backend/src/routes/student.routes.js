/**
 * Student Logistics Accelerator API
 * Does NOT handle admissions — logistics only for already-admitted students.
 */
const express = require('express');
const router = express.Router();
const { Lead } = require('../models');

router.get('/services', (_req, res) => {
  res.json({
    success: true,
    disclaimer:
      'Neptune Quest assists already-admitted students with travel logistics only. We do not verify transcripts or evaluate academic eligibility.',
    data: [
      { id: 'flights', name: 'Student-Rate Flights', path: '/student/flights' },
      { id: 'insurance', name: 'Travel Insurance', path: '/student/insurance' },
      { id: 'transfers', name: 'Airport Transfers', path: '/student/transfers' },
      { id: 'arrival', name: 'Arrival Logistics', path: '/arrival' },
    ],
  });
});

router.post('/enquiry', async (req, res) => {
  const { fullName, email, phone, service, destination, travelDate, specialRequests } = req.body;

  if (!fullName || !email || !phone || !travelDate) {
    return res.status(400).json({
      success: false,
      message: 'Name, email, phone and travel date are required',
    });
  }

  try {
    const lead = await Lead.create({
      fullName,
      email,
      phone,
      packageName: `Student Logistics: ${service || 'General'}`,
      packagePrice: 'Quote',
      travelDate,
      passengers: 1,
      specialRequests: `Destination: ${destination || 'N/A'}. ${specialRequests || ''}`.trim(),
      status: 'pending',
    });

    res.status(201).json({
      success: true,
      message: 'Student logistics enquiry received',
      leadId: lead.id,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Failed to submit enquiry' });
  }
});

module.exports = router;
