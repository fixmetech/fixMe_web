import React, { useState } from 'react';
import {
  Save,
  Bell,
  Shield,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  Award,
  Mail,
  Globe
} from 'lucide-react';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('moderation');
  const [settings, setSettings] = useState({
    moderation: {
      autoApprovalEnabled: false,
      requireManualReview: true,
      maxProbationJobs: 3,
      probationPeriodDays: 30,
      minRatingForPromotion: 4.5,
      autoSuspendThreshold: 3.0
    },
    notifications: {
      newRegistrations: true,
      urgentComplaints: true,
      probationUpdates: true,
      systemAlerts: true,
      emailDigest: true,
      smsAlerts: false
    },
    quality: {
      minRatingThreshold: 4.0,
      maxComplaintRate: 10,
      requiredDocuments: ['nic', 'photo', 'certificate'],
      backgroundCheckRequired: true,
      skillVerificationRequired: true
    },
    security: {
      sessionTimeout: 60,
      requireTwoFactor: false,
      ipWhitelist: '',
      auditLogging: true,
      dataRetentionDays: 365
    }
  });

  const [saveStatus, setSaveStatus] = useState(null);

  const tabs = [
    { id: 'moderation', name: 'Moderation Rules', icon: Users },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'quality', name: 'Quality Standards', icon: Award },
    { id: 'security', name: 'Security', icon: Shield }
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
    localStorage.setItem('moderatorSettings', JSON.stringify(settings));
    setSaveStatus('success');
    setTimeout(() => setSaveStatus(null), 3000);
  };

  const renderModerationSettings = () => (
    <div className="space-y-6">
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-blue-900 mb-4">Registration Review Settings</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-blue-900">Auto-Approval</h4>
              <p className="text-sm text-blue-700">Automatically approve applications that meet all criteria</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.moderation.autoApprovalEnabled}
                onChange={(e) => handleSettingChange('moderation', 'autoApprovalEnabled', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-blue-900">Require Manual Review</h4>
              <p className="text-sm text-blue-700">All applications require moderator review</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.moderation.requireManualReview}
                onChange={(e) => handleSettingChange('moderation', 'requireManualReview', e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Maximum Probation Jobs
          </label>
          <input
            type="number"
            value={settings.moderation.maxProbationJobs}
            onChange={(e) => handleSettingChange('moderation', 'maxProbationJobs', parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            min="1"
            max="10"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Probation Period (Days)
          </label>
          <input
            type="number"
            value={settings.moderation.probationPeriodDays}
            onChange={(e) => handleSettingChange('moderation', 'probationPeriodDays', parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            min="7"
            max="90"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Min Rating for Promotion
          </label>
          <input
            type="number"
            step="0.1"
            value={settings.moderation.minRatingForPromotion}
            onChange={(e) => handleSettingChange('moderation', 'minRatingForPromotion', parseFloat(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            min="1"
            max="5"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Auto-Suspend Threshold
          </label>
          <input
            type="number"
            step="0.1"
            value={settings.moderation.autoSuspendThreshold}
            onChange={(e) => handleSettingChange('moderation', 'autoSuspendThreshold', parseFloat(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            min="1"
            max="5"
          />
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Notification Preferences</h3>
      
      <div className="space-y-4">
        {Object.entries({
          newRegistrations: 'New Registration Applications',
          urgentComplaints: 'Urgent Customer Complaints',
          probationUpdates: 'Probation Status Updates',
          systemAlerts: 'System Alerts',
          emailDigest: 'Daily Email Digest',
          smsAlerts: 'SMS Alerts for Critical Issues'
        }).map(([key, label]) => (
          <div key={key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <h4 className="font-medium text-gray-900">{label}</h4>
              <p className="text-sm text-gray-600">
                {key === 'newRegistrations' && 'Get notified when new technicians apply'}
                {key === 'urgentComplaints' && 'Immediate alerts for high-priority complaints'}
                {key === 'probationUpdates' && 'Updates on technician probation status'}
                {key === 'systemAlerts' && 'System maintenance and security alerts'}
                {key === 'emailDigest' && 'Daily summary of moderation activities'}
                {key === 'smsAlerts' && 'SMS notifications for critical issues'}
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.notifications[key]}
                onChange={(e) => handleSettingChange('notifications', key, e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );

  const renderQualitySettings = () => (
    <div className="space-y-6">
      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-green-900 mb-4">Quality Standards</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Minimum Rating Threshold
            </label>
            <input
              type="number"
              step="0.1"
              value={settings.quality.minRatingThreshold}
              onChange={(e) => handleSettingChange('quality', 'minRatingThreshold', parseFloat(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              min="1"
              max="5"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Max Complaint Rate (%)
            </label>
            <input
              type="number"
              value={settings.quality.maxComplaintRate}
              onChange={(e) => handleSettingChange('quality', 'maxComplaintRate', parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              min="1"
              max="50"
            />
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">Background Check Required</h4>
            <p className="text-sm text-gray-600">Require background verification for all technicians</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.quality.backgroundCheckRequired}
              onChange={(e) => handleSettingChange('quality', 'backgroundCheckRequired', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
          </label>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">Skill Verification Required</h4>
            <p className="text-sm text-gray-600">Require proof of skills for all applications</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.quality.skillVerificationRequired}
              onChange={(e) => handleSettingChange('quality', 'skillVerificationRequired', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
          </label>
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Session Timeout (minutes)
          </label>
          <input
            type="number"
            value={settings.security.sessionTimeout}
            onChange={(e) => handleSettingChange('security', 'sessionTimeout', parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            min="15"
            max="480"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Data Retention (days)
          </label>
          <input
            type="number"
            value={settings.security.dataRetentionDays}
            onChange={(e) => handleSettingChange('security', 'dataRetentionDays', parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            min="30"
            max="2555"
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">Two-Factor Authentication</h4>
            <p className="text-sm text-gray-600">Require 2FA for moderator accounts</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.security.requireTwoFactor}
              onChange={(e) => handleSettingChange('security', 'requireTwoFactor', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
          </label>
        </div>

        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div>
            <h4 className="font-medium text-gray-900">Audit Logging</h4>
            <p className="text-sm text-gray-600">Log all moderator actions for audit trail</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.security.auditLogging}
              onChange={(e) => handleSettingChange('security', 'auditLogging', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
          </label>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          IP Whitelist (one per line)
        </label>
        <textarea
          value={settings.security.ipWhitelist}
          onChange={(e) => handleSettingChange('security', 'ipWhitelist', e.target.value)}
          rows={4}
          placeholder="192.168.1.0/24&#10;10.0.0.0/8"
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
        <p className="text-sm text-gray-500 mt-1">Leave empty to allow all IPs</p>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Moderator Settings</h1>
          <p className="text-gray-600 mt-1">Configure moderation rules and preferences</p>
        </div>
        <div className="mt-4 md:mt-0 flex items-center space-x-4">
          {saveStatus && (
            <div className={`flex items-center px-3 py-1 rounded-lg text-sm ${
              saveStatus === 'saving' ? 'bg-blue-100 text-blue-800' :
              saveStatus === 'success' ? 'bg-green-100 text-green-800' :
              'bg-red-100 text-red-800'
            }`}>
              {saveStatus === 'saving' && <div className="animate-spin h-4 w-4 mr-2 border-2 border-blue-600 border-t-transparent rounded-full"></div>}
              {saveStatus === 'success' && <CheckCircle className="h-4 w-4 mr-2" />}
              {saveStatus === 'saving' ? 'Saving...' : saveStatus === 'success' ? 'Saved!' : 'Error'}
            </div>
          )}
          <button
            onClick={saveSettings}
            disabled={saveStatus === 'saving'}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg flex items-center disabled:opacity-50"
          >
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center ${
                  activeTab === tab.id
                    ? 'border-purple-500 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-4 w-4 mr-2" />
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'moderation' && renderModerationSettings()}
          {activeTab === 'notifications' && renderNotificationSettings()}
          {activeTab === 'quality' && renderQualitySettings()}
          {activeTab === 'security' && renderSecuritySettings()}
        </div>
      </div>
    </div>
  );
};

export default Settings;