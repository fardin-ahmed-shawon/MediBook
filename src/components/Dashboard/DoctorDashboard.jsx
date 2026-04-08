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
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="h3 mb-0">Welcome back, Dr. {user.name}!</h1>
          <p className="text-muted">{doctor?.specialization} Specialist</p>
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
                  <h4 className="mb-0">{todaysAppointments.length}</h4>
                  <small>Today's Appointments</small>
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
                  <h4 className="mb-0">{upcomingAppointments.length}</h4>
                  <small>Upcoming Appointments</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card bg-info text-white">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <Users size={40} className="me-3" />
                <div>
                  <h4 className="mb-0">{appointments.length}</h4>
                  <small>Total Patients</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card bg-warning text-white">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <Star size={40} className="me-3" />
                <div>
                  <h4 className="mb-0">{doctor?.rating || 0}</h4>
                  <small>Rating</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Today's Schedule */}
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Today's Schedule</h5>
            </div>
            <div className="card-body">
              {todaysAppointments.length > 0 ? (
                <div className="list-group list-group-flush">
                  {todaysAppointments.map(apt => (
                    <div key={apt.id} className="list-group-item px-0">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <h6 className="mb-1">Patient Appointment</h6>
                          <p className="mb-1 text-muted">{apt.type}</p>
                          <small className="text-muted">
                            {apt.time} - {apt.notes}
                          </small>
                        </div>
                        <span className={`badge ${apt.status === 'confirmed' ? 'bg-success' : 'bg-warning'}`}>
                          {apt.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted mb-0">No appointments scheduled for today</p>
              )}
            </div>
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Upcoming Appointments</h5>
            </div>
            <div className="card-body">
              {upcomingAppointments.length > 0 ? (
                <div className="list-group list-group-flush">
                  {upcomingAppointments.slice(0, 5).map(apt => (
                    <div key={apt.id} className="list-group-item px-0">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <h6 className="mb-1">Patient Appointment</h6>
                          <p className="mb-1 text-muted">{apt.type}</p>
                          <small className="text-muted">
                            {new Date(apt.date).toLocaleDateString()} at {apt.time}
                          </small>
                        </div>
                        <span className={`badge ${apt.status === 'confirmed' ? 'bg-success' : 'bg-warning'}`}>
                          {apt.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted mb-0">No upcoming appointments</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Weekly Availability */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">This Week's Availability</h5>
            </div>
            <div className="card-body">
              {doctor?.availability ? (
                <div className="row">
                  {doctor.availability.map((day, index) => (
                    <div key={index} className="col-md-4 mb-3">
                      <div className="card bg-light">
                        <div className="card-body">
                          <h6 className="card-title">{day.day}</h6>
                          <div className="d-flex flex-wrap gap-1">
                            {day.slots.map((slot, slotIndex) => (
                              <span key={slotIndex} className="badge bg-primary">
                                {slot}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted mb-0">No availability set</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;