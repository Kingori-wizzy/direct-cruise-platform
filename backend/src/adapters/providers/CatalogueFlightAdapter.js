const IFlightProvider = require('../interfaces/IFlightProvider');
const { Flight } = require('../../models');

/**
 * Catalogue / database-backed flight provider used until live GDS/NDC APIs are connected.
 */
class CatalogueFlightAdapter extends IFlightProvider {
  get name() {
    return 'catalogue';
  }

  async searchFlights(params = {}) {
    const where = {};
    if (params.origin) where.origin = String(params.origin).toUpperCase();
    if (params.destination) where.destination = String(params.destination).toUpperCase();
    return Flight.findAll({ where, limit: params.limit || 50 });
  }

  async getFlight(id) {
    return Flight.findByPk(id);
  }

  async getAvailability(id) {
    const flight = await this.getFlight(id);
    if (!flight) return null;
    return {
      id: flight.id,
      available: true,
      source: this.name,
      seatsHint: 'confirm-on-quote',
    };
  }
}

module.exports = CatalogueFlightAdapter;
