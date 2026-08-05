// src/routes/cruise.routes.js

const express = require('express');
const { CruisePackage, CruiseTier } = require('../models');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const cruises = await CruisePackage.findAll({
      where: { isActive: true },
      include: [{ model: CruiseTier, as: 'CruiseTiers' }]
    });

    res.json({ success: true, data: cruises });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const cruise = await CruisePackage.findOne({
      where: { id: req.params.id, isActive: true },
      include: [{ model: CruiseTier, as: 'CruiseTiers' }]
    });

    if (!cruise) {
      return res.status(404).json({ success: false, message: 'Cruise not found' });
    }

    res.json({ success: true, data: cruise });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/calculate-price', async (req, res) => {
  const { cruiseId, tierId, passengerCount } = req.body;

  try {
    const cruise = await CruisePackage.findByPk(cruiseId);
    const tier = await CruiseTier.findByPk(tierId);

    if (!cruise || !tier) {
      return res.status(404).json({ success: false, message: 'Cruise or tier not found' });
    }

    const basePrice = parseFloat(cruise.basePriceUsd);
    const multiplier = parseFloat(tier.priceMultiplier);
    const pricePerPerson = basePrice * multiplier;
    const totalPrice = pricePerPerson * passengerCount;

    res.json({
      success: true,
      data: {
        cruiseName: cruise.name,
        tierName: tier.tierName,
        pricePerPerson,
        totalPrice,
        currency: 'USD'
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;