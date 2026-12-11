import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5100/api/v1';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nq_access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export type StaffUser = {
  id: string;
  email: string;
  fullName: string;
  mfaEnabled: boolean;
  roles: string[];
  permissions: string[];
  isSuperAdmin: boolean;
};

export const authApi = {
  login: (email: string, password: string) =>
    api.post<{
      accessToken: string;
      refreshToken: string;
      user: StaffUser;
    }>('/auth/login', { email, password }),
  me: () => api.get<StaffUser>('/auth/me'),
  logout: (refreshToken?: string) =>
    api.post('/auth/logout', { refreshToken }),
};

export const overviewApi = {
  dashboard: () =>
    api.get<{
      metrics: Array<{
        key: string;
        label: string;
        value: number | null;
        nature: string;
        note?: string;
      }>;
      alerts: Array<{ type: string; message: string }>;
    }>('/overview/dashboard'),
};

export const usersApi = {
  list: (params?: { page?: number; q?: string }) =>
    api.get('/users', { params }),
  create: (body: {
    email: string;
    fullName: string;
    password: string;
    roleKeys?: string[];
    isActive?: boolean;
  }) => api.post('/users', body),
};

export const rbacApi = {
  roles: () => api.get('/rbac/roles'),
  permissions: () => api.get('/rbac/permissions'),
};

export const auditApi = {
  list: (params?: { page?: number; q?: string }) =>
    api.get('/audit', { params }),
};

export const recordsApi = {
  list: (resource: string, params?: { page?: number; pageSize?: number; q?: string; status?: string }) =>
    api.get(`/records/${resource}`, { params }),
  get: (resource: string, id: string) => api.get(`/records/${resource}/${id}`),
  create: (resource: string, body: Record<string, unknown>) =>
    api.post(`/records/${resource}`, body),
  update: (resource: string, id: string, body: Record<string, unknown>) =>
    api.patch(`/records/${resource}/${id}`, body),
  archive: (resource: string, id: string) =>
    api.delete(`/records/${resource}/${id}`),
};

export const cmsApi = {
  preview: (id: string) => api.get(`/cms/pages/${id}/preview`),
  saveSections: (id: string, sections: unknown[]) =>
    api.post(`/cms/pages/${id}/sections`, { sections }),
  publish: (id: string) => api.post(`/cms/pages/${id}/publish`),
  unpublish: (id: string) => api.post(`/cms/pages/${id}/unpublish`),
};

export const salesApi = {
  setItems: (
    id: string,
    items: Array<{ description: string; quantity: number; unitAmount: number }>,
  ) => api.post(`/sales/quotations/${id}/items`, { items }),
  accept: (id: string) => api.post(`/sales/quotations/${id}/accept`),
  convertBooking: (id: string) =>
    api.post(`/sales/quotations/${id}/convert-booking`),
};
