// src/models/Flight.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Flight = sequelize.define('Flight', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  origin: {
    type: DataTypes.STRING(10),
    allowNull: false
  },
  originName: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: 'origin_name'
  },
  destination: {
    type: DataTypes.STRING(10),
    allowNull: false
  },
  destinationName: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: 'destination_name'
  },
  airline: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  flightNumber: {
    type: DataTypes.STRING(20),
    allowNull: false,
    field: 'flight_number'
  },
  departureTime: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'departure_time'
  },
  arrivalTime: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'arrival_time'
  },
  duration: {
    type: DataTypes.STRING(20),
    allowNull: false
  },
  stops: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  economyPrice: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'economy_price'
  },
  premiumPrice: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'premium_price'
  },
  businessPrice: {
    type: DataTypes.DECIMAL(10, 2),
    field: 'business_price'
  }
}, {
  tableName: 'flights',
  timestamps: true,
  underscored: true
});

module.exports = Flight;