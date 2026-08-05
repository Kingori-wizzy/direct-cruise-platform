// src/adapters/interfaces/ICruiseProvider.js

/**
 * Interface for all cruise providers
 * This defines the contract that all provider adapters must follow
 */
class ICruiseProvider {
  /**
   * The unique identifier for this provider
   */
  get providerName() {
    throw new Error('providerName must be implemented');
  }

  /**
   * The base URL for the provider's API
   */
  get baseUrl() {
    throw new Error('baseUrl must be implemented');
  }

  /**
   * Search for itineraries based on criteria
   */
  async searchItineraries(criteria) {
    throw new Error('searchItineraries must be implemented');
  }

  /**
   * Get real-time cabin availability for a specific itinerary
   */
  async getCabinAvailability(itineraryId, providerReference, cabinClass) {
    throw new Error('getCabinAvailability must be implemented');
  }

  /**
   * Lock a specific cabin for a temporary hold
   */
  async lockCabin(request) {
    throw new Error('lockCabin must be implemented');
  }

  /**
   * Release a previously locked cabin
   */
  async releaseCabin(lockReference, providerReference) {
    throw new Error('releaseCabin must be implemented');
  }

  /**
   * Confirm booking after hold is secured
   */
  async confirmBooking(lockReference, passengerDetails) {
    throw new Error('confirmBooking must be implemented');
  }

  /**
   * Check health of the provider API
   */
  async healthCheck() {
    throw new Error('healthCheck must be implemented');
  }
}

module.exports = { ICruiseProvider };