// src/models/CabinLock.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CabinLock = sequelize.define('CabinLock', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  lockReference: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true,
    field: 'lock_reference'
  },
  providerReference: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: 'provider_reference'
  },
  providerName: {
    type: DataTypes.STRING(50),
    allowNull: false,
    field: 'provider_name'
  },
  expiresAt: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'expires_at'
  },
  holdDurationSeconds: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 600,
    field: 'hold_duration_seconds'
  },
  cabinClass: {
    type: DataTypes.STRING(50),
    allowNull: false,
    field: 'cabin_class'
  },
  passengerCount: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'passenger_count'
  },
  userId: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: 'user_id'
  },
  status: {
    type: DataTypes.STRING(20),
    allowNull: false,
    defaultValue: 'active'
  },
  releasedAt: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'released_at'
  },
  extendedAt: {
    type: DataTypes.DATE,
    allowNull: true,
    field: 'extended_at'
  }
}, {
  tableName: 'cabin_locks',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
  underscored: true
});

module.exports = CabinLock;