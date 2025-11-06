import React, { useState } from "react";
import { Link } from "react-router-dom";

const SettingsPage = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("English");

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-start p-8 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      } transition-all duration-500`}
    >
      <h1 className="text-3xl font-bold mb-8">⚙️ Settings</h1>

      <div className="w-full max-w-md bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-2xl shadow-lg p-6 space-y-6 border border-gray-700">

        {/* Theme Setting */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="font-semibold text-lg">Dark Mode</h2>
            <p className="text-sm text-gray-400">Switch between light and dark themes</p>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`relative inline-flex h-6 w-12 items-center rounded-full transition ${
              darkMode ? "bg-purple-600" : "bg-gray-400"
            }`}
          >
            <span
              className={`inline-block h-5 w-5 transform rounded-full bg-white transition ${
                darkMode ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Notification Setting */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="font-semibold text-lg">Notifications</h2>
            <p className="text-sm text-gray-400">Enable or disable alerts and updates</p>
          </div>
          <input
            type="checkbox"
            checked={notifications}
            onChange={() => setNotifications(!notifications)}
            className="w-6 h-6 accent-purple-600 cursor-pointer"
          />
        </div>

        {/* Language Setting */}
        <div>
          <h2 className="font-semibold text-lg mb-1">Language</h2>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full p-2 rounded-lg bg-gray-800 text-white border border-gray-600 focus:ring-2 focus:ring-purple-600"
          >
            <option>English</option>
            <option>Hindi</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>

        {/* Privacy Setting */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="font-semibold text-lg">Private Account</h2>
            <p className="text-sm text-gray-400">Hide your activity from others</p>
          </div>
          <button className="px-4 py-1 rounded-lg bg-purple-600 hover:bg-purple-700 text-white transition-all">
            Manage
          </button>
        </div>

        {/* Save Button */}
        <div className="flex justify-center mt-6">
          <button className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold shadow-lg hover:scale-105 transition-all">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
