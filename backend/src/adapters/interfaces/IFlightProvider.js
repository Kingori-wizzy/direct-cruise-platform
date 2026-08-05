/**
 * Flight provider adapter interface — architecture for live API integrations.
 */
class IFlightProvider {
  get name() {
    throw new Error('name getter not implemented');
  }

  async searchFlights(_params) {
    throw new Error('searchFlights not implemented');
  }

  async getFlight(_id) {
    throw new Error('getFlight not implemented');
  }

  async getAvailability(_id) {
    throw new Error('getAvailability not implemented');
  }
}

module.exports = IFlightProvider;
