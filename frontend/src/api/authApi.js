import apiClient, { AUTH_SERVICE_URL } from './apiClient';

/**
 * Authentication & Identity Service API Calls
 * 
 */
export const authApi = {
  // Login with email and password
  login: async (email, password) => {
    const response = await apiClient.post(`${AUTH_SERVICE_URL}/login`, { email, password });
    return response.data;
  },

  // Register a new student or admin account
  register: async (name, email, password, role = 'ROLE_STUDENT') => {
    const response = await apiClient.post(`${AUTH_SERVICE_URL}/register`, {
      name,
      email,
      password,
      role
    });
    return response.data;
  },

  // Fetch logged in user profile
  getCurrentUser: async () => {
    const response = await apiClient.get(`${AUTH_SERVICE_URL}/me`);
    return response.data;
  }
};
