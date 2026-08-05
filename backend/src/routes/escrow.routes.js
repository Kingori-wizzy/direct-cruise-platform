// src/routes/escrow.routes.js

const express = require('express');
const { EscrowHold, Bundle, BundleItem } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/holds', authenticate, async (req, res) => {
  try {
    let whereClause = {};
    
    if (req.user.role === 'passenger') {
      const bundles = await Bundle.findAll({ where: { userId: req.user.id } });
      const bundleIds = bundles.map(b => b.id);
      whereClause = { bundleId: bundleIds };
    }

    const holds = await EscrowHold.findAll({ where: whereClause });

    res.json({ success: true, data: holds });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/hold', authenticate, async (req, res) => {
  const { bundleId, amount } = req.body;

  try {
    const bundle = await Bundle.findOne({
      where: { id: bundleId, userId: req.user.id }
    });

    if (!bundle) {
      return res.status(404).json({ success: false, message: 'Bundle not found' });
    }

    const transportItems = await BundleItem.findAll({
      where: { bundleId: bundleId, itemType: 'transport' }
    });

    if (transportItems.length === 0) {
      return res.status(400).json({ success: false, message: 'No transport items to hold in escrow' });
    }

    const existingHold = await EscrowHold.findOne({
      where: { bundleId: bundleId, status: 'held' }
    });

    if (existingHold) {
      return res.status(400).json({ success: false, message: 'Escrow hold already exists for this bundle' });
    }

    const hold = await EscrowHold.create({
      bundleId: bundleId,
      amount: amount,
      currency: 'USD',
      status: 'held',
      paymentIntentId: `demo_${Date.now()}`
    });

    res.status(201).json({ success: true, data: hold });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/release', authenticate, authorize('admin'), async (req, res) => {
  const { holdId } = req.body;

  try {
    const hold = await EscrowHold.findByPk(holdId);

    if (!hold) {
      return res.status(404).json({ success: false, message: 'Escrow hold not found' });
    }

    if (hold.status !== 'held') {
      return res.status(400).json({ success: false, message: 'Escrow hold already released or disputed' });
    }

    await hold.update({
      status: 'released',
      releasedAt: new Date()
    });

    res.json({ success: true, message: 'Escrow released successfully', data: hold });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/dispute', authenticate, async (req, res) => {
  const { holdId, reason } = req.body;

  try {
    const hold = await EscrowHold.findByPk(holdId);

    if (!hold) {
      return res.status(404).json({ success: false, message: 'Escrow hold not found' });
    }

    const bundle = await Bundle.findByPk(hold.bundleId);
    if (bundle.userId !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    if (hold.status !== 'held') {
      return res.status(400).json({ success: false, message: 'Only held escrow can be disputed' });
    }

    await hold.update({
      status: 'disputed'
    });

    res.json({ success: true, message: 'Dispute filed successfully', data: { holdId, reason } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;