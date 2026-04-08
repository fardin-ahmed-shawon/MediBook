import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Calendar, Users, Shield, Bell, Stethoscope, Clock, Star } from 'lucide-react';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleCreateAccount = () => {
    navigate('/register');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center font-bold text-blue-600">
                <Stethoscope size={24} className="mr-2" />
                MediBook
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
              <Link to="/find-doctors" className="text-gray-700 hover:text-blue-600">Find Doctors</Link>
              {!isAuthenticated ? (
                <>
                  <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Sign In</Link>
                  <button onClick={handleCreateAccount} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Create Account</button>
                </>
              ) : (
                <Link to="/dashboard" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Dashboard</Link>
              )}
            </div>
            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button className="text-gray-700 hover:text-blue-600">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6">
                Your Health, Our Priority
              </h1>
              <p className="text-xl mb-8">
                Book appointments with top doctors, manage your health records,
                and receive timely reminders all in one place.
              </p>
              <div className="flex gap-4">
                <Link to="/find-doctors" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">
                  Find Doctors
                </Link>
                {!isAuthenticated && (
                  <button onClick={handleCreateAccount} className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600">
                    Get Started
                  </button>
                )}
              </div>
            </div>
            <div className="text-center">
              <Stethoscope size={200} className="text-white opacity-75 mx-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold mb-4">Why Choose MediBook?</h2>
            <p className="text-xl text-gray-600">
              Experience healthcare booking like never before
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <Calendar size={48} className="text-blue-600 mb-4 mx-auto" />
              <h5 className="text-xl font-semibold mb-2">Easy Booking</h5>
              <p className="text-gray-600">
                Schedule appointments with your preferred doctors in just a few clicks.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <Users size={48} className="text-green-600 mb-4 mx-auto" />
              <h5 className="text-xl font-semibold mb-2">Expert Doctors</h5>
              <p className="text-gray-600">
                Access to qualified healthcare professionals across multiple specialties.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <Shield size={48} className="text-cyan-600 mb-4 mx-auto" />
              <h5 className="text-xl font-semibold mb-2">Secure & Private</h5>
              <p className="text-gray-600">
                Your health information is protected with enterprise-grade security.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <Bell size={48} className="text-yellow-600 mb-4 mx-auto" />
              <h5 className="text-xl font-semibold mb-2">Smart Reminders</h5>
              <p className="text-gray-600">
                Never miss an appointment with automated reminders and notifications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600">500+</div>
              <p className="text-gray-600">Doctors Available</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-600">10K+</div>
              <p className="text-gray-600">Happy Patients</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-cyan-600">50K+</div>
              <p className="text-gray-600">Appointments Booked</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-yellow-600">24/7</div>
              <p className="text-gray-600">Support Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8">
            Join thousands of patients who trust MediBook for their healthcare needs.
          </p>
          {!isAuthenticated ? (
            <button onClick={handleCreateAccount} className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">
              Create Your Account
            </button>
          ) : (
            <Link to="/dashboard" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">
              Go to Dashboard
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Stethoscope size={24} className="mr-2" />
                <h5 className="text-lg font-semibold">MediBook</h5>
              </div>
              <p>Your trusted healthcare appointment booking platform.</p>
            </div>
            <div className="text-right">
              <p>© 2024 MediBook. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;