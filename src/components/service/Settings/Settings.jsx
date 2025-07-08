import React, { useState } from 'react';
import {
  Save,
  Bell,
  Globe,
  Wrench,
  Mail,
  Eye,
  EyeOff,
  CheckCircle,
  Key
} from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [showApiKey, setShowApiKey] = useState(false);
  const [settings, setSettings] = useState({
    profile: {
      centerName: 'QuickFix Service Center',
      description: 'Home and Vehicle Repair Services',
      location: 'Colombo, Sri Lanka',
      serviceType: 'Vehicle Repair',
      workingHours: '8:00 AM - 6:00 PM'
    },
    services: {
      availableServices: ['Oil Change', 'AC Repair', 'Electrical', 'Plumbing'],
      customNotes: ''
    },
    notifications: {
      appointmentReminders: true,
      customerFeedback: true,
      serviceAlerts: true
    },
    contact: {
      email: 'info@quickfix.lk',
      phone: '+94 77 123 4567'
    },
    security: {
      apiKey: 'svc_live_abcdef1234567890...'
    }
  });

  const [saveStatus, setSaveStatus] = useState(null);

  const tabs = [
    { id: 'profile', name: 'Profile', icon: Globe },
    { id: 'services', name: 'Services', icon: Wrench },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'contact', name: 'Contact', icon: Mail },
    { id: 'security', name: 'API Key', icon: Key }
  ];

  const handleSettingChange = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  const saveSettings = async () => {
    setSaveStatus('saving');
    await new Promise(resolve => setTimeout(resolve, 1000));
    localStorage.setItem('serviceCenterSettings', JSON.stringify(settings));
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const renderProfileSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block font-medium">Center Name</label>
        <input type="text" value={settings.profile.centerName} onChange={e => handleSettingChange('profile', 'centerName', e.target.value)} className="input" />
      </div>
      <div>
        <label className="block font-medium">Description</label>
        <textarea value={settings.profile.description} onChange={e => handleSettingChange('profile', 'description', e.target.value)} className="input" />
      </div>
      <div>
        <label className="block font-medium">Service Type</label>
        <select value={settings.profile.serviceType} onChange={e => handleSettingChange('profile', 'serviceType', e.target.value)} className="input">
          <option value="Vehicle Repair">Vehicle Repair</option>
          <option value="Home Repair">Home Repair</option>
        </select>
      </div>
      <div>
        <label className="block font-medium">Location</label>
        <input type="text" value={settings.profile.location} onChange={e => handleSettingChange('profile', 'location', e.target.value)} className="input" />
      </div>
      <div>
        <label className="block font-medium">Working Hours</label>
        <input type="text" value={settings.profile.workingHours} onChange={e => handleSettingChange('profile', 'workingHours', e.target.value)} className="input" />
      </div>
    </div>
  );

  const renderServiceSettings = () => (
    <div className="space-y-4">
      <label className="block font-medium">Available Services</label>
      <textarea
        value={settings.services.availableServices.join('\n')}
        onChange={e => handleSettingChange('services', 'availableServices', e.target.value.split('\n'))}
        className="input"
        rows={5}
        placeholder="One service per line"
      />
      <div>
        <label className="block font-medium">Custom Notes</label>
        <textarea
          value={settings.services.customNotes}
          onChange={e => handleSettingChange('services', 'customNotes', e.target.value)}
          className="input"
        />
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-4">
      {Object.entries(settings.notifications).map(([key, value]) => (
        <div key={key} className="flex items-center justify-between">
          <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
          <input
            type="checkbox"
            checked={value}
            onChange={e => handleSettingChange('notifications', key, e.target.checked)}
          />
        </div>
      ))}
    </div>
  );

  const renderContactSettings = () => (
    <div className="space-y-4">
      <div>
        <label className="block font-medium">Contact Email</label>
        <input
          type="email"
          value={settings.contact.email}
          onChange={e => handleSettingChange('contact', 'email', e.target.value)}
          className="input"
        />
      </div>
      <div>
        <label className="block font-medium">Phone Number</label>
        <input
          type="text"
          value={settings.contact.phone}
          onChange={e => handleSettingChange('contact', 'phone', e.target.value)}
          className="input"
        />
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-4">
      <label className="block font-medium">API Key</label>
      <div className="relative">
        <input
          type={showApiKey ? 'text' : 'password'}
          value={settings.security.apiKey}
          readOnly
          className="input pr-10"
        />
        <button onClick={() => setShowApiKey(prev => !prev)} className="absolute right-2 top-2">
          {showApiKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Service Center Settings</h2>
        <button onClick={saveSettings} disabled={saveStatus === 'saving'} className="btn-primary">
          <Save className="h-4 w-4 mr-2" /> Save
        </button>
      </div>

      <div className="flex space-x-4 border-b">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`pb-2 px-3 border-b-2 ${activeTab === tab.id ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-600'}`}
          >
            <tab.icon className="h-4 w-4 mr-1 inline" /> {tab.name}
          </button>
        ))}
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        {activeTab === 'profile' && renderProfileSettings()}
        {activeTab === 'services' && renderServiceSettings()}
        {activeTab === 'notifications' && renderNotificationSettings()}
        {activeTab === 'contact' && renderContactSettings()}
        {activeTab === 'security' && renderSecuritySettings()}
        {saveStatus === 'success' && (
          <div className="mt-4 text-green-600 flex items-center">
            <CheckCircle className="h-4 w-4 mr-2" /> Settings saved successfully!
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
