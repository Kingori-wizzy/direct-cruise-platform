const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const { Lead } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

let transporter = null;

try {
  if (process.env.SMTP_USER && process.env.SMTP_PASS) {
    const port = Number(process.env.SMTP_PORT || 587);
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port,
      secure: port === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
    console.log('Email transporter configured successfully');
  } else {
    console.warn('SMTP credentials not configured. Emails will be logged to console.');
  }
} catch (error) {
  console.warn('Failed to configure email transporter:', error.message);
}

router.post('/', async (req, res) => {
  const { fullName, email, phone, packageName, packagePrice, travelDate, passengers, specialRequests } = req.body;

  if (!fullName || !email || !phone || !travelDate) {
    return res.status(400).json({
      success: false,
      message: 'Please provide name, email, phone, and travel date',
    });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ success: false, message: 'A valid email is required' });
  }

  if (String(fullName).length > 120 || String(specialRequests || '').length > 4000) {
    return res.status(400).json({ success: false, message: 'One or more fields exceed the allowed length' });
  }

  try {
    const lead = await Lead.create({
      fullName: String(fullName).trim().slice(0, 120),
      email: String(email).trim().toLowerCase().slice(0, 180),
      phone: String(phone).trim().slice(0, 40),
      packageName: String(packageName || 'Not specified').slice(0, 200),
      packagePrice: String(packagePrice || 'Contact for pricing').slice(0, 80),
      travelDate,
      passengers: Math.min(Math.max(Number(passengers) || 2, 1), 20),
      specialRequests: String(specialRequests || '').slice(0, 4000),
      status: 'pending',
    });

    console.log(`Lead created id=${lead.id} package=${lead.packageName}`);

    sendClientEmail(lead).catch((err) => console.error('Client email error:', err.message));
    sendIntermediaryEmail(lead).catch((err) => console.error('Intermediary email error:', err.message));

    res.status(201).json({
      success: true,
      message: 'Lead submitted successfully',
      leadId: lead.id,
    });
  } catch (error) {
    console.error('Lead submission error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to submit lead. Please try again later.',
    });
  }
});

router.get('/', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const leads = await Lead.findAll({ order: [['createdAt', 'DESC']] });
    res.json({ success: true, data: leads });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.get('/:id', authenticate, authorize('admin', 'staff'), async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }
    res.json({ success: true, data: lead });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.put('/:id/status', authenticate, authorize('admin', 'staff'), async (req, res) => {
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
    console.error(error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

router.post('/:id/note', authenticate, authorize('admin', 'staff'), async (req, res) => {
  const { note, type } = req.body;

  try {
    const lead = await Lead.findByPk(req.params.id);
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    if (type === 'intermediary') {
      await lead.update({
        intermediaryNotes: lead.intermediaryNotes
          ? `${lead.intermediaryNotes}\n${new Date().toISOString()}: ${note}`
          : `${new Date().toISOString()}: ${note}`,
      });
    } else {
      await lead.update({
        adminNotes: lead.adminNotes
          ? `${lead.adminNotes}\n${new Date().toISOString()}: ${note}`
          : `${new Date().toISOString()}: ${note}`,
      });
    }

    res.json({ success: true, data: lead });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

async function sendClientEmail(lead) {
  if (!transporter) {
    console.log('Client confirmation email (demo): lead', lead.id);
    return;
  }

  await transporter.sendMail({
    from: `"Neptune Quest" <${process.env.SMTP_USER}>`,
    to: lead.email,
    subject: 'Your Travel Request is Being Processed - Neptune Quest',
    html: `
      <h2>Thank you for your Neptune Quest request!</h2>
      <p>Dear ${escapeHtml(lead.fullName)},</p>
      <p>We have received your request and will connect you with our travel advisors who will assist you with booking.</p>
      <p>Our team will contact you within <strong>24–48 hours</strong> with a personalised quote and availability.</p>
      <p>Here is a summary of your request:</p>
      <ul>
        <li><strong>Package:</strong> ${escapeHtml(lead.packageName)}</li>
        <li><strong>Travel Date:</strong> ${escapeHtml(lead.travelDate)}</li>
        <li><strong>Passengers:</strong> ${escapeHtml(lead.passengers)}</li>
        <li><strong>Phone:</strong> ${escapeHtml(lead.phone)}</li>
      </ul>
      <p>If you have any questions, please reply to this email.</p>
      <br>
      <p>Best regards,</p>
      <p><strong>Neptune Quest</strong></p>
      <p>Sail Beyond Horizons</p>
      <p>neptune.quest.marketing.sales@gmail.com</p>
      <p>+254 736 850 671</p>
      <p>neptunequest.com</p>
    `,
  });

  console.log('Client confirmation email sent for lead', lead.id);
}

async function sendIntermediaryEmail(lead) {
  if (!transporter) {
    console.log('Intermediary notification (demo): lead', lead.id);
    return;
  }

  await transporter.sendMail({
    from: `"Neptune Quest Lead System" <${process.env.SMTP_USER}>`,
    to: process.env.INTERMEDIARY_EMAIL || 'neptune.quest.marketing.sales@gmail.com',
    subject: `NEW LEAD: ${lead.fullName} - ${lead.packageName}`,
    html: `
      <h2>New Lead Received</h2>
      <p><strong>Lead ID:</strong> ${escapeHtml(lead.id)}</p>
      <p><strong>Full Name:</strong> ${escapeHtml(lead.fullName)}</p>
      <p><strong>Email:</strong> ${escapeHtml(lead.email)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(lead.phone)}</p>
      <p><strong>Package:</strong> ${escapeHtml(lead.packageName)}</p>
      <p><strong>Price:</strong> ${escapeHtml(lead.packagePrice)}</p>
      <p><strong>Travel Date:</strong> ${escapeHtml(lead.travelDate)}</p>
      <p><strong>Passengers:</strong> ${escapeHtml(lead.passengers)}</p>
      <p><strong>Special Requests:</strong> ${escapeHtml(lead.specialRequests || 'None')}</p>
      <p><strong>Received:</strong> ${escapeHtml(lead.createdAt)}</p>
      <br>
      <p>Please contact the client within 24 hours to confirm availability.</p>
    `,
  });

  console.log('Intermediary notification sent for lead', lead.id);
}

module.exports = router;
