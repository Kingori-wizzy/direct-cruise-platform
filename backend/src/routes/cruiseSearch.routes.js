// src/routes/cruiseSearch.routes.js

const express = require('express');
const { CruiseSearchService } = require('../services/CruiseSearchService');
const { authenticate } = require('../middleware/auth');
const { Pool } = require('pg');

const router = express.Router();

// Initialize PostgreSQL — requires DATABASE_URL (no localhost fallback)
if (!process.env.DATABASE_URL) {
  console.warn('cruiseSearch.routes: DATABASE_URL is not set');
}
const db = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Initialize Redis with proper error handling
let redis = null;
try {
  const Redis = require('ioredis');
  if (!process.env.REDIS_URL) {
    console.warn('Redis URL not set. Cabin locking disabled.');
  } else {
  redis = new Redis(process.env.REDIS_URL, {
    lazyConnect: true,
    retryStrategy: (times) => {
      if (times > 3) {
        console.warn('Redis connection failed after 3 retries. Cabin locking disabled.');
        return null; // Stop retrying
      }
      return Math.min(times * 100, 3000);
    }
  });
  
  // Handle Redis errors gracefully - DO NOT CRASH THE APP
  redis.on('error', (err) => {
    console.warn('Redis connection error:', err.message);
    console.warn('Cabin locking features will be disabled.');
  });
  
  redis.on('connect', () => {
    console.log('Redis connected successfully');
  });
  
  // Attempt to connect
  redis.connect().catch((err) => {
    console.warn('Redis connection failed:', err.message);
    console.warn('Cabin locking features will be disabled.');
  });
  }
} catch (error) {
  console.warn('Redis initialization failed:', error.message);
  console.warn('Cabin locking features will be disabled.');
}

let searchService = null;

function getSearchService() {
  if (!searchService) {
    searchService = new CruiseSearchService(redis, db);
  }
  return searchService;
}

/**
 * Search cruises across all providers
 * GET /api/cruises/search
 */
router.get('/search', authenticate, async (req, res) => {
  try {
    const {
      departurePort,
      arrivalPort,
      departureDateFrom,
      departureDateTo,
      durationDays,
      cabinClass,
      passengerCount = 2,
      minPrice,
      maxPrice,
      limit = 50,
      offset = 0
    } = req.query;

    const criteria = {
      departurePort: departurePort,
      arrivalPort: arrivalPort,
      departureDateFrom: departureDateFrom ? new Date(departureDateFrom) : undefined,
      departureDateTo: departureDateTo ? new Date(departureDateTo) : undefined,
      durationDays: durationDays ? parseInt(durationDays) : undefined,
      cabinClass: cabinClass,
      passengerCount: parseInt(passengerCount),
      minPrice: minPrice ? parseFloat(minPrice) : undefined,
      maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
      limit: parseInt(limit),
      offset: parseInt(offset)
    };

    const service = getSearchService();
    const results = await service.search(criteria);

    res.json({
      success: true,
      data: results.data,
      metadata: results.metadata
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({
      success: false,
      message: 'Search failed',
      error: error.message || String(error)
    });
  }
});

/**
 * Get cabin availability for a specific cruise
 * GET /api/cruises/:id/availability
 */
router.get('/:id/availability', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const { cabinClass } = req.query;

    res.json({
      success: true,
      data: {
        cruiseId: id,
        providerReference: id,
        cabinClass: cabinClass || 'all',
        available: true,
        message: 'Availability check coming soon'
      }
    });
  } catch (error) {
    console.error('Availability error:', error);
    res.status(500).json({
      success: false,
      message: 'Availability check failed',
      error: error.message || String(error)
    });
  }
});

/**
 * Lock a cabin for booking
 * POST /api/cruises/lock
 */
router.post('/lock', authenticate, async (req, res) => {
  try {
    const {
      itineraryId,
      cabinClass,
      passengerCount,
      providerReference,
      holdDurationMinutes
    } = req.body;

    if (!itineraryId || !cabinClass || !passengerCount || !providerReference) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: itineraryId, cabinClass, passengerCount, providerReference'
      });
    }

    const userId = req.user?.id || 'unknown';
    const service = getSearchService();

    const lock = await service.lockCabin(
      {
        itineraryId,
        cabinClass,
        passengerCount,
        providerReference,
        holdDurationMinutes: holdDurationMinutes || 10
      },
      userId
    );

    res.json({
      success: true,
      data: lock
    });
  } catch (error) {
    console.error('Lock error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to lock cabin',
      error: error.message || String(error)
    });
  }
});

/**
 * Release a locked cabin
 * POST /api/cruises/release
 */
router.post('/release', authenticate, async (req, res) => {
  try {
    const { lockReference, providerReference } = req.body;

    if (!lockReference || !providerReference) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: lockReference, providerReference'
      });
    }

    const userId = req.user?.id || 'unknown';
    const service = getSearchService();

    const released = await service.releaseCabin(
      lockReference,
      providerReference,
      userId
    );

    res.json({
      success: true,
      data: { released }
    });
  } catch (error) {
    console.error('Release error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to release cabin',
      error: error.message || String(error)
    });
  }
});

/**
 * Verify a lock
 * GET /api/cruises/lock/:lockReference/verify
 */
router.get('/lock/:lockReference/verify', authenticate, async (req, res) => {
  try {
    const { lockReference } = req.params;
    const lockRef = Array.isArray(lockReference) ? lockReference[0] : lockReference;

    if (!lockRef) {
      return res.status(400).json({
        success: false,
        message: 'Invalid lock reference'
      });
    }

    const service = getSearchService();
    const lock = await service.verifyLock(lockRef);

    if (!lock) {
      return res.status(404).json({
        success: false,
        message: 'Lock not found or expired'
      });
    }

    res.json({
      success: true,
      data: lock
    });
  } catch (error) {
    console.error('Verify error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to verify lock',
      error: error.message || String(error)
    });
  }
});

/**
 * Extend a lock
 * POST /api/cruises/lock/:lockReference/extend
 */
router.post('/lock/:lockReference/extend', authenticate, async (req, res) => {
  try {
    const { lockReference } = req.params;
    const lockRef = Array.isArray(lockReference) ? lockReference[0] : lockReference;

    if (!lockRef) {
      return res.status(400).json({
        success: false,
        message: 'Invalid lock reference'
      });
    }

    const userId = req.user?.id || 'unknown';
    const service = getSearchService();

    const extended = await service.extendLock(lockRef, userId);

    res.json({
      success: true,
      data: { extended }
    });
  } catch (error) {
    console.error('Extend error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to extend lock',
      error: error.message || String(error)
    });
  }
});

module.exports = router;
