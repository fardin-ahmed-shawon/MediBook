import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
  getBookedAppointmentsByPatient,
  getBookedAppointmentsByDoctor,
  getBookedAppointmentDetails,
  mockBookedAppointments
} from '../../utils/mockData';
import { Calendar, Clock, User, MapPin } from 'lucide-react';

const AppointmentList = () => {
  const { user } = useAuth();
  const [filter, setFilter] = useState('all'); // all, upcoming, past

  let appointments = [];
  if (user?.user_type === 'patient' || user?.role === 'patient') {
    appointments = getBookedAppointmentsByPatient(user?.id);
  } else if (user?.user_type === 'doctor' || user?.role === 'doctor') {
    appointments = getBookedAppointmentsByDoctor(user?.id);
  } else if (user?.user_type === 'admin' || user?.role === 'admin') {
    appointments = mockBookedAppointments; // Admin sees all appointments
  }

  const filteredAppointments = appointments.filter(apt => {
    const aptDate = new Date(apt.appointment_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (filter === 'upcoming') return aptDate >= today;
    if (filter === 'past') return aptDate < today;
    return true;
  }).sort((a, b) => new Date(b.appointment_date) - new Date(a.appointment_date));

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-8">
        <div className="flex justify-between items-start md:items-center flex-col md:flex-row gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-1">My Appointments</h2>
            <p className="text-gray-600">Manage your scheduled appointments</p>
          </div>
          <div className="flex gap-2">
            {['all', 'upcoming', 'past'].map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === f
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filteredAppointments.length > 0 ? (
        <div className="space-y-4">
          {filteredAppointments.map(apt => {
            const details = getBookedAppointmentDetails(apt.id);
            const isPast = new Date(apt.appointment_date) < new Date();

            return (
              <div
                key={apt.id}
                className={`bg-white rounded-lg shadow p-6 border-l-4 ${
                  isPast ? 'border-gray-400 opacity-75' : 'border-blue-600'
                } hover:shadow-lg transition-shadow`}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Date */}
                  <div className="flex items-start gap-3">
                    <Calendar size={20} className="text-blue-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Date & Time</p>
                      <p className="font-semibold text-gray-900">
                        {new Date(apt.appointment_date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </p>
                      <p className="text-sm text-gray-600">
                        {new Date(apt.appointment_date).toLocaleDateString('en-US', {
                          weekday: 'short'
                        })}
                      </p>
                    </div>
                  </div>

                  {/* Time */}
                  <div className="flex items-start gap-3">
                    <Clock size={20} className="text-green-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Time Slot</p>
                      <p className="font-semibold text-gray-900">
                        {details?.schedule?.available_start_time || 'N/A'}
                      </p>
                      <p className="text-sm text-gray-600">
                        {details?.schedule?.appointment_duration_max} min
                      </p>
                    </div>
                  </div>

                  {/* Person */}
                  <div className="flex items-start gap-3">
                    <User size={20} className="text-purple-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-600 mb-1">
                        {user?.user_type === 'patient' || user?.role === 'patient' ? 'Doctor' : 'Patient'}
                      </p>
                      <p className="font-semibold text-gray-900">
                        {user?.user_type === 'patient' || user?.role === 'patient'
                          ? details?.doctor?.full_name
                          : details?.patient?.full_name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {user?.user_type === 'patient' || user?.role === 'patient'
                          ? `${details?.patient?.phone || 'N/A'}`
                          : `${details?.patient?.phone || 'N/A'}`}
                      </p>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-3">
                    <MapPin size={20} className="text-red-600 mt-1 flex-shrink-0" />
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Location</p>
                      <p className="font-semibold text-gray-900">
                        {details?.appointment?.hospital_name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {details?.appointment?.chamber_location}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Status and Actions */}
                <div className="mt-6 pt-4 border-t border-gray-200 flex items-center justify-between">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      isPast
                        ? 'bg-gray-100 text-gray-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {isPast ? 'Completed' : 'Scheduled'}
                  </span>

                  {!isPast && (
                    <div className="flex gap-2">
                      <button className="text-sm px-3 py-1 rounded border border-gray-300 text-gray-700 hover:bg-gray-50">
                        Reschedule
                      </button>
                      <button className="text-sm px-3 py-1 rounded border border-red-300 text-red-700 hover:bg-red-50">
                        Cancel
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <Calendar size={48} className="text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Appointments Found</h3>
          <p className="text-gray-600 mb-6">
            {filter === 'all'
              ? "You don't have any appointments yet."
              : `No ${filter} appointments found.`}
          </p>
          {(user?.user_type === 'patient' || user?.role === 'patient') && (
            <a
              href="/dashboard/book"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              Book Your First Appointment
            </a>
          )}
        </div>
      )}
    </div>
  );
};

export default AppointmentList;