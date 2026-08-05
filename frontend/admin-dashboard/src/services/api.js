import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://neptunequest.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const auth = {
  login: (data) => api.post('/auth/login', data)
};

export const admin = {
  getDashboard: () => api.get('/admin/dashboard'),
  getUsers: () => api.get('/admin/users'),
  getUser: (id) => api.get(`/admin/users/${id}`),
  updateUser: (id, data) => api.put(`/admin/users/${id}`, data),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getBookings: () => api.get('/admin/bookings'),
  getBooking: (id) => api.get(`/admin/bookings/${id}`),
  getCruises: () => api.get('/admin/cruises'),
  createCruise: (data) => api.post('/admin/cruises', data),
  updateCruise: (id, data) => api.put(`/admin/cruises/${id}`, data),
  deleteCruise: (id) => api.delete(`/admin/cruises/${id}`),
  getFlights: () => api.get('/admin/flights'),
  createFlight: (data) => api.post('/admin/flights', data),
  getTransportTypes: () => api.get('/admin/transport-types')
};

export default api;