const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');
const sequelize = require('./config/database');
const { createRateLimiter } = require('./middleware/rateLimit');

dotenv.config();

const app = express();

const allowedOrigins = (process.env.CORS_ORIGINS || process.env.FRONTEND_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.set('trust proxy', 1);
app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.length === 0) {
        if (process.env.NODE_ENV === 'production') {
          return callback(new Error('CORS_ORIGINS is not configured'));
        }
        return callback(null, true);
      }
      if (allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error('Not allowed by CORS'));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '100kb' }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

const formLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: Number(process.env.FORM_RATE_LIMIT || 20),
  message: 'Too many form submissions from this network. Please try again in a few minutes.',
});

app.get('/health', async (req, res) => {
  try {
    await sequelize.authenticate();
    res.status(200).json({
      status: 'OK',
      service: 'neptune-quest-api',
      timestamp: new Date().toISOString(),
      database: 'up',
    });
  } catch {
    res.status(503).json({
      status: 'DEGRADED',
      service: 'neptune-quest-api',
      timestamp: new Date().toISOString(),
      database: 'down',
    });
  }
});

app.get('/ready', async (req, res) => {
  try {
    await sequelize.authenticate();
    if (process.env.NODE_ENV === 'production' && !process.env.JWT_SECRET) {
      return res.status(503).json({ ready: false, reason: 'JWT_SECRET missing' });
    }
    return res.status(200).json({ ready: true });
  } catch {
    return res.status(503).json({ ready: false, reason: 'database unavailable' });
  }
});

const leadsRoutes = require('./routes/leads.routes');
const cruiseRoutes = require('./routes/cruises.routes');
const contactRoutes = require('./routes/contact.routes');
const newsletterRoutes = require('./routes/newsletter.routes');
const flightRoutes = require('./routes/flight.routes');
const businessRoutes = require('./routes/business.routes');
const studentRoutes = require('./routes/student.routes');
const transportRoutes = require('./routes/transport.routes');
const discoveryRoutes = require('./routes/discovery.routes');
const installmentPreviewRoutes = require('./routes/installmentPreview.routes');
const installmentRoutes = require('./routes/installment.routes');
const escrowRoutes = require('./routes/escrow.routes');
const qrRoutes = require('./routes/qr.routes');
const bundleRoutes = require('./routes/bundle.routes');
const tourismRoutes = require('./routes/tourism.routes');

app.use('/api/cruises', cruiseRoutes);
app.use('/api/leads', formLimiter, leadsRoutes);
app.use('/api/contact', formLimiter, contactRoutes);
app.use('/api/newsletter', formLimiter, newsletterRoutes);
app.use('/api/flights', flightRoutes);
app.use('/api/business', businessRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/transport', transportRoutes);
app.use('/api/discovery', discoveryRoutes);
app.use('/api/installments', installmentPreviewRoutes);
app.use('/api/installments', installmentRoutes);
app.use('/api/escrow', escrowRoutes);
app.use('/api/qr', qrRoutes);
app.use('/api/bundles', bundleRoutes);
app.use('/api/tourism', formLimiter, tourismRoutes);

app.use((err, req, res, next) => {
  if (err?.message === 'Not allowed by CORS' || err?.message === 'CORS_ORIGINS is not configured') {
    return res.status(403).json({ success: false, message: 'Origin not allowed' });
  }
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
  });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

module.exports = app;
