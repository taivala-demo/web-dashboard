import axios, { AxiosError } from 'axios';
import { ApiError, AuthError } from './errors';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor - handle errors
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ code: string; message: string }>) => {
    if (error.response) {
      const { status, data } = error.response;

      // Handle authentication errors
      if (status === 401) {
        localStorage.removeItem('authToken');
        throw new AuthError(data.message || 'Authentication required', data.code || 'UNAUTHORIZED');
      }

      // Handle other API errors
      throw new ApiError(data.message || 'API error', status, data.code || 'API_ERROR');
    }

    // Handle network errors
    throw new ApiError('Network error', 0, 'NETWORK_ERROR');
  }
);
