import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ProtectedRoute from './components/common/ProtectedRoute';
import { Backdrop } from '@/components/backdrop';

// Pages
import HomePage from './pages/HomePage';
import CoursesPage from './pages/CoursesPage';
import FeaturesPage from './pages/FeaturesPage';
import DevelopersPage from './pages/DevelopersPage';
import MyEnrollmentsPage from './pages/MyEnrollmentsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

/**
 * SkillConnect Root Application
 * 
 * Configures global auth & notification providers and handles role-protected routes.
 * 
 */
function App() {
  return (
    <Router>
      <AuthProvider>
        <NotificationProvider>
          <div className="relative min-h-screen flex flex-col bg-background text-foreground overflow-x-clip isolate">
            <Backdrop />
            <Navbar />
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<HomePage />} />
                <Route path="/courses" element={<CoursesPage />} />
                <Route path="/features" element={<FeaturesPage />} />
                <Route path="/developers" element={<DevelopersPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />

                {/* Student Protected Route */}
                <Route
                  path="/my-enrollments"
                  element={
                    <ProtectedRoute requireStudent={true}>
                      <MyEnrollmentsPage />
                    </ProtectedRoute>
                  }
                />

                {/* Admin Protected Route */}
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute requireAdmin={true}>
                      <AdminDashboardPage />
                    </ProtectedRoute>
                  }
                />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </NotificationProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
