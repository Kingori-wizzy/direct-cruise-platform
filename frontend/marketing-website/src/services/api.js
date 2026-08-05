/**
 * Central API client for Neptune Quest marketing site.
 * Always targets the live API at neptunequest.com unless VITE_API_URL overrides it.
 */
import axios from 'axios';

const LIVE_API_URL = 'https://neptunequest.com/api';

const API_BASE_URL = import.meta.env.VITE_API_URL || LIVE_API_URL;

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

export default api;
