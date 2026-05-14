import React from 'react';
import Navbar from '../components/Navbar';

const SponsorDashboard = () => {
  return (
    <>
      <Navbar />
      <div className="container mt-4">
        <h2 className="text-center mb-4">Welcome to the Sponsor Dashboard</h2>

        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">Sponsored Donations</h5>
                <p className="card-text">View the list of food donations or events you've supported.</p>
                <button className="btn btn-primary w-100">View Sponsorships</button>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">New Sponsorship</h5>
                <p className="card-text">Choose a campaign or NGO to sponsor food collection or logistics.</p>
                <button className="btn btn-success w-100">Sponsor Now</button>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">Track Impact</h5>
                <p className="card-text">See how your sponsorships are making a difference in real time.</p>
                <button className="btn btn-info w-100">Track Impact</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SponsorDashboard;
