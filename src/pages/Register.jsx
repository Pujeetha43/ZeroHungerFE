import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../services/api';
import './Register.css';

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'donor',
    volunteerType: '',
    ngoId: '',
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [ngos, setNgos] = useState([]);

  // Fetch NGOs only if user selects "Apply under NGO"
  useEffect(() => {
    const fetchNgos = async () => {
      try {
        const res = await API.get('/ngos'); // Endpoint must return list of NGOs
        setNgos(res.data);
      } catch (err) {
        console.error('Error fetching NGOs:', err);
      }
    };

    if (formData.role === 'volunteer' && formData.volunteerType === 'underNgo') {
      fetchNgos();
    }
  }, [formData.role, formData.volunteerType]);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const dataToSend = { ...formData };

      // If volunteer is independent, remove ngoId
      if (formData.role !== 'volunteer' || formData.volunteerType !== 'underNgo') {
        delete dataToSend.ngoId;
      }

      const res = await API.post('/auth/register', dataToSend);
      setSuccess(res.data.message || 'Registration successful!');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2 className="mb-4 text-center">Register</h2>
        {error && <p className="text-danger text-center">{error}</p>}
        {success && <p className="text-success text-center">{success}</p>}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>Username</label>
            <input
              type="text"
              name="username"
              className="form-control"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label>Email</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label>Password</label>
            <input
              type="password"
              name="password"
              className="form-control"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label>User Type</label>
            <select
              name="role"
              className="form-select"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="donor">Donor</option>
              <option value="ngo">NGO</option>
              <option value="volunteer">Volunteer</option>
              <option value="sponsor">sponsor</option>
              <option value="admin">admin</option>
              
              
            </select>
          </div>

          {/* Conditional rendering for Volunteer options */}
          {formData.role === 'volunteer' && (
            <>
              <div className="mb-3">
                <label>Volunteer Type</label>
                <select
                  name="volunteerType"
                  className="form-select"
                  value={formData.volunteerType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Option</option>
                  <option value="independent">Independent</option>
                  <option value="underNgo">Apply under NGO</option>
                </select>
              </div>

              {formData.volunteerType === 'underNgo' && (
                <div className="mb-3">
                  <label>Select NGO</label>
                  <select
                    name="ngoId"
                    className="form-select"
                    value={formData.ngoId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select NGO</option>
                    {ngos.map((ngo) => (
                      <option key={ngo._id} value={ngo._id}>
                        {ngo.username}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </>
          )}

          <button type="submit" className="btn btn-success w-100">
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;