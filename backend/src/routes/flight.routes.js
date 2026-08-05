// src/routes/flight.routes.js

const express = require('express');
const { Flight } = require('../models');
const { Op } = require('sequelize');

const router = express.Router();

router.get('/search', async (req, res) => {
  const { origin, destination, date } = req.query;

  try {
    const whereClause = {};

    if (origin) whereClause.origin = origin.toUpperCase();
    if (destination) whereClause.destination = destination.toUpperCase();

    if (date) {
      const startDate = new Date(date);
      const endDate = new Date(date);
      endDate.setDate(endDate.getDate() + 1);
      whereClause.departureTime = { [Op.between]: [startDate, endDate] };
    }

    const flights = await Flight.findAll({ where: whereClause });

    res.json({ success: true, data: flights });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const flight = await Flight.findByPk(req.params.id);

    if (!flight) {
      return res.status(404).json({ success: false, message: 'Flight not found' });
    }

    res.json({ success: true, data: flight });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;