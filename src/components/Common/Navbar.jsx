import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Bell, User } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-3">
      <div className="flex justify-between items-center">
        <span className="text-2xl font-bold text-blue-600">MediBook</span>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 relative">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                2
              </span>
            </button>
          </div>

          <div className="flex items-center space-x-2">
            <User size={20} />
            <span className="text-gray-700">{user?.full_name || user?.name}</span>
            <button
              onClick={logout}
              className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-sm"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;