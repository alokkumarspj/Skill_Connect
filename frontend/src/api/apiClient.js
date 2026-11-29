import axios from 'axios';

/**
 * SkillConnect Central HTTP Client
 * 
 * Provides unified request configuration and JWT Bearer authorization interceptors.
 * If backend services run on distinct ports (Course: 8081, Enrollment: 8082, Auth: 8083),
 * helper methods direct traffic accordingly.
 * 
 */

export const AUTH_SERVICE_URL = 'http://localhost:8083/api/auth';
export const COURSE_SERVICE_URL = 'http://localhost:8081/api/courses';
export const ENROLLMENT_SERVICE_URL = 'http://localhost:8082/api/enrollments';

const apiClient = axios.create({
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request Interceptor: inject stored JWT token if present
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('skillconnect_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor: handle token expiry gracefully
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear expired credentials and notify session
      const currentPath = window.location.pathname;
      if (currentPath !== '/login' && currentPath !== '/register') {
        localStorage.removeItem('skillconnect_token');
        localStorage.removeItem('skillconnect_user');
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
