// src/adapters/providers/OdysseusAdapter.js

const axios = require('axios');
const { ICruiseProvider } = require('../interfaces/ICruiseProvider');
const {
  CabinClass,
  Currency
} = require('../../types/unified');

class OdysseusAdapter extends ICruiseProvider {
  constructor(apiKey, baseUrl = 'https://api.odysseus-solutions.com/v3') {
    super();
    this.providerName = 'odysseus';
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
    this.client = axios.create({
      baseURL: this.baseUrl,
      headers: {
        'X-API-Key': this.apiKey,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      timeout: 20000
    });
  }

  async searchItineraries(criteria) {
    try {
      const payload = this.buildSearchPayload(criteria);
      const response = await this.client.post('/cruises/search', payload);

      if (!response.data || !response.data.cruises) {
        return [];
      }

      return response.data.cruises.map((cruise) =>
        this.transformToUnified(cruise)
      );
    } catch (error) {
      console.error('[OdysseusAdapter] Search failed:', error);
      throw this.handleError(error);
    }
  }

  async getCabinAvailability(itineraryId, providerReference, cabinClass) {
    try {
      const params = {};
      if (cabinClass) {
        params.cabinType = cabinClass;
      }

      const response = await this.client.get(`/cruises/${providerReference}`, { params });

      if (!response.data) {
        throw new Error(`Cruise not found: ${providerReference}`);
      }

      return this.transformToUnified(response.data);
    } catch (error) {
      console.error('[OdysseusAdapter] Get availability failed:', error);
      throw this.handleError(error);
    }
  }

  async lockCabin(request) {
    try {
      const payload = {
        cruiseId: request.providerReference,
        cabinType: request.cabinClass,
        passengerCount: request.passengerCount,
        holdMinutes: request.holdDurationMinutes || 10
      };

      const response = await this.client.post('/cruises/hold', payload);

      return {
        success: true,
        lockReference: response.data.holdId,
        providerReference: request.providerReference,
        expiresAt: new Date(response.data.expiresAt),
        cabin: this.transformCabin(response.data.cabin),
        holdDurationSeconds: response.data.holdDurationSeconds || 600
      };
    } catch (error) {
      console.error('[OdysseusAdapter] Lock cabin failed:', error);
      throw this.handleError(error);
    }
  }

  async releaseCabin(lockReference, providerReference) {
    try {
      await this.client.delete(`/cruises/hold/${lockReference}`);
      return true;
    } catch (error) {
      console.error('[OdysseusAdapter] Release cabin failed:', error);
      return false;
    }
  }

  async confirmBooking(lockReference, passengerDetails) {
    try {
      const response = await this.client.post('/bookings/confirm', {
        holdId: lockReference,
        passengerDetails: passengerDetails
      });

      return {
        bookingReference: response.data.bookingId,
        confirmed: response.data.status === 'confirmed'
      };
    } catch (error) {
      console.error('[OdysseusAdapter] Confirm booking failed:', error);
      throw this.handleError(error);
    }
  }

  async healthCheck() {
    try {
      await this.client.get('/status');
      return true;
    } catch {
      return false;
    }
  }

  // ========== PRIVATE METHODS ==========

  buildSearchPayload(criteria) {
    const payload = {
      limit: criteria.limit || 50,
      offset: criteria.offset || 0
    };

    if (criteria.departurePort) {
      payload.departurePort = criteria.departurePort;
    }
    if (criteria.arrivalPort) {
      payload.arrivalPort = criteria.arrivalPort;
    }
    if (criteria.durationDays) {
      payload.durationDays = criteria.durationDays;
    }
    if (criteria.cabinClass) {
      payload.cabinType = criteria.cabinClass;
    }
    if (criteria.passengerCount) {
      payload.passengerCount = criteria.passengerCount;
    }

    if (criteria.departureDateFrom || criteria.departureDateTo) {
      const dateRange = {};
      if (criteria.departureDateFrom) {
        dateRange.from = criteria.departureDateFrom.toISOString();
      }
      if (criteria.departureDateTo) {
        dateRange.to = criteria.departureDateTo.toISOString();
      }
      payload.departureDateRange = dateRange;
    }

    if (criteria.minPrice || criteria.maxPrice) {
      const priceRange = {};
      if (criteria.minPrice) {
        priceRange.min = criteria.minPrice;
      }
      if (criteria.maxPrice) {
        priceRange.max = criteria.maxPrice;
      }
      payload.priceRange = priceRange;
    }

    return payload;
  }

  transformToUnified(cruise) {
    const cabinAvailability = (cruise.cabins || []).map((cabin) =>
      this.transformCabin(cabin)
    );

    return {
      id: cruise.id,
      provider: this.providerName,
      providerReference: cruise.id,
      shipName: cruise.vesselName,
      cruiseLine: cruise.operatorName || 'Unknown',
      departurePort: cruise.departure.port,
      arrivalPort: cruise.arrival.port,
      departureDate: new Date(cruise.departure.date),
      arrivalDate: new Date(cruise.arrival.date),
      durationDays: cruise.durationInDays,
      ports: (cruise.route || []).map((port) => ({
        name: port.portName,
        country: port.countryName,
        arrivalTime: new Date(port.arrivalDateTime),
        departureTime: new Date(port.departureDateTime)
      })),
      cabins: cabinAvailability,
      basePrice: {
        amount: cruise.price.amount,
        currency: this.mapCurrency(cruise.price.currencyCode)
      },
      amenities: cruise.inclusions || [],
      images: cruise.images || [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  transformCabin(cabin) {
    return {
      cabinClass: this.mapCabinClass(cabin.type),
      deck: cabin.deck || 'Unknown',
      maxOccupancy: cabin.maxOccupancy || 2,
      price: {
        amount: cabin.price.amount,
        currency: this.mapCurrency(cabin.price.currencyCode)
      },
      available: cabin.isAvailable !== false,
      holdReference: cabin.holdId
    };
  }

  mapCabinClass(type) {
    const normalized = type.toLowerCase();
    if (normalized.includes('suite')) return CabinClass.SUITE;
    if (normalized.includes('balcony')) return CabinClass.BALCONY;
    if (normalized.includes('ocean') || normalized.includes('outside')) return CabinClass.OCEAN_VIEW;
    return CabinClass.INTERIOR;
  }

  mapCurrency(currency) {
    const normalized = currency.toUpperCase();
    if (normalized === 'USD') return Currency.USD;
    if (normalized === 'EUR') return Currency.EUR;
    if (normalized === 'GBP') return Currency.GBP;
    if (normalized === 'KES') return Currency.KES;
    return Currency.USD;
  }

  handleError(error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status;
      const message = error.response?.data?.message || error.message;

      if (status === 429) {
        return new Error(`[Odysseus] Rate limit exceeded: ${message}`);
      }
      if (status === 401 || status === 403) {
        return new Error(`[Odysseus] Authentication failed: ${message}`);
      }
      if (status === 404) {
        return new Error(`[Odysseus] Resource not found: ${message}`);
      }
      if (error.code === 'ECONNABORTED') {
        return new Error('[Odysseus] Request timeout');
      }

      return new Error(`[Odysseus] API error: ${message}`);
    }

    return new Error(`[Odysseus] Unknown error: ${String(error)}`);
  }
}

module.exports = { OdysseusAdapter };