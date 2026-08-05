// src/routes/qr.routes.js

const express = require('express');
const QRCode = require('qrcode');
const crypto = require('crypto');
const { QRCode: QRCodeModel, Bundle, BundleItem } = require('../models');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

function generateQRData(bookingId, passengerName, pickupLocation, dropoffLocation, expiryTime) {
  const payload = {
    bookingId: bookingId,
    passengerName: passengerName,
    pickupLocation: pickupLocation,
    dropoffLocation: dropoffLocation,
    expiry: expiryTime.toISOString()
  };
  
  const payloadString = JSON.stringify(payload);
  const secret = process.env.JWT_SECRET || 'qr-secret-key';
  const signature = crypto.createHmac('sha256', secret).update(payloadString).digest('hex');
  
  return Buffer.from(payloadString + '.' + signature).toString('base64');
}

router.get('/generate/:bookingId', authenticate, async (req, res) => {
  const { bookingId } = req.params;

  try {
    const bundle = await Bundle.findOne({
      where: { id: bookingId, userId: req.user.id }
    });

    if (!bundle) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    const transportItems = await BundleItem.findAll({
      where: { bundleId: bookingId, itemType: 'transport' }
    });

    if (transportItems.length === 0) {
      return res.status(400).json({ success: false, message: 'No transport items found. Please add transport to your booking first.' });
    }

    const expiryTime = new Date();
    expiryTime.setHours(expiryTime.getHours() + 2);

    const qrData = generateQRData(
      bookingId,
      req.user.email || 'Passenger',
      'Cruise Port / Airport',
      'Hotel / Final Destination',
      expiryTime
    );

    const qrCodeImage = await QRCode.toDataURL(qrData);

    const qrRecord = await QRCodeModel.create({
      bookingId: bookingId,
      codeHash: crypto.createHash('sha256').update(qrData).digest('hex'),
      expiresAt: expiryTime
    });

    res.json({
      success: true,
      data: {
        qrCode: qrCodeImage,
        qrData: qrData,
        expiresAt: expiryTime,
        qrId: qrRecord.id
      }
    });
  } catch (error) {
    console.error('QR generation error:', error);
    res.status(500).json({ success: false, message: 'Server error: ' + error.message });
  }
});

router.post('/verify', async (req, res) => {
  const { qrData } = req.body;

  try {
    const decoded = Buffer.from(qrData, 'base64').toString('utf-8');
    const [payloadString, signature] = decoded.split('.');

    const secret = process.env.JWT_SECRET || 'qr-secret-key';
    const expectedSignature = crypto.createHmac('sha256', secret).update(payloadString).digest('hex');

    if (signature !== expectedSignature) {
      return res.status(400).json({ success: false, message: 'Invalid QR code signature' });
    }

    const payload = JSON.parse(payloadString);
    const expiryTime = new Date(payload.expiry);

    if (expiryTime < new Date()) {
      return res.status(400).json({ success: false, message: 'QR code has expired' });
    }

    const qrRecord = await QRCodeModel.findOne({
      where: { codeHash: crypto.createHash('sha256').update(qrData).digest('hex') }
    });

    if (qrRecord && qrRecord.scannedAt) {
      return res.status(400).json({ success: false, message: 'QR code already used' });
    }

    res.json({
      success: true,
      data: {
        bookingId: payload.bookingId,
        passengerName: payload.passengerName,
        pickupLocation: payload.pickupLocation,
        dropoffLocation: payload.dropoffLocation
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/scan', async (req, res) => {
  const { qrData, vendorId, geolocation } = req.body;

  try {
    const decoded = Buffer.from(qrData, 'base64').toString('utf-8');
    const [payloadString] = decoded.split('.');
    const payload = JSON.parse(payloadString);

    const qrRecord = await QRCodeModel.findOne({
      where: { codeHash: crypto.createHash('sha256').update(qrData).digest('hex') }
    });

    if (!qrRecord) {
      return res.status(404).json({ success: false, message: 'QR code not found' });
    }

    if (qrRecord.scannedAt) {
      return res.status(400).json({ success: false, message: 'QR code already scanned' });
    }

    await qrRecord.update({
      scannedAt: new Date(),
      scannedByVendorId: vendorId,
      scanGeolocation: geolocation
    });

    res.json({
      success: true,
      message: 'QR code scanned successfully. Escrow release initiated.'
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;