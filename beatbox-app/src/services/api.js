import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('beatbox_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('beatbox_token');
      // window.location.href = '/login'; // Optional: auto redirect
    }
    return Promise.reject(err);
  }
);

export const eventService = {
  getAll: (params) => api.get('/events', { params }), // supports search, filter by city/genre, sort, pagination
  getBySlug: (slug) => api.get(`/events/${slug}`),
  getTicketCategories: (id) => api.get(`/events/${id}/ticket-categories`),
};

export const artistService = {
  getAll: (params) => api.get('/artists', { params }),
  getBySlug: (slug) => api.get(`/artists/${slug}`),
};

export const orderService = {
  create: (payload) => api.post('/orders', payload),
  getAll: (params) => api.get('/orders', { params }),
  getByCode: (code) => api.get(`/orders/${code}`),
  cancel: (id) => api.delete(`/orders/${id}`),
};

export const paymentService = {
  initiate: (payload) => api.post('/payments', payload),
  checkStatus: (id) => api.get(`/payments/${id}`),
};

export const ticketService = {
  getMyTickets: () => api.get('/my-tickets'),
  getByCode: (code) => api.get(`/ticket/${code}`),
};

export const profileService = {
  getProfile: () => api.get('/profile'),
  updateProfile: (data) => api.put('/profile', data),
};

export const authService = {
  login: (credentials) => api.post('/login', credentials),
  register: (data) => api.post('/register', data),
  logout: () => api.post('/logout'),
  me: () => api.get('/me'),
};

export const adminService = {
  getStats: () => api.get('/admin/stats'),
  getUsers: () => api.get('/admin/users'),
  getOrders: () => api.get('/admin/orders'),
  // Add other CRUD endpoints here
};

export default api;
