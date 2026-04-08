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
  Bell,
  Stethoscope,
  MapPin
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
    { path: '/dashboard', icon: <BarChart3 size={20} />, label: 'Dashboard' },
    { path: '/dashboard/setup', icon: <Stethoscope size={20} />, label: 'Appointment Setup' },
    { path: '/dashboard/schedule', icon: <MapPin size={20} />, label: 'Availability' },
    { path: '/dashboard/appointments', icon: <Users size={20} />, label: 'Patient Appointments' },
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
    switch (user?.role || user?.user_type) {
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
    <div className="bg-white border-r border-gray-200 h-screen w-64 overflow-y-auto">
      <div className="p-4 border-b border-gray-200">
        <h5 className="text-lg font-semibold text-blue-600 flex items-center gap-2">
          <Stethoscope size={20} />
          MediBook
        </h5>
      </div>
      <nav className="p-2 space-y-1">
        {getMenuItems().map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center py-2 px-3 rounded-lg transition-colors ${
                isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
              }`
            }
          >
            <span className="mr-3">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;