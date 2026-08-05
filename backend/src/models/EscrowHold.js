// src/models/EscrowHold.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const EscrowHold = sequelize.define('EscrowHold', {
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
  amount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  currency: {
    type: DataTypes.STRING(3),
    defaultValue: 'USD'
  },
  status: {
    type: DataTypes.ENUM('held', 'released', 'disputed', 'refunded'),
    defaultValue: 'held'
  },
  paymentIntentId: {
    type: DataTypes.STRING(255),
    field: 'payment_intent_id'
  },
  heldAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
    field: 'held_at'
  },
  releasedAt: {
    type: DataTypes.DATE,
    field: 'released_at'
  }
}, {
  tableName: 'escrow_holds',
  timestamps: true,
  underscored: true
});

module.exports = EscrowHold;