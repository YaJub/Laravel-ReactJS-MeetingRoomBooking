import React, { useState, useEffect } from 'react';
import { authService } from '../services';
import { AuthContext } from './contexts';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const login = async (email, password) => {
    setLoading(true);
    const result = await authService.login(email, password);
    if (result.success) {
      setUser(result.user || authService.getStoredUserInfo());
    }
    setLoading(false);
    return result;
  };
  
  useEffect(() => {
    const checkAuth = async () => {
      if (authService.isAuthenticated()) {
        const result = await authService.getCurrentUser();
        if (result.success) {
          const userInfo = result.user;
          if (userInfo?.username && !userInfo?.name) {
            userInfo.name = userInfo.username;
          }
          setUser(userInfo);
        } else {
          // fallback nếu API /me lỗi
          setUser(authService.getStoredUserInfo());
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, []);
  
  

  const register = async (userData) => {
    setLoading(true);
    const result = await authService.register(userData);
    
    if (result.success) {
      setUser(result.user);
    }
    
    setLoading(false);
    return result;
  };

  const logout = () => {
    const result = authService.logout();
    setUser(null);
    return result;
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
