// src/models/User.js

const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  passwordHash: {
    type: DataTypes.STRING(255),
    allowNull: false,
    field: 'password_hash'
  },
  fullName: {
    type: DataTypes.STRING(255),
    field: 'full_name'
  },
  role: {
    type: DataTypes.ENUM('passenger', 'admin', 'vendor'),
    defaultValue: 'passenger'
  },
  isVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    field: 'is_verified'
  }
}, {
  tableName: 'users',
  timestamps: true,
  underscored: true
});

module.exports = User;