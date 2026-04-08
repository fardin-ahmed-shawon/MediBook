import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  getBookedAppointmentsByPatient,
  getRemindersByPatient,
  mockDoctors,
  getBookedAppointmentDetails,
  getUserById
} from '../../utils/mockData';
import { Calendar, Clock, Bell, UserCheck, Plus, ArrowRight } from 'lucide-react';

const PatientDashboard = () => {
  const { user } = useAuth();
  const bookedAppointments = getBookedAppointmentsByPatient(user?.id);
  const reminders = getRemindersByPatient(user?.id);

  const upcomingAppointments = bookedAppointments.filter(apt => new Date(apt.appointment_date) >= new Date());
  const completedAppointments = bookedAppointments.filter(apt => new Date(apt.appointment_date) < new Date()).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.full_name}!</h1>
        <p className="text-gray-600">Manage your health appointments and medical records</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Upcoming Appointments</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{upcomingAppointments.length}</p>
            </div>
            <Calendar size={40} className="text-blue-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Appointments</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{bookedAppointments.length}</p>
            </div>
            <Clock size={40} className="text-green-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Active Reminders</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{reminders.length}</p>
            </div>
            <Bell size={40} className="text-yellow-600 opacity-20" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Available Doctors</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">{mockDoctors.length}</p>
            </div>
            <UserCheck size={40} className="text-purple-600 opacity-20" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Appointments */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h3>
            <Link to="/dashboard/book" className="text-blue-600 text-sm hover:text-blue-800 font-medium flex items-center gap-1">
              <Plus size={16} /> Add
            </Link>
          </div>
          <div className="p-6">
            {upcomingAppointments.length > 0 ? (
              <div className="space-y-4">
                {upcomingAppointments.slice(0, 3).map(apt => {
                  const details = getBookedAppointmentDetails(apt.id);
                  return (
                    <div key={apt.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h6 className="font-semibold text-gray-900 mb-1">
                            {details?.doctor?.full_name}
                          </h6>
                          <p className="text-sm text-gray-600 mb-2">
                            {details?.appointment?.hospital_name}
                          </p>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                            <Calendar size={14} />
                            {new Date(apt.appointment_date).toLocaleDateString()} at{' '}
                            {details?.schedule?.available_start_time}
                          </p>
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                          Confirmed
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="mx-auto text-gray-400 mb-2" size={40} />
                <p className="text-gray-600">No upcoming appointments</p>
                <Link to="/dashboard/book" className="text-blue-600 text-sm mt-2 inline-block hover:text-blue-800">
                  Book your first appointment →
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Completed Appointments */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Completed Appointments</h3>
          </div>
          <div className="p-6">
            {completedAppointments.length > 0 ? (
              <div className="space-y-4">
                {completedAppointments.map(apt => {
                  const details = getBookedAppointmentDetails(apt.id);
                  return (
                    <div key={apt.id} className="border border-gray-200 rounded-lg p-4 opacity-75">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h6 className="font-semibold text-gray-900 mb-1">
                            {details?.doctor?.full_name}
                          </h6>
                          <p className="text-sm text-gray-600 mb-2">
                            {details?.appointment?.hospital_name}
                          </p>
                          <p className="text-sm text-gray-500">
                            {new Date(apt.appointment_date).toLocaleDateString()}
                          </p>
                        </div>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                          Completed
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No completed appointments yet</p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/find-doctors" className="bg-blue-600 text-white p-6 rounded-lg hover:bg-blue-700 transition-colors">
          <UserCheck size={24} className="mb-2" />
          <h4 className="font-semibold mb-1">Find Doctors</h4>
          <p className="text-sm text-blue-100">Search and filter doctors by specialization</p>
        </Link>

        <Link to="/dashboard/book" className="bg-green-600 text-white p-6 rounded-lg hover:bg-green-700 transition-colors">
          <Calendar size={24} className="mb-2" />
          <h4 className="font-semibold mb-1">Book Appointment</h4>
          <p className="text-sm text-green-100">Schedule a consultation with a doctor</p>
        </Link>

        <Link to="/dashboard/reminders" className="bg-yellow-600 text-white p-6 rounded-lg hover:bg-yellow-700 transition-colors">
          <Bell size={24} className="mb-2" />
          <h4 className="font-semibold mb-1">View Reminders</h4>
          <p className="text-sm text-yellow-100">Check your appointment reminders</p>
        </Link>
      </div>

      {/* Active Reminders */}
      {reminders.length > 0 && (
        <div className="mt-8">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Active Reminders</h3>
            </div>
            <div className="p-6">
              <div className="space-y-3">
                {reminders.slice(0, 3).map(reminder => (
                  <div key={reminder.id} className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded flex items-start gap-3">
                    <Bell size={20} className="flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium">Appointment Reminder</p>
                      <p className="text-sm text-yellow-700">
                        Reminder set for {new Date(reminder.reminder_date).toLocaleDateString()} at{' '}
                        {reminder.reminder_time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientDashboard;