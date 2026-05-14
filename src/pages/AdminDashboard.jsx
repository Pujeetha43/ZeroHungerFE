import React from 'react';
import Navbar from '../components/Navbar';

const AdminDashboard = () => {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2>Welcome, Admin!</h2>

        {/* Stats Cards */}
        <div className="row my-4">
          <div className="col-md-3 mb-3">
            <div className="card text-white bg-primary p-3">
              <h5>Total Donors</h5>
              <h3>150</h3>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card text-white bg-success p-3">
              <h5>Total NGOs</h5>
              <h3>45</h3>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card text-white bg-warning p-3">
              <h5>Total Volunteers</h5>
              <h3>120</h3>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card text-white bg-info p-3">
              <h5>Total Sponsors</h5>
              <h3>30</h3>
            </div>
          </div>
        </div>

        {/* User Management Section */}
        <div className="my-4">
          <h4>User Management</h4>
          <input
            type="text"
            className="form-control mb-3"
            placeholder="Search users by name or role"
          />
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Username</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* Placeholder rows */}
              <tr>
                <td>john_doe</td>
                <td>john@example.com</td>
                <td>donor</td>
                <td>
                  <button className="btn btn-sm btn-primary me-2">View</button>
                  <button className="btn btn-sm btn-warning me-2">Edit</button>
                  <button className="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
              <tr>
                <td>ngo_helper</td>
                <td>ngo@example.com</td>
                <td>ngo</td>
                <td>
                  <button className="btn btn-sm btn-primary me-2">View</button>
                  <button className="btn btn-sm btn-warning me-2">Edit</button>
                  <button className="btn btn-sm btn-danger">Delete</button>
                </td>
              </tr>
              {/* Add more dummy rows as needed */}
            </tbody>
          </table>
        </div>

        {/* Recent Activities Section */}
        <div className="my-4">
          <h4>Recent Activities</h4>
          <ul className="list-group">
            <li className="list-group-item">New volunteer registered: jane_volunteer</li>
            <li className="list-group-item">NGO registered: Helping Hands</li>
            <li className="list-group-item">Donor john_doe made a donation</li>
            {/* More dummy items */}
          </ul>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
