import React, { useState } from "react";
import { User, Lock, Bell, Globe, Trash2, Save } from "lucide-react";

const AgentSettings: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "John Doe",
    email: "john@agent.com",
    phone: "+91 9876543210",
    language: "English",
    theme: "Light",
    emailNotif: true,
    smsNotif: false,
    pushNotif: true,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSave = () => {
    alert("Settings saved successfully ✅");
  };

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-emerald-600 p-8 rounded-3xl text-white shadow-lg">
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-indigo-100 mt-1">Manage your profile, security, and preferences</p>
      </div>

      {/* Profile Settings */}
      <div className="bg-white rounded-2xl shadow p-6 space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
          <User className="h-5 w-5 text-indigo-600" /> Profile Settings
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600">Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="mt-1 w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-1 w-full border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="text-sm text-gray-600">Phone</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="mt-1 w-full border rounded-lg px-3 py-2"
            />
          </div>
        </div>
      </div>

      {/* Password & Security */}
      <div className="bg-white rounded-2xl shadow p-6 space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
          <Lock className="h-5 w-5 text-indigo-600" /> Password & Security
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <input type="password" placeholder="Current Password" className="border rounded-lg px-3 py-2" />
          <input type="password" placeholder="New Password" className="border rounded-lg px-3 py-2" />
          <input type="password" placeholder="Confirm Password" className="border rounded-lg px-3 py-2" />
        </div>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
          Update Password
        </button>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl shadow p-6 space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
          <Bell className="h-5 w-5 text-indigo-600" /> Notifications
        </h2>
        <div className="space-y-2">
          <label className="flex items-center gap-2">
            <input type="checkbox" name="emailNotif" checked={formData.emailNotif} onChange={handleChange} />
            Email Notifications
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="smsNotif" checked={formData.smsNotif} onChange={handleChange} />
            SMS Notifications
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="pushNotif" checked={formData.pushNotif} onChange={handleChange} />
            Push Notifications
          </label>
        </div>
      </div>

      {/* Preferences */}
      <div className="bg-white rounded-2xl shadow p-6 space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-gray-800">
          <Globe className="h-5 w-5 text-indigo-600" /> Preferences
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm text-gray-600">Language</label>
            <select
              name="language"
              value={formData.language}
              onChange={handleChange}
              className="mt-1 w-full border rounded-lg px-3 py-2"
            >
              <option>English</option>
              <option>Hindi</option>
              <option>French</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-600">Theme</label>
            <select
              name="theme"
              value={formData.theme}
              onChange={handleChange}
              className="mt-1 w-full border rounded-lg px-3 py-2"
            >
              <option>Light</option>
              <option>Dark</option>
              <option>System</option>
            </select>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-white rounded-2xl shadow p-6 space-y-4 border border-red-200">
        <h2 className="flex items-center gap-2 text-lg font-semibold text-red-600">
          <Trash2 className="h-5 w-5" /> Danger Zone
        </h2>
        <p className="text-sm text-gray-600">
          Deleting your account is irreversible. All your data will be permanently removed.
        </p>
        <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
          Delete Account
        </button>
      </div>

      {/* Save Changes */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700"
        >
          <Save className="h-4 w-4" /> Save Changes
        </button>
      </div>
    </div>
  );
};

export default AgentSettings;
