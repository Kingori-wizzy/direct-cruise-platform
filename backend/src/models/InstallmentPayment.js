// src/models/InstallmentPayment.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const InstallmentPayment = sequelize.define('InstallmentPayment', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  installmentPlanId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'installment_plan_id'
  },
  installmentNumber: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'installment_number'
  },
  dueDate: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'due_date'
  },
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  paidAt: {
    type: DataTypes.DATE,
    field: 'paid_at'
  },
  status: {
    type: DataTypes.ENUM('pending', 'paid', 'overdue'),
    defaultValue: 'pending'
  },
  paymentIntentId: {
    type: DataTypes.STRING(255),
    field: 'payment_intent_id'
  }
}, {
  tableName: 'installment_payments',
  timestamps: true,
  underscored: true
});

module.exports = InstallmentPayment;