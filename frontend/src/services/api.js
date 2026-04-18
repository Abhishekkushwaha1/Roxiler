import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
  updatePassword: (data) => api.put('/auth/password', data),
};

// Admin API
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard'),
  addUser: (data) => api.post('/admin/users', data),
  addStore: (data) => api.post('/admin/stores', data),
  getUsers: (params) => api.get('/admin/users', { params }),
  getUserDetails: (userId) => api.get(`/admin/users/${userId}`),
  getStores: (params) => api.get('/admin/stores', { params }),
  getRatings: (params) => api.get('/admin/ratings', { params }),
};

// User API
export const userAPI = {
  getAllStores: (params) => api.get('/user/stores', { params }),
  getStoreDetails: (storeId) => api.get(`/user/stores/${storeId}`),
  submitRating: (data) => api.post('/user/ratings', data),
};

// Store Owner API
export const storeOwnerAPI = {
  getMyStores: (params) => api.get('/store-owner/stores', { params }),
  getStoreRatings: (storeId, params) => api.get(`/store-owner/stores/${storeId}/ratings`, { params }),
};

export default api;
