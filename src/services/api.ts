import axios from 'axios';

// Mock base URL for demonstration
const BASE_URL = 'https://api.example.com/v1';

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach auth token
api.interceptors.request.use(
  (config) => {
    // In a real app, retrieve the token from localStorage or a state manager
    const token = localStorage.getItem('auth_token') || 'mock_token_123';
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling common errors (like 401 Unauthorized)
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      // Handle unauthorized error (e.g., redirect to login)
      console.warn('Unauthorized request. Token might be invalid or expired.');
      // window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);
