// src/models/BundleItem.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const BundleItem = sequelize.define('BundleItem', {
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
  itemType: {
    type: DataTypes.STRING(50),
    allowNull: false,
    field: 'item_type'
  },
  itemId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'item_id'
  },
  quantity: {
    type: DataTypes.INTEGER,
    defaultValue: 1
  },
  unitPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'unit_price'
  },
  totalPrice: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'total_price'
  },
  currency: {
    type: DataTypes.STRING(3),
    defaultValue: 'USD'
  },
  description: {
    type: DataTypes.STRING(255)
  }
}, {
  tableName: 'bundle_items',
  timestamps: true,
  underscored: true
});

module.exports = BundleItem;