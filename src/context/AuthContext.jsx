import React, { createContext, useContext, useState, useEffect } from 'react';

// 1. Create context
const AuthContext = createContext();

// 2. Create provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);           // User object (name, role, etc.)
  const [token, setToken] = useState(null);         // JWT or session token
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Load from localStorage on refresh
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem('user'));
    const savedToken = localStorage.getItem('token');

    if (savedUser && savedToken) {
      setUser(savedUser);
      setToken(savedToken);
      setIsAuthenticated(true);
    }
  }, []);

  // 3. Login function
  const login = (userData, token) => {
    setUser(userData);
    setToken(token);
    setIsAuthenticated(true);

    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', token);
  };

  // 4. Logout function
  const logout = () => {
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);

    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 5. Custom hook to use context
export const useAuth = () => useContext(AuthContext);