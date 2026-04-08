import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { mockDoctors } from '../utils/mockData';
import { Star, Clock, MapPin, Calendar, User } from 'lucide-react';
import Swal from 'sweetalert2';

const FindDoctors = () => {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialization, setSelectedSpecialization] = useState('');

  const filteredDoctors = mockDoctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialization = !selectedSpecialization || doctor.specialization === selectedSpecialization;
    return matchesSearch && matchesSpecialization;
  });

  const specializations = [...new Set(mockDoctors.map(doctor => doctor.specialization))];

  const handleBookAppointment = (doctor) => {
    if (!isAuthenticated) {
      Swal.fire({
        icon: 'info',
        title: 'Login Required',
        text: 'Please sign in to book an appointment',
        confirmButtonText: 'Sign In',
        showCancelButton: true
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/login');
        }
      });
      return;
    }

    if (user.role !== 'patient') {
      Swal.fire({
        icon: 'warning',
        title: 'Access Denied',
        text: 'Only patients can book appointments'
      });
      return;
    }

    // Navigate to booking page with doctor info
    navigate('/dashboard/book', { state: { selectedDoctor: doctor } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center font-bold text-blue-600">
                <User size={24} className="mr-2" />
                MediBook
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-4">
              <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
              <Link to="/find-doctors" className="text-blue-600 font-semibold">Find Doctors</Link>
              {!isAuthenticated ? (
                <>
                  <Link to="/login" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Sign In</Link>
                  <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Create Account</Link>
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

      {/* Search and Filter Section */}
      <section className="py-4 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <input
                type="text"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                placeholder="Search doctors by name or specialization..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <select
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg"
                value={selectedSpecialization}
                onChange={(e) => setSelectedSpecialization(e.target.value)}
              >
                <option value="">All Specializations</option>
                {specializations.map(spec => (
                  <option key={spec} value={spec}>{spec}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Find Your Doctor</h2>
            <p className="text-gray-600">Browse our qualified healthcare professionals</p>
          </div>

          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredDoctors.map(doctor => (
                <div key={doctor.id} className="bg-white rounded-lg shadow-sm p-6">
<div className="flex items-center mb-4">
                    <div className="bg-blue-600 text-white rounded-full flex items-center justify-center mr-3 w-12 h-12">
                      <User size={24} />
                    </div>
                    <div>
                      <h5 className="text-lg font-semibold mb-0">Dr. {doctor.name}</h5>
                      <p className="text-blue-600 mb-0">{doctor.specialization}</p>
                        </div>
                      </div>

<div className="mb-4">
                    <div className="flex items-center mb-2">
                      <Star size={16} className="text-yellow-500 mr-1" />
                      <span className="font-bold">{doctor.rating}</span>
                      <span className="text-gray-500 ml-1">({doctor.experience} years exp)</span>
                        </div>
                      </div>

<div className="mb-4">
                    <h6 className="font-semibold mb-2">Available Times:</h6>
                    <div className="space-y-2">
                      {doctor.availability.slice(0, 3).map((day, index) => (
                        <div key={index}>
                          <small className="text-gray-500 block">{day.day}:</small>
                          <div className="flex flex-wrap gap-1">
                            {day.slots.slice(0, 2).map((slot, slotIndex) => (
                              <span key={slotIndex} className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm">
                                {slot}
                              </span>
                            ))}
                            {day.slots.length > 2 && (
                              <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm">
                                    +{day.slots.length - 2} more
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

<div className="flex items-center mb-4">
                    <span className="font-bold text-green-600 text-xl">$150</span>
                    <span className="text-gray-500 ml-1">/ consultation</span>
                      </div>

                      <button
                        className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center justify-center"
                        onClick={() => handleBookAppointment(doctor)}
                      >
                        <Calendar size={16} className="mr-2" />
                        {isAuthenticated && user?.role === 'patient' ? 'Book Appointment' : 'Sign In to Book'}
                      </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <User size={64} className="text-gray-400 mb-4" />
              <h4 className="text-gray-600 text-xl">No doctors found</h4>
              <p className="text-gray-500">Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="py-20 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Book Your Appointment?</h2>
            <p className="text-xl mb-8">
              Create your account to start booking appointments with our qualified doctors.
            </p>
            <Link to="/register" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100">
              Create Account
            </Link>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <User size={24} className="mr-2" />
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

export default FindDoctors;