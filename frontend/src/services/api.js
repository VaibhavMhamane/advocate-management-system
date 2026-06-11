import axios from 'axios';

// In production (Netlify), VITE_API_URL must be set to your backend URL
// e.g. https://your-backend.railway.app/api
// In development, Vite proxy routes /api → localhost:5000
const baseURL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('advocate_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally — redirect to login
api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('advocate_token');
      localStorage.removeItem('advocate_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
