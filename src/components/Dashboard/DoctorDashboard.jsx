import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  getBookedAppointmentsByDoctor,
  getDoctorByUserId,
  getSpecialtyById,
  getBookedAppointmentDetails,
  getSchedulesByAppointmentId,
  mockAppointments,
  getUserById
} from '../../utils/mockData';
import { Calendar, Clock, Users, Star, Edit, Plus } from 'lucide-react';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const doctorInfo = getDoctorByUserId(user?.id);
  const specialty = getSpecialtyById(doctorInfo?.specialized_area);
  const bookedAppointments = getBookedAppointmentsByDoctor(user?.id);
  const doctorAppointmentSetup = mockAppointments.find(apt => apt.doctor_user_id === user?.id);

  const today = new Date().toISOString().split('T')[0];
  const todaysAppointments = bookedAppointments.filter(apt => apt.appointment_date === today);
  const upcomingAppointments = bookedAppointments.filter(apt => apt.appointment_date > today);
  const completedAppointments = bookedAppointments.filter(apt => apt.appointment_date < today);

  return (
    <div className="max-w-7xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, Dr. {user?.full_name}!</h1>
        <p className="text-gray-600">{specialty?.name} Specialist | {doctorInfo?.years_of_experience} years of experience</p>
      </div>

      {/* Setup Reminder */}
      {!doctorAppointmentSetup && (
        <div className="mb-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-start gap-3">
          <div className="flex-1">
            <h3 className="font-semibold text-yellow-900">Complete Your Setup</h3>
            <p className="text-sm text-yellow-800 mt-1">Set up your appointment locations and availability so patients can book appointments.</p>
          </div>
          <div className="flex gap-2">
            <Link to="/dashboard/setup" className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 text-sm font-medium whitespace-nowrap">
              Setup Now
            </Link>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Today's Appointments</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{todaysAppointments.length}</p>
            </div>
            <Calendar size={40} className="text-blue-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Upcoming Appointments</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{upcomingAppointments.length}</p>
            </div>
            <Clock size={40} className="text-green-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Patients</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{new Set(bookedAppointments.map(apt => apt.booking_user_id)).size}</p>
            </div>
            <Users size={40} className="text-purple-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Completed</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{completedAppointments.length}</p>
            </div>
            <Star size={40} className="text-yellow-600 opacity-20" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Today's Schedule */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Today's Schedule</h3>
          </div>
          <div className="p-6">
            {todaysAppointments.length > 0 ? (
              <div className="space-y-4">
                {todaysAppointments.map(apt => {
                  const details = getBookedAppointmentDetails(apt.id);
                  return (
                    <div key={apt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h6 className="font-semibold text-gray-900 mb-1">
                            {details?.patient?.full_name}
                          </h6>
                          <p className="text-sm text-gray-600 mb-2">
                            Patient | {details?.patient?.phone}
                          </p>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                            <Clock size={14} />
                            {details?.schedule?.available_start_time}
                          </p>
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                          Scheduled
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="mx-auto text-gray-400 mb-2" size={40} />
                <p className="text-gray-600">No appointments scheduled for today</p>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h3>
          </div>
          <div className="p-6">
            {upcomingAppointments.length > 0 ? (
              <div className="space-y-4">
                {upcomingAppointments.slice(0, 5).map(apt => {
                  const details = getBookedAppointmentDetails(apt.id);
                  return (
                    <div key={apt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h6 className="font-semibold text-gray-900 mb-1">
                            {details?.patient?.full_name}
                          </h6>
                          <p className="text-sm text-gray-600 mb-2">
                            {details?.patient?.phone}
                          </p>
                          <p className="text-sm text-gray-500">
                            {new Date(apt.appointment_date).toLocaleDateString()} at{' '}
                            {details?.schedule?.available_start_time}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No upcoming appointments</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Setup Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/dashboard/setup" className="bg-blue-600 text-white p-6 rounded-lg hover:bg-blue-700 transition-colors">
          <Edit size={24} className="mb-2" />
          <h4 className="font-semibold mb-1">Appointment Setup</h4>
          <p className="text-sm text-blue-100">Configure hospitals and clinic locations</p>
        </Link>

        <Link to="/dashboard/schedule" className="bg-green-600 text-white p-6 rounded-lg hover:bg-green-700 transition-colors">
          <Calendar size={24} className="mb-2" />
          <h4 className="font-semibold mb-1">Availability Schedule</h4>
          <p className="text-sm text-green-100">Set your working hours and availability</p>
        </Link>

        <Link to="/dashboard/appointments" className="bg-purple-600 text-white p-6 rounded-lg hover:bg-purple-700 transition-colors">
          <Users size={24} className="mb-2" />
          <h4 className="font-semibold mb-1">Patient Appointments</h4>
          <p className="text-sm text-purple-100">View and manage all patient bookings</p>
        </Link>
      </div>

      {/* Appointment Setup Info */}
      {doctorAppointmentSetup && (
        <div className="mt-8 bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Your Appointment Setup</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-600 mb-1">Hospital/Clinic</p>
                <p className="font-semibold text-gray-900">{doctorAppointmentSetup.hospital_name}</p>
                <p className="text-sm text-gray-600">{doctorAppointmentSetup.hospital_location}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Chamber Location</p>
                <p className="font-semibold text-gray-900">{doctorAppointmentSetup.chamber_location || 'Not specified'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Visiting Fee</p>
                <p className="font-semibold text-gray-900">${doctorAppointmentSetup.visiting_fee}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600 mb-1">Available Slots</p>
                <p className="font-semibold text-gray-900">
                  {getSchedulesByAppointmentId(doctorAppointmentSetup.id).length} days configured
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;