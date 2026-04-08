import React from 'react';
import { mockUsers, mockDoctors, mockAppointments } from '../../utils/mockData';
import { Users, UserCheck, Calendar, BarChart3 } from 'lucide-react';

const AdminDashboard = () => {
  const totalUsers = mockUsers.length;
  const totalDoctors = mockDoctors.length;
  const totalAppointments = mockAppointments.length;
  const pendingAppointments = mockAppointments.filter(apt => apt.status === 'pending').length;

  return (
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="h3 mb-0">Admin Dashboard</h1>
          <p className="text-muted">System overview and management</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-3 mb-3">
          <div className="card bg-primary text-white">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <Users size={40} className="me-3" />
                <div>
                  <h4 className="mb-0">{totalUsers}</h4>
                  <small>Total Users</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card bg-success text-white">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <UserCheck size={40} className="me-3" />
                <div>
                  <h4 className="mb-0">{totalDoctors}</h4>
                  <small>Total Doctors</small>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <div className="card bg-info text-white">
            <div className="card-body">
              <div className="d-flex align-items-center">
                <Calendar size={40} className="me-3" />
                <div>
                  <h4 className="mb-0">{totalAppointments}</h4>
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
                <BarChart3 size={40} className="me-3" />
                <div>
                  <h4 className="mb-0">{pendingAppointments}</h4>
                  <small>Pending Appointments</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Recent Users */}
        <div className="col-md-6 mb-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Recent Users</h5>
            </div>
            <div className="card-body">
              <div className="list-group list-group-flush">
                {mockUsers.slice(0, 5).map(user => (
                  <div key={user.id} className="list-group-item px-0">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="mb-1">{user.name}</h6>
                        <p className="mb-1 text-muted">{user.email}</p>
                        <small className="text-muted">{user.role}</small>
                      </div>
                      <span className={`badge ${user.role === 'patient' ? 'bg-primary' : user.role === 'doctor' ? 'bg-success' : 'bg-secondary'}`}>
                        {user.role}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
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
              <div className="list-group list-group-flush">
                {mockAppointments.slice(0, 5).map(apt => {
                  const doctor = mockDoctors.find(d => d.id === apt.doctorId);
                  const patient = mockUsers.find(u => u.id === apt.patientId);
                  return (
                    <div key={apt.id} className="list-group-item px-0">
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          <h6 className="mb-1">{patient?.name} → {doctor?.name}</h6>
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
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* System Status */}
      <div className="row">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">System Status</h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-3">
                  <div className="text-center">
                    <div className="text-success mb-2">
                      <i className="fas fa-circle fa-2x"></i>
                    </div>
                    <h6>Database</h6>
                    <small className="text-muted">Connected</small>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="text-center">
                    <div className="text-success mb-2">
                      <i className="fas fa-circle fa-2x"></i>
                    </div>
                    <h6>API Services</h6>
                    <small className="text-muted">Running</small>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="text-center">
                    <div className="text-success mb-2">
                      <i className="fas fa-circle fa-2x"></i>
                    </div>
                    <h6>Email Service</h6>
                    <small className="text-muted">Active</small>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="text-center">
                    <div className="text-warning mb-2">
                      <i className="fas fa-circle fa-2x"></i>
                    </div>
                    <h6>Reminders</h6>
                    <small className="text-muted">Pending Setup</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;