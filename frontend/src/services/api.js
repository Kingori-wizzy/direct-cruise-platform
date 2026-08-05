import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://neptunequest.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const auth = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data)
};

export const cruises = {
  getAll: () => api.get('/cruises'),
  getById: (id) => api.get(`/cruises/${id}`),
  calculatePrice: (data) => api.post('/cruises/calculate-price', data)
};

export const flights = {
  search: (params) => api.get('/flights/search', { params }),
  getById: (id) => api.get(`/flights/${id}`)
};

export const transport = {
  getTypes: () => api.get('/transport/types'),
  getQuote: (data) => api.post('/transport/quote', data)
};

export const bundles = {
  getAll: () => api.get('/bundles'),
  getById: (id) => api.get(`/bundles/${id}`),
  create: () => api.post('/bundles'),
  addItem: (bundleId, data) => api.post(`/bundles/${bundleId}/items`, data),
  removeItem: (bundleId, itemId) => api.delete(`/bundles/${bundleId}/items/${itemId}`),
  confirm: (bundleId) => api.post(`/bundles/${bundleId}/confirm`)
};

export const qr = {
  generate: (bookingId) => api.get(`/qr/generate/${bookingId}`),
  verify: (data) => api.post('/qr/verify', data)
};

export const escrow = {
  getHolds: () => api.get('/escrow/holds'),
  createHold: (data) => api.post('/escrow/hold', data),
  release: (data) => api.post('/escrow/release', data),
  dispute: (data) => api.post('/escrow/dispute', data)
};

export default api;