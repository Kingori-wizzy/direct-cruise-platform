// src/engine/Deduplicator.js

class Deduplicator {
  /**
   * Deduplicate itineraries based on a composite key
   * Prefers itineraries with the most cabin availability
   */
  deduplicate(itineraries) {
    const grouped = new Map();

    // Group by composite key
    for (const itinerary of itineraries) {
      const key = this.generateKey(itinerary);
      if (!grouped.has(key)) {
        grouped.set(key, []);
      }
      grouped.get(key).push(itinerary);
    }

    // Select the best from each group
    const deduplicated = [];

    for (const [key, group] of grouped) {
      if (group.length === 1) {
        deduplicated.push(group[0]);
        continue;
      }

      // Pick the itinerary with the most cabins available
      const best = this.selectBestItinerary(group);
      deduplicated.push(best);
    }

    return deduplicated;
  }

  /**
   * Generate a unique key for deduplication
   */
  generateKey(itinerary) {
    const components = [
      itinerary.shipName.trim().toLowerCase(),
      itinerary.departurePort.trim().toLowerCase(),
      itinerary.departureDate.toISOString().split('T')[0],
      itinerary.durationDays
    ];

    return components.join('||');
  }

  /**
   * Select the best itinerary from a group
   * Criteria: most cabin availability, then lowest price
   */
  selectBestItinerary(group) {
    return group.sort((a, b) => {
      const aAvailable = a.cabins.filter(c => c.available).length;
      const bAvailable = b.cabins.filter(c => c.available).length;

      // More available cabins first
      if (aAvailable !== bAvailable) {
        return bAvailable - aAvailable;
      }

      // Lower price first
      return a.basePrice.amount - b.basePrice.amount;
    })[0];
  }

  /**
   * Track which provider contributed each itinerary
   */
  getProviderCounts(itineraries) {
    const counts = {};
    for (const itinerary of itineraries) {
      counts[itinerary.provider] = (counts[itinerary.provider] || 0) + 1;
    }
    return counts;
  }
}

module.exports = { Deduplicator };