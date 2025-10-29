import React, { createContext, useContext, useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { tokenUtils } from '../utils/auth';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = tokenUtils.getToken();
    if (token) {
      setUser({ token, email: 'user@example.com' });
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const result = await authAPI.login(email, password);
    
    if (result.success) {
      tokenUtils.setToken(result.data.token);
      setUser({ token: result.data.token, email });
      return { success: true };
    } else {
      return { success: false, error: result.error };
    }
  };

  const register = async (name, email, password) => {
    const result = await authAPI.register(name, email, password);
    
    if (result.success) {
      tokenUtils.setToken(result.data.token);
      setUser({ token: result.data.token, email });
      return { success: true };
    } else {
      return { success: false, error: result.error };
    }
  };

  const logout = () => {
    tokenUtils.removeToken();
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};