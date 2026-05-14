import React from 'react';
import { useAuth } from '../context/AuthContext';

const TestAuth = () => {
  const { user, isAuthenticated, login, logout } = useAuth();

  const handleLogin = () => {
    // Simulate login with dummy user
    const dummyUser = {
      name: 'Test Donor',
      email: 'test@donor.com',
      role: 'donor',
    };
    const dummyToken = 'dummy-jwt-token';

    login(dummyUser, dummyToken);
  };

  return (
    <div className="container mt-5">
      <h3>🔐 AuthContext Testing Page</h3>
      <p><strong>Is Authenticated:</strong> {isAuthenticated ? 'Yes' : 'No'}</p>
      <p><strong>User:</strong> {user ? user.name + ' (' + user.role + ')' : 'None'}</p>

      <button className="btn btn-success me-2" onClick={handleLogin}>
        Simulate Login
      </button>
      <button className="btn btn-danger" onClick={logout}>
        Logout
      </button>
    </div>
  );
};

export default TestAuth;
