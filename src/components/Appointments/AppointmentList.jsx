import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getAppointmentsByPatient, getAppointmentsByDoctor, mockDoctors, mockUsers } from '../../utils/mockData';
import { Calendar, Clock, User, MapPin } from 'lucide-react';

const AppointmentList = () => {
  const { user } = useAuth();
  const [filter, setFilter] = useState('all'); // all, upcoming, past

  let appointments = [];
  if (user.role === 'patient') {
    appointments = getAppointmentsByPatient(user.id);
  } else if (user.role === 'doctor') {
    appointments = getAppointmentsByDoctor(user.id);
  } else if (user.role === 'admin') {
    appointments = []; // Admin would see all, but for now empty
  }

  const filteredAppointments = appointments.filter(apt => {
    const aptDate = new Date(apt.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (filter === 'upcoming') return aptDate >= today;
    if (filter === 'past') return aptDate < today;
    return true;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'confirmed':
        return <span className="badge bg-success">Confirmed</span>;
      case 'pending':
        return <span className="badge bg-warning">Pending</span>;
      case 'cancelled':
        return <span className="badge bg-danger">Cancelled</span>;
      default:
        return <span className="badge bg-secondary">{status}</span>;
    }
  };

  return (
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h4 className="mb-0">My Appointments</h4>
              <p className="text-muted mb-0">Manage your scheduled appointments</p>
            </div>
            <div className="btn-group" role="group">
              <button
                type="button"
                className={`btn ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setFilter('all')}
              >
                All
              </button>
              <button
                type="button"
                className={`btn ${filter === 'upcoming' ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setFilter('upcoming')}
              >
                Upcoming
              </button>
              <button
                type="button"
                className={`btn ${filter === 'past' ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setFilter('past')}
              >
                Past
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          {filteredAppointments.length > 0 ? (
            <div className="card">
              <div className="card-body p-0">
                <div className="list-group list-group-flush">
                  {filteredAppointments.map(apt => {
                    const doctor = user.role === 'patient' ? mockDoctors.find(d => d.id === apt.doctorId) : null;
                    const patient = user.role === 'doctor' ? mockUsers.find(u => u.id === apt.patientId) : null;

                    return (
                      <div key={apt.id} className="list-group-item px-4 py-3">
                        <div className="row align-items-center">
                          <div className="col-md-2">
                            <div className="d-flex align-items-center">
                              <Calendar size={20} className="text-primary me-2" />
                              <div>
                                <div className="fw-bold">
                                  {new Date(apt.date).toLocaleDateString('en-US', {
                                    month: 'short',
                                    day: 'numeric'
                                  })}
                                </div>
                                <small className="text-muted">
                                  {new Date(apt.date).toLocaleDateString('en-US', { weekday: 'short' })}
                                </small>
                              </div>
                            </div>
                          </div>

                          <div className="col-md-2">
                            <div className="d-flex align-items-center">
                              <Clock size={20} className="text-primary me-2" />
                              <span>{apt.time}</span>
                            </div>
                          </div>

                          <div className="col-md-3">
                            <div>
                              {user.role === 'patient' ? (
                                <>
                                  <div className="fw-bold">Dr. {doctor?.name}</div>
                                  <small className="text-muted">{doctor?.specialization}</small>
                                </>
                              ) : (
                                <>
                                  <div className="fw-bold">{patient?.name}</div>
                                  <small className="text-muted">Patient</small>
                                </>
                              )}
                            </div>
                          </div>

                          <div className="col-md-2">
                            <div>
                              <div className="fw-bold">{apt.type}</div>
                              <small className="text-muted">Appointment</small>
                            </div>
                          </div>

                          <div className="col-md-2">
                            {getStatusBadge(apt.status)}
                          </div>

                          <div className="col-md-1">
                            <div className="dropdown">
                              <button
                                className="btn btn-sm btn-outline-secondary dropdown-toggle"
                                type="button"
                                data-bs-toggle="dropdown"
                              >
                                Actions
                              </button>
                              <ul className="dropdown-menu">
                                <li><a className="dropdown-item" href="#">View Details</a></li>
                                {apt.status === 'confirmed' && new Date(apt.date) > new Date() && (
                                  <li><a className="dropdown-item text-danger" href="#">Cancel</a></li>
                                )}
                                <li><a className="dropdown-item" href="#">Reschedule</a></li>
                              </ul>
                            </div>
                          </div>
                        </div>

                        {apt.notes && (
                          <div className="row mt-2">
                            <div className="col-12">
                              <small className="text-muted">
                                <strong>Notes:</strong> {apt.notes}
                              </small>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="card">
              <div className="card-body text-center py-5">
                <Calendar size={48} className="text-muted mb-3" />
                <h5 className="text-muted">No Appointments Found</h5>
                <p className="text-muted mb-0">
                  {filter === 'all'
                    ? "You don't have any appointments yet."
                    : `No ${filter} appointments found.`
                  }
                </p>
                {user.role === 'patient' && (
                  <a href="/dashboard/book" className="btn btn-primary mt-3">
                    Book Your First Appointment
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AppointmentList;