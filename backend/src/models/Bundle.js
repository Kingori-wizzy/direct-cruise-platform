// src/models/Bundle.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Bundle = sequelize.define('Bundle', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'user_id'
  },
  totalPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0,
    field: 'total_price'
  },
  currency: {
    type: DataTypes.STRING(3),
    defaultValue: 'USD'
  },
  status: {
    type: DataTypes.ENUM('draft', 'confirmed', 'paid', 'completed', 'cancelled'),
    defaultValue: 'draft'
  },
  confirmedAt: {
    type: DataTypes.DATE,
    field: 'confirmed_at'
  },
  paidAt: {
    type: DataTypes.DATE,
    field: 'paid_at'
  }
}, {
  tableName: 'bundles',
  timestamps: true,
  underscored: true
});

module.exports = Bundle;