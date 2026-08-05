const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Routes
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

app.use('/api/cruises', cruiseRoutes);
app.use('/api/leads', leadsRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/newsletter', newsletterRoutes);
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

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

module.exports = app;