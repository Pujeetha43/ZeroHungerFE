import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import API from '../services/api';

const VolunteerDashboard = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [volunteerId, setVolunteerId] = useState(null);
  const [pickupPhoto, setPickupPhoto] = useState(null);
  const [deliveryPhoto, setDeliveryPhoto] = useState(null);
  const [selectedDelivery, setSelectedDelivery] = useState(null);
  const [availability, setAvailability] = useState('offline');
  const [user, setUser] = useState(null);

  // Get user from localStorage on mount
  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (userData && userData.id) {
      setUser(userData);
      setVolunteerId(userData.id);
      setAvailability(userData.availability || 'offline');
    } else {
      setLoading(false);
    }
  }, []);

  // Fetch deliveries once volunteerId is set
  useEffect(() => {
    if (!volunteerId) return;

    const fetchDeliveries = async () => {
      try {
        const res = await API.get(`/deliveries/volunteer/${volunteerId}`);
        setDeliveries(res.data);
      } catch (err) {
        console.error('Error fetching deliveries:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDeliveries();
  }, [volunteerId]);

  const handleStatusUpdate = async (deliveryId, status, photos = {}) => {
    try {
      // 1. Update delivery status
      await API.put(`/deliveries/${deliveryId}/status`, { status });

      // 2. Upload photos if provided
      if (Object.keys(photos).length > 0) {
        const formData = new FormData();
        if (photos.pickupPhoto) formData.append('pickupPhoto', photos.pickupPhoto);
        if (photos.deliveryPhoto) formData.append('deliveryPhoto', photos.deliveryPhoto);

        await API.put(`/deliveries/${deliveryId}/photos`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      // 3. Update local state to reflect changes immediately
      setDeliveries(prev =>
        prev.map(d => (d._id === deliveryId ? { ...d, status, updatedAt: new Date().toISOString() } : d))
      );

      // Reset selection and inputs
      setSelectedDelivery(null);
      setPickupPhoto(null);
      setDeliveryPhoto(null);
    } catch (err) {
      console.error('Error updating delivery:', err);
      alert('Failed to update status. Please try again.');
    }
  };

  const submitPickup = () => {
    if (!pickupPhoto) {
      alert('Please upload pickup photo');
      return;
    }
    handleStatusUpdate(selectedDelivery._id, 'Picked Up', { pickupPhoto });
  };

  const submitDelivery = () => {
    if (!deliveryPhoto) {
      alert('Please upload delivery photo');
      return;
    }
    handleStatusUpdate(selectedDelivery._id, 'Delivered', { deliveryPhoto });
  };

  const handleAvailabilityChange = async (newAvailability) => {
    try {
      await API.put(`/volunteers/${volunteerId}/availability`, { availability: newAvailability });
      setAvailability(newAvailability);
      // Update user in localStorage
      const updatedUser = { ...user, availability: newAvailability };
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (err) {
      console.error('Error updating availability:', err);
      alert('Failed to update availability status');
    }
  };

  // Filtered lists for the UI
  const assignedDeliveries = deliveries.filter(d => d.status === 'Assigned');
  const inProgressDeliveries = deliveries.filter(d => d.status === 'Picked Up');
  const completedDeliveries = deliveries.filter(d => d.status === 'Delivered');

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container mt-5 text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading your dashboard...</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2 className="mb-4">Volunteer Dashboard</h2>

        {/* Availability Status */}
        <div className="row mb-4">
          <div className="col-md-6">
            <div className="card bg-light">
              <div className="card-body">
                <h5 className="card-title">Your Availability Status</h5>
                <div className="btn-group w-100" role="group">
                  <button
                    type="button"
                    className={`btn ${availability === 'available' ? 'btn-success' : 'btn-outline-success'}`}
                    onClick={() => handleAvailabilityChange('available')}
                  >
                    Available
                  </button>
                  <button
                    type="button"
                    className={`btn ${availability === 'busy' ? 'btn-warning' : 'btn-outline-warning'}`}
                    onClick={() => handleAvailabilityChange('busy')}
                  >
                    Busy
                  </button>
                  <button
                    type="button"
                    className={`btn ${availability === 'offline' ? 'btn-danger' : 'btn-outline-danger'}`}
                    onClick={() => handleAvailabilityChange('offline')}
                  >
                    Offline
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-md-4 mb-3">
            <div className="card text-white bg-warning shadow-sm">
              <div className="card-body text-center">
                <h5 className="card-title">Assigned Tasks</h5>
                <p className="card-text display-6">{assignedDeliveries.length}</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card text-white bg-info shadow-sm">
              <div className="card-body text-center">
                <h5 className="card-title">In Progress</h5>
                <p className="card-text display-6">{inProgressDeliveries.length}</p>
              </div>
            </div>
          </div>
          <div className="col-md-4 mb-3">
            <div className="card text-white bg-success shadow-sm">
              <div className="card-body text-center">
                <h5 className="card-title">Completed</h5>
                <p className="card-text display-6">{completedDeliveries.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Assigned Tasks Section */}
        <div className="mt-5">
          <h4><i className="bi bi-list-task"></i> Assigned Tasks</h4>
          <hr />
          {assignedDeliveries.length === 0 ? (
            <p className="text-muted">No assigned tasks at the moment.</p>
          ) : (
            <div className="row">
              {assignedDeliveries.map((delivery) => (
                <div key={delivery._id} className="col-md-6 mb-3">
                  <div className="card border-warning h-100">
                    <div className="card-body">
                      <h5 className="card-title text-warning">{delivery.donationId?.foodType || 'Food Donation'}</h5>
                      <p className="card-text">
                        <strong>Quantity:</strong> {delivery.donationId?.quantity} {delivery.donationId?.quantityUnit}<br/>
                        <strong>Location:</strong> {delivery.donationId?.pickupLocation}<br/>
                        <strong>NGO:</strong> {delivery.ngoId?.username || 'N/A'}
                      </p>
                      <button
                        className="btn btn-warning w-100"
                        onClick={() => setSelectedDelivery(delivery)}
                        data-bs-toggle="modal"
                        data-bs-target="#pickupModal"
                      >
                        Confirm Pickup
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* In Progress Section */}
        <div className="mt-5">
          <h4><i className="bi bi-truck"></i> In Progress</h4>
          <hr />
          {inProgressDeliveries.length === 0 ? (
            <p className="text-muted">No deliveries currently in transit.</p>
          ) : (
            <div className="row">
              {inProgressDeliveries.map((delivery) => (
                <div key={delivery._id} className="col-md-6 mb-3">
                  <div className="card border-info h-100">
                    <div className="card-body">
                      <h5 className="card-title text-info">{delivery.donationId?.foodType || 'Food Donation'}</h5>
                      <p className="card-text">
                        <strong>Quantity:</strong> {delivery.donationId?.quantity} {delivery.donationId?.quantityUnit}<br/>
                        <strong>Status:</strong> <span className="badge bg-info">Picked Up</span>
                      </p>
                      <button
                        className="btn btn-primary w-100"
                        onClick={() => setSelectedDelivery(delivery)}
                        data-bs-toggle="modal"
                        data-bs-target="#deliveryModal"
                      >
                        Confirm Delivery
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Completed Deliveries Section */}
        <div className="mt-5 mb-5">
          <h4><i className="bi bi-check-circle"></i> Recently Completed</h4>
          <hr />
          {completedDeliveries.length === 0 ? (
            <p className="text-muted">No completed deliveries yet.</p>
          ) : (
            <div className="row">
              {completedDeliveries.slice(0, 6).map((delivery) => (
                <div key={delivery._id} className="col-md-4 mb-3">
                  <div className="card border-success h-100">
                    <div className="card-body">
                      <h5 className="card-title text-success">{delivery.donationId?.foodType}</h5>
                      <p className="card-text small">
                        <strong>Quantity:</strong> {delivery.donationId?.quantity} {delivery.donationId?.quantityUnit}<br/>
                        <strong>Date:</strong> {new Date(delivery.updatedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pickup Modal */}
        <div className="modal fade" id="pickupModal" tabIndex="-1" aria-hidden="true">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header bg-warning text-dark">
                <h5 className="modal-title">Confirm Pickup</h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
              </div>
              <div className="modal-body">
                <p>Upload a photo of the food at the pickup location:</p>
                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={(e) => setPickupPhoto(e.target.files[0])}
                />
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-success"
                  onClick={submitPickup}
                  data-bs-dismiss="modal"
                  disabled={!pickupPhoto}
                >
                  Confirm Pickup
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Delivery Modal */}
        <div className="modal fade" id="deliveryModal" tabIndex="-1" aria-hidden="true">
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header bg-primary text-white">
                <h5 className="modal-title">Confirm Delivery</h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
              </div>
              <div className="modal-body">
                <p>Upload a photo of the food handed over to the NGO:</p>
                <input
                  type="file"
                  className="form-control"
                  accept="image/*"
                  onChange={(e) => setDeliveryPhoto(e.target.files[0])}
                />
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-primary"
                  onClick={submitDelivery}
                  data-bs-dismiss="modal"
                  disabled={!deliveryPhoto}
                >
                  Confirm Delivery
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default VolunteerDashboard;