// src/resiliency/RetryPolicy.js

class RetryPolicy {
  constructor(config = {}) {
    this.config = {
      maxRetries: config.maxRetries || 3,
      initialDelayMs: config.initialDelayMs || 1000,
      maxDelayMs: config.maxDelayMs || 30000,
      backoffMultiplier: config.backoffMultiplier || 2,
      retryableErrors: config.retryableErrors || [
        'ECONNABORTED',
        'ECONNRESET',
        'ETIMEDOUT',
        'rate limit',
        'timeout',
        '500',
        '502',
        '503',
        '504'
      ]
    };
  }

  /**
   * Execute a function with retry logic
   */
  async execute(fn) {
    let attempt = 0;
    let delay = this.config.initialDelayMs;

    while (true) {
      try {
        return await fn();
      } catch (error) {
        attempt++;

        if (attempt >= this.config.maxRetries) {
          throw error;
        }

        const errorMessage = error instanceof Error ? error.message : String(error);

        if (!this.isRetryable(errorMessage)) {
          throw error;
        }

        await this.delay(delay);
        delay = Math.min(
          delay * this.config.backoffMultiplier,
          this.config.maxDelayMs
        );
      }
    }
  }

  /**
   * Check if error is retryable
   */
  isRetryable(errorMessage) {
    const lowerMessage = errorMessage.toLowerCase();
    return this.config.retryableErrors.some(pattern =>
      lowerMessage.includes(pattern.toLowerCase())
    );
  }

  /**
   * Delay execution
   */
  delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

module.exports = { RetryPolicy };