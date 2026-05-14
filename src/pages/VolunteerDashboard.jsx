import React from 'react';
import Navbar from '../components/Navbar';

const VolunteerDashboard = () => {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h1>Volunteer Dashboard</h1>
        <p>Track your assigned pickups and deliveries, and view your impact.</p>

        <div className="row mt-4">
          {/* Stats Cards */}
          <div className="col-md-4 mb-3">
            <div className="card text-white bg-primary">
              <div className="card-body">
                <h5 className="card-title">Assigned Pickups</h5>
                <p className="card-text fs-3">7</p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card text-white bg-success">
              <div className="card-body">
                <h5 className="card-title">Completed Deliveries</h5>
                <p className="card-text fs-3">15</p>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-3">
            <div className="card text-white bg-info">
              <div className="card-body">
                <h5 className="card-title">Certificates Earned</h5>
                <p className="card-text fs-3">3</p>
              </div>
            </div>
          </div>
        </div>

        {/* Assigned Tasks Table */}
        <h3 className="mt-5">Your Assigned Tasks</h3>
        <table className="table table-striped mt-3">
          <thead>
            <tr>
              <th>Donor</th>
              <th>Pickup Location</th>
              <th>Food Type</th>
              <th>Pickup Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {/* Example data rows */}
            <tr>
              <td>Green Leaf Hostel</td>
              <td>Koramangala, Bangalore</td>
              <td>Vegetarian Meals</td>
              <td>10:00 AM</td>
              <td><span className="badge bg-warning text-dark">Pending</span></td>
            </tr>
            <tr>
              <td>Sunrise Hotel</td>
              <td>Indiranagar, Bangalore</td>
              <td>Snacks</td>
              <td>2:00 PM</td>
              <td><span className="badge bg-success">Completed</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  );
};

export default VolunteerDashboard;
