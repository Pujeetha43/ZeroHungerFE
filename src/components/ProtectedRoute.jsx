import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If roles are specified and user doesn't have required role, redirect to appropriate dashboard
  if (allowedRoles.length > 0 && !allowedRoles.includes(user?.role)) {
    // Redirect to user's own dashboard
    switch (user?.role) {
      case 'donor':
        return <Navigate to="/donor-dashboard" replace />;
      case 'ngo':
        return <Navigate to="/ngo-dashboard" replace />;
      case 'volunteer':
        return <Navigate to="/volunteer-dashboard" replace />;
      case 'admin':
        return <Navigate to="/admin-dashboard" replace />;
      case 'sponsor':
        return <Navigate to="/sponsor-dashboard" replace />;
      default:
        return <Navigate to="/" replace />;
    }
  }

  return children;
};

export default ProtectedRoute;