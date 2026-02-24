import React from 'react';
import { Settings, User, Bell, Shield, Palette, Globe } from 'lucide-react';

const SettingsPage: React.FC = () => {
  const settingsSections = [
    {
      icon: <User className="text-blue-500" size={24} />,
      title: 'Profile Settings',
      description: 'Manage your profile information and preferences',
      items: ['Edit Profile', 'Privacy Settings', 'Account Verification'],
    },
    {
      icon: <Bell className="text-green-500" size={24} />,
      title: 'Notifications',
      description: 'Control how and when you receive notifications',
      items: ['Push Notifications', 'Email Notifications', 'SMS Alerts'],
    },
    {
      icon: <Shield className="text-red-500" size={24} />,
      title: 'Security',
      description: 'Keep your account safe and secure',
      items: ['Two-Factor Authentication', 'Login History', 'Connected Apps'],
    },
    {
      icon: <Palette className="text-purple-500" size={24} />,
      title: 'Appearance',
      description: 'Customize how the app looks and feels',
      items: ['Theme Settings', 'Font Size', 'Color Scheme'],
    },
    {
      icon: <Globe className="text-indigo-500" size={24} />,
      title: 'Language & Region',
      description: 'Set your language and regional preferences',
      items: ['Language', 'Time Zone', 'Date Format'],
    },
  ];

  return (
    <div className="flex-1 bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Settings className="text-purple-600" size={24} />
            <h2 className="text-xl font-semibold text-gray-900">Settings</h2>
          </div>
          <p className="text-gray-600">Manage your account and application preferences</p>
        </div>

        <div className="space-y-6">
          {settingsSections.map((section, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {section.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{section.title}</h3>
                  <p className="text-gray-600 mb-4">{section.description}</p>
                  <div className="space-y-2">
                    {section.items.map((item, itemIndex) => (
                      <button
                        key={itemIndex}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex-shrink-0">
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Danger Zone</h3>
          <div className="space-y-4">
            <button className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-200">
              Export Account Data
            </button>
            <button className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-200">
              Deactivate Account
            </button>
            <button className="w-full text-left px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-200">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;