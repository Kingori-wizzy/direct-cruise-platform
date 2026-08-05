// src/resiliency/RateLimiter.js

class RateLimiter {
  constructor(config = {}) {
    this.requests = [];
    this.config = {
      maxRequests: config.maxRequests || 50,
      windowMs: config.windowMs || 1000
    };
  }

  /**
   * Acquire a request slot
   */
  async acquire() {
    this.cleanup();

    if (this.requests.length >= this.config.maxRequests) {
      return false;
    }

    this.requests.push(Date.now());
    return true;
  }

  /**
   * Wait until a slot is available
   */
  async waitForSlot() {
    while (!(await this.acquire())) {
      await this.delay(100);
    }
  }

  /**
   * Get current rate limit status
   */
  getStatus() {
    this.cleanup();

    return {
      current: this.requests.length,
      max: this.config.maxRequests,
      remaining: this.config.maxRequests - this.requests.length,
      resetMs: this.getResetTime()
    };
  }

  // ========== PRIVATE METHODS ==========

  cleanup() {
    const now = Date.now();
    this.requests = this.requests.filter(
      timestamp => now - timestamp < this.config.windowMs
    );
  }

  getResetTime() {
    if (this.requests.length === 0) {
      return this.config.windowMs;
    }

    const oldest = Math.min(...this.requests);
    const resetAt = oldest + this.config.windowMs;
    return Math.max(0, resetAt - Date.now());
  }

  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = { RateLimiter };