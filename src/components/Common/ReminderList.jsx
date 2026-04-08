import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { getRemindersByPatient } from '../../utils/mockData';
import { Bell, Clock } from 'lucide-react';

const ReminderList = () => {
  const { user } = useAuth();
  const reminders = getRemindersByPatient(user.id);

  return (
    <div className="container-fluid">
      <div className="row mb-4">
        <div className="col-12">
          <h4 className="mb-0">Appointment Reminders</h4>
          <p className="text-muted mb-0">Stay on top of your upcoming appointments</p>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          {reminders.length > 0 ? (
            <div className="row g-3">
              {reminders.map(reminder => (
                <div key={reminder.id} className="col-md-6">
                  <div className="card border-warning">
                    <div className="card-body">
                      <div className="d-flex align-items-start">
                        <Bell size={24} className="text-warning me-3 mt-1" />
                        <div className="flex-grow-1">
                          <h6 className="card-title mb-2">Appointment Reminder</h6>
                          <p className="card-text mb-2">{reminder.message}</p>
                          <div className="d-flex align-items-center text-muted">
                            <Clock size={16} className="me-1" />
                            <small>
                              {new Date(reminder.date).toLocaleDateString()} at {reminder.time}
                            </small>
                          </div>
                        </div>
                        <div className="ms-3">
                          {reminder.sent ? (
                            <span className="badge bg-success">Sent</span>
                          ) : (
                            <span className="badge bg-warning">Pending</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card">
              <div className="card-body text-center py-5">
                <Bell size={48} className="text-muted mb-3" />
                <h5 className="text-muted">No Reminders</h5>
                <p className="text-muted mb-0">
                  You don't have any active reminders at the moment.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Reminder Settings */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Reminder Preferences</h5>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-6">
                  <h6>Email Reminders</h6>
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="email24h" defaultChecked />
                    <label className="form-check-label" htmlFor="email24h">
                      24 hours before appointment
                    </label>
                  </div>
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="email1h" defaultChecked />
                    <label className="form-check-label" htmlFor="email1h">
                      1 hour before appointment
                    </label>
                  </div>
                </div>
                <div className="col-md-6">
                  <h6>SMS Reminders</h6>
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="sms24h" />
                    <label className="form-check-label" htmlFor="sms24h">
                      24 hours before appointment
                    </label>
                  </div>
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="sms1h" defaultChecked />
                    <label className="form-check-label" htmlFor="sms1h">
                      1 hour before appointment
                    </label>
                  </div>
                </div>
              </div>
              <div className="mt-3">
                <button className="btn btn-primary">Save Preferences</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReminderList;