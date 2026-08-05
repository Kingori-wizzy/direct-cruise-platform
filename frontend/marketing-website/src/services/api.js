/**
 * Central API client for Neptune Quest marketing site.
 */
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 20000,
});

export async function submitLead(payload) {
  const { data } = await api.post('/leads', payload);
  return data;
}

export async function submitContact(payload) {
  try {
    const { data } = await api.post('/contact', payload);
    return data;
  } catch (error) {
    if (error.response?.status === 404) {
      return submitLead({
        fullName: payload.name,
        email: payload.email,
        phone: payload.phone || 'Not provided',
        packageName: `Contact: ${payload.subject}`,
        packagePrice: 'N/A',
        travelDate: new Date().toISOString().slice(0, 10),
        passengers: 1,
        specialRequests: payload.message,
      });
    }
    throw error;
  }
}

export async function searchCruises(params = {}) {
  try {
    const { data } = await api.get('/cruises/search', { params });
    return data;
  } catch {
    return { success: false, data: [], source: 'offline' };
  }
}

export async function searchFlights(params = {}) {
  try {
    const { data } = await api.get('/flights/search', { params });
    return data;
  } catch {
    return { success: false, data: [], source: 'offline' };
  }
}

export async function subscribeNewsletter(email) {
  try {
    const { data } = await api.post('/newsletter', { email });
    return data;
  } catch {
    return submitLead({
      fullName: 'Newsletter Subscriber',
      email,
      phone: 'N/A',
      packageName: 'Newsletter Subscription',
      packagePrice: 'N/A',
      travelDate: new Date().toISOString().slice(0, 10),
      passengers: 1,
      specialRequests: 'Newsletter signup from website footer/home',
    });
  }
}

export async function previewInstallments(totalAmount, currency = 'EUR') {
  const { data } = await api.get('/installments/preview', {
    params: { totalAmount, currency },
  });
  return data;
}

export async function discoverySearch(q = '', type = 'all') {
  try {
    const { data } = await api.get('/discovery/search', { params: { q, type } });
    return data;
  } catch {
    return { success: false, data: null };
  }
}

export async function fetchBusinessDirectory(params = {}) {
  try {
    const { data } = await api.get('/business/companies', { params });
    return data;
  } catch {
    return { success: false, data: [] };
  }
}

export async function submitStudentEnquiry(payload) {
  try {
    const { data } = await api.post('/student/enquiry', payload);
    return data;
  } catch {
    return submitLead({
      ...payload,
      packageName: payload.packageName || 'Student Logistics Enquiry',
      packagePrice: payload.packagePrice || 'Quote',
      travelDate: payload.travelDate || new Date().toISOString().slice(0, 10),
      passengers: payload.passengers || 1,
    });
  }
}

export default api;
