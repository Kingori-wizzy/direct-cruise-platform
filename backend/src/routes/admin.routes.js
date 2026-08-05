// src/routes/admin.routes.js

const express = require('express');
const { User, Bundle, BundleItem, EscrowHold, CruisePackage, CruiseTier, Flight, TransportType } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.use(authenticate);
router.use(authorize('admin'));

router.get('/dashboard', async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalBookings = await Bundle.count({ where: { status: ['confirmed', 'paid', 'completed'] } });
    const totalRevenue = await Bundle.sum('totalPrice', { where: { status: ['paid', 'completed'] } });
    
    let pendingEscrow = 0;
    try {
      pendingEscrow = await EscrowHold.sum('amount', { where: { status: 'held' } }) || 0;
    } catch (err) {
      console.log('EscrowHold model not yet available');
    }

    res.json({
      success: true,
      data: {
        totalUsers,
        totalBookings,
        totalRevenue: totalRevenue || 0,
        pendingEscrow: pendingEscrow || 0
      }
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ success: false, message: 'Server error', error: error.message });
  }
});

router.get('/users', async (req, res) => {
  try {
    const users = await User.findAll({
      attributes: { exclude: ['passwordHash'] }
    });
    res.json({ success: true, data: users });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/users/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: { exclude: ['passwordHash'] }
    });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, data: user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.put('/users/:id', async (req, res) => {
  const { fullName, role, isVerified } = req.body;
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    await user.update({ fullName, role, isVerified });
    res.json({ success: true, data: user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.delete('/users/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    await user.destroy();
    res.json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/bookings', async (req, res) => {
  try {
    const bundles = await Bundle.findAll({
      include: [
        { model: User, attributes: ['id', 'email', 'fullName'] },
        { model: BundleItem, as: 'BundleItems' }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, data: bundles });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/bookings/:id', async (req, res) => {
  try {
    const bundle = await Bundle.findOne({
      where: { id: req.params.id },
      include: [
        { model: User, attributes: ['id', 'email', 'fullName'] },
        { model: BundleItem, as: 'BundleItems' },
        { model: EscrowHold }
      ]
    });
    if (!bundle) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }
    res.json({ success: true, data: bundle });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/cruises', async (req, res) => {
  try {
    const cruises = await CruisePackage.findAll({
      include: [{ model: CruiseTier, as: 'CruiseTiers' }]
    });
    res.json({ success: true, data: cruises });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/cruises', async (req, res) => {
  const { name, shipName, durationDays, departurePort, itinerary, basePriceUsd } = req.body;
  try {
    const cruise = await CruisePackage.create({
      name,
      shipName,
      durationDays,
      departurePort,
      itinerary: itinerary || [],
      basePriceUsd,
      isActive: true
    });
    res.status(201).json({ success: true, data: cruise });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.put('/cruises/:id', async (req, res) => {
  const { name, shipName, durationDays, departurePort, itinerary, basePriceUsd, isActive } = req.body;
  try {
    const cruise = await CruisePackage.findByPk(req.params.id);
    if (!cruise) {
      return res.status(404).json({ success: false, message: 'Cruise not found' });
    }
    await cruise.update({ name, shipName, durationDays, departurePort, itinerary, basePriceUsd, isActive });
    res.json({ success: true, data: cruise });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.delete('/cruises/:id', async (req, res) => {
  try {
    const cruise = await CruisePackage.findByPk(req.params.id);
    if (!cruise) {
      return res.status(404).json({ success: false, message: 'Cruise not found' });
    }
    await cruise.destroy();
    res.json({ success: true, message: 'Cruise deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/flights', async (req, res) => {
  try {
    const flights = await Flight.findAll();
    res.json({ success: true, data: flights });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/flights', async (req, res) => {
  const { origin, originName, destination, destinationName, airline, flightNumber, departureTime, arrivalTime, duration, stops, economyPrice, premiumPrice, businessPrice } = req.body;
  try {
    const flight = await Flight.create({
      origin, originName, destination, destinationName, airline, flightNumber,
      departureTime, arrivalTime, duration, stops, economyPrice, premiumPrice, businessPrice
    });
    res.status(201).json({ success: true, data: flight });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/transport-types', async (req, res) => {
  try {
    const types = await TransportType.findAll();
    res.json({ success: true, data: types });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;