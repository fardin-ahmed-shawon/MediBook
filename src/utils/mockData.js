// Mock data for the doctor appointment system based on database structure

// ========== SPECIALIZED CATEGORIES ==========
export const mockSpecializedCategories = [
  { id: 1, name: 'Cardiology' },
  { id: 2, name: 'Dermatology' },
  { id: 3, name: 'Pediatrics' },
  { id: 4, name: 'Orthopedics' },
  { id: 5, name: 'Gynecology' },
  { id: 6, name: 'Dentistry' },
  { id: 7, name: 'Neurology' },
  { id: 8, name: 'ENT' }
];

// ========== USERS ==========
export const mockUsers = [
  // Patients
  {
    id: 1,
    full_name: 'John Doe',
    phone: '+1234567890',
    email: 'patient@example.com',
    password_hashed: 'hashed_password_1',
    user_type: 'patient',
    created_at: '2024-01-01'
  },
  {
    id: 2,
    full_name: 'Jane Smith',
    phone: '+1234567891',
    email: 'patient2@example.com',
    password_hashed: 'hashed_password_2',
    user_type: 'patient',
    created_at: '2024-01-02'
  },
  {
    id: 3,
    full_name: 'Robert Wilson',
    phone: '+1234567892',
    email: 'patient3@example.com',
    password_hashed: 'hashed_password_3',
    user_type: 'patient',
    created_at: '2024-01-03'
  },
  // Doctors
  {
    id: 4,
    full_name: 'Dr. Sarah Johnson',
    phone: '+1234567893',
    email: 'doctor1@example.com',
    password_hashed: 'hashed_password_4',
    user_type: 'doctor',
    created_at: '2024-01-01'
  },
  {
    id: 5,
    full_name: 'Dr. Michael Chen',
    phone: '+1234567894',
    email: 'doctor2@example.com',
    password_hashed: 'hashed_password_5',
    user_type: 'doctor',
    created_at: '2024-01-01'
  },
  {
    id: 6,
    full_name: 'Dr. Emily Davis',
    phone: '+1234567895',
    email: 'doctor3@example.com',
    password_hashed: 'hashed_password_6',
    user_type: 'doctor',
    created_at: '2024-01-01'
  },
  {
    id: 7,
    full_name: 'Dr. Lisa Anderson',
    phone: '+1234567896',
    email: 'doctor4@example.com',
    password_hashed: 'hashed_password_7',
    user_type: 'doctor',
    created_at: '2024-01-01'
  },
  // Admin
  {
    id: 8,
    full_name: 'Admin User',
    phone: '+1234567897',
    email: 'admin@example.com',
    password_hashed: 'hashed_password_8',
    user_type: 'admin',
    created_at: '2024-01-01'
  }
];

// ========== DOCTORS ==========
export const mockDoctors = [
  {
    id: 1,
    user_id: 4,
    specialized_area: 1,
    years_of_experience: 10
  },
  {
    id: 2,
    user_id: 5,
    specialized_area: 2,
    years_of_experience: 8
  },
  {
    id: 3,
    user_id: 6,
    specialized_area: 3,
    years_of_experience: 12
  },
  {
    id: 4,
    user_id: 7,
    specialized_area: 5,
    years_of_experience: 9
  }
];

// ========== APPOINTMENTS (Doctor Setup) ==========
export const mockAppointments = [
  {
    id: 1,
    doctor_user_id: 4,
    hospital_location: '123 Medical Street, Downtown',
    hospital_name: 'City General Hospital',
    chamber_location: 'Room 201, 2nd Floor',
    visiting_fee: 150.00,
    created_at: '2024-01-05'
  },
  {
    id: 2,
    doctor_user_id: 5,
    hospital_location: '456 Health Avenue, Midtown',
    hospital_name: 'Metropolitan Medical Center',
    chamber_location: 'Suite 105, 1st Floor',
    visiting_fee: 120.00,
    created_at: '2024-01-05'
  },
  {
    id: 3,
    doctor_user_id: 6,
    hospital_location: '789 Wellness Road, Uptown',
    hospital_name: 'Sunshine Children\'s Hospital',
    chamber_location: 'Room 305, 3rd Floor',
    visiting_fee: 130.00,
    created_at: '2024-01-05'
  },
  {
    id: 4,
    doctor_user_id: 7,
    hospital_location: '321 Care Lane, Westside',
    hospital_name: 'Women\'s Health Clinic',
    chamber_location: 'Room 102, 1st Floor',
    visiting_fee: 140.00,
    created_at: '2024-01-05'
  }
];

// ========== APPOINTMENT SCHEDULES ==========
export const mockAppointmentSchedules = [
  // Dr. Sarah Johnson - Cardiology
  {
    id: 1,
    appointment_id: 1,
    apointment_day: 'Monday',
    available_start_time: '09:00',
    appointment_duration_max: 30
  },
  {
    id: 2,
    appointment_id: 1,
    apointment_day: 'Tuesday',
    available_start_time: '09:00',
    appointment_duration_max: 30
  },
  {
    id: 3,
    appointment_id: 1,
    apointment_day: 'Wednesday',
    available_start_time: '10:00',
    appointment_duration_max: 30
  },
  {
    id: 4,
    appointment_id: 1,
    apointment_day: 'Thursday',
    available_start_time: '09:00',
    appointment_duration_max: 30
  },
  {
    id: 5,
    appointment_id: 1,
    apointment_day: 'Friday',
    available_start_time: '11:00',
    appointment_duration_max: 30
  },
  // Dr. Michael Chen - Dermatology
  {
    id: 6,
    appointment_id: 2,
    apointment_day: 'Monday',
    available_start_time: '08:00',
    appointment_duration_max: 30
  },
  {
    id: 7,
    appointment_id: 2,
    apointment_day: 'Tuesday',
    available_start_time: '09:00',
    appointment_duration_max: 30
  },
  {
    id: 8,
    appointment_id: 2,
    apointment_day: 'Wednesday',
    available_start_time: '10:00',
    appointment_duration_max: 30
  },
  {
    id: 9,
    appointment_id: 2,
    apointment_day: 'Friday',
    available_start_time: '09:00',
    appointment_duration_max: 30
  },
  // Dr. Emily Davis - Pediatrics
  {
    id: 10,
    appointment_id: 3,
    apointment_day: 'Monday',
    available_start_time: '09:00',
    appointment_duration_max: 30
  },
  {
    id: 11,
    appointment_id: 3,
    apointment_day: 'Tuesday',
    available_start_time: '10:00',
    appointment_duration_max: 30
  },
  {
    id: 12,
    appointment_id: 3,
    apointment_day: 'Wednesday',
    available_start_time: '08:00',
    appointment_duration_max: 30
  },
  {
    id: 13,
    appointment_id: 3,
    apointment_day: 'Friday',
    available_start_time: '10:00',
    appointment_duration_max: 30
  },
  // Dr. Lisa Anderson - Gynecology
  {
    id: 14,
    appointment_id: 4,
    apointment_day: 'Monday',
    available_start_time: '09:00',
    appointment_duration_max: 30
  },
  {
    id: 15,
    appointment_id: 4,
    apointment_day: 'Tuesday',
    available_start_time: '10:00',
    appointment_duration_max: 30
  },
  {
    id: 16,
    appointment_id: 4,
    apointment_day: 'Thursday',
    available_start_time: '09:00',
    appointment_duration_max: 30
  },
  {
    id: 17,
    appointment_id: 4,
    apointment_day: 'Friday',
    available_start_time: '10:00',
    appointment_duration_max: 30
  }
];

// ========== BOOKED APPOINTMENTS ==========
export const mockBookedAppointments = [
  {
    id: 1,
    booking_user_id: 1,
    appointment_id: 1,
    appointment_schedule_id: 1,
    appointment_date: '2024-01-15'
  },
  {
    id: 2,
    booking_user_id: 1,
    appointment_id: 2,
    appointment_schedule_id: 7,
    appointment_date: '2024-01-20'
  },
  {
    id: 3,
    booking_user_id: 2,
    appointment_id: 3,
    appointment_schedule_id: 10,
    appointment_date: '2024-01-18'
  }
];

// ========== REMINDERS ==========
export const mockReminders = [
  {
    id: 1,
    booked_appointment_id: 1,
    reminder_date: '2024-01-14',
    reminder_time: '08:00',
    sent: false
  },
  {
    id: 2,
    booked_appointment_id: 2,
    reminder_date: '2024-01-19',
    reminder_time: '09:00',
    sent: false
  }
];

// ========== HELPER FUNCTIONS ==========
export const getUserById = (id) => mockUsers.find(user => user.id === id);
export const getDoctorById = (id) => mockDoctors.find(doctor => doctor.id === id);
export const getDoctorByUserId = (userId) => mockDoctors.find(doctor => doctor.user_id === userId);
export const getSpecialtyById = (id) => mockSpecializedCategories.find(cat => cat.id === id);
export const getAppointmentById = (id) => mockAppointments.find(apt => apt.id === id);
export const getSchedulesByAppointmentId = (appointmentId) => mockAppointmentSchedules.filter(sch => sch.appointment_id === appointmentId);
export const getBookedAppointmentsByPatient = (patientUserId) => mockBookedAppointments.filter(ba => ba.booking_user_id === patientUserId);
export const getBookedAppointmentsByDoctor = (doctorUserId) => {
  return mockBookedAppointments.filter(ba => {
    const appointment = getAppointmentById(ba.appointment_id);
    return appointment && appointment.doctor_user_id === doctorUserId;
  });
};
export const getRemindersByPatient = (patientUserId) => {
  return mockReminders.filter(reminder => {
    const bookedApt = mockBookedAppointments.find(ba => ba.id === reminder.booked_appointment_id);
    return bookedApt && bookedApt.booking_user_id === patientUserId;
  });
};

// Get doctors with full details
export const getDoctorsWithDetails = () => {
  return mockDoctors.map(doctor => {
    const user = getUserById(doctor.user_id);
    const specialty = getSpecialtyById(doctor.specialized_area);
    const appointment = mockAppointments.find(apt => apt.doctor_user_id === user.id);
    return {
      ...doctor,
      user,
      specialty,
      appointment
    };
  });
};

// Get booked appointment details
export const getBookedAppointmentDetails = (bookedAptId) => {
  const bookedApt = mockBookedAppointments.find(ba => ba.id === bookedAptId);
  if (!bookedApt) return null;
  
  const appointment = getAppointmentById(bookedApt.appointment_id);
  const schedule = mockAppointmentSchedules.find(sch => sch.id === bookedApt.appointment_schedule_id);
  const patient = getUserById(bookedApt.booking_user_id);
  const doctor = mockDoctors.find(d => mockAppointments.find(apt => apt.id === bookedApt.appointment_id)?.doctor_user_id === d.user_id);
  const doctorUser = doctor ? getUserById(doctor.user_id) : null;
  
  return {
    ...bookedApt,
    appointment,
    schedule,
    patient,
    doctor: doctorUser
  };
};