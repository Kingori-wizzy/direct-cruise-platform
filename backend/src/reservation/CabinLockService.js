// src/reservation/CabinLockService.js

const Redis = require('ioredis');
const { Pool } = require('pg');

class CabinLockService {
  constructor(redis, db, providers) {
    this.redis = redis;
    this.db = db;
    this.providers = new Map(
      providers.map((p) => [p.providerName, p])
    );
    this.lockPrefix = 'cabin:lock:';
    this.defaultHoldSeconds = 600; // 10 minutes
  }

  /**
   * Lock a cabin across a specific provider
   */
  async lockCabin(request, userId) {
    const provider = this.getProvider(request.providerReference);

    // 1. Call the provider's lock API
    const lockResponse = await provider.lockCabin(request);

    if (!lockResponse.success) {
      throw new Error(`Failed to lock cabin: ${request.providerReference}`);
    }

    // 2. Store lock state in Redis with TTL
    const lockState = {
      lockReference: lockResponse.lockReference,
      providerReference: request.providerReference,
      providerName: provider.providerName,
      expiresAt: lockResponse.expiresAt,
      holdDurationSeconds: lockResponse.holdDurationSeconds || this.defaultHoldSeconds,
      cabinClass: request.cabinClass,
      passengerCount: request.passengerCount,
      userId: userId,
      createdAt: new Date()
    };

    await this.storeLockState(lockState);

    // 3. Persist to PostgreSQL for audit
    await this.persistLockToDatabase(lockState);

    return lockResponse;
  }

  /**
   * Release a locked cabin
   */
  async releaseCabin(lockReference, providerReference, userId) {
    const lockState = await this.getLockState(lockReference);

    if (!lockState) {
      throw new Error(`Lock not found: ${lockReference}`);
    }

    if (lockState.userId !== userId) {
      throw new Error('Unauthorized: Lock belongs to another user');
    }

    // 1. Call provider to release
    const provider = this.getProvider(lockState.providerReference);
    const released = await provider.releaseCabin(
      lockReference,
      providerReference
    );

    if (!released) {
      throw new Error(`Failed to release cabin: ${lockReference}`);
    }

    // 2. Remove from Redis
    await this.redis.del(this.getRedisKey(lockReference));

    // 3. Update database
    await this.updateLockStatusInDatabase(lockReference, 'released');

    return true;
  }

  /**
   * Verify a lock is still valid
   */
  async verifyLock(lockReference) {
    const lockState = await this.getLockState(lockReference);

    if (!lockState) {
      return null;
    }

    // Check if expired
    if (new Date() > new Date(lockState.expiresAt)) {
      await this.redis.del(this.getRedisKey(lockReference));
      await this.updateLockStatusInDatabase(lockReference, 'expired');
      return null;
    }

    return lockState;
  }

  /**
   * Extend a lock by refreshing it
   */
  async extendLock(lockReference, userId) {
    const lockState = await this.getLockState(lockReference);

    if (!lockState) {
      throw new Error(`Lock not found: ${lockReference}`);
    }

    if (lockState.userId !== userId) {
      throw new Error('Unauthorized: Lock belongs to another user');
    }

    // Extend expiry by hold duration
    const newExpiry = new Date();
    newExpiry.setSeconds(
      newExpiry.getSeconds() + lockState.holdDurationSeconds
    );

    lockState.expiresAt = newExpiry;

    await this.storeLockState(lockState);
    await this.updateLockExpiryInDatabase(lockReference, newExpiry);

    return true;
  }

  // ========== PRIVATE METHODS ==========

  getProvider(providerReference) {
    // Determine provider from reference format
    for (const [name, provider] of this.providers) {
      if (providerReference.startsWith(`${name}-`)) {
        return provider;
      }
    }

    throw new Error(`No provider found for reference: ${providerReference}`);
  }

  getRedisKey(lockReference) {
    return `${this.lockPrefix}${lockReference}`;
  }

  async storeLockState(state) {
    const ttlSeconds = state.holdDurationSeconds + 30; // Extra buffer
    const key = this.getRedisKey(state.lockReference);

    await this.redis.setex(
      key,
      ttlSeconds,
      JSON.stringify(state)
    );
  }

  async getLockState(lockReference) {
    const key = this.getRedisKey(lockReference);
    const data = await this.redis.get(key);

    if (!data) {
      return null;
    }

    try {
      const parsed = JSON.parse(data);
      parsed.expiresAt = new Date(parsed.expiresAt);
      parsed.createdAt = new Date(parsed.createdAt);
      return parsed;
    } catch {
      return null;
    }
  }

  async persistLockToDatabase(state) {
    const query = `
      INSERT INTO cabin_locks (
        lock_reference,
        provider_reference,
        provider_name,
        expires_at,
        hold_duration_seconds,
        cabin_class,
        passenger_count,
        user_id,
        status,
        created_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'active', $9)
    `;

    await this.db.query(query, [
      state.lockReference,
      state.providerReference,
      state.providerName,
      state.expiresAt,
      state.holdDurationSeconds,
      state.cabinClass,
      state.passengerCount,
      state.userId,
      state.createdAt
    ]);
  }

  async updateLockStatusInDatabase(lockReference, status) {
    const query = `
      UPDATE cabin_locks
      SET status = $1, released_at = NOW()
      WHERE lock_reference = $2
    `;

    await this.db.query(query, [status, lockReference]);
  }

  async updateLockExpiryInDatabase(lockReference, newExpiry) {
    const query = `
      UPDATE cabin_locks
      SET expires_at = $1, extended_at = NOW()
      WHERE lock_reference = $2
    `;

    await this.db.query(query, [newExpiry, lockReference]);
  }
}

module.exports = { CabinLockService };