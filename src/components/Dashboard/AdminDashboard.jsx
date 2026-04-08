import React, { useState } from 'react';
import {
  Users,
  UserCheck,
  Grid3x3,
  BarChart3,
  Plus,
  Edit2,
  Trash2,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import Swal from 'sweetalert2';
import {
  mockUsers,
  mockDoctors,
  mockSpecializedCategories,
  mockAppointments,
  mockBookedAppointments,
  getUserById,
  getSpecialtyById
} from '../../utils/mockData';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState(mockUsers);
  const [doctors, setDoctors] = useState(mockDoctors);
  const [categories, setCategories] = useState(mockSpecializedCategories);
  const [categoryForm, setCategoryForm] = useState({ name: '' });
  const [successMessage, setSuccessMessage] = useState('');

  const Tab = ({ name, icon: Icon }) => (
    <button
      onClick={() => setActiveTab(name)}
      className={`flex items-center gap-2 px-6 py-3 font-medium transition-colors border-b-2 ${
        activeTab === name
          ? 'border-blue-600 text-blue-600 bg-blue-50'
          : 'border-transparent text-gray-600 hover:text-gray-900'
      }`}
    >
      <Icon size={20} />
      {name.charAt(0).toUpperCase() + name.slice(1)}
    </button>
  );

  // ========== OVERVIEW TAB ==========
  const renderOverview = () => {
    const totalPatients = users.filter(u => u.user_type === 'patient').length;
    const totalDoctors = users.filter(u => u.user_type === 'doctor').length;
    const totalAppointments = mockBookedAppointments.length;
    const completedAppointments = mockBookedAppointments.filter(ba => {
      const date = new Date(ba.appointment_date);
      return date < new Date();
    }).length;

    return (
      <div className="space-y-8">
        {successMessage && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
            <CheckCircle size={20} />
            {successMessage}
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Patients</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{totalPatients}</p>
              </div>
              <Users size={40} className="text-blue-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Active Doctors</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{totalDoctors}</p>
              </div>
              <UserCheck size={40} className="text-green-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-yellow-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Appointments</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{totalAppointments}</p>
              </div>
              <Grid3x3 size={40} className="text-yellow-600 opacity-20" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-600">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Completed</p>
                <p className="text-3xl font-bold text-gray-900 mt-1">{completedAppointments}</p>
              </div>
              <CheckCircle size={40} className="text-purple-600 opacity-20" />
            </div>
          </div>
        </div>

        {/* Recent Users */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Recent Users</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Name</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Email</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Type</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Joined</th>
                </tr>
              </thead>
              <tbody>
                {users.slice(0, 5).map(user => (
                  <tr key={user.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-6 py-3 text-sm text-gray-900">{user.full_name}</td>
                    <td className="px-6 py-3 text-sm text-gray-600">{user.email}</td>
                    <td className="px-6 py-3 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.user_type === 'patient' ? 'bg-blue-100 text-blue-700' :
                        user.user_type === 'doctor' ? 'bg-green-100 text-green-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                        {user.user_type}
                      </span>
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-600">{user.created_at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // ========== USERS TAB ==========
  const renderUsers = () => (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">Manage Users</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Email</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Phone</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Type</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="px-6 py-3 text-sm font-medium text-gray-900">{user.full_name}</td>
                <td className="px-6 py-3 text-sm text-gray-600">{user.email}</td>
                <td className="px-6 py-3 text-sm text-gray-600">{user.phone}</td>
                <td className="px-6 py-3 text-sm">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    user.user_type === 'patient' ? 'bg-blue-100 text-blue-700' :
                    user.user_type === 'doctor' ? 'bg-green-100 text-green-700' :
                    'bg-purple-100 text-purple-700'
                  }`}>
                    {user.user_type}
                  </span>
                </td>
                <td className="px-6 py-3 text-sm">
                  <button className="text-blue-600 hover:text-blue-800 mr-3">
                    <Edit2 size={16} />
                  </button>
                  <button className="text-red-600 hover:text-red-800">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ========== DOCTORS TAB ==========
  const renderDoctors = () => (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">Manage Doctors</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Specialization</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Experience</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Email</th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map(doctor => {
              const user = getUserById(doctor.user_id);
              const specialty = getSpecialtyById(doctor.specialized_area);
              return (
                <tr key={doctor.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm font-medium text-gray-900">{user?.full_name}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{specialty?.name}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{doctor.years_of_experience} yrs</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{user?.email}</td>
                  <td className="px-6 py-3 text-sm">
                    <button className="text-blue-600 hover:text-blue-800 mr-3">
                      <Edit2 size={16} />
                    </button>
                    <button className="text-red-600 hover:text-red-800">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  // ========== SPECIALIZATIONS TAB ==========
  const renderSpecializations = () => {
    const handleAddCategory = async (e) => {
      e.preventDefault();

      if (!categoryForm.name.trim()) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Please enter a category name'
        });
        return;
      }

      const newCategory = {
        id: Math.max(...categories.map(c => c.id), 0) + 1,
        name: categoryForm.name,
        created_at: new Date().toISOString().split('T')[0]
      };

      setCategories([...categories, newCategory]);
      setCategoryForm({ name: '' });
      setSuccessMessage('Category added successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    };

    const handleDeleteCategory = (id) => {
      Swal.fire({
        title: 'Delete Category?',
        text: 'This action cannot be undone.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#dc2626',
        confirmButtonText: 'Yes, delete it'
      }).then(result => {
        if (result.isConfirmed) {
          setCategories(categories.filter(cat => cat.id !== id));
          Swal.fire('Deleted!', 'Category removed.', 'success');
        }
      });
    };

    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Add New Category</h3>
            <form onSubmit={handleAddCategory} className="space-y-4">
              <input
                type="text"
                placeholder="Category name"
                value={categoryForm.name}
                onChange={(e) => setCategoryForm({ name: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 font-medium"
              >
                <Plus size={18} />
                Add Category
              </button>
            </form>
          </div>
        </div>

        {/* List */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Medical Specializations</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-6">
              {categories.map(category => (
                <div key={category.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <p className="font-medium text-gray-900">{category.name}</p>
                  <button
                    onClick={() => handleDeleteCategory(category.id)}
                    className="text-red-600 hover:text-red-800 p-2 hover:bg-red-50 rounded"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Manage system users, doctors, and settings</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow border-b border-gray-200 mb-8 overflow-x-auto flex">
        <Tab name="overview" icon={BarChart3} />
        <Tab name="users" icon={Users} />
        <Tab name="doctors" icon={UserCheck} />
        <Tab name="specializations" icon={Grid3x3} />
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'users' && renderUsers()}
        {activeTab === 'doctors' && renderDoctors()}
        {activeTab === 'specializations' && renderSpecializations()}
      </div>
    </div>
  );
};

export default AdminDashboard;