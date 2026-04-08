import React from 'react';
import { mockUsers, mockDoctors, mockAppointments } from '../../utils/mockData';
import { Users, UserCheck, Calendar, BarChart3, CheckCircle, AlertCircle } from 'lucide-react';

const AdminDashboard = () => {
  const totalUsers = mockUsers.length;
  const totalDoctors = mockDoctors.length;
  const totalAppointments = mockAppointments.length;
  const pendingAppointments = mockAppointments.filter(apt => apt.status === 'pending').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">System overview and management</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-600 text-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <Users size={40} className="mr-3" />
            <div>
              <h4 className="text-2xl font-bold mb-0">{totalUsers}</h4>
              <small className="text-blue-100">Total Users</small>
            </div>
          </div>
        </div>
        <div className="bg-green-600 text-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <UserCheck size={40} className="mr-3" />
            <div>
              <h4 className="text-2xl font-bold mb-0">{totalDoctors}</h4>
              <small className="text-green-100">Total Doctors</small>
            </div>
          </div>
        </div>
        <div className="bg-indigo-600 text-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <Calendar size={40} className="mr-3" />
            <div>
              <h4 className="text-2xl font-bold mb-0">{totalAppointments}</h4>
              <small className="text-indigo-100">Total Appointments</small>
            </div>
          </div>
        </div>
        <div className="bg-yellow-600 text-white rounded-lg shadow-md p-6">
          <div className="flex items-center">
            <BarChart3 size={40} className="mr-3" />
            <div>
              <h4 className="text-2xl font-bold mb-0">{pendingAppointments}</h4>
              <small className="text-yellow-100">Pending Appointments</small>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Users */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6 border-b border-gray-200">
            <h5 className="text-lg font-semibold">Recent Users</h5>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {mockUsers.slice(0, 5).map(user => (
                <div key={user.id} className="flex justify-between items-center">
                  <div>
                    <h6 className="text-base font-medium">{user.name}</h6>
                    <p className="text-sm text-gray-600">{user.email}</p>
                    <small className="text-xs text-gray-500">{user.role}</small>
                  </div>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    user.role === 'patient' ? 'bg-blue-100 text-blue-800' :
                    user.role === 'doctor' ? 'bg-green-100 text-green-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {user.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Appointments */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6 border-b border-gray-200">
            <h5 className="text-lg font-semibold">Recent Appointments</h5>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {mockAppointments.slice(0, 5).map(apt => {
                const doctor = mockDoctors.find(d => d.id === apt.doctorId);
                const patient = mockUsers.find(u => u.id === apt.patientId);
                return (
                  <div key={apt.id} className="flex justify-between items-center">
                    <div>
                      <h6 className="text-base font-medium">{patient?.name} → {doctor?.name}</h6>
                      <p className="text-sm text-gray-600">{apt.type}</p>
                      <small className="text-xs text-gray-500">
                        {new Date(apt.date).toLocaleDateString()} at {apt.time}
                      </small>
                    </div>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      apt.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="mt-8">
        <div className="bg-white rounded-lg shadow-md">
          <div className="p-6 border-b border-gray-200">
            <h5 className="text-lg font-semibold">System Status</h5>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-green-500 mb-2">
                  <CheckCircle size={32} />
                </div>
                <h6 className="text-base font-medium">Database</h6>
                <small className="text-sm text-gray-600">Connected</small>
              </div>
              <div className="text-center">
                <div className="text-green-500 mb-2">
                  <CheckCircle size={32} />
                </div>
                <h6 className="text-base font-medium">API Services</h6>
                <small className="text-sm text-gray-600">Running</small>
              </div>
              <div className="text-center">
                <div className="text-green-500 mb-2">
                  <CheckCircle size={32} />
                </div>
                <h6 className="text-base font-medium">Email Service</h6>
                <small className="text-sm text-gray-600">Active</small>
              </div>
              <div className="text-center">
                <div className="text-yellow-500 mb-2">
                  <AlertCircle size={32} />
                </div>
                <h6 className="text-base font-medium">Reminders</h6>
                <small className="text-sm text-gray-600">Pending Setup</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Admin Controls */}
      <div className="mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h5 className="text-lg font-semibold">Manage Doctors</h5>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">Add, edit, or remove doctors</p>
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg mb-2 hover:bg-blue-700 transition">Add New Doctor</button>
              <button className="w-full border-2 border-blue-600 text-blue-600 py-2 rounded-lg hover:bg-blue-50 transition">View All Doctors</button>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h5 className="text-lg font-semibold">Manage Patients</h5>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">View and manage patient accounts</p>
              <button className="w-full bg-green-600 text-white py-2 rounded-lg mb-2 hover:bg-green-700 transition">View All Patients</button>
              <button className="w-full border-2 border-green-600 text-green-600 py-2 rounded-lg hover:bg-green-50 transition">Patient Reports</button>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h5 className="text-lg font-semibold">Appointment Management</h5>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">Oversee all appointments</p>
              <button className="w-full bg-indigo-600 text-white py-2 rounded-lg mb-2 hover:bg-indigo-700 transition">View All Appointments</button>
              <button className="w-full border-2 border-indigo-600 text-indigo-600 py-2 rounded-lg hover:bg-indigo-50 transition">Cancel Appointments</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;