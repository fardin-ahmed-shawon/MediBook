import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PatientDashboard from '../components/Dashboard/PatientDashboard';
import DoctorDashboard from '../components/Dashboard/DoctorDashboard';
import AdminDashboard from '../components/Dashboard/AdminDashboard';
import BookAppointment from '../components/Appointments/BookAppointment';
import AppointmentList from '../components/Appointments/AppointmentList';
import ReminderList from '../components/Common/ReminderList';
import Navbar from '../components/Common/Navbar';
import Sidebar from '../components/Common/Sidebar';

const Dashboard = () => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1">
        <Navbar />
        <main className="p-4">
          <Routes>
            <Route
              path="/"
              element={
                user.role === 'patient' ? <PatientDashboard /> :
                user.role === 'doctor' ? <DoctorDashboard /> :
                user.role === 'admin' ? <AdminDashboard /> :
                <Navigate to="/login" replace />
              }
            />
            {user.role === 'patient' && (
              <>
                <Route path="/book" element={<BookAppointment />} />
                <Route path="/appointments" element={<AppointmentList />} />
                <Route path="/reminders" element={<ReminderList />} />
              </>
            )}
            {user.role === 'doctor' && (
              <Route path="/appointments" element={<AppointmentList />} />
            )}
            {user.role === 'admin' && (
              <Route path="/appointments" element={<AppointmentList />} />
            )}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;