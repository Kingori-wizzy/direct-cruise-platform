// src/routes/bundle.routes.js

const express = require('express');
const { Bundle, BundleItem, CruisePackage, CruiseTier, Flight, TransportType, User } = require('../models');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticate, async (req, res) => {
  try {
    const bundles = await Bundle.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']]
    });

    res.json({ success: true, data: bundles });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/:id', authenticate, async (req, res) => {
  try {
    const bundle = await Bundle.findOne({
      where: { id: req.params.id, userId: req.user.id },
      include: [{ model: BundleItem, as: 'BundleItems' }]
    });

    if (!bundle) {
      return res.status(404).json({ success: false, message: 'Bundle not found' });
    }

    res.json({ success: true, data: bundle });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/', authenticate, async (req, res) => {
  try {
    const bundle = await Bundle.create({
      userId: req.user.id,
      totalPrice: 0,
      currency: 'USD',
      status: 'draft'
    });

    res.status(201).json({ success: true, data: bundle });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/:bundleId/items', authenticate, async (req, res) => {
  const { bundleId } = req.params;
  const { itemType, itemId, quantity = 1, classType = 'economy' } = req.body;

  try {
    const bundle = await Bundle.findOne({
      where: { id: bundleId, userId: req.user.id }
    });

    if (!bundle) {
      return res.status(404).json({ success: false, message: 'Bundle not found' });
    }

    if (bundle.status !== 'draft') {
      return res.status(400).json({ success: false, message: 'Cannot modify confirmed bundle' });
    }

    let unitPrice = 0;
    let description = '';

    if (itemType === 'cruise') {
      const tier = await CruiseTier.findByPk(itemId);
      if (!tier) {
        return res.status(404).json({ success: false, message: 'Cabin tier not found' });
      }
      const cruise = await CruisePackage.findByPk(tier.cruisePackageId);
      unitPrice = parseFloat(cruise.basePriceUsd) * parseFloat(tier.priceMultiplier);
      description = `${cruise.name} - ${tier.tierName} Cabin`;
    } else if (itemType === 'flight') {
      const flight = await Flight.findByPk(itemId);
      if (!flight) {
        return res.status(404).json({ success: false, message: 'Flight not found' });
      }
      if (classType === 'economy') unitPrice = parseFloat(flight.economyPrice);
      else if (classType === 'premium') unitPrice = parseFloat(flight.premiumPrice);
      else if (classType === 'business') unitPrice = parseFloat(flight.businessPrice);
      description = `${flight.airline} ${flight.flightNumber}: ${flight.origin} to ${flight.destination} (${classType})`;
    } else if (itemType === 'transport') {
      const transportType = await TransportType.findByPk(itemId);
      if (!transportType) {
        return res.status(404).json({ success: false, message: 'Transport type not found' });
      }
      const baseRate = 75;
      unitPrice = baseRate * parseFloat(transportType.priceFactor);
      description = `${transportType.name} - Port/Airport to Hotel`;
    } else {
      return res.status(400).json({ success: false, message: 'Invalid item type' });
    }

    const bundleItem = await BundleItem.create({
      bundleId: bundle.id,
      itemType: itemType,
      itemId: itemId,
      quantity: quantity,
      unitPrice: unitPrice,
      totalPrice: unitPrice * quantity,
      currency: 'USD',
      description: description
    });

    const items = await BundleItem.findAll({ where: { bundleId: bundle.id } });
    const totalPrice = items.reduce((sum, item) => sum + parseFloat(item.totalPrice), 0);

    await bundle.update({ totalPrice: totalPrice });

    res.status(201).json({ success: true, data: bundleItem });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.delete('/:bundleId/items/:itemId', authenticate, async (req, res) => {
  const { bundleId, itemId } = req.params;

  try {
    const bundle = await Bundle.findOne({
      where: { id: bundleId, userId: req.user.id }
    });

    if (!bundle) {
      return res.status(404).json({ success: false, message: 'Bundle not found' });
    }

    if (bundle.status !== 'draft') {
      return res.status(400).json({ success: false, message: 'Cannot modify confirmed bundle' });
    }

    const bundleItem = await BundleItem.findOne({
      where: { id: itemId, bundleId: bundleId }
    });

    if (!bundleItem) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    await bundleItem.destroy();

    const items = await BundleItem.findAll({ where: { bundleId: bundle.id } });
    const totalPrice = items.reduce((sum, item) => sum + parseFloat(item.totalPrice), 0);

    await bundle.update({ totalPrice: totalPrice });

    res.json({ success: true, message: 'Item removed successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/:id/confirm', authenticate, async (req, res) => {
  try {
    const bundle = await Bundle.findOne({
      where: { id: req.params.id, userId: req.user.id }
    });

    if (!bundle) {
      return res.status(404).json({ success: false, message: 'Bundle not found' });
    }

    if (bundle.status !== 'draft') {
      return res.status(400).json({ success: false, message: 'Bundle already confirmed' });
    }

    const items = await BundleItem.findAll({ where: { bundleId: bundle.id } });
    if (items.length === 0) {
      return res.status(400).json({ success: false, message: 'Cannot confirm empty bundle' });
    }

    await bundle.update({
      status: 'confirmed',
      confirmedAt: new Date()
    });

    res.json({ success: true, data: bundle });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;