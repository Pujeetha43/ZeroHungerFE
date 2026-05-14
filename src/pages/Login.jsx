import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import './Login.css';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await API.post('/auth/login', formData);
      const { user, token } = res.data;

      // Save user & token in context and localStorage
      login(user, token);

      // Redirect based on user role
      switch (user.role) {
        case 'donor':
          navigate('/donor-dashboard');
          break;
        case 'ngo':
          navigate('/ngo-dashboard');
          break;
        case 'volunteer':
          navigate('/volunteer-dashboard');
          break;
        case 'admin':
          navigate('/admin-dashboard');
          break;
        case 'sponsor':
          navigate('/sponsor-dashboard');
          break;
        default:
          navigate('/home'); // fallback
          break;
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="mb-4 text-center">Login</h2>
        {error && <p className="text-danger text-center">{error}</p>}
        <form onSubmit={handleSubmit} className="w-80 mx-auto border p-4 rounded shadow">
          <div className="mb-3">
            <label>Email</label>
            <input type="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="mb-3">
            <label>Password</label>
            <input type="password" name="password" className="form-control" value={formData.password} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-primary w-100">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;