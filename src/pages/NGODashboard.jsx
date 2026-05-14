import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import API from '../services/api';

const NGODashboard = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [volunteerRequests, setVolunteerRequests] = useState([]);
  const [availableVolunteers, setAvailableVolunteers] = useState([]);
  const [ngoid, setNgoId] = useState(null);
const [selectedDonation, setSelectedDonation] = useState(null);
const [selectedVolunteer, setSelectedVolunteer] = useState('');

  // Get logged-in NGO user ID
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    const id = user ? user.id : null;
    setNgoId(id);
  }, []);

  useEffect(() => {
    if (!ngoid) return;

    const fetchDonations = async () => {
      try {
        const res = await API.get('/donations');
        // Filter donations that are either pending or accepted by this NGO
        const relevantDonations = res.data.filter(d => 
          d.status === 'Pending Pickup' || d.acceptedBy === ngoid
        );
        setDonations(relevantDonations);
      } catch (err) {
        console.error('Error fetching donations:', err);
      } finally {
        setLoading(false);
      }
    };

    const fetchVolunteers = async () => {
      try {
        const res = await API.get(`/volunteers/requests/${ngoid}`);
        setVolunteerRequests(res.data);
      } catch (err) {
        console.error('Error fetching volunteer requests:', err);
      }
    };

    const fetchAvailableVolunteers = async () => {
      try {
        const res = await API.get(`/volunteers/available/${ngoid}`);
        setAvailableVolunteers(res.data);
      } catch (err) {
        console.error('Error fetching available volunteers:', err);
      }
    };

    fetchDonations();
    fetchVolunteers();
    fetchAvailableVolunteers();
  }, [ngoid]);

  const handleAcceptDonation = async (donationId) => {
    try {
      await API.put(`/donations/${donationId}/accept`, { ngoId: ngoid });

      setDonations((prev) =>
        prev.map((d) =>
          d._id === donationId ? { ...d, status: 'Accepted', acceptedBy: ngoid } : d
        )
      );
    } catch (err) {
      console.error('Error accepting donation:', err);
    }
  };
const handleAssignVolunteer = async () => {
  if (!selectedDonation || !selectedVolunteer) return;
  try {
    // First accept the donation
    await API.put(`/donations/${selectedDonation._id}/accept`, { ngoId: ngoid });

    // Then create a delivery
    await API.post('/deliveries', {
      donationId: selectedDonation._id,
      volunteerId: selectedVolunteer,
      ngoId: ngoid
    });

    // Update local state
    setDonations((prev) =>
      prev.map((d) =>
        d._id === selectedDonation._id
          ? { ...d, status: 'Accepted', acceptedBy: ngoid }
          : d
      )
    );

    setSelectedDonation(null);
    setSelectedVolunteer('');
  } catch (err) {
    console.error('Error assigning volunteer:', err);
  }
};

  const handleVolunteerDecision = async (volunteerId, decision) => {
    try {
      const status = decision === 'accept' ? 'accepted' : 'rejected';
      await API.put(`/volunteers/${volunteerId}/status`, { status });
      
      // Refresh the lists after decision
      const requestsRes = await API.get(`/volunteers/requests/${ngoid}`);
      setVolunteerRequests(requestsRes.data);
      
      const availableRes = await API.get(`/volunteers/available/${ngoid}`);
      setAvailableVolunteers(availableRes.data);
    } catch (err) {
      console.error('Error updating volunteer decision:', err);
    }
  };

  const pendingDonations = donations.filter((d) => d.status === 'Pending Pickup');
  const activeDonations = donations.filter((d) => d.status === 'Accepted' || d.status === 'Picked');

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2 className="mb-4">NGO Dashboard</h2>

        {/* Cards */}
        <div className="row">
          <div className="col-md-6 mb-3">
            <div className="card bg-warning text-dark">
              <div className="card-body">
                <h5 className="card-title">Pending Pickup Requests</h5>
                <p className="card-text fs-3">{pendingDonations.length}</p>
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-3">
            <div className="card bg-success text-white">
              <div className="card-body">
                <h5 className="card-title">Ongoing Deliveries</h5>
                <p className="card-text fs-3">{activeDonations.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Donations Table with Accept Modal */}
<div className="mt-4">
  <h4>Donation Requests</h4>
  <table className="table table-bordered table-striped">
    <thead className="thead-dark">
      <tr>
        <th>Food Type</th>
        <th>Quantity</th>
        <th>Pickup Address</th>
        <th>Donor</th>
        <th>Contact</th>
        <th>Status</th>
        <th>Volunteer</th>
        <th>Action</th>
      </tr>
    </thead>
    <tbody>
      {donations.map((donation) => (
        <tr key={donation._id}>
          <td>{donation.foodType}</td>
          <td>{donation.quantity} {donation.quantityUnit}</td>
          <td>{donation.pickupLocation}</td>
          <td>{donation.donorId?.username || 'Unknown'}</td>
          <td>{donation.donorId?.email || 'N/A'}</td>
          <td>
            <span
              className={`badge ${
                donation.status === 'Accepted' ? 'bg-success' : 
                donation.status === 'Delivered' ? 'bg-info' : 'bg-warning text-dark'
              }`}
            >
              {donation.status}
            </span>
          </td>
          <td>
            {donation.status === 'Accepted' ? 'Assigned' : '--'}
          </td>
          <td>
            {donation.status === 'Pending Pickup' && (
              <button
                className="btn btn-sm btn-outline-success"
                data-bs-toggle="modal"
                data-bs-target="#volunteerAssignModal"
                onClick={() => setSelectedDonation(donation)}
              >
                Accept
              </button>
            )}
          </td>
        </tr>
      ))}
    </tbody>
  </table>

  {/* Modal */}
  <div
    className="modal fade"
    id="volunteerAssignModal"
    tabIndex="-1"
    aria-labelledby="volunteerAssignModalLabel"
    aria-hidden="true"
  >
    <div className="modal-dialog">
      <div className="modal-content">
        <div className="modal-header">
          <h5 className="modal-title" id="volunteerAssignModalLabel">Assign Volunteer</h5>
          <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div className="modal-body">
          <select
            className="form-select"
            value={selectedVolunteer}
            onChange={(e) => setSelectedVolunteer(e.target.value)}
          >
            <option value="">Select a volunteer</option>
            {availableVolunteers.map((v) => (
              <option key={v._id} value={v._id}>
                {v.username}
              </option>
            ))}
          </select>
        </div>
        <div className="modal-footer">
          <button
            className="btn btn-primary"
            data-bs-dismiss="modal"
            onClick={handleAssignVolunteer}
            disabled={!selectedVolunteer}
          >
            Assign
          </button>
        </div>
      </div>
    </div>
  </div>
</div>


        {/* Volunteer Requests */}
        <div className="mt-5">
          <h4>Volunteer Join Requests</h4>
          {volunteerRequests.length === 0 ? (
            <p className="text-muted">No new volunteer requests.</p>
          ) : (
            volunteerRequests.map((v) => (
              <div key={v._id} className="card mb-3 border-warning">
                <div className="card-body">
                  <h5 className="card-title">{v.username}</h5>
                  <p>Email: {v.email}</p>
                  <div>
                    <button
                      className="btn btn-sm btn-success me-2"
                      onClick={() => handleVolunteerDecision(v._id, 'accept')}
                    >
                      Accept
                    </button>
                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleVolunteerDecision(v._id, 'reject')}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Available Volunteers */}
        <div className="mt-5">
          <h4>Available Volunteers</h4>
          {availableVolunteers.length === 0 ? (
            <p className="text-muted">No volunteers are currently available.</p>
          ) : (
            availableVolunteers.map((v) => (
              <div key={v._id} className="card mb-2 border-success">
                <div className="card-body">
                  <strong>{v.username}</strong> — {v.email}
                  <span className="badge bg-success float-end">Available</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default NGODashboard;
