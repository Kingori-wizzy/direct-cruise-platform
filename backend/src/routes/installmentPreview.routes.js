/**
 * Public installment helpers (3-month split engine preview).
 * Full payment execution remains Architecture Ready behind authenticated routes.
 */
const express = require('express');
const router = express.Router();

router.get('/preview', (req, res) => {
  const total = parseFloat(req.query.totalAmount || req.query.amount || '0');

  if (!total || total <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Provide a positive totalAmount query parameter',
    });
  }

  const numberOfInstallments = 3;
  const installmentAmount = Math.round((total / numberOfInstallments) * 100) / 100;
  const today = new Date();
  const schedule = [];

  for (let i = 1; i <= numberOfInstallments; i += 1) {
    const dueDate = new Date(today);
    dueDate.setMonth(today.getMonth() + (i - 1));
    schedule.push({
      installmentNumber: i,
      amount: installmentAmount,
      dueDate: dueDate.toISOString().slice(0, 10),
      status: 'planned',
    });
  }

  res.json({
    success: true,
    data: {
      totalAmount: total,
      numberOfInstallments,
      installmentAmount,
      currency: req.query.currency || 'EUR',
      schedule,
      note: 'Indicative 3-month split. Formal activation occurs during booking confirmation.',
    },
  });
});

module.exports = router;
