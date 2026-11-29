import apiClient, { COURSE_SERVICE_URL } from './apiClient';

/**
 * Course Service API Calls
 * 
 */
export const courseApi = {
  // Fetch courses with optional search keyword and category filter
  getAllCourses: async (search = '', category = '') => {
    const params = {};
    if (search && search.trim()) params.search = search.trim();
    if (category && category !== 'All') params.category = category;
    const response = await apiClient.get(COURSE_SERVICE_URL, { params });
    return response.data;
  },

  // Fetch course details by ID
  getCourseById: async (id) => {
    const response = await apiClient.get(`${COURSE_SERVICE_URL}/${id}`);
    return response.data;
  },

  // Fetch category list
  getCategories: async () => {
    const response = await apiClient.get(`${COURSE_SERVICE_URL}/categories`);
    return response.data;
  },

  // Admin: Create course
  createCourse: async (courseData) => {
    const response = await apiClient.post(COURSE_SERVICE_URL, courseData);
    return response.data;
  },

  // Admin: Update course
  updateCourse: async (id, courseData) => {
    const response = await apiClient.put(`${COURSE_SERVICE_URL}/${id}`, courseData);
    return response.data;
  },

  // Admin: Delete course
  deleteCourse: async (id) => {
    const response = await apiClient.delete(`${COURSE_SERVICE_URL}/${id}`);
    return response.data;
  }
};
