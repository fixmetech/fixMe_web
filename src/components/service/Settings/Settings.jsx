import React, { useState, useEffect } from 'react';
import {
  AlertTriangle,
  Trash2,
  Save,
  Bell,
  Eye,
  EyeOff,
  Key,
  CheckCircle
} from 'lucide-react';
import useAuth from '../../../hooks/useAuth';
import { usePopup } from '../../CommonPopupProvider';

const defaultSettings = 
{
  notifications: 
  {
    emailNotifications: false,
    smsNotifications: false,
  }
};

const Settings = () => {
  const [activeTab, setActiveTab] = useState('notifications');
  const [settings, setSettings] = useState(defaultSettings);
  const [showPassword, setShowPassword] = useState({ current: false, new: false, confirm: false });
  const [enterpassword, setEnterpassword] = useState({ current: '', new: '', confirm: '' });
  const [appointmentsCount, setAppointmentsCount] = useState(2);
  const [saveStatus, setSaveStatus] = useState(null);

  const { changePassword } = useAuth();
  const popup = usePopup();

  // Tabs
  const tabs = 
  [
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Change Password', icon: Key },
    { id: 'dangerous', name: 'Danger Zone', icon: AlertTriangle }
  ];

  // Handle password visibility toggle
  const togglePassword = (field) => 
  {
    setShowPassword(prev => ({ ...prev, [field]: !prev[field] }));
  };

  // Update settings dynamically
  const handleSettingChange = (category, key, value) => 
  {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  // Handle password input change
  const handlePasswordChange = (field, value) => 
  {
    setEnterpassword(prev => ({ ...prev, [field]: value }));
  };

  // Save all settings
  const saveSettings = async () => 
  {
    setSaveStatus('saving');
    await new Promise(resolve => setTimeout(resolve, 1000)); // simulate API call
    localStorage.setItem('serviceCenterSettings', JSON.stringify(settings));
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  // Handle password submission
  const submitPasswordChange = async () => {
    if (enterpassword.new !== enterpassword.confirm) {
      alert('New passwords do not match.');
      return;
    }
  
    const currentPassword = enterpassword.current;
    const newPassword = enterpassword.new;
  
    try {
      const result = await changePassword({ currentPassword, newPassword });
  
      if (result.success) 
      {
        popup.showSuccess('Password updated successfully!');
        setEnterpassword({ current: '', new: '', confirm: '' });
      } 
      else 
      {
        popup.showError(`Password updated successfully!, ${result.error}`);
      }
    } 
    catch (error) 
    {
      console.error('Password change failed:', error);
      popup.showError('An unexpected error occurred. Please try again.');
      // alert('An unexpected error occurred. Please try again.');
    }
  };
  
  

  // Handle account deletion
  const handleDeleteAccount = () => {
    if (appointmentsCount > 0) {
      alert('Cannot delete account. Please cancel all appointments first.');
      return;
    }
    if (window.confirm('Are you sure you want to delete your account? This action is irreversible.')) 
    {
      alert('Account deleted permanently.');
      // Real deletion logic goes here
    }
  };

  // Render tabs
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

  const renderSecuritySettings = () => (
    <div className="space-y-10">
      {/* Change Password */}
      <div className="border p-6 rounded-lg bg-white shadow-sm space-y-4">
        <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
          <Key className="w-5 h-5 text-blue-600" /> Change Password
        </h3>
        {['current', 'new', 'confirm'].map(field => (
          <div key={field} className="relative">
            <label className="block font-medium text-gray-700 capitalize mb-1">
              {field === 'confirm' ? 'Confirm New Password' : `${field.charAt(0).toUpperCase()}${field.slice(1)} Password`}
            </label>
            <input
              type={showPassword[field] ? 'text' : 'password'}
              value={enterpassword[field]}
              onChange={e => handlePasswordChange(field, e.target.value)}
              className="w-full border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded px-3 py-2 text-sm bg-white text-gray-800 pr-10"
            />
            <button
              type="button"
              onClick={() => togglePassword(field)}
              className="absolute right-3 top-1/2 -translate-y-1.2 text-gray-500 flex items-center justify-center"
            >
              {showPassword[field] ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5 " />}
            </button>
          </div>
        ))}
        <button
          onClick={submitPasswordChange}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition w-fit"
        >
          Change Password
        </button>
      </div>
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
          {appointmentsCount > 0
            ? `⚠️ You currently have ${appointmentsCount} active appointment(s).`
            : '✅ No appointments found. You can delete your account.'}
        </p>
      </div>

      <button
        onClick={handleDeleteAccount}
        disabled={appointmentsCount > 0}
        className={`flex items-center gap-2 px-4 py-2 text-white rounded transition ${
          appointmentsCount > 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-600 hover:bg-red-700'
        }`}
      >
        <Trash2 className="w-4 h-4" /> Delete Account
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
