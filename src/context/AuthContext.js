import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userId, setUserId] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check if user is logged in on mount
    const storedUserId = localStorage.getItem('userId');
    const storedIsAdmin = localStorage.getItem('isAdmin') === 'true';
    
    if (storedUserId) {
      setIsAuthenticated(true);
      setUserId(storedUserId);
      setIsAdmin(storedIsAdmin);
    }
  }, []);

  const login = (userIdValue, isAdminValue = false) => {
    setIsAuthenticated(true);
    setUserId(userIdValue);
    setIsAdmin(isAdminValue);
    localStorage.setItem('userId', userIdValue);
    localStorage.setItem('isAdmin', isAdminValue);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserId(null);
    setIsAdmin(false);
    localStorage.removeItem('userId');
    localStorage.removeItem('isAdmin');
  };

  const value = {
    isAuthenticated,
    userId,
    isAdmin,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
