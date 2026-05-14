import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import API from '../services/api';

const SponsorDashboard = () => {
  const [sponsorProfile, setSponsorProfile] = useState(null);
  const [impact, setImpact] = useState({});
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileData, setProfileData] = useState({
    companyName: '',
    contactPerson: '',
    contactEmail: '',
    contactPhone: '',
    sponsorshipType: 'financial',
    amount: 0,
    description: ''
  });

  const sponsorId = JSON.parse(localStorage.getItem('user'))?.id;

  useEffect(() => {
    if (sponsorId) {
      fetchSponsorProfile();
      fetchImpact();
      fetchDonations();
    }
  }, [sponsorId]);

  const fetchSponsorProfile = async () => {
    try {
      const res = await API.get(`/sponsors/${sponsorId}`);
      setSponsorProfile(res.data);
      setProfileData(res.data);
    } catch (err) {
      console.error('Error fetching sponsor profile:', err);
      // Profile doesn't exist yet
    }
  };

  const fetchImpact = async () => {
    try {
      const res = await API.get(`/sponsors/${sponsorId}/impact`);
      setImpact(res.data.impact || {});
    } catch (err) {
      console.error('Error fetching impact:', err);
    }
  };

  const fetchDonations = async () => {
    try {
      const res = await API.get('/donations');
      // Filter completed donations for impact calculation
      const completedDonations = res.data.filter(d => d.status === 'Delivered');
      setDonations(completedDonations);
    } catch (err) {
      console.error('Error fetching donations:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    try {
      if (sponsorProfile) {
        // Update existing profile
        await API.put(`/sponsors/${sponsorId}`, profileData);
      } else {
        // Create new profile
        await API.post('/sponsors', { ...profileData, userId: sponsorId });
      }
      setShowProfileModal(false);
      fetchSponsorProfile();
    } catch (err) {
      console.error('Error saving profile:', err);
      alert('Failed to save profile');
    }
  };

  const handleInputChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container mt-4">
          <div className="text-center">Loading...</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2 className="mb-4">Sponsor Dashboard</h2>

        {/* Profile Setup */}
        {!sponsorProfile && (
          <div className="alert alert-info mb-4">
            <h5>Complete Your Sponsor Profile</h5>
            <p>Please set up your sponsor profile to start making an impact.</p>
            <button
              className="btn btn-primary"
              onClick={() => setShowProfileModal(true)}
            >
              Set Up Profile
            </button>
          </div>
        )}

        {/* Impact Stats */}
        <div className="row mb-4">
          <div className="col-md-3 mb-3">
            <div className="card text-white bg-success">
              <div className="card-body">
                <h5>Sponsorship Amount</h5>
                <h3>${sponsorProfile?.amount || 0}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card text-white bg-info">
              <div className="card-body">
                <h5>People Fed</h5>
                <h3>{impact.peopleFed || 0}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card text-white bg-warning">
              <div className="card-body">
                <h5>Donations Supported</h5>
                <h3>{impact.donationsSupported || 0}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card text-white bg-primary">
              <div className="card-body">
                <h5>Active Since</h5>
                <h6>{sponsorProfile ? new Date(sponsorProfile.createdAt).toLocaleDateString() : 'N/A'}</h6>
              </div>
            </div>
          </div>
        </div>

        {/* Profile Management */}
        {sponsorProfile && (
          <div className="card mb-4">
            <div className="card-header">
              <h5>Sponsor Profile</h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <p><strong>Company:</strong> {sponsorProfile.companyName}</p>
                  <p><strong>Contact Person:</strong> {sponsorProfile.contactPerson}</p>
                  <p><strong>Email:</strong> {sponsorProfile.contactEmail}</p>
                </div>
                <div className="col-md-6">
                  <p><strong>Phone:</strong> {sponsorProfile.contactPhone}</p>
                  <p><strong>Type:</strong> {sponsorProfile.sponsorshipType}</p>
                  <p><strong>Amount:</strong> ${sponsorProfile.amount}</p>
                </div>
              </div>
              <button
                className="btn btn-outline-primary"
                onClick={() => setShowProfileModal(true)}
              >
                Edit Profile
              </button>
            </div>
          </div>
        )}

        {/* Recent Activity */}
        <div className="card">
          <div className="card-header">
            <h5>Recent Food Deliveries</h5>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-striped">
                <thead>
                  <tr>
                    <th>Food Type</th>
                    <th>Quantity</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.slice(0, 10).map((donation) => (
                    <tr key={donation._id}>
                      <td>{donation.foodType}</td>
                      <td>{donation.quantity} {donation.quantityUnit}</td>
                      <td>{donation.pickupLocation}</td>
                      <td>
                        <span className="badge bg-success">Delivered</span>
                      </td>
                      <td>{new Date(donation.updatedAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Profile Modal */}
        {showProfileModal && (
          <div className="modal d-block" tabIndex="-1">
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">
                    {sponsorProfile ? 'Edit Sponsor Profile' : 'Create Sponsor Profile'}
                  </h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => setShowProfileModal(false)}
                  ></button>
                </div>
                <form onSubmit={handleProfileSubmit}>
                  <div className="modal-body">
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label>Company Name</label>
                        <input
                          type="text"
                          className="form-control"
                          name="companyName"
                          value={profileData.companyName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label>Contact Person</label>
                        <input
                          type="text"
                          className="form-control"
                          name="contactPerson"
                          value={profileData.contactPerson}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label>Contact Email</label>
                        <input
                          type="email"
                          className="form-control"
                          name="contactEmail"
                          value={profileData.contactEmail}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label>Contact Phone</label>
                        <input
                          type="tel"
                          className="form-control"
                          name="contactPhone"
                          value={profileData.contactPhone}
                          onChange={handleInputChange}
                        />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label>Sponsorship Type</label>
                        <select
                          className="form-control"
                          name="sponsorshipType"
                          value={profileData.sponsorshipType}
                          onChange={handleInputChange}
                        >
                          <option value="financial">Financial</option>
                          <option value="food">Food</option>
                          <option value="logistics">Logistics</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div className="col-md-6 mb-3">
                        <label>Amount ($)</label>
                        <input
                          type="number"
                          className="form-control"
                          name="amount"
                          value={profileData.amount}
                          onChange={handleInputChange}
                          min="0"
                        />
                      </div>
                    </div>
                    <div className="mb-3">
                      <label>Description</label>
                      <textarea
                        className="form-control"
                        name="description"
                        value={profileData.description}
                        onChange={handleInputChange}
                        rows="3"
                      ></textarea>
                    </div>
                  </div>
                  <div className="modal-footer">
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setShowProfileModal(false)}
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      {sponsorProfile ? 'Update Profile' : 'Create Profile'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default SponsorDashboard;
