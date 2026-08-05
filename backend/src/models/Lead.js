const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Lead = sequelize.define('Lead', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  fullName: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: 'full_name'
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      isEmail: true
    }
  },
  phone: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  packageName: {
    type: DataTypes.STRING(255),
    field: 'package_name'
  },
  packagePrice: {
    type: DataTypes.STRING(50),
    field: 'package_price'
  },
  travelDate: {
    type: DataTypes.DATEONLY,
    field: 'travel_date'
  },
  passengers: {
    type: DataTypes.INTEGER,
    defaultValue: 2
  },
  specialRequests: {
    type: DataTypes.TEXT,
    field: 'special_requests'
  },
  status: {
    type: DataTypes.ENUM('pending', 'contacted', 'quoted', 'accepted', 'booked', 'cancelled'),
    defaultValue: 'pending'
  },
  contactedAt: {
    type: DataTypes.DATE,
    field: 'contacted_at'
  },
  quotedAt: {
    type: DataTypes.DATE,
    field: 'quoted_at'
  },
  acceptedAt: {
    type: DataTypes.DATE,
    field: 'accepted_at'
  },
  bookedAt: {
    type: DataTypes.DATE,
    field: 'booked_at'
  },
  cancelledAt: {
    type: DataTypes.DATE,
    field: 'cancelled_at'
  },
  intermediaryNotes: {
    type: DataTypes.TEXT,
    field: 'intermediary_notes'
  },
  adminNotes: {
    type: DataTypes.TEXT,
    field: 'admin_notes'
  }
}, {
  tableName: 'leads',
  timestamps: true,
  underscored: true
});

module.exports = Lead;