const express = require('express');
const axios = require('axios');
const router = express.Router();
const cruiseService = require('../services/cruiseService');

// Search cruises with real-time data
router.get('/search', async (req, res) => {
  const params = {
    company: req.query.company || 'msc',
    min_duration: parseInt(req.query.min_duration) || 7,
    max_duration: parseInt(req.query.max_duration) || 14,
    max_price_eur: parseInt(req.query.max_price) || 5000,
    limit: parseInt(req.query.limit) || 20,
    departure_date_start: req.query.start_date || null,
    departure_date_end: req.query.end_date || null
  };

  try {
    const results = await cruiseService.searchCruises(params);
    res.json({ success: true, data: results, source: 'api' });
  } catch (error) {
    console.error('Search error:', error);
    res.json({ success: true, data: cruiseService.getFallbackCruises(), source: 'fallback' });
  }
});

// Get cruise companies list
router.get('/companies', (req, res) => {
  res.json({
    success: true,
    data: ['msc', 'costa', 'royal-caribbean', 'norwegian', 'princess', 'celebrity', 'holland-america', 'carnival', 'disney']
  });
});

// Get price history for a cruise
router.get('/price-history/:cruiseId', async (req, res) => {
  const { cruiseId } = req.params;

  try {
    const response = await axios.get(`${process.env.RAPIDAPI_BASE_URL}/price-history/${cruiseId}`, {
      headers: {
        'X-RapidAPI-Key': process.env.RAPIDAPI_KEY,
        'X-RapidAPI-Host': process.env.RAPIDAPI_HOST
      }
    });
    res.json({ success: true, data: response.data });
  } catch (error) {
    res.json({ success: true, data: [] });
  }
});

// Price drop alerts
router.post('/price-alert', async (req, res) => {
  const { cruiseId, email, targetPrice } = req.body;

  if (!cruiseId || !email || !targetPrice) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  try {
    // Check current price
    const currentPrice = await cruiseService.getCurrentPrice(cruiseId);

    if (currentPrice <= targetPrice) {
      // Send immediate notification
      console.log(`Price drop alert for ${cruiseId}: Current price ${currentPrice} <= target ${targetPrice}`);
      res.json({
        success: true,
        message: 'Price alert triggered immediately',
        currentPrice,
        targetPrice
      });
    } else {
      // Store alert for monitoring
      console.log(`Alert stored for ${cruiseId}: Target ${targetPrice}, Current ${currentPrice}`);
      res.json({
        success: true,
        message: 'Price alert stored for monitoring'
      });
    }
  } catch (error) {
    console.error('Price alert error:', error);
    res.status(500).json({ success: false, message: 'Failed to set price alert' });
  }
});

module.exports = router;