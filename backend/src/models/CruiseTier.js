// src/models/CruiseTier.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CruiseTier = sequelize.define('CruiseTier', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  cruisePackageId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'cruise_package_id'
  },
  tierName: {
    type: DataTypes.STRING(50),
    allowNull: false,
    field: 'tier_name'
  },
  tierLevel: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'tier_level'
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  priceMultiplier: {
    type: DataTypes.DECIMAL(3, 2),
    allowNull: false,
    field: 'price_multiplier'
  },
  hasBalcony: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'has_balcony'
  },
  hasWindow: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
    field: 'has_window'
  },
  maxOccupancy: {
    type: DataTypes.INTEGER,
    defaultValue: 2,
    field: 'max_occupancy'
  },
  availableCapacity: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'available_capacity'
  }
}, {
  tableName: 'cruise_tiers',
  timestamps: true,
  underscored: true
});

module.exports = CruiseTier;