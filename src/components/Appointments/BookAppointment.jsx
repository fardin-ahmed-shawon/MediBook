import React, { useState, useEffect, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Calendar,
  Clock,
  User,
  MapPin,
  DollarSign,
  ArrowLeft,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import Swal from 'sweetalert2';
import {
  mockDoctors,
  mockAppointments,
  mockAppointmentSchedules,
  mockBookedAppointments,
  getUserById,
  getSpecialtyById,
  getSchedulesByAppointmentId
} from '../../utils/mockData';

const BookAppointment = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const doctorIdFromState = location.state?.doctorId;

  const [formData, setFormData] = useState({
    doctorId: doctorIdFromState || '',
    date: '',
    scheduleId: '',
    notes: ''
  });
  const [bookedAppointments, setBookedAppointments] = useState(mockBookedAppointments);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(false);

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

  // Update available slots when doctor or date changes
  useEffect(() => {
    if (formData.doctorId && formData.date) {
      const selectedDoctor = allDoctors.find(d => d.id === parseInt(formData.doctorId));
      if (selectedDoctor && selectedDoctor.appointment) {
        const dayOfWeek = new Date(formData.date).toLocaleDateString('en-US', { weekday: 'long' });
        const schedules = getSchedulesByAppointmentId(selectedDoctor.appointment.id)
          .filter(sch => sch.apointment_day === dayOfWeek);

        setAvailableSlots(schedules);
        setFormData(prev => ({ ...prev, scheduleId: '' }));
      }
    }
  }, [formData.doctorId, formData.date, allDoctors]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDoctorChange = (e) => {
    const doctorId = e.target.value;
    setFormData(prev => ({
      ...prev,
      doctorId,
      date: '',
      scheduleId: ''
    }));
    setAvailableSlots([]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.doctorId || !formData.date || !formData.scheduleId) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Fields',
        text: 'Please select doctor, date, and time slot'
      });
      return;
    }

    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const selectedDoctor = allDoctors.find(d => d.id === parseInt(formData.doctorId));
      const selectedSchedule = availableSlots.find(s => s.id === parseInt(formData.scheduleId));

      // Create booked appointment
      const newBooking = {
        id: Math.max(...bookedAppointments.map(a => a.id), 0) + 1,
        booking_user_id: user?.id,
        appointment_id: selectedDoctor.appointment.id,
        appointment_schedule_id: selectedSchedule.id,
        appointment_date: formData.date
      };

      setBookedAppointments([...bookedAppointments, newBooking]);

      Swal.fire({
        icon: 'success',
        title: 'Appointment Booked!',
        text: `Your appointment with ${selectedDoctor.doctorUser.full_name} on ${formData.date} has been confirmed.`,
        timer: 3000,
        showConfirmButton: false
      });

      // Reset form
      setFormData({
        doctorId: '',
        date: '',
        scheduleId: '',
        notes: ''
      });

      // Navigate back to appointments
      setTimeout(() => navigate('/dashboard/appointments'), 3000);
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Booking Failed',
        text: 'Something went wrong. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  const selectedDoctor = formData.doctorId ? allDoctors.find(d => d.id === parseInt(formData.doctorId)) : null;

  // Generate time slots from schedule
  const generateTimeSlots = (schedule) => {
    if (!schedule) return [];
    
    const slots = [];
    const [hours, mins] = schedule.available_start_time.split(':').map(Number);
    let currentHours = hours;
    let currentMins = mins;
    const duration = schedule.appointment_duration_max;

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

  const selectedSchedule = formData.scheduleId ? availableSlots.find(s => s.id === parseInt(formData.scheduleId)) : null;
  const timeSlots = generateTimeSlots(selectedSchedule);

  // Get minimum date (today)
  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Book an Appointment</h1>
          <p className="text-gray-600 mt-2">Schedule your consultation with a doctor</p>
        </div>
        <button
          onClick={() => navigate('/find-doctors')}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
        >
          <ArrowLeft size={20} />
          Find Doctors
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-md p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Select Doctor */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <User className="inline mr-2" size={18} />
                  Select Doctor *
                </label>
                <select
                  name="doctorId"
                  value={formData.doctorId}
                  onChange={handleDoctorChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Choose a doctor...</option>
                  {allDoctors.map(doctor => (
                    <option key={doctor.id} value={doctor.id}>
                      {doctor.doctorUser?.full_name} - {doctor.specialty?.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Select Date */}
              {formData.doctorId && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Calendar className="inline mr-2" size={18} />
                    Select Date *
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleInputChange}
                    min={minDate}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              )}

              {/* Select Time Slot */}
              {formData.date && availableSlots.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Clock className="inline mr-2" size={18} />
                    Select Time Slot *
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {availableSlots.map(schedule => (
                      <button
                        key={schedule.id}
                        type="button"
                        onClick={() => setFormData(prev => ({ ...prev, scheduleId: schedule.id }))}
                        className={`p-3 border-2 rounded-lg font-medium transition-all ${
                          formData.scheduleId === schedule.id
                            ? 'border-blue-600 bg-blue-50 text-blue-600'
                            : 'border-gray-300 text-gray-700 hover:border-blue-300'
                        }`}
                      >
                        {schedule.available_start_time}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Notes (Optional)
                </label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  placeholder="Describe your symptoms or reason for visit..."
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading || !formData.doctorId || !formData.date || !formData.scheduleId}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors font-medium flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                      Booking...
                    </>
                  ) : (
                    <>
                      <CheckCircle size={20} />
                      Confirm Booking
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Doctor Information Sidebar */}
        <div>
          {selectedDoctor ? (
            <div className="bg-white rounded-lg shadow-md overflow-hidden sticky top-4">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-20"></div>

              {/* Content */}
              <div className="px-6 pb-6">
                {/* Avatar */}
                <div className="text-center -mt-10 mb-4">
                  <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                    {selectedDoctor.doctorUser?.full_name?.charAt(0)}
                  </div>
                </div>

                {/* Doctor Details */}
                <h3 className="text-lg font-bold text-gray-900 text-center mb-1">
                  {selectedDoctor.doctorUser?.full_name}
                </h3>
                <p className="text-sm text-blue-600 text-center font-semibold mb-4">
                  {selectedDoctor.specialty?.name}
                </p>

                <div className="space-y-4 border-t border-gray-200 pt-4">
                  {/* Rating */}
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Rating</p>
                    <p className="font-semibold text-gray-900">{selectedDoctor.rating}/5.0</p>
                    <p className="text-xs text-gray-500">({selectedDoctor.reviewCount} reviews)</p>
                  </div>

                  {/* Experience */}
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Experience</p>
                    <p className="font-semibold text-gray-900">{selectedDoctor.years_of_experience} years</p>
                  </div>

                  {/* Fee */}
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Consultation Fee</p>
                    <p className="font-semibold text-gray-900">${selectedDoctor.appointment?.visiting_fee}</p>
                  </div>

                  {/* Location */}
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-xs text-gray-600 mb-2 flex items-center gap-1">
                      <MapPin size={14} /> Location
                    </p>
                    <p className="text-sm font-medium text-gray-900">{selectedDoctor.appointment?.hospital_name}</p>
                    <p className="text-xs text-gray-600">{selectedDoctor.appointment?.chamber_location}</p>
                  </div>
                </div>

                {/* Info Box */}
                <div className="mt-6 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <p className="text-xs text-blue-800 flex items-start gap-2">
                    <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />
                    <span>Booking confirmation will be sent to your registered email.</span>
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg border border-dashed border-gray-300 p-8 text-center">
              <User className="mx-auto text-gray-400 mb-3" size={40} />
              <p className="text-gray-600 font-medium">Select a doctor to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;