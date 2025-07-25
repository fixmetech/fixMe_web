import React, { useState } from 'react';
import {
  AlertTriangle,
  Trash2,
  Save,
  Bell,
  Mail,
  Key,
  CheckCircle
} from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('notifications');
  const [settings, setSettings] = useState({
    notifications: {
      appointmentReminders: true,
      customerFeedback: true,
      serviceAlerts: true
    },
    contact: {
      email: 'info@quickfix.lk',
      phone: '+94 77 123 4567'
    }
  });

  const [appointmentsCount, setAppointmentsCount] = useState(2); // Change to 0 to allow deletion
  const [saveStatus, setSaveStatus] = useState(null);
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const tabs = [
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'contact', name: 'Contact', icon: Mail },
    { id: 'security', name: 'Change Password', icon: Key },
    { id: 'dangerous', name: 'Danger Zone', icon: AlertTriangle }
  ];

  const inputStyle = "w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded px-3 py-2 text-sm bg-white text-gray-800";

  const handleSettingChange = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  const handlePasswordChange = (field, value) => {
    setPasswords(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const saveSettings = async () => {
    setSaveStatus('saving');
    await new Promise(resolve => setTimeout(resolve, 1000));
    localStorage.setItem('serviceCenterSettings', JSON.stringify(settings));
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const submitPasswordChange = () => {
    if (passwords.new !== passwords.confirm) {
      alert('New passwords do not match.');
      return;
    }
    alert('Password changed successfully!');
    setPasswords({ current: '', new: '', confirm: '' });
  };

  const handleDeleteAccount = () => {
    if (appointmentsCount > 0) {
      alert('Cannot delete account. Please cancel all appointments first.');
      return;
    }

    const confirmDelete = window.confirm(
      'Are you sure you want to delete your account? This action is irreversible.'
    );
    if (confirmDelete) {
      alert('Account deleted permanently.');
      // Add real deletion logic here
    }
  };

  const renderNotificationSettings = () => (
    <div className="space-y-4">
      {Object.entries(settings.notifications).map(([key, value]) => (
        <div key={key} className="flex justify-between items-center">
          <label className="text-gray-700 capitalize">{key.replace(/([A-Z])/g, ' $1')}</label>
          <input
            type="checkbox"
            checked={value}
            onChange={e => handleSettingChange('notifications', key, e.target.checked)}
            className="h-4 w-4 text-blue-600"
          />
        </div>
      ))}
    </div>
  );

  const renderContactSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block font-medium text-gray-700">Email</label>
        <input
          type="email"
          value={settings.contact.email}
          onChange={e => handleSettingChange('contact', 'email', e.target.value)}
          className={inputStyle}
        />
      </div>
      <div>
        <label className="block font-medium text-gray-700">Phone</label>
        <input
          type="text"
          value={settings.contact.phone}
          onChange={e => handleSettingChange('contact', 'phone', e.target.value)}
          className={inputStyle}
        />
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      {['current', 'new', 'confirm'].map(field => (
        <div key={field}>
          <label className="block font-medium text-gray-700 capitalize">
            {field === 'confirm' ? 'Confirm New Password' : `${field.charAt(0).toUpperCase()}${field.slice(1)} Password`}
          </label>
          <input
            type="password"
            value={passwords[field]}
            onChange={e => handlePasswordChange(field, e.target.value)}
            className={inputStyle}
          />
        </div>
      ))}
      <button
        onClick={submitPasswordChange}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition w-fit"
      >
        Change Password
      </button>
    </div>
  );

  const renderDangerousSettings = () => (
    <div className="space-y-4">
      <div className="bg-red-100 border border-red-300 text-red-800 p-4 rounded-lg">
        <h3 className="text-lg font-bold">Danger Zone</h3>
        <p className="text-sm mt-2">
          Deleting your account will remove all your data permanently and cannot be undone.
        </p>
        <p className="text-sm mt-1 font-medium">
          {
            appointmentsCount > 0
              ? `⚠️ You currently have ${appointmentsCount} active appointment(s).`
              : '✅ No appointments found. You can delete your account.'
          }
        </p>
      </div>

      <button
        onClick={handleDeleteAccount}
        disabled={appointmentsCount > 0}
        className={`flex items-center gap-2 px-4 py-2 text-white rounded transition ${
          appointmentsCount > 0
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-red-600 hover:bg-red-700'
        }`}
      >
        <Trash2 className="w-4 h-4" />
        Delete Account
      </button>
    </div>
  );

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-6 text-gray-900">
      <div className="flex justify-between items-center border-b pb-4">
        <h2 className="text-3xl font-bold text-black">Service Center Settings</h2>
        <button
          onClick={saveSettings}
          disabled={saveStatus === 'saving'}
          className="flex items-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
        >
          <Save className="h-4 w-4 mr-2" /> Save
        </button>
      </div>

      <div className="flex space-x-6 overflow-x-auto border-b pb-3">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-3 py-1 border-b-2 transition text-sm ${
              activeTab === tab.id
                ? 'border-blue-600 text-blue-700 font-semibold'
                : 'border-transparent text-gray-600 hover:text-blue-600'
            }`}
          >
            <tab.icon className="h-4 w-4" />
            {tab.name}
          </button>
        ))}
      </div>

      <div className="bg-gray-50 p-6 rounded-lg shadow-md space-y-6">
        {activeTab === 'notifications' && renderNotificationSettings()}
        {activeTab === 'contact' && renderContactSettings()}
        {activeTab === 'security' && renderSecuritySettings()}
        {activeTab === 'dangerous' && renderDangerousSettings()}

        {saveStatus === 'success' && (
          <div className="flex items-center text-green-600 mt-4">
            <CheckCircle className="h-4 w-4 mr-2" />
            Settings saved successfully!
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
