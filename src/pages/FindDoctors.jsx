import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Search,
  Star,
  MapPin,
  DollarSign,
  Award,
  Heart,
  ArrowRight,
  Filter,
  Stethoscope,
  Clock
} from 'lucide-react';
import {
  mockDoctors,
  mockAppointments,
  mockSpecializedCategories,
  getUserById,
  getSpecialtyById
} from '../utils/mockData';
import Swal from 'sweetalert2';

const FindDoctors = () => {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [favorites, setFavorites] = useState([]);

  // Get all doctors with details
  const allDoctors = useMemo(() => {
    return mockDoctors.map(doctor => {
      const doctorUser = getUserById(doctor.user_id);
      const specialty = getSpecialtyById(doctor.specialized_area);
      const appointment = mockAppointments.find(apt => apt.doctor_user_id === doctor.user_id);
      
      return {
        ...doctor,
        doctorUser,
        specialty,
        appointment,
        rating: (4.5 + Math.random() * 0.5).toFixed(1),
        reviewCount: Math.floor(Math.random() * 100) + 20
      };
    });
  }, []);

  // Filter and search doctors
  const filteredDoctors = useMemo(() => {
    let filtered = allDoctors;

    // Search by name or specialty
    if (searchQuery) {
      filtered = filtered.filter(doc =>
        doc.doctorUser?.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.specialty?.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by specialty
    if (selectedSpecialty) {
      filtered = filtered.filter(doc => doc.specialized_area === parseInt(selectedSpecialty));
    }

    // Sort
    if (sortBy === 'rating') {
      filtered = filtered.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'experience') {
      filtered = filtered.sort((a, b) => b.years_of_experience - a.years_of_experience);
    } else if (sortBy === 'fee') {
      filtered = filtered.sort((a, b) => a.appointment?.visiting_fee - b.appointment?.visiting_fee);
    }

    return filtered;
  }, [allDoctors, searchQuery, selectedSpecialty, sortBy]);

  const toggleFavorite = (doctorId) => {
    setFavorites(prev =>
      prev.includes(doctorId)
        ? prev.filter(id => id !== doctorId)
        : [...prev, doctorId]
    );
  };

  const handleBookAppointment = (doctor) => {
    if (!isAuthenticated) {
      Swal.fire({
        icon: 'warning',
        title: 'Login Required',
        text: 'Please login to book an appointment',
        confirmButtonText: 'Go to Login'
      }).then(result => {
        if (result.isConfirmed) {
          navigate('/login');
        }
      });
      return;
    }

    if (user?.role !== 'patient') {
      Swal.fire({
        icon: 'error',
        title: 'Access Denied',
        text: 'Only patients can book appointments'
      });
      return;
    }

    // Navigate to booking with doctor info
    navigate('/dashboard/book', { state: { doctorId: doctor.id } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white shadow-sm sticky top-0 z-10">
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
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-2">Find Your Doctor</h1>
          <p className="text-blue-100">Search and filter through our network of qualified healthcare professionals</p>
        </div>
      </section>

      {/* Search and Filters */}
      <section className="py-8 bg-white border-b sticky top-16 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Search className="inline mr-2" size={18} />
                Search Doctor or Specialty
              </label>
              <input
                type="text"
                placeholder="Dr. Sarah Johnson, Cardiology..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Specialty Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Filter className="inline mr-2" size={18} />
                Specialty
              </label>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">All Specialties</option>
                {mockSpecializedCategories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="rating">Highest Rating</option>
                <option value="experience">Most Experience</option>
                <option value="fee">Lowest Fee</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Count */}
          <div className="mb-6">
            <p className="text-gray-600">
              Found <span className="font-semibold text-lg">{filteredDoctors.length}</span> doctors
            </p>
          </div>

          {/* Doctors Grid */}
          {filteredDoctors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDoctors.map(doctor => (
                <div key={doctor.id} className="bg-white rounded-lg shadow hover:shadow-xl transition-all overflow-hidden border border-gray-100">
                  {/* Header */}
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-24 relative">
                    <button
                      onClick={() => toggleFavorite(doctor.id)}
                      className="absolute top-3 right-3 p-2 bg-white rounded-full hover:bg-gray-100 transition-colors shadow"
                    >
                      <Heart
                        size={20}
                        className={`${
                          favorites.includes(doctor.id)
                            ? 'fill-red-500 text-red-500'
                            : 'text-gray-400'
                        }`}
                      />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="px-6 pb-6">
                    {/* Profile Section */}
                    <div className="text-center -mt-12 mb-4">
                      <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                        {doctor.doctorUser?.full_name?.charAt(0)}
                      </div>
                    </div>

                    {/* Name and Specialty */}
                    <h3 className="text-lg font-bold text-gray-900 text-center mb-1">
                      {doctor.doctorUser?.full_name}
                    </h3>
                    <p className="text-sm text-blue-600 text-center font-semibold mb-3">
                      {doctor.specialty?.name}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={`${
                              i < Math.floor(doctor.rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-semibold text-gray-700">{doctor.rating}</span>
                      <span className="text-xs text-gray-500">({doctor.reviewCount})</span>
                    </div>

                    {/* Experience */}
                    <div className="flex items-center justify-center text-gray-600 text-sm mb-4 gap-2">
                      <Award size={16} />
                      {doctor.years_of_experience} years experience
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-200 my-4"></div>

                    {/* Location */}
                    <div className="mb-4">
                      <div className="flex items-start gap-2 text-sm text-gray-600">
                        <MapPin size={16} className="mt-0.5 flex-shrink-0 text-blue-600" />
                        <div>
                          <p className="font-semibold text-gray-800">{doctor.appointment?.hospital_name}</p>
                          <p className="text-xs text-gray-500">{doctor.appointment?.chamber_location}</p>
                        </div>
                      </div>
                    </div>

                    {/* Fee */}
                    <div className="flex items-center justify-between mb-5 bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center text-gray-700 font-semibold">
                        <DollarSign size={18} className="mr-1" />
                        {doctor.appointment?.visiting_fee}
                      </div>
                      <span className="text-xs text-gray-500">per visit</span>
                    </div>

                    {/* Book Button */}
                    <button
                      onClick={() => handleBookAppointment(doctor)}
                      className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 font-semibold shadow-md hover:shadow-lg"
                    >
                      Book Appointment
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <Stethoscope className="mx-auto text-gray-400 mb-4" size={48} />
              <p className="text-gray-600 text-lg font-medium mb-2">No doctors found</p>
              <p className="text-gray-500 mb-6">Try adjusting your search or filter criteria</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedSpecialty('');
                }}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      {!isAuthenticated && (
        <section className="py-16 bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Book Your Appointment?</h2>
            <p className="text-blue-100 mb-8">Create your account to start booking appointments with our qualified doctors.</p>
            <Link to="/register" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block">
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
                <Stethoscope size={24} className="mr-2" />
                <h5 className="text-lg font-semibold">MediBook</h5>
              </div>
              <p className="text-gray-400">Your trusted healthcare appointment booking platform.</p>
            </div>
            <div className="text-right text-gray-400">
              <p>© 2024 MediBook. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default FindDoctors;