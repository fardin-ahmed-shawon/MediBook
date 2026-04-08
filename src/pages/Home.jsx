import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Shield, Bell } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-vh-100 bg-light">
      {/* Header */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold text-primary" href="#">
            MediBook
          </a>
          <div className="navbar-nav ms-auto">
            <Link to="/login" className="btn btn-primary">Login</Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-5 bg-primary text-white">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-4">
                Your Health, Our Priority
              </h1>
              <p className="lead mb-4">
                Book appointments with top doctors, manage your health records,
                and receive timely reminders all in one place.
              </p>
              <Link to="/login" className="btn btn-light btn-lg">
                Get Started
              </Link>
            </div>
            <div className="col-lg-6">
              <img
                src="/api/placeholder/600/400"
                alt="Healthcare"
                className="img-fluid rounded shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="display-5 fw-bold mb-3">Why Choose MediBook?</h2>
              <p className="lead text-muted">
                Experience healthcare booking like never before
              </p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <Calendar size={48} className="text-primary mb-3" />
                  <h5 className="card-title">Easy Booking</h5>
                  <p className="card-text text-muted">
                    Schedule appointments with your preferred doctors in just a few clicks.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <Users size={48} className="text-success mb-3" />
                  <h5 className="card-title">Expert Doctors</h5>
                  <p className="card-text text-muted">
                    Access to qualified healthcare professionals across multiple specialties.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <Shield size={48} className="text-info mb-3" />
                  <h5 className="card-title">Secure & Private</h5>
                  <p className="card-text text-muted">
                    Your health information is protected with enterprise-grade security.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <Bell size={48} className="text-warning mb-3" />
                  <h5 className="card-title">Smart Reminders</h5>
                  <p className="card-text text-muted">
                    Never miss an appointment with automated reminders and notifications.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Role-based Access Section */}
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row text-center mb-5">
            <div className="col-12">
              <h2 className="display-5 fw-bold mb-3">Built for Everyone</h2>
              <p className="lead text-muted">
                Different roles, same great experience
              </p>
            </div>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100 border-0 shadow">
                <div className="card-body text-center">
                  <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '60px', height: '60px'}}>
                    <Users size={30} />
                  </div>
                  <h5 className="card-title">For Patients</h5>
                  <ul className="list-unstyled text-start">
                    <li className="mb-2">✓ Book appointments online</li>
                    <li className="mb-2">✓ View medical history</li>
                    <li className="mb-2">✓ Receive appointment reminders</li>
                    <li className="mb-2">✓ Access telemedicine</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow">
                <div className="card-body text-center">
                  <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '60px', height: '60px'}}>
                    <Shield size={30} />
                  </div>
                  <h5 className="card-title">For Doctors</h5>
                  <ul className="list-unstyled text-start">
                    <li className="mb-2">✓ Manage schedules</li>
                    <li className="mb-2">✓ View patient appointments</li>
                    <li className="mb-2">✓ Set availability</li>
                    <li className="mb-2">✓ Access patient records</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card h-100 border-0 shadow">
                <div className="card-body text-center">
                  <div className="bg-info text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '60px', height: '60px'}}>
                    <Bell size={30} />
                  </div>
                  <h5 className="card-title">For Administrators</h5>
                  <ul className="list-unstyled text-start">
                    <li className="mb-2">✓ User management</li>
                    <li className="mb-2">✓ System monitoring</li>
                    <li className="mb-2">✓ Appointment oversight</li>
                    <li className="mb-2">✓ Generate reports</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-4">
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <h5 className="mb-3">MediBook</h5>
              <p>Your trusted healthcare appointment booking platform.</p>
            </div>
            <div className="col-md-6 text-md-end">
              <p className="mb-0">© 2024 MediBook. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;