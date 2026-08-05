// src/models/QRCode.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const QRCode = sequelize.define('QRCode', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  bookingId: {
    type: DataTypes.UUID,
    allowNull: false,
    field: 'booking_id'
  },
  codeHash: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: 'code_hash'
  },
  expiresAt: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'expires_at'
  },
  scannedAt: {
    type: DataTypes.DATE,
    field: 'scanned_at'
  },
  scannedByVendorId: {
    type: DataTypes.UUID,
    field: 'scanned_by_vendor_id'
  },
  scanGeolocation: {
    type: DataTypes.JSONB,
    field: 'scan_geolocation'
  }
}, {
  tableName: 'qr_codes',
  timestamps: true,
  underscored: true
});

module.exports = QRCode;