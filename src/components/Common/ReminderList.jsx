import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { getRemindersByPatient } from '../../utils/mockData';
import { Bell, Clock, Check, AlertCircle } from 'lucide-react';
import Swal from 'sweetalert2';

const ReminderList = () => {
  const { user } = useAuth();
  const reminders = getRemindersByPatient(user?.id);
  const [preferences, setPreferences] = useState({
    email24h: true,
    email1h: true,
    sms24h: false,
    sms1h: true
  });

  const handlePreferenceChange = (key) => {
    setPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSavePreferences = () => {
    Swal.fire({
      icon: 'success',
      title: 'Preferences Saved',
      text: 'Your reminder preferences have been updated.',
      timer: 2000,
      showConfirmButton: false
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-1">Appointment Reminders</h2>
        <p className="text-gray-600">Stay on top of your upcoming appointments</p>
      </div>

      {/* Active Reminders */}
      {reminders.length > 0 ? (
        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Active Reminders</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reminders.map(reminder => (
              <div
                key={reminder.id}
                className="bg-white rounded-lg shadow-md border-l-4 border-amber-500 p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <Bell size={24} className="text-amber-500 mt-1" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">Appointment Reminder</h4>
                    <p className="text-gray-600 text-sm mb-3">{reminder.message}</p>
                    <div className="flex items-center text-gray-500 text-sm mb-3">
                      <Clock size={16} className="mr-1" />
                      {new Date(reminder.reminder_date_time).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                      {' at '}
                      {new Date(reminder.reminder_date_time).toLocaleTimeString('en-US', {
                        hour: 'numeric',
                        minute: '2-digit'
                      })}
                    </div>
                    <div className="flex items-center gap-2">
                      {reminder.is_sent ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                          <Check size={14} />
                          Sent
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
                          <AlertCircle size={14} />
                          Pending
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="mb-8 bg-white rounded-lg shadow-md p-12 text-center">
          <Bell size={48} className="text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Active Reminders</h3>
          <p className="text-gray-600 mb-6">
            You don't have any active reminders at the moment. Book an appointment to get started!
          </p>
        </div>
      )}

      {/* Reminder Preferences */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h3 className="text-lg font-semibold text-gray-900">Reminder Preferences</h3>
          <p className="text-sm text-gray-600 mt-1">Customize how and when you receive appointment reminders</p>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Email Reminders */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Bell size={18} className="text-blue-600" />
                Email Reminders
              </h4>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.email24h}
                    onChange={() => handlePreferenceChange('email24h')}
                    className="w-4 h-4 rounded border-gray-300 cursor-pointer"
                  />
                  <span className="text-gray-700">24 hours before appointment</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.email1h}
                    onChange={() => handlePreferenceChange('email1h')}
                    className="w-4 h-4 rounded border-gray-300 cursor-pointer"
                  />
                  <span className="text-gray-700">1 hour before appointment</span>
                </label>
              </div>
            </div>

            {/* SMS Reminders */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Bell size={18} className="text-green-600" />
                SMS Reminders
              </h4>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.sms24h}
                    onChange={() => handlePreferenceChange('sms24h')}
                    className="w-4 h-4 rounded border-gray-300 cursor-pointer"
                  />
                  <span className="text-gray-700">24 hours before appointment</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={preferences.sms1h}
                    onChange={() => handlePreferenceChange('sms1h')}
                    className="w-4 h-4 rounded border-gray-300 cursor-pointer"
                  />
                  <span className="text-gray-700">1 hour before appointment</span>
                </label>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={handleSavePreferences}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-medium transition-colors"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>

      {/* Info Box */}
      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h4 className="font-semibold text-blue-900 mb-2">How Reminders Work</h4>
        <ul className="text-blue-800 text-sm space-y-1">
          <li>• Reminders are automatically sent based on your appointment schedule</li>
          <li>• You can customize when and how you want to receive reminders</li>
          <li>• Email reminders are sent to your registered email address</li>
          <li>• SMS reminders are sent to your registered phone number</li>
        </ul>
      </div>
    </div>
  );
};

export default ReminderList;