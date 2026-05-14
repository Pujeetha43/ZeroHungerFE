import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import API from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const loadAllData = async () => {
      try {
        setLoading(true);
        // Execute all fetches in parallel for efficiency
        await Promise.all([fetchStats(), fetchUsers(), fetchDonations()]);
      } catch (err) {
        console.error('Error loading dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadAllData();
  }, []);

  const fetchStats = async () => {
    const res = await API.get('/admin/stats');
    setStats(res.data);
  };

  const fetchUsers = async () => {
    const res = await API.get('/admin/users');
    setUsers(res.data);
  };

  const fetchDonations = async () => {
    const res = await API.get('/donations');
    setDonations(res.data);
  };

  const handleUserAction = async (userId, action) => {
    try {
      if (action === 'delete') {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        await API.delete(`/admin/users/${userId}`);
        setUsers(users.filter((u) => u._id !== userId));
      } else if (action === 'block' || action === 'unblock') {
        const isBlocked = action === 'block';
        await API.put(`/admin/users/${userId}/status`, { isBlocked });
        setUsers(
          users.map((u) => (u._id === userId ? { ...u, isBlocked } : u))
        );
      }
    } catch (err) {
      console.error('Error updating user:', err);
      alert('Failed to update user');
    }
  };

  const filteredUsers = users.filter(
    (user) =>
      user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container mt-5">
          <div className="text-center">
            <div className="spinner-border text-primary" role="status"></div>
            <p className="mt-2">Loading Admin Dashboard...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2 className="mb-4">Admin Dashboard</h2>

        {/* Stats Cards */}
        <div className="row mb-4">
          <div className="col-md-3 mb-3">
            <div className="card text-white bg-primary shadow-sm">
              <div className="card-body">
                <h5>Total Users</h5>
                <h3>{stats.users?.total || 0}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card text-white bg-success shadow-sm">
              <div className="card-body">
                <h5>Total Donations</h5>
                <h3>{stats.donations?.total || 0}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card text-white bg-warning shadow-sm">
              <div className="card-body">
                <h5>Active Deliveries</h5>
                <h3>{stats.deliveries?.total || 0}</h3>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card text-white bg-info shadow-sm">
              <div className="card-body">
                <h5>Food Saved (kg)</h5>
                <h3>{stats.impact?.totalFoodDonated || 0}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* User Management Section */}
        <div className="card shadow-sm mb-5">
          <div className="card-header bg-white">
            <h4 className="mb-0">User Management</h4>
          </div>
          <div className="card-body">
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Search users by name or role (e.g. 'ngo', 'volunteer')..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                  <tr>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((user) => (
                      <tr key={user._id}>
                        <td><strong>{user.username}</strong></td>
                        <td>{user.email}</td>
                        <td>
                          <span className={`badge bg-${user.role === 'admin' ? 'danger' : user.role === 'ngo' ? 'success' : user.role === 'volunteer' ? 'warning text-dark' : 'primary'}`}>
                            {user.role}
                          </span>
                        </td>
                        <td>
                          <span className={`badge ${user.isBlocked ? 'bg-danger' : 'bg-success'}`}>
                            {user.isBlocked ? 'Blocked' : 'Active'}
                          </span>
                        </td>
                        <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                        <td>
                          {user.role !== 'admin' && (
                            <div className="btn-group">
                              <button
                                className={`btn btn-sm ${user.isBlocked ? 'btn-outline-success' : 'btn-outline-warning'}`}
                                onClick={() => handleUserAction(user._id, user.isBlocked ? 'unblock' : 'block')}
                              >
                                {user.isBlocked ? 'Unblock' : 'Block'}
                              </button>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleUserAction(user._id, 'delete')}
                              >
                                Delete
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="6" className="text-center text-muted">No users found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Recent Donations Section */}
        <div className="card shadow-sm mb-5">
          <div className="card-header bg-white">
            <h4 className="mb-0">Recent Donations</h4>
          </div>
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover">
                <thead className="table-light">
                  <tr>
                    <th>Food Type</th>
                    <th>Quantity</th>
                    <th>Donor</th>
                    <th>Location</th>
                    <th>Status</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.length > 0 ? (
                    donations.slice(0, 10).map((donation) => (
                      <tr key={donation._id}>
                        <td>{donation.foodType}</td>
                        <td>{donation.quantity} {donation.quantityUnit}</td>
                        <td>{donation.donorId?.username || 'Unknown'}</td>
                        <td>{donation.pickupLocation}</td>
                        <td>
                          <span className={`badge bg-${donation.status === 'Delivered' ? 'success' : donation.status === 'Accepted' ? 'info' : 'warning'}`}>
                            {donation.status}
                          </span>
                        </td>
                        <td>{new Date(donation.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="6" className="text-center text-muted">No donations found.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Platform Analytics Cards */}
        <div className="row mb-5">
          <div className="col-md-6">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">User Distribution</h5>
              </div>
              <div className="card-body">
                <ul className="list-group list-group-flush">
                  <li className="list-group-item d-flex justify-content-between align-items-center">Donors <span className="badge bg-primary rounded-pill">{stats.users?.donors || 0}</span></li>
                  <li className="list-group-item d-flex justify-content-between align-items-center">NGOs <span className="badge bg-success rounded-pill">{stats.users?.ngos || 0}</span></li>
                  <li className="list-group-item d-flex justify-content-between align-items-center">Volunteers <span className="badge bg-warning text-dark rounded-pill">{stats.users?.volunteers || 0}</span></li>
                  <li className="list-group-item d-flex justify-content-between align-items-center">Sponsors <span className="badge bg-info rounded-pill">{stats.users?.sponsors || 0}</span></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="card h-100 shadow-sm border-0">
              <div className="card-header bg-success text-white">
                <h5 className="mb-0">Donation Analytics</h5>
              </div>
              <div className="card-body">
                <p><strong>Total Recorded:</strong> {stats.donations?.total || 0}</p>
                <p><strong>Pending:</strong> {stats.donations?.pending || 0}</p>
                <p><strong>Completed:</strong> {stats.donations?.completed || 0}</p>
                <div className="mt-3">
                  <h6>Success Rate</h6>
                  <div className="progress">
                    <div 
                      className="progress-bar bg-success" 
                      role="progressbar" 
                      style={{ width: `${stats.donations?.total ? Math.round((stats.donations.completed / stats.donations.total) * 100) : 0}%` }}
                    >
                      {stats.donations?.total ? Math.round((stats.donations.completed / stats.donations.total) * 100) : 0}%
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;