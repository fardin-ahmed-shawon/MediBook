# MediBook - Health Appointment Booking System

A comprehensive web-based platform for managing healthcare appointments with role-based access control.

## Features

### For Patients
- ✅ **Book Appointments** with doctors through an intuitive interface
- ✅ **View Appointment History** with detailed booking information
- ✅ **Receive Automated Reminders** for upcoming appointments
- ✅ **Access Medical Records** and personal health information
- ✅ **Browse Doctors** with search and filter capabilities

### For Doctors
- ✅ **Manage Appointment Schedules** and view daily/weekly calendars
- ✅ **Set Availability** and time slots for consultations
- ✅ **View Patient Appointments** with detailed information
- ✅ **Set Consultation Prices** and manage pricing
- ✅ **Profile Management** with specialization and experience details

### For Administrators
- ✅ **User Management** - oversee all patients and doctors
- ✅ **Doctor Management** - add, edit, and manage doctor profiles
- ✅ **Appointment Oversight** - monitor all bookings and cancellations
- ✅ **System Monitoring** with real-time status indicators
- ✅ **Generate Reports** and analytics

## Technology Stack

### Frontend
- **React 19** - Modern JavaScript library
- **React Router** - Client-side routing
- **Bootstrap 5** - Responsive UI framework
- **Material-UI Icons** - Icon library
- **Lucide React** - Additional icons
- **SweetAlert2** - User notifications

### Backend (Planned)
- **PHP** - Server-side logic
- **MySQL** - Database storage

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd mediBook
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:5174](http://localhost:5174) in your browser

## Demo Credentials

### Patient
- Email: `patient@example.com`
- Password: `password`

### Doctor
- Email: `doctor@example.com`
- Password: `password`

### Administrator
- Email: `admin@example.com`
- Password: `password`

## Application Structure

```
src/
├── components/
│   ├── Appointments/
│   │   ├── BookAppointment.jsx
│   │   └── AppointmentList.jsx
│   ├── Common/
│   │   ├── Navbar.jsx
│   │   ├── Sidebar.jsx
│   │   └── ReminderList.jsx
│   └── Dashboard/
│       ├── PatientDashboard.jsx
│       ├── DoctorDashboard.jsx
│       └── AdminDashboard.jsx
├── context/
│   └── AuthContext.jsx
├── pages/
│   ├── Home.jsx              # Landing page with navigation
│   ├── Login.jsx             # Authentication page
│   ├── Register.jsx          # Role-based registration
│   ├── FindDoctors.jsx       # Doctor browsing and booking
│   └── Dashboard.jsx         # Main dashboard wrapper
├── utils/
│   └── mockData.js           # Mock data for development
└── main.jsx
```

## Key Features

### Landing Page
- **Modern Hero Section** with call-to-action buttons
- **Navigation Bar** with Home, Find Doctors, Sign In, Create Account
- **Feature Showcase** highlighting platform benefits
- **Statistics Display** showing platform metrics
- **Responsive Design** optimized for all devices

### Role-Based Registration
- **Patient Registration**: Name, phone, email, password
- **Doctor Registration**: Name, phone, email, password, specialization
- **Form Validation** with real-time feedback
- **Role Selection** with visual indicators

### Find Doctors Page
- **Doctor Search** by name or specialization
- **Filter Options** by medical specialty
- **Doctor Cards** showing:
  - Profile information and ratings
  - Available time slots
  - Consultation pricing
  - Specialization details
- **Booking Integration** (login required for patients)

### Dashboard System

#### Patient Dashboard
- **Appointment Overview** with upcoming and past visits
- **Quick Stats** showing appointment counts and reminders
- **Booking History** with detailed appointment information
- **Reminder Management** with notification preferences

#### Doctor Dashboard
- **Schedule Management** with daily appointment views
- **Availability Settings** for time slot management
- **Patient Management** with appointment oversight
- **Pricing Controls** for consultation fees
- **Profile Management** with professional details

#### Admin Dashboard
- **System Overview** with comprehensive statistics
- **User Management** tools for patients and doctors
- **Appointment Monitoring** with oversight capabilities
- **System Status** indicators and health checks
- **Management Controls** for platform administration

## Navigation Flow

1. **Public Access**:
   - Landing Page (/) - Marketing and feature overview
   - Find Doctors (/find-doctors) - Browse doctors (booking requires login)
   - Login (/login) - User authentication
   - Register (/register) - Account creation

2. **Authenticated Access** (Dashboard):
   - Patient Dashboard - Appointment management
   - Doctor Dashboard - Schedule and patient management
   - Admin Dashboard - System administration

## Mock Data Structure

The application uses comprehensive mock data including:
- **Users**: Patients, doctors, and admins with role-based attributes
- **Doctors**: Profiles with specializations, availability, pricing, and ratings
- **Appointments**: Booking records with status tracking
- **Reminders**: Notification system for appointment alerts

## Future Enhancements

- Real backend integration with PHP/MySQL
- Email and SMS notifications
- Telemedicine integration
- Payment processing
- Advanced reporting and analytics
- Mobile app development
- Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.