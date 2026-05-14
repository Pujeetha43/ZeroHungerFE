import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Home = () => {
  return (
    <>
      <Navbar />
      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">
                Donate Extra Food,<br />
                <span className="text-warning">Feed the Hungry</span>
              </h1>
              <p className="lead mb-4">
                Connecting food donors to NGOs to eliminate hunger in your city.
                Join our mission to reduce food waste and fight hunger.
              </p>
              <div className="d-flex gap-3">
                <Link to="/register" className="btn btn-light btn-lg px-4">
                  Join as Donor
                </Link>
                <Link to="/register" className="btn btn-outline-light btn-lg px-4">
                  Join as NGO
                </Link>
              </div>
            </div>
            <div className="col-lg-6">
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600"
                alt="Food donation"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="display-5 mb-4">Our Mission</h2>
          <p className="lead mb-5">
            Zero Hunger is a platform that connects generous donors with dedicated NGOs
            to ensure no edible food goes to waste while feeding those in need.
          </p>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <div className="text-primary mb-3">
                    <i className="fas fa-utensils fa-3x"></i>
                  </div>
                  <h5 className="card-title">Reduce Food Waste</h5>
                  <p className="card-text">
                    Help restaurants, hotels, and individuals donate surplus food
                    that would otherwise go to waste.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <div className="text-success mb-3">
                    <i className="fas fa-hand-holding-heart fa-3x"></i>
                  </div>
                  <h5 className="card-title">Feed Communities</h5>
                  <p className="card-text">
                    Support NGOs in delivering nutritious meals to homeless shelters,
                    orphanages, and families in need.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body">
                  <div className="text-warning mb-3">
                    <i className="fas fa-users fa-3x"></i>
                  </div>
                  <h5 className="card-title">Build Community</h5>
                  <p className="card-text">
                    Connect volunteers, donors, and NGOs in a collaborative effort
                    to create a hunger-free community.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-5">
        <div className="container">
          <h2 className="display-5 text-center mb-5">How It Works</h2>
          <div className="row g-4">
            <div className="col-md-4 text-center">
              <div className="mb-4">
                <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center" style={{width: '80px', height: '80px'}}>
                  <span className="h3 mb-0">1</span>
                </div>
              </div>
              <h4>Donate Food</h4>
              <p className="text-muted">
                Restaurants, hotels, or individuals upload food details with photos,
                quantity, and pickup location.
              </p>
            </div>
            <div className="col-md-4 text-center">
              <div className="mb-4">
                <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center" style={{width: '80px', height: '80px'}}>
                  <span className="h3 mb-0">2</span>
                </div>
              </div>
              <h4>NGO Accepts</h4>
              <p className="text-muted">
                Nearby NGOs review and accept donations, then assign volunteers
                for pickup and delivery.
              </p>
            </div>
            <div className="col-md-4 text-center">
              <div className="mb-4">
                <div className="bg-warning text-white rounded-circle d-inline-flex align-items-center justify-content-center" style={{width: '80px', height: '80px'}}>
                  <span className="h3 mb-0">3</span>
                </div>
              </div>
              <h4>Food Delivered</h4>
              <p className="text-muted">
                Volunteers pick up food and deliver it to those in need,
                with photo proof at every step.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-5 bg-primary text-white">
        <div className="container text-center">
          <h2 className="display-5 mb-5">Our Impact</h2>
          <div className="row g-4">
            <div className="col-md-3">
              <div className="h1 mb-2">10,000+</div>
              <p className="mb-0">Meals Served</p>
            </div>
            <div className="col-md-3">
              <div className="h1 mb-2">500+</div>
              <p className="mb-0">Active Donors</p>
            </div>
            <div className="col-md-3">
              <div className="h1 mb-2">50+</div>
              <p className="mb-0">Partner NGOs</p>
            </div>
            <div className="col-md-3">
              <div className="h1 mb-2">200+</div>
              <p className="mb-0">Volunteers</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="display-5 mb-4">Ready to Make a Difference?</h2>
          <p className="lead mb-4">
            Join thousands of donors, volunteers, and NGOs working together
            to eliminate hunger and reduce food waste.
          </p>
          <div className="d-flex justify-content-center gap-3">
            <Link to="/register" className="btn btn-primary btn-lg px-5">
              Get Started
            </Link>
            <Link to="/login" className="btn btn-outline-primary btn-lg px-5">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-4">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h5>Zero Hunger</h5>
              <p>Fighting hunger, one meal at a time.</p>
            </div>
            <div className="col-md-6 text-md-end">
              <p className="mb-0">© 2025 Zero Hunger | Built with MERN Stack</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;
