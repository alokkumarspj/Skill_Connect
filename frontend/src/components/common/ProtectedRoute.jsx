import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * Route protection guard for authenticated students and admins.
 * 
 */
const ProtectedRoute = ({ children, requireAdmin = false, requireStudent = false }) => {
  const { user, isAdmin } = useAuth();
  const location = useLocation();

  if (!user) {
    // Redirect to login preserving destination state
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (requireAdmin && !isAdmin) {
    // If route requires admin but user is a student, redirect to courses
    return <Navigate to="/courses" replace />;
  }

  if (requireStudent && isAdmin) {
    // Admins use Admin Console instead of student My Enrollments
    return <Navigate to="/admin" replace />;
  }

  return children;
};

export default ProtectedRoute;
