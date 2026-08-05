// src/routes/qr.routes.js

const express = require('express');
const QRCode = require('qrcode');
const crypto = require('crypto');
const { QRCode: QRCodeModel, Bundle, BundleItem } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

function requireQrSecret() {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is required to sign QR codes');
  }
  return process.env.JWT_SECRET;
}

function generateQRData(bookingId, passengerName, pickupLocation, dropoffLocation, expiryTime) {
  const payload = {
    bookingId,
    passengerName,
    pickupLocation,
    dropoffLocation,
    expiry: expiryTime.toISOString(),
  };

  const payloadString = JSON.stringify(payload);
  const secret = requireQrSecret();
  const signature = crypto.createHmac('sha256', secret).update(payloadString).digest('hex');

  return Buffer.from(`${payloadString}.${signature}`).toString('base64');
}

function verifySignedQr(qrData) {
  const decoded = Buffer.from(qrData, 'base64').toString('utf-8');
  const separator = decoded.lastIndexOf('.');
  if (separator <= 0) {
    return { ok: false, message: 'Invalid QR code format' };
  }

  const payloadString = decoded.slice(0, separator);
  const signature = decoded.slice(separator + 1);
  const secret = requireQrSecret();
  const expectedSignature = crypto.createHmac('sha256', secret).update(payloadString).digest('hex');

  const sigBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expectedSignature);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return { ok: false, message: 'Invalid QR code signature' };
  }

  const payload = JSON.parse(payloadString);
  if (new Date(payload.expiry) < new Date()) {
    return { ok: false, message: 'QR code has expired' };
  }

  return { ok: true, payload };
}

router.get('/generate/:bookingId', authenticate, async (req, res) => {
  const { bookingId } = req.params;

  try {
    const bundle = await Bundle.findOne({
      where: { id: bookingId, userId: req.user.id },
    });

    if (!bundle) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    const transportItems = await BundleItem.findAll({
      where: { bundleId: bookingId, itemType: 'transport' },
    });

    if (transportItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No transport items found. Please add transport to your booking first.',
      });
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
      bookingId,
      codeHash: crypto.createHash('sha256').update(qrData).digest('hex'),
      expiresAt: expiryTime,
    });

    res.json({
      success: true,
      data: {
        qrCode: qrCodeImage,
        qrData,
        expiresAt: expiryTime,
        qrId: qrRecord.id,
      },
    });
  } catch (error) {
    console.error('QR generation error:', error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/verify', authenticate, authorize('admin', 'staff', 'vendor'), async (req, res) => {
  const { qrData } = req.body;

  try {
    const verified = verifySignedQr(qrData);
    if (!verified.ok) {
      return res.status(400).json({ success: false, message: verified.message });
    }

    const qrRecord = await QRCodeModel.findOne({
      where: { codeHash: crypto.createHash('sha256').update(qrData).digest('hex') },
    });

    if (!qrRecord) {
      return res.status(404).json({ success: false, message: 'QR code not found' });
    }

    if (qrRecord.scannedAt) {
      return res.status(400).json({ success: false, message: 'QR code already used' });
    }

    res.json({
      success: true,
      data: {
        bookingId: verified.payload.bookingId,
        passengerName: verified.payload.passengerName,
        pickupLocation: verified.payload.pickupLocation,
        dropoffLocation: verified.payload.dropoffLocation,
      },
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/scan', authenticate, authorize('admin', 'staff', 'vendor'), async (req, res) => {
  const { qrData, geolocation } = req.body;

  try {
    const verified = verifySignedQr(qrData);
    if (!verified.ok) {
      return res.status(400).json({ success: false, message: verified.message });
    }

    const qrRecord = await QRCodeModel.findOne({
      where: { codeHash: crypto.createHash('sha256').update(qrData).digest('hex') },
    });

    if (!qrRecord) {
      return res.status(404).json({ success: false, message: 'QR code not found' });
    }

    if (qrRecord.scannedAt) {
      return res.status(400).json({ success: false, message: 'QR code already scanned' });
    }

    await qrRecord.update({
      scannedAt: new Date(),
      scannedByVendorId: req.user.id,
      scanGeolocation: geolocation,
    });

    res.json({
      success: true,
      message: 'QR code scanned successfully. Escrow release must be confirmed by staff.',
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
