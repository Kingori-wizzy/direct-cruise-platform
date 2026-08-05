// src/routes/installment.routes.js

const express = require('express');
const { InstallmentPlan, InstallmentPayment, Bundle } = require('../models');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.post('/create', authenticate, async (req, res) => {
  const { bundleId, totalAmount } = req.body;

  try {
    const bundle = await Bundle.findOne({
      where: { id: bundleId, userId: req.user.id }
    });

    if (!bundle) {
      return res.status(404).json({ success: false, message: 'Bundle not found' });
    }

    const numberOfInstallments = 3;
    const installmentAmount = totalAmount / numberOfInstallments;
    const today = new Date();

    const plan = await InstallmentPlan.create({
      bundleId: bundleId,
      totalAmount: totalAmount,
      numberOfInstallments: numberOfInstallments,
      installmentAmount: installmentAmount,
      status: 'active'
    });

    const payments = [];
    for (let i = 1; i <= numberOfInstallments; i++) {
      const dueDate = new Date(today);
      dueDate.setMonth(today.getMonth() + (i - 1));
      
      const payment = await InstallmentPayment.create({
        installmentPlanId: plan.id,
        installmentNumber: i,
        dueDate: dueDate,
        amount: installmentAmount,
        status: i === 1 ? 'pending' : 'pending'
      });
      payments.push(payment);
    }

    res.status(201).json({
      success: true,
      data: {
        plan: plan,
        payments: payments
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/plan/:bundleId', authenticate, async (req, res) => {
  const { bundleId } = req.params;

  try {
    const plan = await InstallmentPlan.findOne({
      where: { bundleId: bundleId },
      include: [{ model: InstallmentPayment, as: 'InstallmentPayments' }]
    });

    if (!plan) {
      return res.status(404).json({ success: false, message: 'Installment plan not found' });
    }

    res.json({ success: true, data: plan });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/pay/:paymentId', authenticate, async (req, res) => {
  // Simulated ledger mutation — disabled outside explicit demo mode.
  if (process.env.ENABLE_DEMO_PAYMENTS !== 'true') {
    return res.status(501).json({
      success: false,
      message: 'Online installment capture is not enabled. Complete payment with a Neptune Quest advisor.',
    });
  }

  const { paymentId } = req.params;

  try {
    const payment = await InstallmentPayment.findByPk(paymentId, {
      include: [{ model: InstallmentPlan, as: 'InstallmentPlan' }],
    });

    if (!payment) {
      return res.status(404).json({ success: false, message: 'Payment not found' });
    }

    if (payment.status === 'paid') {
      return res.status(400).json({ success: false, message: 'Payment already made' });
    }

    await payment.update({
      status: 'paid',
      paidAt: new Date(),
    });

    const allPayments = await InstallmentPayment.findAll({
      where: { installmentPlanId: payment.installmentPlanId },
    });

    const allPaid = allPayments.every((p) => p.status === 'paid');

    if (allPaid) {
      await payment.InstallmentPlan.update({ status: 'completed' });
    }

    res.json({
      success: true,
      message: 'Demo payment recorded successfully',
      data: payment,
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;