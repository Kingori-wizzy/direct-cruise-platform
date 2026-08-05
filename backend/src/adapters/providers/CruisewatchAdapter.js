// src/adapters/providers/CruisewatchAdapter.js

const axios = require('axios');
const { ICruiseProvider } = require('../interfaces/ICruiseProvider');
const {
  CabinClass,
  Currency
} = require('../../types/unified');

class CruisewatchAdapter extends ICruiseProvider {
  constructor(apiKey, baseUrl = 'https://api.cruisewatch.com/v2') {
    super();
    this.providerName = 'cruisewatch';
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
    this.client = axios.create({
      baseURL: this.baseUrl,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      timeout: 15000
    });
  }

  async searchItineraries(criteria) {
    try {
      const params = this.buildSearchParams(criteria);
      const response = await this.client.get('/cruises/search', { params });

      if (!response.data || !response.data.data || !response.data.data.cruises) {
        return [];
      }

      return response.data.data.cruises.map((cruise) =>
        this.transformToUnified(cruise)
      );
    } catch (error) {
      console.error('[CruisewatchAdapter] Search failed:', error);
      throw this.handleError(error);
    }
  }

  async getCabinAvailability(itineraryId, providerReference, cabinClass) {
    try {
      const params = {};
      if (cabinClass) {
        params.cabinClass = cabinClass;
      }

      const response = await this.client.get(`/cruises/${providerReference}`, { params });

      if (!response.data) {
        throw new Error(`Cruise not found: ${providerReference}`);
      }

      return this.transformToUnified(response.data);
    } catch (error) {
      console.error('[CruisewatchAdapter] Get availability failed:', error);
      throw this.handleError(error);
    }
  }

  async lockCabin(request) {
    try {
      const payload = {
        cruiseId: request.providerReference,
        cabinCategory: request.cabinClass,
        passengerCount: request.passengerCount,
        holdDurationMinutes: request.holdDurationMinutes || 10
      };

      const response = await this.client.post('/cruises/hold', payload);

      const holdDurationSeconds = response.data.holdDurationSeconds || 600;

      return {
        success: true,
        lockReference: response.data.holdReference,
        providerReference: request.providerReference,
        expiresAt: new Date(response.data.expiresAt),
        cabin: this.transformCabin(response.data.cabin),
        holdDurationSeconds: holdDurationSeconds
      };
    } catch (error) {
      console.error('[CruisewatchAdapter] Lock cabin failed:', error);
      throw this.handleError(error);
    }
  }

  async releaseCabin(lockReference, providerReference) {
    try {
      await this.client.delete(`/cruises/hold/${lockReference}`);
      return true;
    } catch (error) {
      console.error('[CruisewatchAdapter] Release cabin failed:', error);
      return false;
    }
  }

  async confirmBooking(lockReference, passengerDetails) {
    try {
      const response = await this.client.post('/bookings/confirm', {
        holdReference: lockReference,
        passengerDetails: passengerDetails
      });

      return {
        bookingReference: response.data.bookingReference,
        confirmed: response.data.status === 'confirmed'
      };
    } catch (error) {
      console.error('[CruisewatchAdapter] Confirm booking failed:', error);
      throw this.handleError(error);
    }
  }

  async healthCheck() {
    try {
      await this.client.get('/health');
      return true;
    } catch {
      return false;
    }
  }

  // ========== PRIVATE METHODS ==========

  buildSearchParams(criteria) {
    const params = {};

    if (criteria.departurePort) {
      params.departurePort = criteria.departurePort;
    }
    if (criteria.arrivalPort) {
      params.arrivalPort = criteria.arrivalPort;
    }
    if (criteria.departureDateFrom) {
      params.departureDateFrom = criteria.departureDateFrom.toISOString();
    }
    if (criteria.departureDateTo) {
      params.departureDateTo = criteria.departureDateTo.toISOString();
    }
    if (criteria.durationDays) {
      params.durationDays = criteria.durationDays;
    }
    if (criteria.cabinClass) {
      params.cabinClass = criteria.cabinClass;
    }
    if (criteria.minPrice) {
      params.minPrice = criteria.minPrice;
    }
    if (criteria.maxPrice) {
      params.maxPrice = criteria.maxPrice;
    }
    if (criteria.limit) {
      params.limit = criteria.limit;
    }
    if (criteria.offset) {
      params.offset = criteria.offset;
    }

    return params;
  }

  transformToUnified(cruise) {
    const cabinAvailability = (cruise.pricing.cabinClasses || []).map((cabin) =>
      this.transformCabin(cabin)
    );

    return {
      id: cruise.id,
      provider: this.providerName,
      providerReference: cruise.id,
      shipName: cruise.ship.name,
      cruiseLine: cruise.ship.cruiseLine || 'Unknown',
      departurePort: cruise.itinerary.departurePort,
      arrivalPort: cruise.itinerary.arrivalPort,
      departureDate: new Date(cruise.itinerary.departureDate),
      arrivalDate: new Date(cruise.itinerary.arrivalDate),
      durationDays: cruise.itinerary.duration,
      ports: (cruise.itinerary.ports || []).map((port) => ({
        name: port.name,
        country: port.country,
        arrivalTime: new Date(port.arrivalTime),
        departureTime: new Date(port.departureTime)
      })),
      cabins: cabinAvailability,
      basePrice: {
        amount: cruise.pricing.basePrice.amount,
        currency: this.mapCurrency(cruise.pricing.basePrice.currency)
      },
      amenities: cruise.inclusions || [],
      images: cruise.media?.images || [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  transformCabin(cabin) {
    return {
      cabinClass: this.mapCabinClass(cabin.category),
      deck: cabin.deck || 'Unknown',
      maxOccupancy: cabin.maxOccupancy || 2,
      price: {
        amount: cabin.price.amount,
        currency: this.mapCurrency(cabin.price.currency)
      },
      available: cabin.available !== false,
      holdReference: cabin.holdReference
    };
  }

  mapCabinClass(category) {
    const normalized = category.toLowerCase();
    if (normalized.includes('suite')) return CabinClass.SUITE;
    if (normalized.includes('balcony')) return CabinClass.BALCONY;
    if (normalized.includes('ocean') || normalized.includes('view')) return CabinClass.OCEAN_VIEW;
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
        return new Error(`[Cruisewatch] Rate limit exceeded: ${message}`);
      }
      if (status === 401 || status === 403) {
        return new Error(`[Cruisewatch] Authentication failed: ${message}`);
      }
      if (status === 404) {
        return new Error(`[Cruisewatch] Resource not found: ${message}`);
      }
      if (error.code === 'ECONNABORTED') {
        return new Error('[Cruisewatch] Request timeout');
      }

      return new Error(`[Cruisewatch] API error: ${message}`);
    }

    return new Error(`[Cruisewatch] Unknown error: ${String(error)}`);
  }
}

module.exports = { CruisewatchAdapter };