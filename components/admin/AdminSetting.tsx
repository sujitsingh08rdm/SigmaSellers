"use client";

import { useState } from "react";
import {
  Store,
  User,
  Bell,
  Shield,
  Settings as SettingsIcon,
  Save,
  Lock,
} from "lucide-react";

const AdminSettings = () => {
  const [store, setStore] = useState({
    name: "ShopSphere",
    email: "support@shopsphere.com",
    phone: "+91 9876543210",
    address: "Kolkata, West Bengal, India",
    currency: "INR",
    timezone: "Asia/Kolkata",
  });

  const [admin, setAdmin] = useState({
    name: "Admin",
    email: "admin@shopsphere.com",
  });

  const [notifications, setNotifications] = useState({
    newOrders: true,
    payments: true,
    lowStock: true,
    newUsers: false,
  });

  const handleSave = () => {
    console.log({ store, admin, notifications });
    // Connect your settings API here
  };

  return (
    <div className="mt-6 px-3 sm:px-4 lg:px-8 text-black pb-10">
      {/* Header */}
      <div className="border-b border-indigo-300">
        <h2 className="text-3xl font-bold p-4 text-gray-700">Settings</h2>
      </div>

      <div className="mt-6 space-y-6">
        {/* Store Profile */}
        <section className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
              <Store size={21} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Store Profile</h3>
              <p className="text-sm text-gray-500">
                Manage your store information
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { label: "Store Name", key: "name" },
              { label: "Support Email", key: "email" },
              { label: "Phone Number", key: "phone" },
              { label: "Store Address", key: "address" },
            ].map((field) => (
              <div key={field.key}>
                <label className="text-sm font-medium text-gray-700">
                  {field.label}
                </label>
                <input
                  value={store[field.key as keyof typeof store]}
                  onChange={(e) =>
                    setStore({ ...store, [field.key]: e.target.value })
                  }
                  className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Admin Profile */}
        <section className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 rounded-lg bg-blue-100 text-blue-600">
              <User size={21} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Admin Profile</h3>
              <p className="text-sm text-gray-500">
                Manage administrator information
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">
                Admin Name
              </label>
              <input
                value={admin.name}
                onChange={(e) => setAdmin({ ...admin, name: e.target.value })}
                className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Admin Email
              </label>
              <input
                type="email"
                value={admin.email}
                onChange={(e) => setAdmin({ ...admin, email: e.target.value })}
                className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
              />
            </div>
          </div>
        </section>

        {/* Notifications */}
        <section className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 rounded-lg bg-amber-100 text-amber-600">
              <Bell size={21} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Notifications</h3>
              <p className="text-sm text-gray-500">
                Choose which notifications you want to receive
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              {
                key: "newOrders",
                label: "New Orders",
                desc: "Get notified when a new order is placed",
              },
              {
                key: "payments",
                label: "Payments",
                desc: "Get notified about successful payments",
              },
              {
                key: "lowStock",
                label: "Low Stock Alerts",
                desc: "Get notified when products reach their stock threshold",
              },
              {
                key: "newUsers",
                label: "New Users",
                desc: "Get notified when a new user registers",
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex justify-between items-center gap-4"
              >
                <div>
                  <p className="font-medium text-sm">{item.label}</p>
                  <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                </div>

                <input
                  type="checkbox"
                  checked={
                    notifications[item.key as keyof typeof notifications]
                  }
                  onChange={(e) =>
                    setNotifications({
                      ...notifications,
                      [item.key]: e.target.checked,
                    })
                  }
                  className="w-5 h-5 accent-indigo-600 cursor-pointer"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Store Preferences */}
        <section className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 rounded-lg bg-purple-100 text-purple-600">
              <SettingsIcon size={21} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Store Preferences</h3>
              <p className="text-sm text-gray-500">
                Configure your store preferences
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">
                Currency
              </label>
              <select
                value={store.currency}
                onChange={(e) =>
                  setStore({ ...store, currency: e.target.value })
                }
                className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
              >
                <option value="INR">INR (₹)</option>
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="GBP">GBP (£)</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700">
                Timezone
              </label>
              <select
                value={store.timezone}
                onChange={(e) =>
                  setStore({ ...store, timezone: e.target.value })
                }
                className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
              >
                <option value="Asia/Kolkata">India (IST)</option>
                <option value="UTC">UTC</option>
                <option value="America/New_York">New York</option>
                <option value="Europe/London">London</option>
              </select>
            </div>
          </div>
        </section>

        {/* Security */}
        <section className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-5">
            <div className="p-2 rounded-lg bg-red-100 text-red-600">
              <Shield size={21} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Security</h3>
              <p className="text-sm text-gray-500">
                Manage your account security
              </p>
            </div>
          </div>

          <button
            onClick={() => alert("Connect your change password flow")}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium hover:bg-gray-50"
          >
            <Lock size={16} />
            Change Password
          </button>
        </section>

        {/* Save */}
        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium hover:bg-indigo-700"
          >
            <Save size={18} />
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
