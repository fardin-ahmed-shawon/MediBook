import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { mockDoctors } from '../../utils/mockData';
import Swal from 'sweetalert2';

const BookAppointment = () => {
  const { user } = useAuth();
  const location = useLocation();
  const selectedDoctor = location.state?.selectedDoctor;

  const [formData, setFormData] = useState({
    doctorId: selectedDoctor ? selectedDoctor.id : '',
    date: '',
    time: '',
    type: 'Consultation',
    notes: ''
  });
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedDoctor) {
      setFormData(prev => ({ ...prev, doctorId: selectedDoctor.id }));
      handleDoctorChange({ target: { value: selectedDoctor.id } });
    }
  }, [selectedDoctor]);

  const handleDoctorChange = (e) => {
    const doctorId = parseInt(e.target.value);
    setFormData({ ...formData, doctorId, time: '' });

    if (doctorId) {
      const doctor = mockDoctors.find(d => d.id === doctorId);
      if (doctor) {
        // Get available slots for the selected date (simplified)
        const dayOfWeek = new Date(formData.date).toLocaleDateString('en-US', { weekday: 'long' });
        const dayAvailability = doctor.availability.find(day => day.day === dayOfWeek);
        setAvailableSlots(dayAvailability ? dayAvailability.slots : []);
      }
    }
  };

  const handleDateChange = (e) => {
    const date = e.target.value;
    setFormData({ ...formData, date, time: '' });

    if (formData.doctorId && date) {
      const doctor = mockDoctors.find(d => d.id === formData.doctorId);
      if (doctor) {
        const dayOfWeek = new Date(date).toLocaleDateString('en-US', { weekday: 'long' });
        const dayAvailability = doctor.availability.find(day => day.day === dayOfWeek);
        setAvailableSlots(dayAvailability ? dayAvailability.slots : []);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      Swal.fire({
        icon: 'success',
        title: 'Appointment Booked!',
        text: 'Your appointment has been successfully scheduled.',
        timer: 2000,
        showConfirmButton: false
      });

      // Reset form
      setFormData({
        doctorId: '',
        date: '',
        time: '',
        type: 'Consultation',
        notes: ''
      });
      setAvailableSlots([]);
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Booking Failed',
        text: 'Something went wrong. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h4 className="mb-0">Book New Appointment</h4>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="doctor" className="form-label">Select Doctor</label>
                    <select
                      className="form-select"
                      id="doctor"
                      value={formData.doctorId}
                      onChange={handleDoctorChange}
                      required
                    >
                      <option value="">Choose a doctor...</option>
                      {mockDoctors.map(doctor => (
                        <option key={doctor.id} value={doctor.id}>
                          Dr. {doctor.name} - {doctor.specialization}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="type" className="form-label">Appointment Type</label>
                    <select
                      className="form-select"
                      id="type"
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      required
                    >
                      <option value="Consultation">Consultation</option>
                      <option value="Follow-up">Follow-up</option>
                      <option value="Emergency">Emergency</option>
                      <option value="Check-up">Check-up</option>
                    </select>
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="date" className="form-label">Preferred Date</label>
                    <input
                      type="date"
                      className="form-control"
                      id="date"
                      value={formData.date}
                      onChange={handleDateChange}
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label htmlFor="time" className="form-label">Preferred Time</label>
                    <select
                      className="form-select"
                      id="time"
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      required
                      disabled={!availableSlots.length}
                    >
                      <option value="">
                        {availableSlots.length ? 'Select a time...' : 'Select doctor and date first'}
                      </option>
                      {availableSlots.map(slot => (
                        <option key={slot} value={slot}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="notes" className="form-label">Additional Notes (Optional)</label>
                  <textarea
                    className="form-control"
                    id="notes"
                    rows="3"
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Describe your symptoms or reason for visit..."
                  ></textarea>
                </div>

                <div className="d-grid">
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading || !formData.doctorId || !formData.date || !formData.time}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Booking Appointment...
                      </>
                    ) : (
                      'Book Appointment'
                    )}
                  </button>
                </div>
              </form>

              {formData.doctorId && (
                <div className="mt-4">
                  <h5>Doctor Information</h5>
                  {(() => {
                    const doctor = mockDoctors.find(d => d.id === formData.doctorId);
                    return doctor ? (
                      <div className="card bg-light">
                        <div className="card-body">
                          <div className="row">
                            <div className="col-md-8">
                              <h6>Dr. {doctor.name}</h6>
                              <p className="mb-1">{doctor.specialization}</p>
                              <p className="mb-1">Experience: {doctor.experience} years</p>
                              <p className="mb-0">Rating: {doctor.rating}/5 ⭐</p>
                            </div>
                            <div className="col-md-4 text-center">
                              <div className="mb-2">
                                <strong>Available Today</strong>
                              </div>
                              <div>
                                {availableSlots.length > 0 ? (
                                  availableSlots.slice(0, 3).map(slot => (
                                    <span key={slot} className="badge bg-success me-1 mb-1">
                                      {slot}
                                    </span>
                                  ))
                                ) : (
                                  <small className="text-muted">No slots available</small>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : null;
                  })()}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;