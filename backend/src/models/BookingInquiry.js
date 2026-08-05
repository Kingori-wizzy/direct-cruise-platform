// src/models/BookingInquiry.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const BookingInquiry = sequelize.define('BookingInquiry', {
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
  nationality: {
    type: DataTypes.STRING(100),
    field: 'nationality'
  },
  countryOfResidence: {
    type: DataTypes.STRING(100),
    field: 'country_of_residence'
  },
  passportNumber: {
    type: DataTypes.STRING(50),
    field: 'passport_number'
  },
  dateOfBirth: {
    type: DataTypes.DATE,
    field: 'date_of_birth'
  },
  numberOfAdults: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
    field: 'number_of_adults'
  },
  numberOfChildren: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'number_of_children'
  },
  numberOfInfants: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    field: 'number_of_infants'
  },
  preferredDepartureDate: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'preferred_departure_date'
  },
  preferredReturnDate: {
    type: DataTypes.DATE,
    field: 'preferred_return_date'
  },
  travelPurpose: {
    type: DataTypes.STRING(50),
    allowNull: false,
    field: 'travel_purpose'
  },
  destinationCountry: {
    type: DataTypes.STRING(100),
    allowNull: false,
    field: 'destination_country'
  },
  serviceType: {
    type: DataTypes.STRING(50),
    allowNull: false,
    field: 'service_type'
  },
  cruiseLinePreference: {
    type: DataTypes.STRING(255),
    field: 'cruise_line_preference'
  },
  cabinClassPreference: {
    type: DataTypes.STRING(50),
    field: 'cabin_class_preference'
  },
  flightPreference: {
    type: DataTypes.TEXT,
    field: 'flight_preference'
  },
  transportNeeds: {
    type: DataTypes.TEXT,
    field: 'transport_needs'
  },
  specialRequests: {
    type: DataTypes.TEXT,
    field: 'special_requests'
  },
  dietaryRequirements: {
    type: DataTypes.TEXT,
    field: 'dietary_requirements'
  },
  medicalConditions: {
    type: DataTypes.TEXT,
    field: 'medical_conditions'
  },
  preferredContactMethod: {
    type: DataTypes.STRING(50),
    allowNull: false,
    field: 'preferred_contact_method'
  },
  status: {
    type: DataTypes.ENUM('pending', 'contacted', 'booked', 'cancelled'),
    defaultValue: 'pending'
  },
  assignedTo: {
    type: DataTypes.UUID,
    field: 'assigned_to'
  },
  contactedAt: {
    type: DataTypes.DATE,
    field: 'contacted_at'
  },
  notes: {
    type: DataTypes.TEXT
  }
}, {
  tableName: 'booking_inquiries',
  timestamps: true,
  underscored: true
});

module.exports = BookingInquiry;