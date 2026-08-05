// src/models/InstallmentPlan.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const InstallmentPlan = sequelize.define('InstallmentPlan', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  bundleId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'bundle_id'
  },
  totalAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'total_amount'
  },
  numberOfInstallments: {
    type: DataTypes.INTEGER,
    defaultValue: 3,
    field: 'number_of_installments'
  },
  installmentAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'installment_amount'
  },
  status: {
    type: DataTypes.ENUM('active', 'completed', 'defaulted'),
    defaultValue: 'active'
  }
}, {
  tableName: 'installment_plans',
  timestamps: true,
  underscored: true
});

module.exports = InstallmentPlan;