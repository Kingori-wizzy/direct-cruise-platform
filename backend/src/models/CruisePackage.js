// src/models/CruisePackage.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const CruisePackage = sequelize.define('CruisePackage', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  shipName: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: 'ship_name'
  },
  durationDays: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'duration_days'
  },
  departurePort: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: 'departure_port'
  },
  itinerary: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  basePriceUsd: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'base_price_usd'
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    field: 'is_active'
  }
}, {
  tableName: 'cruise_packages',
  timestamps: true,
  underscored: true
});

module.exports = CruisePackage;