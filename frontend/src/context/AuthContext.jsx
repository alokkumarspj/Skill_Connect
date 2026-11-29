import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/authApi';

/**
 * Authentication Context
 * 
 * Manages user session state, JWT storage, login, register, and logout.
 * 
 */
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('skillconnect_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('skillconnect_token'));
  const [loading, setLoading] = useState(false);

  // Login handler
  const login = async (email, password) => {
    setLoading(true);
    try {
      const result = await authApi.login(email, password);
      if (result.success && result.data) {
        const { token, user } = result.data;
        setToken(token);
        setUser(user);
        localStorage.setItem('skillconnect_token', token);
        localStorage.setItem('skillconnect_user', JSON.stringify(user));
        return { success: true, user };
      }
      return { success: false, message: result.message || 'Login failed' };
    } catch (error) {
      const msg = error.response?.data?.message || 'Invalid credentials or server unavailable';
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  // Register handler
  const register = async (name, email, password, role) => {
    setLoading(true);
    try {
      const result = await authApi.register(name, email, password, role);
      if (result.success && result.data) {
        const { token, user } = result.data;
        setToken(token);
        setUser(user);
        localStorage.setItem('skillconnect_token', token);
        localStorage.setItem('skillconnect_user', JSON.stringify(user));
        return { success: true, user };
      }
      return { success: false, message: result.message || 'Registration failed' };
    } catch (error) {
      const msg = error.response?.data?.message || 'Registration failed. Email might already exist.';
      return { success: false, message: msg };
    } finally {
      setLoading(false);
    }
  };

  // Logout handler
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('skillconnect_token');
    localStorage.removeItem('skillconnect_user');
  };

  const isAdmin = user?.role === 'ROLE_ADMIN';
  const isStudent = user?.role === 'ROLE_STUDENT';

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, isAdmin, isStudent }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
