const axios = require('axios');

class CruiseService {
  constructor() {
    this.apiKey = process.env.RAPIDAPI_KEY;
    this.host = process.env.RAPIDAPI_HOST || 'cruise-pricing-api1.p.rapidapi.com';
    this.baseURL = process.env.RAPIDAPI_BASE_URL || 'https://cruise-pricing-api1.p.rapidapi.com';
  }

  // Search cruises by company and destination
  async searchCruises(params = {}) {
    const {
      company = 'msc',
      min_duration = 7,
      max_duration = 14,
      max_price_eur = 5000,
      limit = 20,
      departure_date_start = null,
      departure_date_end = null
    } = params;

    const queryParams = new URLSearchParams({
      company,
      min_duration,
      max_duration,
      max_price_eur,
      limit,
      sort_by_price: 'asc'
    });

    if (departure_date_start) {
      queryParams.append('departure_date_start', departure_date_start);
    }
    if (departure_date_end) {
      queryParams.append('departure_date_end', departure_date_end);
    }

    try {
      const response = await axios.get(`${this.baseURL}/cruises?${queryParams.toString()}`, {
        headers: {
          'X-RapidAPI-Key': this.apiKey,
          'X-RapidAPI-Host': this.host
        }
      });

      return this.transformCruiseData(response.data);
    } catch (error) {
      console.error('Cruise search error:', error.message);
      return this.getFallbackCruises();
    }
  }

  // Transform API response to our format
  transformCruiseData(data) {
    if (!data || !data.data) return this.getFallbackCruises();

    return data.data.map(item => ({
      id: item.cruise_id || `cruise-${Date.now()}`,
      name: `${item.company?.toUpperCase()} ${item.ship_name || 'Cruise'}`,
      ship: item.ship_name || 'Luxury Ship',
      company: item.company || 'MSC',
      duration: item.duration || 7,
      departureDate: item.departure_date || new Date().toISOString().split('T')[0],
      departurePort: item.departure_port || 'Mediterranean',
      price: item.price_euro || item.price_usd || 1200,
      currency: item.currency || 'EUR',
      cabinPrices: {
        interior: item.cabin_prices_per_person?.INTERIOR || item.price_euro * 0.8,
        oceanview: item.cabin_prices_per_person?.OCEANVIEW || item.price_euro * 1.1,
        balcony: item.cabin_prices_per_person?.BALCONY || item.price_euro * 1.5,
        suite: item.cabin_prices_per_person?.SUITE || item.price_euro * 2.5
      },
      destinations: item.destinations || ['Mediterranean'],
      ports: item.ports_list || [],
      image: `https://images.unsplash.com/photo-1548574505-5e239809ee19?w=400&h=220&fit=crop`
    }));
  }

  // Fallback data when API fails
  getFallbackCruises() {
    return [
      {
        id: 'fallback-1',
        name: 'MSC WORLD EUROPA',
        ship: 'MSC World Europa',
        company: 'MSC',
        duration: 8,
        departureDate: '2026-07-15',
        departurePort: 'Malta',
        price: 4000,
        currency: 'EUR',
        cabinPrices: {
          interior: 3200,
          oceanview: 4400,
          balcony: 6000,
          suite: 10000
        },
        destinations: ['Mediterranean'],
        ports: ['Malta', 'Genoa', 'Rome', 'Naples', 'Barcelona'],
        image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=400&h=220&fit=crop'
      },
      {
        id: 'fallback-2',
        name: 'COSTA SMERALDA',
        ship: 'Costa Smeralda',
        company: 'Costa',
        duration: 10,
        departureDate: '2026-07-20',
        departurePort: 'Athens',
        price: 4500,
        currency: 'EUR',
        cabinPrices: {
          interior: 3600,
          oceanview: 4950,
          balcony: 6750,
          suite: 11250
        },
        destinations: ['Greek Islands'],
        ports: ['Athens', 'Santorini', 'Mykonos', 'Crete', 'Rhodes'],
        image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=400&h=220&fit=crop'
      }
    ];
  }
}

module.exports = new CruiseService();