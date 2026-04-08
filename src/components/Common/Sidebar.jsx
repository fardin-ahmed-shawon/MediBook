import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  Calendar,
  Clock,
  Users,
  Settings,
  BarChart3,
  UserCheck,
  FileText,
  Bell
} from 'lucide-react';

const Sidebar = () => {
  const { user } = useAuth();

  const patientMenu = [
    { path: '/dashboard', icon: <Calendar size={20} />, label: 'Dashboard' },
    { path: '/dashboard/appointments', icon: <Clock size={20} />, label: 'My Appointments' },
    { path: '/dashboard/book', icon: <UserCheck size={20} />, label: 'Book Appointment' },
    { path: '/dashboard/reminders', icon: <Bell size={20} />, label: 'Reminders' },
    { path: '/dashboard/profile', icon: <FileText size={20} />, label: 'Medical Records' }
  ];

  const doctorMenu = [
    { path: '/dashboard', icon: <Calendar size={20} />, label: 'Dashboard' },
    { path: '/dashboard/schedule', icon: <Clock size={20} />, label: 'My Schedule' },
    { path: '/dashboard/appointments', icon: <Users size={20} />, label: 'Patient Appointments' },
    { path: '/dashboard/availability', icon: <UserCheck size={20} />, label: 'Set Availability' },
    { path: '/dashboard/profile', icon: <FileText size={20} />, label: 'Profile' }
  ];

  const adminMenu = [
    { path: '/dashboard', icon: <BarChart3 size={20} />, label: 'Dashboard' },
    { path: '/dashboard/users', icon: <Users size={20} />, label: 'Manage Users' },
    { path: '/dashboard/doctors', icon: <UserCheck size={20} />, label: 'Manage Doctors' },
    { path: '/dashboard/appointments', icon: <Calendar size={20} />, label: 'All Appointments' },
    { path: '/dashboard/reports', icon: <FileText size={20} />, label: 'Reports' },
    { path: '/dashboard/settings', icon: <Settings size={20} />, label: 'System Settings' }
  ];

  const getMenuItems = () => {
    switch (user?.role) {
      case 'patient':
        return patientMenu;
      case 'doctor':
        return doctorMenu;
      case 'admin':
        return adminMenu;
      default:
        return [];
    }
  };

  return (
    <div className="bg-white border-end vh-100" style={{ width: '250px' }}>
      <div className="p-3 border-bottom">
        <h5 className="mb-0 text-primary">Navigation</h5>
      </div>
      <nav className="nav nav-pills flex-column p-2">
        {getMenuItems().map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `nav-link d-flex align-items-center py-2 px-3 mb-1 rounded ${
                isActive ? 'active bg-primary text-white' : 'text-dark'
              }`
            }
          >
            <span className="me-3">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;