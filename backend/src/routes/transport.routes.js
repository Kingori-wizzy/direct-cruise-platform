// src/routes/transport.routes.js

const express = require('express');
const { TransportType } = require('../models');

const router = express.Router();

router.get('/types', async (req, res) => {
  try {
    const types = await TransportType.findAll({ where: { isActive: true } });

    res.json({ success: true, data: types });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/quote', async (req, res) => {
  const { transportTypeId, distanceKm = 10 } = req.body;

  try {
    const transportType = await TransportType.findByPk(transportTypeId);

    if (!transportType) {
      return res.status(404).json({ success: false, message: 'Transport type not found' });
    }

    const baseRate = 75;
    const priceFactor = parseFloat(transportType.priceFactor);
    let price = baseRate * priceFactor;

    if (transportType.name === 'Minivan / Shuttle') {
      price = Math.round(price / 4) * 4;
    }

    res.json({
      success: true,
      data: {
        transportType: transportType.name,
        price: Math.round(price * 100) / 100,
        currency: 'USD',
        baseRate,
        priceFactor
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;