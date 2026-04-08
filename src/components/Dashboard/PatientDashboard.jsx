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
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="h3 mb-0">Welcome back, {user.name}!</h1>
          <p className="text-muted">Manage your health appointments</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3 mb-3">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <Calendar size={40} className="me-3" />
                <div>
                  <h4 className="mb-0">{upcomingAppointments.length}</h4>
                  <small>Upcoming Appointments</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card bg-success text-white">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <Clock size={40} className="me-3" />
                <div>
                  <h4 className="mb-0">{appointments.length}</h4>
                  <small>Total Appointments</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card bg-warning text-white">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <Bell size={40} className="me-3" />
                <div>
                  <h4 className="mb-0">{reminders.length}</h4>
                  <small>Active Reminders</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card bg-info text-white">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <UserCheck size={40} className="me-3" />
                <div>
                  <h4 className="mb-0">{mockDoctors.length}</h4>
                  <small>Available Doctors</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Upcoming Appointments */}
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Upcoming Appointments</h5>
            </div>
            <div className="card-body">
              {upcomingAppointments.length > 0 ? (
                <div className="list-group list-group-flush">
                  {upcomingAppointments.map(apt => {
                    const doctor = mockDoctors.find(d => d.id === apt.doctorId);
                    return (
                      <div key={apt.id} className="list-group-item px-0">
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <h6 className="mb-1">{doctor?.name}</h6>
                            <p className="mb-1 text-muted">{doctor?.specialization}</p>
                            <small className="text-muted">
                              {new Date(apt.date).toLocaleDateString()} at {apt.time}
                            </small>
                          </div>
                          <span className={`badge ${apt.status === 'confirmed' ? 'bg-success' : 'bg-warning'}`}>
                            {apt.status}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-muted mb-0">No upcoming appointments</p>
              )}
            </div>
          </div>
        </div>

        {/* Recent Appointments */}
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Recent Appointments</h5>
            </div>
            <div className="card-body">
              {recentAppointments.length > 0 ? (
                <div className="list-group list-group-flush">
                  {recentAppointments.map(apt => {
                    const doctor = mockDoctors.find(d => d.id === apt.doctorId);
                    return (
                      <div key={apt.id} className="list-group-item px-0">
                        <div className="d-flex justify-content-between align-items-center">
                          <div>
                            <h6 className="mb-1">{doctor?.name}</h6>
                            <p className="mb-1 text-muted">{doctor?.specialization}</p>
                            <small className="text-muted">
                              {new Date(apt.date).toLocaleDateString()} at {apt.time}
                            </small>
                          </div>
                          <span className="badge bg-secondary">Completed</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-muted mb-0">No recent appointments</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Active Reminders */}
      {reminders.length > 0 && (
        <div className="row">
          <div className="col-12">
            <div className="card">
              <div className="card-header">
                <h5 className="mb-0">Active Reminders</h5>
              </div>
              <div className="card-body">
                <div className="alert alert-warning">
                  <Bell size={20} className="me-2" />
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