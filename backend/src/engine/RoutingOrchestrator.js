// src/engine/RoutingOrchestrator.js

const { Deduplicator } = require('./Deduplicator');

class RoutingOrchestrator {
  constructor(providers, defaultTimeoutMs = 30000) {
    this.providers = providers;
    this.deduplicator = new Deduplicator();
    this.defaultTimeoutMs = defaultTimeoutMs;
  }

  /**
   * Orchestrate concurrent searches across all providers
   */
  async searchAll(criteria) {
    const startTime = Date.now();

    // Execute searches concurrently with timeout
    const providerResults = await this.executeConcurrentSearches(criteria);

    // Aggregate all successful results
    const allResults = providerResults
      .filter(result => result.success)
      .flatMap(result => result.data);

    // Deduplicate results
    const deduplicated = this.deduplicator.deduplicate(allResults);

    // Sort by price (lowest first) and then by date
    const sorted = this.sortResults(deduplicated);

    return {
      success: true,
      data: sorted,
      metadata: {
        total: sorted.length,
        providerResults: providerResults.map(result => ({
          provider: result.provider,
          count: result.data.length,
          latencyMs: result.latencyMs,
          success: result.success,
          error: result.error
        })),
        deduplicatedCount: allResults.length - sorted.length,
        durationMs: Date.now() - startTime
      }
    };
  }

  /**
   * Execute searches concurrently with Promise.allSettled
   */
  async executeConcurrentSearches(criteria) {
    const searchPromises = this.providers.map((provider) =>
      this.executeProviderSearch(provider, criteria)
    );

    const results = await Promise.allSettled(searchPromises);

    // Filter and map with proper type checking
    const successfulResults = [];

    for (const result of results) {
      if (result.status === 'fulfilled') {
        successfulResults.push(result.value);
      } else {
        // Handle rejected promises
        console.error('Provider search failed:', result.reason);
      }
    }

    return successfulResults;
  }

  /**
   * Execute a single provider search with timeout
   */
  async executeProviderSearch(provider, criteria) {
    const start = Date.now();

    try {
      const results = await this.executeWithTimeout(
        provider.searchItineraries(criteria),
        this.defaultTimeoutMs
      );

      return {
        provider: provider.providerName,
        success: true,
        data: results,
        latencyMs: Date.now() - start
      };
    } catch (error) {
      return {
        provider: provider.providerName,
        success: false,
        data: [],
        latencyMs: Date.now() - start,
        error: error instanceof Error ? error.message : String(error)
      };
    }
  }

  /**
   * Execute a promise with a timeout
   */
  async executeWithTimeout(promise, timeoutMs) {
    return new Promise((resolve, reject) => {
      const timeoutId = setTimeout(() => {
        reject(new Error(`Request timeout after ${timeoutMs}ms`));
      }, timeoutMs);

      promise
        .then((result) => {
          clearTimeout(timeoutId);
          resolve(result);
        })
        .catch((error) => {
          clearTimeout(timeoutId);
          reject(error);
        });
    });
  }

  /**
   * Sort results by price (ascending) and then by date
   */
  sortResults(itineraries) {
    return itineraries.sort((a, b) => {
      // Sort by price first
      if (a.basePrice.amount !== b.basePrice.amount) {
        return a.basePrice.amount - b.basePrice.amount;
      }

      // Then by departure date
      return a.departureDate.getTime() - b.departureDate.getTime();
    });
  }
}

module.exports = { RoutingOrchestrator };