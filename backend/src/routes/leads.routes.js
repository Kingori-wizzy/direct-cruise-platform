const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const { Lead } = require('../models');

// Email transporter
let transporter = null;

try {
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    });
    console.log('Email transporter configured successfully');
  } else {
    console.warn('SMTP credentials not configured. Emails will be logged to console.');
  }
} catch (error) {
  console.warn('Failed to configure email transporter:', error.message);
}

// Submit lead
router.post('/', async (req, res) => {
  const { fullName, email, phone, packageName, packagePrice, travelDate, passengers, specialRequests } = req.body;

  if (!fullName || !email || !phone || !travelDate) {
    return res.status(400).json({
      success: false,
      message: 'Please provide name, email, phone, and travel date'
    });
  }

  try {
    const lead = await Lead.create({
      fullName,
      email,
      phone,
      packageName: packageName || 'Not specified',
      packagePrice: packagePrice || 'Contact for pricing',
      travelDate,
      passengers: passengers || 2,
      specialRequests: specialRequests || '',
      status: 'pending'
    });

    console.log('========================================');
    console.log('NEW LEAD RECEIVED');
    console.log('========================================');
    console.log('Lead ID:', lead.id);
    console.log('Name:', lead.fullName);
    console.log('Email:', lead.email);
    console.log('Phone:', lead.phone);
    console.log('Package:', lead.packageName);
    console.log('Travel Date:', lead.travelDate);
    console.log('Passengers:', lead.passengers);
    console.log('========================================');

    // Send email to client (non-blocking)
    sendClientEmail(lead).catch(err => console.error('Client email error:', err.message));

    // Send email to intermediary (non-blocking)
    sendIntermediaryEmail(lead).catch(err => console.error('Intermediary email error:', err.message));

    res.status(201).json({
      success: true,
      message: 'Lead submitted successfully',
      leadId: lead.id
    });

  } catch (error) {
    console.error('Lead submission error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit lead. Please try again later.'
    });
  }
});

// Get all leads
router.get('/', async (req, res) => {
  try {
    const leads = await Lead.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json({ success: true, data: leads });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get lead by ID
router.get('/:id', async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }
    res.json({ success: true, data: lead });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Update lead status
router.put('/:id/status', async (req, res) => {
  const { status, intermediaryNotes } = req.body;

  try {
    const lead = await Lead.findByPk(req.params.id);
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    const updateData = { status };

    if (status === 'contacted') updateData.contactedAt = new Date();
    if (status === 'quoted') updateData.quotedAt = new Date();
    if (status === 'accepted') updateData.acceptedAt = new Date();
    if (status === 'booked') updateData.bookedAt = new Date();
    if (status === 'cancelled') updateData.cancelledAt = new Date();
    if (intermediaryNotes) updateData.intermediaryNotes = intermediaryNotes;

    await lead.update(updateData);

    res.json({ success: true, data: lead });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Add note to lead
router.post('/:id/note', async (req, res) => {
  const { note, type } = req.body;

  try {
    const lead = await Lead.findByPk(req.params.id);
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    if (type === 'intermediary') {
      await lead.update({
        intermediaryNotes: lead.intermediaryNotes
          ? lead.intermediaryNotes + '\n' + new Date().toISOString() + ': ' + note
          : new Date().toISOString() + ': ' + note
      });
    } else {
      await lead.update({
        adminNotes: lead.adminNotes
          ? lead.adminNotes + '\n' + new Date().toISOString() + ': ' + note
          : new Date().toISOString() + ': ' + note
      });
    }

    res.json({ success: true, data: lead });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Email functions
async function sendClientEmail(lead) {
  if (!transporter) {
    console.log('Client confirmation email (demo):', lead.email);
    return;
  }

  await transporter.sendMail({
    from: `"Neptune Quest" <${process.env.SMTP_USER}>`,
    to: lead.email,
    subject: 'Your Travel Request is Being Processed - Neptune Quest',
    html: `
      <h2>Thank you for your Neptune Quest request!</h2>
      <p>Dear ${lead.fullName},</p>
      <p>We have received your request and will connect you with our travel advisors who will assist you with booking.</p>
      <p>Our team will contact you within <strong>24–48 hours</strong> with a personalised quote and availability.</p>
      <p>Here is a summary of your request:</p>
      <ul>
        <li><strong>Package:</strong> ${lead.packageName}</li>
        <li><strong>Travel Date:</strong> ${lead.travelDate}</li>
        <li><strong>Passengers:</strong> ${lead.passengers}</li>
        <li><strong>Phone:</strong> ${lead.phone}</li>
      </ul>
      <p>If you have any questions, please reply to this email.</p>
      <br>
      <p>Best regards,</p>
      <p><strong>Neptune Quest</strong></p>
      <p>Sail Beyond Horizons</p>
      <p>neptune.quest.marketing.sales@gmail.com</p>
      <p>+254 736 850 671</p>
      <p>www.neptunequest.co.ke</p>
    `
  });

  console.log('Client confirmation email sent to:', lead.email);
}

async function sendIntermediaryEmail(lead) {
  if (!transporter) {
    console.log('Intermediary notification (demo):', lead.fullName);
    return;
  }

  await transporter.sendMail({
    from: `"Neptune Quest Lead System" <${process.env.SMTP_USER}>`,
    to: process.env.INTERMEDIARY_EMAIL || 'neptune.quest.marketing.sales@gmail.com',
    subject: `NEW LEAD: ${lead.fullName} - ${lead.packageName}`,
    html: `
      <h2>New Lead Received</h2>
      <p><strong>Lead ID:</strong> ${lead.id}</p>
      <p><strong>Full Name:</strong> ${lead.fullName}</p>
      <p><strong>Email:</strong> ${lead.email}</p>
      <p><strong>Phone:</strong> ${lead.phone}</p>
      <p><strong>Package:</strong> ${lead.packageName}</p>
      <p><strong>Price:</strong> ${lead.packagePrice}</p>
      <p><strong>Travel Date:</strong> ${lead.travelDate}</p>
      <p><strong>Passengers:</strong> ${lead.passengers}</p>
      <p><strong>Special Requests:</strong> ${lead.specialRequests || 'None'}</p>
      <p><strong>Received:</strong> ${lead.createdAt}</p>
      <br>
      <p>Please contact the client within 24 hours to confirm availability.</p>
      <hr>
      <p><strong>Client Contact:</strong></p>
      <p>Email: ${lead.email}</p>
      <p>Phone: ${lead.phone}</p>
    `
  });

  console.log('Intermediary notification sent to:', process.env.INTERMEDIARY_EMAIL);
}

module.exports = router;