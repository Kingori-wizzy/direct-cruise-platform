const sequelize = require('../config/database');

// Import models
const User = require('./User');
const CruisePackage = require('./CruisePackage');
const CruiseTier = require('./CruiseTier');
const Flight = require('./Flight');
const TransportType = require('./TransportType');
const Bundle = require('./Bundle');
const BundleItem = require('./BundleItem');
const QRCode = require('./QRCode');
const EscrowHold = require('./EscrowHold');
const InstallmentPlan = require('./InstallmentPlan');
const InstallmentPayment = require('./InstallmentPayment');
const Lead = require('./Lead');

// Define associations
CruisePackage.hasMany(CruiseTier, { foreignKey: 'cruisePackageId' });
CruiseTier.belongsTo(CruisePackage, { foreignKey: 'cruisePackageId' });

User.hasMany(Bundle, { foreignKey: 'userId' });
Bundle.belongsTo(User, { foreignKey: 'userId' });

Bundle.hasMany(BundleItem, { foreignKey: 'bundleId' });
BundleItem.belongsTo(Bundle, { foreignKey: 'bundleId' });

Bundle.hasOne(QRCode, { foreignKey: 'bookingId' });
QRCode.belongsTo(Bundle, { foreignKey: 'bookingId' });

Bundle.hasOne(EscrowHold, { foreignKey: 'bundleId' });
EscrowHold.belongsTo(Bundle, { foreignKey: 'bundleId' });

Bundle.hasOne(InstallmentPlan, { foreignKey: 'bundleId' });
InstallmentPlan.belongsTo(Bundle, { foreignKey: 'bundleId' });

InstallmentPlan.hasMany(InstallmentPayment, {
  foreignKey: 'installmentPlanId',
  as: 'InstallmentPayments',
});
InstallmentPayment.belongsTo(InstallmentPlan, {
  foreignKey: 'installmentPlanId',
  as: 'InstallmentPlan',
});

module.exports = {
  sequelize,
  User,
  CruisePackage,
  CruiseTier,
  Flight,
  TransportType,
  Bundle,
  BundleItem,
  QRCode,
  EscrowHold,
  InstallmentPlan,
  InstallmentPayment,
  Lead
};