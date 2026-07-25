import React, { createContext, useContext, useState, useEffect } from 'react';
import API from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('vibe_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('vibe_token') || null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) {
      localStorage.setItem('vibe_token', token);
    } else {
      localStorage.removeItem('vibe_token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('vibe_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('vibe_user');
    }
  }, [user]);

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await API.post('/auth/login', { email, password });
      setUser(res.data);
      setToken(res.data.token);
      setLoading(false);
      return res.data;
    } catch (err) {
      setLoading(false);
      throw err.response?.data?.message || 'Login failed';
    }
  };

  const register = async (name, email, password, role = 'user') => {
    setLoading(true);
    try {
      const res = await API.post('/auth/register', { name, email, password, role });
      setUser(res.data);
      setToken(res.data.token);
      setLoading(false);
      return res.data;
    } catch (err) {
      setLoading(false);
      throw err.response?.data?.message || 'Registration failed';
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('vibe_user');
    localStorage.removeItem('vibe_token');
  };

  const updateUserProfile = async (updatedData) => {
    try {
      const res = await API.put('/auth/profile', updatedData);
      setUser(prev => ({ ...prev, ...res.data }));
      return res.data;
    } catch (err) {
      throw err.response?.data?.message || 'Failed to update profile';
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, updateUserProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
