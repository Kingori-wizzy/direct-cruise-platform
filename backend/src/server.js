const app = require('./app');
const sequelize = require('./config/database');

const PORT = process.env.PORT || 5000;
const isProd = process.env.NODE_ENV === 'production';

const startServer = async () => {
  try {
    if (isProd && !process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is required in production');
    }
    if (isProd && !process.env.DATABASE_URL) {
      throw new Error('DATABASE_URL is required in production');
    }

    await sequelize.authenticate();
    console.log('Database connection established successfully');

    // Never alter production schemas at runtime — use migrations for schema changes.
    if (isProd) {
      await sequelize.sync();
      console.log('Database models verified (sync without alter)');
    } else {
      await sequelize.sync({ alter: true });
      console.log('Database models synchronized (development alter)');
    }

    const server = app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log(`Health check: /health`);
    });

    const shutdown = async (signal) => {
      console.log(`${signal} received — shutting down gracefully`);
      server.close(async () => {
        try {
          await sequelize.close();
        } catch (err) {
          console.error('Error closing database:', err.message);
        }
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT', () => shutdown('SIGINT'));
  } catch (error) {
    console.error('Unable to start server:', error.message);
    process.exit(1);
  }
};

startServer();
