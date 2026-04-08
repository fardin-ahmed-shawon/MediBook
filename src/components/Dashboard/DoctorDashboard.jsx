import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { getAppointmentsByDoctor, mockDoctors } from '../../utils/mockData';
import { Calendar, Clock, Users, Star } from 'lucide-react';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const appointments = getAppointmentsByDoctor(user.id);
  const doctor = mockDoctors.find(d => d.id === user.id);

  const today = new Date().toISOString().split('T')[0];
  const todaysAppointments = appointments.filter(apt => apt.date === today);
  const upcomingAppointments = appointments.filter(apt => apt.date > today);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome back, Dr. {user.name}!</h1>
        <p className="text-gray-600">{doctor?.specialization} Specialist</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-blue-600 text-white p-6 rounded-lg">
          <div className="flex items-center">
            <Calendar size={40} className="mr-4" />
            <div>
              <h4 className="text-2xl font-bold mb-1">{todaysAppointments.length}</h4>
              <p className="text-blue-100">Today's Appointments</p>
            </div>
          </div>
        </div>
        <div className="bg-green-600 text-white p-6 rounded-lg">
          <div className="flex items-center">
            <Clock size={40} className="mr-4" />
            <div>
              <h4 className="text-2xl font-bold mb-1">{upcomingAppointments.length}</h4>
              <p className="text-green-100">Upcoming Appointments</p>
            </div>
          </div>
        </div>
        <div className="bg-cyan-600 text-white p-6 rounded-lg">
          <div className="flex items-center">
            <Users size={40} className="mr-4" />
            <div>
              <h4 className="text-2xl font-bold mb-1">{appointments.length}</h4>
              <p className="text-cyan-100">Total Patients</p>
            </div>
          </div>
        </div>
        <div className="bg-yellow-600 text-white p-6 rounded-lg">
          <div className="flex items-center">
            <Star size={40} className="mr-4" />
            <div>
              <h4 className="text-2xl font-bold mb-1">{doctor?.rating || 0}</h4>
              <p className="text-yellow-100">Rating</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Today's Schedule */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b">
            <h5 className="text-xl font-semibold">Today's Schedule</h5>
          </div>
          <div className="p-6">
            {todaysAppointments.length > 0 ? (
              <div className="space-y-4">
                {todaysAppointments.map(apt => (
                  <div key={apt.id} className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <h6 className="font-semibold mb-1">Patient Appointment</h6>
                        <p className="text-gray-600 mb-1">{apt.type}</p>
                        <p className="text-sm text-gray-500">
                          {apt.time} - {apt.notes}
                        </p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        apt.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No appointments scheduled for today</p>
            )}
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b">
            <h5 className="text-xl font-semibold">Upcoming Appointments</h5>
          </div>
          <div className="p-6">
            {upcomingAppointments.length > 0 ? (
              <div className="space-y-4">
                {upcomingAppointments.slice(0, 5).map(apt => (
                  <div key={apt.id} className="border-b border-gray-200 pb-4 last:border-b-0 last:pb-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <h6 className="font-semibold mb-1">Patient Appointment</h6>
                        <p className="text-gray-600 mb-1">{apt.type}</p>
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
                ))}
              </div>
            ) : (
              <p className="text-gray-500">No upcoming appointments</p>
            )}
          </div>
        </div>
      </div>

      {/* Weekly Availability */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h5 className="text-xl font-semibold mb-4">This Week's Availability</h5>
        {doctor?.availability ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {doctor.availability.map((day, index) => (
              <div key={index} className="bg-gray-50 p-4 rounded-lg">
                <h6 className="font-semibold mb-2">{day.day}</h6>
                <div className="flex flex-wrap gap-1">
                  {day.slots.map((slot, slotIndex) => (
                    <span key={slotIndex} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                      {slot}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No availability set</p>
        )}
      </div>

      {/* Manage Availability & Pricing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b">
            <h5 className="text-xl font-semibold">Manage Availability</h5>
          </div>
          <div className="p-6">
            <p className="text-gray-600 mb-4">Set your available time slots for each day</p>
            <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
              Update Availability
            </button>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b">
            <h5 className="text-xl font-semibold">Consultation Price</h5>
          </div>
          <div className="p-6">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Current Price</label>
              <div className="flex">
                <span className="inline-flex items-center px-3 text-sm text-gray-900 bg-gray-200 border border-r-0 border-gray-300 rounded-l-md">
                  $
                </span>
                <input
                  type="number"
                  className="flex-1 min-w-0 block w-full px-3 py-2 border border-gray-300 rounded-r-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={doctor?.price || 0}
                  readOnly
                />
              </div>
            </div>
            <button className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500">
              Update Price
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;