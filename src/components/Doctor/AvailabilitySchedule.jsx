import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  Calendar,
  Clock,
  Plus,
  Trash2,
  Save,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import Swal from 'sweetalert2';
import {
  mockAppointmentSchedules,
  mockAppointments,
  getUserById
} from '../../utils/mockData';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const AvailabilitySchedule = ({ appointmentId }) => {
  const { user } = useAuth();
  const [schedules, setSchedules] = useState(mockAppointmentSchedules);
  const [formData, setFormData] = useState({
    day: 'Monday',
    start_time: '09:00',
    duration: '30'
  });
  const [successMessage, setSuccessMessage] = useState('');

  // Get schedules for this appointment
  const appointmentSchedules = schedules.filter(sch => sch.appointment_id === appointmentId);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddSchedule = async (e) => {
    e.preventDefault();

    // Check if schedule already exists for this day
    const exists = appointmentSchedules.some(sch => sch.apointment_day === formData.day);
    if (exists) {
      Swal.fire({
        icon: 'warning',
        title: 'Schedule Exists',
        text: 'You already have a schedule for this day. Please edit or delete it first.'
      });
      return;
    }

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));

    const newSchedule = {
      id: Math.max(...schedules.map(s => s.id), 0) + 1,
      appointment_id: appointmentId,
      apointment_day: formData.day,
      available_start_time: formData.start_time,
      appointment_duration_max: parseInt(formData.duration)
    };

    setSchedules([...schedules, newSchedule]);
    setSuccessMessage('Schedule added successfully!');
    setFormData({
      day: 'Monday',
      start_time: '09:00',
      duration: '30'
    });

    setTimeout(() => setSuccessMessage(''), 3000);
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Delete Schedule?',
      text: 'This will remove your availability for this day.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      confirmButtonText: 'Yes, delete it'
    }).then(result => {
      if (result.isConfirmed) {
        setSchedules(schedules.filter(sch => sch.id !== id));
        Swal.fire('Deleted!', 'Schedule removed.', 'success');
      }
    });
  };

  // Get available time slots
  const generateTimeSlots = (startTime, duration) => {
    const slots = [];
    const [hours, mins] = startTime.split(':').map(Number);
    let currentHours = hours;
    let currentMins = mins;

    for (let i = 0; i < 10; i++) {
      const timeStr = `${String(currentHours).padStart(2, '0')}:${String(currentMins).padStart(2, '0')}`;
      slots.push(timeStr);

      currentMins += duration;
      if (currentMins >= 60) {
        currentHours += Math.floor(currentMins / 60);
        currentMins = currentMins % 60;
      }
    }

    return slots;
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Availability Schedule</h1>
        <p className="text-gray-600 mt-2">Set your available consultation times</p>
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
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Add Time Slot</h2>

            <form onSubmit={handleAddSchedule} className="space-y-4">
              {/* Day Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="inline mr-2" size={18} />
                  Day of Week *
                </label>
                <select
                  name="day"
                  value={formData.day}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {days.map(day => (
                    <option key={day} value={day}>{day}</option>
                  ))}
                </select>
              </div>

              {/* Start Time */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Clock className="inline mr-2" size={18} />
                  Start Time *
                </label>
                <input
                  type="time"
                  name="start_time"
                  value={formData.start_time}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Duration */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration per Appointment (minutes) *
                </label>
                <select
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="15">15 minutes</option>
                  <option value="30">30 minutes</option>
                  <option value="45">45 minutes</option>
                  <option value="60">1 hour</option>
                </select>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 font-medium"
                >
                  <Plus size={18} />
                  Add Time Slot
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 h-fit">
          <div className="flex gap-3 mb-4">
            <AlertCircle className="text-blue-600 flex-shrink-0" size={24} />
            <div>
              <h3 className="font-semibold text-blue-900">Scheduling Tip</h3>
              <p className="text-sm text-blue-800 mt-1">
                Set your working hours and appointment duration. Patients will be able to book available slots.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Schedule List */}
      {appointmentSchedules.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Your Schedule</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appointmentSchedules.map(schedule => {
              const slots = generateTimeSlots(schedule.available_start_time, schedule.appointment_duration_max);
              return (
                <div key={schedule.id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-600">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{schedule.apointment_day}</h3>
                    <button
                      onClick={() => handleDelete(schedule.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-gray-700">
                      <Clock className="text-green-600" size={20} />
                      <div>
                        <p className="text-sm text-gray-600">Start Time</p>
                        <p className="font-semibold">{schedule.available_start_time}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-gray-700">
                      <Calendar className="text-green-600" size={20} />
                      <div>
                        <p className="text-sm text-gray-600">Duration per Appointment</p>
                        <p className="font-semibold">{schedule.appointment_duration_max} minutes</p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-gray-200">
                      <p className="text-sm text-gray-600 mb-2">Available Slots:</p>
                      <div className="flex flex-wrap gap-2">
                        {slots.map((slot, idx) => (
                          <span key={idx} className="bg-green-100 text-green-800 px-3 py-1 rounded text-sm font-medium">
                            {slot}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Empty State */}
      {appointmentSchedules.length === 0 && (
        <div className="mt-12 text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
          <Calendar className="mx-auto text-gray-400 mb-3" size={48} />
          <p className="text-gray-600">No schedules added yet</p>
          <p className="text-sm text-gray-500">Add your first time slot to get started</p>
        </div>
      )}
    </div>
  );
};

export default AvailabilitySchedule;
