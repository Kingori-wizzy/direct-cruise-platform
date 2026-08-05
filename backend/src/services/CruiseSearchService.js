// src/services/CruiseSearchService.js

const {
  RoutingOrchestrator,
  CircuitBreaker,
  RetryPolicy,
  createAllProviders
} = require('../index');

class CruiseSearchService {
  constructor(redis, db) {
    // Initialize providers with API keys from environment
    const providers = createAllProviders(
      process.env.CRUISEWATCH_API_KEY || '',
      process.env.ODYSSEUS_API_KEY || '',
      {
        cruisewatchBaseUrl: process.env.CRUISEWATCH_BASE_URL,
        odysseusBaseUrl: process.env.ODYSSEUS_BASE_URL
      }
    );

    this.orchestrator = new RoutingOrchestrator(providers);
    this.db = db;
    this.redis = redis;
    this.lockService = null;
    
    // Only initialize CabinLockService if Redis is available
    if (redis && redis.status === 'ready') {
      try {
        const { CabinLockService } = require('../reservation/CabinLockService');
        this.lockService = new CabinLockService(redis, db, providers);
        console.log('CabinLockService initialized with Redis');
      } catch (error) {
        console.warn('CabinLockService not initialized:', error.message);
      }
    } else {
      console.warn('Redis not available. Cabin locking features will be disabled.');
    }
    
    this.circuitBreaker = new CircuitBreaker({
      failureThreshold: 3,
      timeoutMs: 60000
    });
    this.retryPolicy = new RetryPolicy({
      maxRetries: 2,
      initialDelayMs: 1000
    });
  }

  /**
   * Search cruises across all providers
   */
  async search(criteria) {
    return this.circuitBreaker.execute(() =>
      this.retryPolicy.execute(() =>
        this.orchestrator.searchAll(criteria)
      )
    );
  }

  /**
   * Lock a cabin
   */
  async lockCabin(request, userId) {
    if (!this.lockService) {
      throw new Error('Cabin locking service is unavailable (Redis not connected)');
    }
    return this.lockService.lockCabin(request, userId);
  }

  /**
   * Release a cabin
   */
  async releaseCabin(lockReference, providerReference, userId) {
    if (!this.lockService) {
      throw new Error('Cabin locking service is unavailable (Redis not connected)');
    }
    return this.lockService.releaseCabin(lockReference, providerReference, userId);
  }

  /**
   * Verify lock
   */
  async verifyLock(lockReference) {
    if (!this.lockService) {
      throw new Error('Cabin locking service is unavailable (Redis not connected)');
    }
    return this.lockService.verifyLock(lockReference);
  }

  /**
   * Extend lock
   */
  async extendLock(lockReference, userId) {
    if (!this.lockService) {
      throw new Error('Cabin locking service is unavailable (Redis not connected)');
    }
    return this.lockService.extendLock(lockReference, userId);
  }

  /**
   * Get provider health status
   */
  async healthCheck() {
    const results = {};
    for (const provider of this.orchestrator.providers) {
      try {
        const healthy = await provider.healthCheck();
        results[provider.providerName] = healthy;
      } catch (error) {
        results[provider.providerName] = false;
      }
    }
    return results;
  }

  /**
   * Get available providers
   */
  getAvailableProviders() {
    return this.orchestrator.providers.map(p => p.providerName);
  }
}

module.exports = { CruiseSearchService };