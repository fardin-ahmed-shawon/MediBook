import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  mockUsers,
  mockDoctors,
  mockSpecializedCategories
} from '../utils/mockData';
import Swal from 'sweetalert2';
import { Stethoscope, User, Users } from 'lucide-react';

const Register = () => {
  const [userType, setUserType] = useState('patient');
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    specialization: '',
    experience: ''
  });
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleUserTypeChange = (selectedType) => {
    setUserType(selectedType);
    setFormData({
      ...formData,
      specialization: selectedType === 'doctor' ? formData.specialization : '',
      experience: selectedType === 'doctor' ? formData.experience : ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (formData.password !== formData.confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Password Mismatch',
        text: 'Passwords do not match'
      });
      return;
    }

    if (formData.password.length < 6) {
      Swal.fire({
        icon: 'error',
        title: 'Weak Password',
        text: 'Password must be at least 6 characters long'
      });
      return;
    }

    if (userType === 'doctor' && !formData.specialization) {
      Swal.fire({
        icon: 'error',
        title: 'Specialization Required',
        text: 'Please select your specialization'
      });
      return;
    }

    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Check if email already exists
      const existingUser = mockUsers.find(u => u.email === formData.email);
      if (existingUser) {
        Swal.fire({
          icon: 'error',
          title: 'Email Already Exists',
          text: 'An account with this email already exists'
        });
        setLoading(false);
        return;
      }

      // Create new user
      const newUserId = Math.max(...mockUsers.map(u => u.id)) + 1;
      const newUser = {
        id: newUserId,
        full_name: formData.full_name,
        email: formData.email,
        password_hashed: formData.password,
        user_type: userType,
        phone: formData.phone,
        created_at: new Date().toISOString().split('T')[0]
      };

      // Add to mock data
      mockUsers.push(newUser);

      // If doctor, also create doctor record
      if (userType === 'doctor') {
        const specialty = mockSpecializedCategories.find(
          cat => cat.name === formData.specialization
        );

        const newDoctorId = Math.max(...mockDoctors.map(d => d.id), 0) + 1;
        const newDoctor = {
          id: newDoctorId,
          user_id: newUserId,
          specialized_area: specialty?.id || 1,
          years_of_experience: parseInt(formData.experience) || 0
        };
        mockDoctors.push(newDoctor);
      }

      const { password_hashed, ...userWithoutPassword } = newUser;
      // Add user_type for backward compatibility
      userWithoutPassword.role = userType;
      login(userWithoutPassword);

      Swal.fire({
        icon: 'success',
        title: 'Account Created!',
        text: `Welcome to MediBook, ${formData.full_name}!`,
        timer: 2000,
        showConfirmButton: false
      });

      navigate('/dashboard');
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Registration Failed',
        text: 'Something went wrong. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
      <div className="w-full max-w-2xl">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="text-center mb-6">
            <Stethoscope size={48} className="text-blue-600 mb-3" />
            <h2 className="text-2xl font-bold text-blue-600">Create Account</h2>
            <p className="text-gray-600">Join MediBook as a Patient or Doctor</p>
          </div>

          {/* User Type Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div
              className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${userType === 'patient' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
              onClick={() => handleUserTypeChange('patient')}
            >
              <div className="text-center">
                <User size={32} className={`mb-2 mx-auto ${userType === 'patient' ? 'text-blue-600' : 'text-gray-400'}`} />
                <h6 className={`font-semibold ${userType === 'patient' ? 'text-blue-600' : 'text-gray-600'}`}>
                  Patient
                </h6>
                <small className="text-gray-500">Book appointments</small>
              </div>
            </div>
            <div
              className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${userType === 'doctor' ? 'border-blue-500 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}
              onClick={() => handleUserTypeChange('doctor')}
            >
              <div className="text-center">
                <Users size={32} className={`mb-2 mx-auto ${userType === 'doctor' ? 'text-blue-600' : 'text-gray-400'}`} />
                <h6 className={`font-semibold ${userType === 'doctor' ? 'text-blue-600' : 'text-gray-600'}`}>
                  Doctor
                </h6>
                <small className="text-gray-500">Manage patients</small>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  id="full_name"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                />
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />
            </div>

            {userType === 'doctor' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="specialization" className="block text-sm font-medium text-gray-700 mb-1">
                    Specialization
                  </label>
                  <select
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    id="specialization"
                    name="specialization"
                    value={formData.specialization}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select your specialization</option>
                    {mockSpecializedCategories.map(category => (
                      <option key={category.id} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    id="experience"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="0"
                    min="0"
                  />
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                />
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-1">
                  Confirm Password
                </label>
                <input
                  type="password"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 font-medium"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2 inline-block"></span>
                  Creating Account...
                </>
              ) : (
                `Create ${userType === 'doctor' ? 'Doctor' : 'Patient'} Account`
              )}
            </button>
          </form>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link to="/login" className="text-blue-600 hover:text-blue-800 font-medium">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;