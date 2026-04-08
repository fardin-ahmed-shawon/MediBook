// Mock data for the appointment booking system

export const mockUsers = [
  {
    id: 1,
    name: 'John Doe',
    email: 'patient@example.com',
    password: 'password',
    role: 'patient',
    phone: '+1234567890',
    dateOfBirth: '1990-01-01',
    medicalHistory: 'No known allergies'
  },
  {
    id: 2,
    name: 'Dr. Sarah Johnson',
    email: 'doctor@example.com',
    password: 'password',
    role: 'doctor',
    specialization: 'Cardiology',
    licenseNumber: 'MD12345',
    phone: '+1234567891'
  },
  {
    id: 3,
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password',
    role: 'admin'
  }
];

export const mockDoctors = [
  {
    id: 2,
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiology',
    experience: 10,
    rating: 4.8,
    price: 150,
    availability: [
      { day: 'Monday', slots: ['09:00', '10:00', '14:00', '15:00'] },
      { day: 'Tuesday', slots: ['09:00', '11:00', '13:00', '16:00'] },
      { day: 'Wednesday', slots: ['10:00', '12:00', '15:00'] },
      { day: 'Thursday', slots: ['09:00', '14:00', '16:00'] },
      { day: 'Friday', slots: ['11:00', '13:00', '15:00'] }
    ]
  },
  {
    id: 4,
    name: 'Dr. Michael Chen',
    specialization: 'Dermatology',
    experience: 8,
    rating: 4.6,
    price: 120,
    availability: [
      { day: 'Monday', slots: ['08:00', '10:00', '13:00'] },
      { day: 'Tuesday', slots: ['09:00', '11:00', '14:00', '16:00'] },
      { day: 'Wednesday', slots: ['10:00', '15:00'] },
      { day: 'Thursday', slots: ['08:00', '12:00', '14:00'] },
      { day: 'Friday', slots: ['09:00', '11:00', '16:00'] }
    ]
  },
  {
    id: 5,
    name: 'Dr. Emily Davis',
    specialization: 'Pediatrics',
    experience: 12,
    rating: 4.9,
    price: 130,
    availability: [
      { day: 'Monday', slots: ['09:00', '11:00', '14:00'] },
      { day: 'Tuesday', slots: ['10:00', '13:00', '15:00'] },
      { day: 'Wednesday', slots: ['08:00', '12:00', '16:00'] },
      { day: 'Thursday', slots: ['09:00', '14:00'] },
      { day: 'Friday', slots: ['10:00', '15:00'] }
    ]
  },
  {
    id: 6,
    name: 'Dr. Robert Wilson',
    specialization: 'Orthopedics',
    experience: 15,
    rating: 4.7,
    price: 180,
    availability: [
      { day: 'Monday', slots: ['08:00', '10:00', '14:00'] },
      { day: 'Tuesday', slots: ['09:00', '11:00', '15:00'] },
      { day: 'Wednesday', slots: ['10:00', '13:00', '16:00'] },
      { day: 'Thursday', slots: ['08:00', '12:00'] },
      { day: 'Friday', slots: ['09:00', '14:00'] }
    ]
  },
  {
    id: 7,
    name: 'Dr. Lisa Anderson',
    specialization: 'Gynecology',
    experience: 9,
    rating: 4.8,
    price: 140,
    availability: [
      { day: 'Monday', slots: ['09:00', '11:00', '14:00'] },
      { day: 'Tuesday', slots: ['10:00', '13:00', '15:00'] },
      { day: 'Wednesday', slots: ['08:00', '12:00'] },
      { day: 'Thursday', slots: ['09:00', '14:00', '16:00'] },
      { day: 'Friday', slots: ['10:00', '15:00'] }
    ]
  },
  {
    id: 8,
    name: 'Dr. James Brown',
    specialization: 'Dentistry',
    experience: 7,
    rating: 4.5,
    price: 100,
    availability: [
      { day: 'Monday', slots: ['08:00', '10:00', '14:00', '16:00'] },
      { day: 'Tuesday', slots: ['09:00', '11:00', '15:00'] },
      { day: 'Wednesday', slots: ['10:00', '13:00'] },
      { day: 'Thursday', slots: ['08:00', '12:00', '14:00'] },
      { day: 'Friday', slots: ['09:00', '16:00'] }
    ]
  }
];

export const mockAppointments = [
  {
    id: 1,
    patientId: 1,
    doctorId: 2,
    date: '2024-01-15',
    time: '10:00',
    status: 'confirmed',
    type: 'Consultation',
    notes: 'Regular checkup'
  },
  {
    id: 2,
    patientId: 1,
    doctorId: 4,
    date: '2024-01-20',
    time: '14:00',
    status: 'pending',
    type: 'Follow-up',
    notes: 'Skin condition review'
  }
];

export const mockReminders = [
  {
    id: 1,
    patientId: 1,
    appointmentId: 1,
    message: 'Appointment with Dr. Sarah Johnson tomorrow at 10:00 AM',
    date: '2024-01-14',
    time: '08:00',
    sent: false
  },
  {
    id: 2,
    patientId: 1,
    appointmentId: 2,
    message: 'Appointment with Dr. Michael Chen on Friday at 2:00 PM',
    date: '2024-01-19',
    time: '09:00',
    sent: false
  }
];

// Helper functions
export const getDoctorById = (id) => mockDoctors.find(doctor => doctor.id === id);
export const getAppointmentsByPatient = (patientId) => mockAppointments.filter(apt => apt.patientId === patientId);
export const getAppointmentsByDoctor = (doctorId) => mockAppointments.filter(apt => apt.doctorId === doctorId);
export const getRemindersByPatient = (patientId) => mockReminders.filter(rem => rem.patientId === patientId);