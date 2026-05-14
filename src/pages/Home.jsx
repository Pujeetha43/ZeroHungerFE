import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <header className="bg-dark text-white p-3">
        <div className="container d-flex justify-content-between align-items-center">
          <h1 className="h4">Zero Hunger</h1>
          <nav>
            <Link to="/login" className="btn btn-outline-light me-2">Login</Link>
            <Link to="/register" className="btn btn-light">Register</Link>
          </nav>
        </div>
      </header>

      <section className="py-5 text-center bg-light">
        <div className="container">
          <h2 className="display-5 mb-3">Donate Extra Food, Feed the Hungry</h2>
          <p className="lead">Connecting food donors to NGOs to eliminate hunger in your city.</p>
          <div className="mt-4">
            <Link to="/login" className="btn btn-primary btn-lg me-3">Donate Food</Link>
            <Link to="/register" className="btn btn-outline-secondary btn-lg">Join as NGO</Link>
          </div>
        </div>
      </section>

      <section className="py-5">
        <div className="container text-center">
          <h3>How It Works</h3>
          <div className="row mt-4">
            <div className="col-md-4">
              <h5>1. Donor adds surplus food</h5>
              <p>Restaurants, hotels or individuals upload food details with location.</p>
            </div>
            <div className="col-md-4">
              <h5>2. NGO accepts & picks up</h5>
              <p>Nearby NGOs get notified, accept and collect food.</p>
            </div>
            <div className="col-md-4">
              <h5>3. Food is delivered</h5>
              <p>NGOs deliver food to those in need – homeless, shelters, or orphanages.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-dark text-white py-3 text-center">
        <div className="container">
          <small>© 2025 Zero Hunger | Built with MERN Stack</small>
        </div>
      </footer>
    </>
  );
};

export default Home;
