// src/index.js

// Adapters
const { ICruiseProvider } = require('./adapters/interfaces/ICruiseProvider');
const { CruisewatchAdapter } = require('./adapters/providers/CruisewatchAdapter');
const { OdysseusAdapter } = require('./adapters/providers/OdysseusAdapter');
const {
  createCruisewatchAdapter,
  createOdysseusAdapter,
  createAllProviders
} = require('./adapters/index');

// Engine
const { RoutingOrchestrator } = require('./engine/RoutingOrchestrator');
const { Deduplicator } = require('./engine/Deduplicator');

// Reservation
const { CabinLockService } = require('./reservation/CabinLockService');

// Resiliency
const { CircuitBreaker, CircuitState } = require('./resiliency/CircuitBreaker');
const { RetryPolicy } = require('./resiliency/RetryPolicy');
const { RateLimiter } = require('./resiliency/RateLimiter');

module.exports = {
  // Adapters
  ICruiseProvider,
  CruisewatchAdapter,
  OdysseusAdapter,
  createCruisewatchAdapter,
  createOdysseusAdapter,
  createAllProviders,
  // Engine
  RoutingOrchestrator,
  Deduplicator,
  // Reservation
  CabinLockService,
  // Resiliency
  CircuitBreaker,
  CircuitState,
  RetryPolicy,
  RateLimiter
};