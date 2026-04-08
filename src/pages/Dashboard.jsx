import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PatientDashboard from '../components/Dashboard/PatientDashboard';
import DoctorDashboard from '../components/Dashboard/DoctorDashboard';
import AdminDashboard from '../components/Dashboard/AdminDashboard';
import BookAppointment from '../components/Appointments/BookAppointment';
import AppointmentList from '../components/Appointments/AppointmentList';
import ReminderList from '../components/Common/ReminderList';
import DoctorSetup from '../components/Doctor/DoctorSetup';
import AvailabilitySchedule from '../components/Doctor/AvailabilitySchedule';
import Navbar from '../components/Common/Navbar';
import Sidebar from '../components/Common/Sidebar';
import { mockAppointments, mockDoctors, getDoctorByUserId } from '../utils/mockData';

const Dashboard = () => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600" role="status">
          <span className="sr-only">Loading...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const userRole = user?.role || user?.user_type;

  // Get doctor's first appointment setup for schedule management
  const doctorInfo = userRole === 'doctor' ? getDoctorByUserId(user?.id) : null;
  const doctorAppointmentId = doctorInfo ? mockAppointments.find(apt => apt.doctor_user_id === user?.id)?.id : null;

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <main className="p-4 bg-gray-50 min-h-screen">
          <Routes>
            <Route
              path="/"
              element={
                userRole === 'patient' ? <PatientDashboard /> :
                userRole === 'doctor' ? <DoctorDashboard /> :
                userRole === 'admin' ? <AdminDashboard /> :
                <Navigate to="/login" replace />
              }
            />
            {userRole === 'patient' && (
              <>
                <Route path="/book" element={<BookAppointment />} />
                <Route path="/appointments" element={<AppointmentList />} />
                <Route path="/reminders" element={<ReminderList />} />
              </>
            )}
            {userRole === 'doctor' && (
              <>
                <Route path="/setup" element={<DoctorSetup />} />
                <Route path="/schedule" element={<AvailabilitySchedule appointmentId={doctorAppointmentId} />} />
                <Route path="/appointments" element={<AppointmentList />} />
              </>
            )}
            {userRole === 'admin' && (
              <>
                <Route path="/users" element={<AdminDashboard />} />
                <Route path="/doctors" element={<AdminDashboard />} />
                <Route path="/appointments" element={<AppointmentList />} />
                <Route path="/settings" element={<AdminDashboard />} />
              </>
            )}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;