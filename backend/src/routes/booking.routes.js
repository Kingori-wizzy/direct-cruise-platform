const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');

// In-memory booking storage
let bookings = [];

// Create transporter only if credentials are available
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

// Submit booking
router.post('/', async (req, res) => {
  const { fullName, email, phone, packageName, packagePrice, travelDate, passengers, specialRequests } = req.body;

  // Validate required fields
  if (!fullName || !email || !phone || !travelDate) {
    return res.status(400).json({
      success: false,
      message: 'Please provide name, email, phone, and travel date'
    });
  }

  try {
    // Save booking to memory
    const booking = {
      id: Date.now().toString(),
      fullName,
      email,
      phone,
      packageName: packageName || 'Not specified',
      packagePrice: packagePrice || 'Contact for pricing',
      travelDate,
      passengers: passengers || 2,
      specialRequests: specialRequests || '',
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    bookings.push(booking);
    console.log('========================================');
    console.log('NEW BOOKING RECEIVED');
    console.log('========================================');
    console.log('Booking ID:', booking.id);
    console.log('Name:', booking.fullName);
    console.log('Email:', booking.email);
    console.log('Phone:', booking.phone);
    console.log('Package:', booking.packageName);
    console.log('Travel Date:', booking.travelDate);
    console.log('Passengers:', booking.passengers);
    console.log('Special Requests:', booking.specialRequests);
    console.log('========================================');

    // Always return success to the user, even if emails fail
    res.status(201).json({
      success: true,
      message: 'Booking submitted successfully',
      bookingId: booking.id
    });

    // Send confirmation email (non-blocking)
    sendEmails(booking).catch(err => {
      console.error('Email sending failed:', err.message);
    });

  } catch (error) {
    console.error('Booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to submit booking. Please try again later.'
    });
  }
});

// Function to send emails (non-blocking)
async function sendEmails(booking) {
  if (!transporter) {
    console.log('Email service not configured. Booking saved successfully.');
    return;
  }

  try {
    // Send to user
    const userMailOptions = {
      from: `"Direct Cruise" <${process.env.SMTP_USER}>`,
      to: booking.email,
      subject: 'Booking Request Received - Direct Cruise',
      html: `
        <h2>Thank you for your booking request!</h2>
        <p>Dear ${booking.fullName},</p>
        <p>We have received your booking request and will process it within <strong>24-48 hours</strong>.</p>
        <p>Here is a summary of your request:</p>
        <ul>
          <li><strong>Package:</strong> ${booking.packageName}</li>
          <li><strong>Travel Date:</strong> ${booking.travelDate}</li>
          <li><strong>Passengers:</strong> ${booking.passengers}</li>
          <li><strong>Phone:</strong> ${booking.phone}</li>
        </ul>
        <p>If you have any questions, please reply to this email.</p>
        <br>
        <p>Best regards,</p>
        <p><strong>Direct Cruise Team</strong></p>
        <p>neptune.quest.marketing.sales@gmail.com</p>
        <p>+254 736 850 671</p>
      `
    };

    await transporter.sendMail(userMailOptions);
    console.log('Confirmation email sent to:', booking.email);

    // Send to admin
    const adminMailOptions = {
      from: `"Direct Cruise Booking System" <${process.env.SMTP_USER}>`,
      to: process.env.INTERMEDIARY_EMAIL || 'neptune.quest.marketing.sales@gmail.com',
      subject: `New Booking Request - ${booking.fullName}`,
      html: `
        <h2>New Booking Request</h2>
        <p><strong>Booking ID:</strong> ${booking.id}</p>
        <p><strong>Full Name:</strong> ${booking.fullName}</p>
        <p><strong>Email:</strong> ${booking.email}</p>
        <p><strong>Phone:</strong> ${booking.phone}</p>
        <p><strong>Package:</strong> ${booking.packageName}</p>
        <p><strong>Price:</strong> ${booking.packagePrice}</p>
        <p><strong>Travel Date:</strong> ${booking.travelDate}</p>
        <p><strong>Passengers:</strong> ${booking.passengers}</p>
        <p><strong>Special Requests:</strong> ${booking.specialRequests || 'None'}</p>
        <p><strong>Received:</strong> ${booking.createdAt}</p>
        <br>
        <p>Please contact the customer within 24-48 hours to confirm.</p>
      `
    };

    await transporter.sendMail(adminMailOptions);
    console.log('Admin notification sent to: neptune.quest.marketing.sales@gmail.com');

  } catch (error) {
    console.error('Error sending emails:', error.message);
  }
}

// Get all bookings
router.get('/', (req, res) => {
  res.json({ success: true, data: bookings });
});

// Get booking by ID
router.get('/:id', (req, res) => {
  const booking = bookings.find(b => b.id === req.params.id);
  if (!booking) {
    return res.status(404).json({ success: false, message: 'Booking not found' });
  }
  res.json({ success: true, data: booking });
});

module.exports = router;