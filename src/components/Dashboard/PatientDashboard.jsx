import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { getAppointmentsByPatient, getRemindersByPatient, mockDoctors } from '../../utils/mockData';
import { Calendar, Clock, Bell, UserCheck } from 'lucide-react';

const PatientDashboard = () => {
  const { user } = useAuth();
  const appointments = getAppointmentsByPatient(user.id);
  const reminders = getRemindersByPatient(user.id);

  const upcomingAppointments = appointments.filter(apt => new Date(apt.date) >= new Date());
  const recentAppointments = appointments.filter(apt => new Date(apt.date) < new Date()).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h1>
        <p className="text-gray-600">Manage your health appointments</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-600 text-white p-6 rounded-lg">
          <div className="flex items-center">
            <Calendar size={40} className="mr-4" />
            <div>
              <h4 className="text-2xl font-bold mb-1">{upcomingAppointments.length}</h4>
              <p className="text-blue-100">Upcoming Appointments</p>
            </div>
          </div>
        </div>
        <div className="bg-green-600 text-white p-6 rounded-lg">
          <div className="flex items-center">
            <Clock size={40} className="mr-4" />
            <div>
              <h4 className="text-2xl font-bold mb-1">{appointments.length}</h4>
              <p className="text-green-100">Total Appointments</p>
            </div>
          </div>
        </div>
        <div className="bg-yellow-600 text-white p-6 rounded-lg">
          <div className="flex items-center">
            <Bell size={40} className="mr-4" />
            <div>
              <h4 className="text-2xl font-bold mb-1">{reminders.length}</h4>
              <p className="text-yellow-100">Active Reminders</p>
            </div>
          </div>
        </div>
        <div className="bg-cyan-600 text-white p-6 rounded-lg">
          <div className="flex items-center">
            <UserCheck size={40} className="mr-4" />
            <div>
              <h4 className="text-2xl font-bold mb-1">{mockDoctors.length}</h4>
              <p className="text-cyan-100">Available Doctors</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Appointments */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b">
            <h5 className="text-xl font-semibold">Upcoming Appointments</h5>
          </div>
          <div className="p-6">
            {upcomingAppointments.length > 0 ? (
              <div className="space-y-4">
                {upcomingAppointments.map(apt => {
                  const doctor = mockDoctors.find(d => d.id === apt.doctorId);
                  return (
                    <div key={apt.id} className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0">
                      <div className="flex justify-between items-start">
                        <div>
                          <h6 className="font-semibold mb-1">{doctor?.name}</h6>
                          <p className="text-gray-600 mb-1">{doctor?.specialization}</p>
                          <p className="text-sm text-gray-500">
                            {new Date(apt.date).toLocaleDateString()} at {apt.time}
                          </p>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          apt.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }`}>
                          {apt.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-500">No upcoming appointments</p>
            )}
          </div>
        </div>

        {/* Recent Appointments */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b">
            <h5 className="text-xl font-semibold">Recent Appointments</h5>
          </div>
          <div className="p-6">
            {recentAppointments.length > 0 ? (
              <div className="space-y-4">
                {recentAppointments.map(apt => {
                  const doctor = mockDoctors.find(d => d.id === apt.doctorId);
                  return (
                    <div key={apt.id} className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0">
                      <div className="flex justify-between items-start">
                        <div>
                          <h6 className="font-semibold mb-1">{doctor?.name}</h6>
                          <p className="text-gray-600 mb-1">{doctor?.specialization}</p>
                          <p className="text-sm text-gray-500">
                            {new Date(apt.date).toLocaleDateString()} at {apt.time}
                          </p>
                        </div>
                        <span className="px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800">
                          Completed
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-gray-500">No recent appointments</p>
            )}
          </div>
        </div>
      </div>

      {/* Active Reminders */}
      {reminders.length > 0 && (
        <div className="mt-8">
          <div className="bg-white rounded-lg shadow-sm">
            <div className="p-6 border-b">
              <h5 className="text-xl font-semibold">Active Reminders</h5>
            </div>
            <div className="p-6">
              <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded flex items-center">
                <Bell size={20} className="mr-2" />
                <div>
                  <strong>Reminder:</strong> {reminders[0].message}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientDashboard;