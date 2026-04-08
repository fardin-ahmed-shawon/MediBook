import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Building2,
  MapPin,
  DollarSign,
  Save,
  AlertCircle,
  CheckCircle,
  Edit2,
  Trash2
} from 'lucide-react';
import Swal from 'sweetalert2';
import {
  mockAppointments,
  mockUsers,
  mockDoctors,
  getUserById,
  getDoctorByUserId
} from '../../utils/mockData';

const DoctorSetup = () => {
  const { user } = useAuth();
  const [appointments, setAppointments] = useState(mockAppointments);
  const [formData, setFormData] = useState({
    hospital_name: '',
    hospital_location: '',
    chamber_location: '',
    visiting_fee: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  // Get doctor's current appointments
  const doctorAppointments = appointments.filter(apt => apt.doctor_user_id === user?.id);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'visiting_fee' ? parseFloat(value) || '' : value
    }));
  };

  const handleAddAppointment = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.hospital_name || !formData.hospital_location || !formData.visiting_fee) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Fields',
        text: 'Please fill in all required fields'
      });
      return;
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    if (editingId) {
      // Update appointment
      const updatedAppointments = appointments.map(apt =>
        apt.id === editingId
          ? {
              ...apt,
              hospital_name: formData.hospital_name,
              hospital_location: formData.hospital_location,
              chamber_location: formData.chamber_location,
              visiting_fee: formData.visiting_fee
            }
          : apt
      );
      setAppointments(updatedAppointments);
      setEditingId(null);
      setSuccessMessage('Appointment updated successfully!');
    } else {
      // Add new appointment
      const newAppointment = {
        id: Math.max(...appointments.map(a => a.id), 0) + 1,
        doctor_user_id: user?.id,
        hospital_name: formData.hospital_name,
        hospital_location: formData.hospital_location,
        chamber_location: formData.chamber_location,
        visiting_fee: formData.visiting_fee,
        created_at: new Date().toISOString().split('T')[0]
      };
      setAppointments([...appointments, newAppointment]);
      setSuccessMessage('Appointment location added successfully!');
    }

    // Reset form
    setFormData({
      hospital_name: '',
      hospital_location: '',
      chamber_location: '',
      visiting_fee: ''
    });

    // Clear success message after 3 seconds
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleEdit = (appointment) => {
    setFormData({
      hospital_name: appointment.hospital_name,
      hospital_location: appointment.hospital_location,
      chamber_location: appointment.chamber_location,
      visiting_fee: appointment.visiting_fee
    });
    setEditingId(appointment.id);
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Delete Appointment?',
      text: 'This will remove your appointment location. This action cannot be undone.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      confirmButtonText: 'Yes, delete it'
    }).then(result => {
      if (result.isConfirmed) {
        setAppointments(appointments.filter(apt => apt.id !== id));
        Swal.fire('Deleted!', 'Appointment location removed.', 'success');
      }
    });
  };

  const handleCancel = () => {
    setFormData({
      hospital_name: '',
      hospital_location: '',
      chamber_location: '',
      visiting_fee: ''
    });
    setEditingId(null);
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Appointment Setup</h1>
        <p className="text-gray-600 mt-2">Configure your hospital/clinic locations and appointment details</p>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
          <CheckCircle size={20} />
          {successMessage}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              {editingId ? 'Edit Appointment Location' : 'Add New Appointment Location'}
            </h2>

            <form onSubmit={handleAddAppointment} className="space-y-4">
              {/* Hospital Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Building2 className="inline mr-2" size={18} />
                  Hospital/Clinic Name *
                </label>
                <input
                  type="text"
                  name="hospital_name"
                  value={formData.hospital_name}
                  onChange={handleInputChange}
                  placeholder="e.g., City General Hospital"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Hospital Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="inline mr-2" size={18} />
                  Hospital Address *
                </label>
                <input
                  type="text"
                  name="hospital_location"
                  value={formData.hospital_location}
                  onChange={handleInputChange}
                  placeholder="e.g., 123 Medical Street, Downtown, City"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Chamber Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="inline mr-2" size={18} />
                  Chamber/Room Location
                </label>
                <input
                  type="text"
                  name="chamber_location"
                  value={formData.chamber_location}
                  onChange={handleInputChange}
                  placeholder="e.g., Room 201, 2nd Floor, Cardiology Wing"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Visiting Fee */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <DollarSign className="inline mr-2" size={18} />
                  Visiting Fee ($) *
                </label>
                <input
                  type="number"
                  name="visiting_fee"
                  value={formData.visiting_fee}
                  onChange={handleInputChange}
                  placeholder="Enter consulting fee"
                  step="0.01"
                  min="0"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 font-medium"
                >
                  <Save size={18} />
                  {editingId ? 'Update Location' : 'Add Location'}
                </button>
                {editingId && (
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors font-medium"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 h-fit">
          <div className="flex gap-3 mb-4">
            <AlertCircle className="text-blue-600 flex-shrink-0" size={24} />
            <div>
              <h3 className="font-semibold text-blue-900">Setup Tip</h3>
              <p className="text-sm text-blue-800 mt-1">
                You can add multiple appointment locations for your different hospitals or clinics.
              </p>
            </div>
          </div>
          <div className="mt-6 p-4 bg-white rounded border border-blue-100">
            <p className="text-sm text-gray-700">
              <strong>Next:</strong> Configure your availability schedule after adding locations.
            </p>
          </div>
        </div>
      </div>

      {/* Existing Appointments */}
      {doctorAppointments.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Your Appointment Locations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {doctorAppointments.map(appointment => (
              <div key={appointment.id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">{appointment.hospital_name}</h3>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEdit(appointment)}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(appointment.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="text-gray-400 flex-shrink-0 mt-1" size={18} />
                    <div>
                      <p className="text-sm text-gray-600">Hospital Address</p>
                      <p className="font-medium text-gray-900">{appointment.hospital_location}</p>
                    </div>
                  </div>

                  {appointment.chamber_location && (
                    <div className="flex items-start gap-3">
                      <Building2 className="text-gray-400 flex-shrink-0 mt-1" size={18} />
                      <div>
                        <p className="text-sm text-gray-600">Chamber Location</p>
                        <p className="font-medium text-gray-900">{appointment.chamber_location}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-start gap-3">
                    <DollarSign className="text-gray-400 flex-shrink-0 mt-1" size={18} />
                    <div>
                      <p className="text-sm text-gray-600">Visiting Fee</p>
                      <p className="font-medium text-gray-900">${appointment.visiting_fee.toFixed(2)}</p>
                    </div>
                  </div>
                </div>

                {/* View Schedules Link */}
                <button className="mt-4 w-full bg-blue-50 text-blue-600 py-2 px-4 rounded hover:bg-blue-100 transition-colors text-sm font-medium">
                  Configure Schedule →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {doctorAppointments.length === 0 && !editingId && (
        <div className="mt-12 text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
          <Building2 className="mx-auto text-gray-400 mb-3" size={48} />
          <p className="text-gray-600">No appointment locations added yet</p>
          <p className="text-sm text-gray-500">Add a location to get started</p>
        </div>
      )}
    </div>
  );
};

export default DoctorSetup;
