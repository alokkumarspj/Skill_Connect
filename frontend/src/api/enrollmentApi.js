import apiClient, { ENROLLMENT_SERVICE_URL } from './apiClient';

/**
 * Enrollment Service API Calls
 * 
 */
export const enrollmentApi = {
  // Enroll a student in a course
  enroll: async (studentId, courseId) => {
    const response = await apiClient.post(ENROLLMENT_SERVICE_URL, { studentId, courseId });
    return response.data;
  },

  // Get all enrollments for a student
  getStudentEnrollments: async (studentId) => {
    const response = await apiClient.get(`${ENROLLMENT_SERVICE_URL}/student/${studentId}`);
    return response.data;
  },

  // Check if student is already enrolled
  checkEnrollment: async (studentId, courseId) => {
    const response = await apiClient.get(`${ENROLLMENT_SERVICE_URL}/check`, {
      params: { studentId, courseId }
    });
    return response.data;
  },

  // Cancel an enrollment
  cancelEnrollment: async (enrollmentId) => {
    const response = await apiClient.delete(`${ENROLLMENT_SERVICE_URL}/${enrollmentId}`);
    return response.data;
  }
};
