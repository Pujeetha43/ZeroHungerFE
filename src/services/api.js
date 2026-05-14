// src/services/api.js
import axios from 'axios';

const API = axios.create({
  baseURL: 'https://zerohungerserver-1.onrender.com/api', // backend base URL
});

// Optional: Attach token for protected routes in the future
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
