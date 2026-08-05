// src/models/TransportType.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const TransportType = sequelize.define('TransportType', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  capacityMin: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'capacity_min'
  },
  capacityMax: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'capacity_max'
  },
  priceFactor: {
    type: DataTypes.DECIMAL(3, 2),
    allowNull: false,
    defaultValue: 1.0,
    field: 'price_factor'
  },
  description: {
    type: DataTypes.TEXT
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    field: 'is_active'
  }
}, {
  tableName: 'transport_types',
  timestamps: true,
  underscored: true
});

module.exports = TransportType;