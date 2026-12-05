"use client";

import { Eye, Ban, CheckCircle, Users } from "lucide-react";
import { useState } from "react";

type UserStatus = "Active" | "Blocked";

const AdminUsers = () => {
  const [selectedUser, setSelectedUser] = useState<any>(null);

  const users = [
    {
      userId: "USR001",
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      phone: "+91 9876543210",
      joinedAt: "2026-10-12",
      totalOrders: 12,
      totalSpent: 145000,
      status: "Active",
      address: "Kolkata, West Bengal",
    },
    {
      userId: "USR002",
      name: "Priya Singh",
      email: "priya@gmail.com",
      phone: "+91 9876543211",
      joinedAt: "2026-11-05",
      totalOrders: 8,
      totalSpent: 92000,
      status: "Active",
      address: "Siliguri, West Bengal",
    },
    {
      userId: "USR003",
      name: "Amit Kumar",
      email: "amit@gmail.com",
      phone: "+91 9876543212",
      joinedAt: "2026-11-18",
      totalOrders: 5,
      totalSpent: 118000,
      status: "Blocked",
      address: "Patna, Bihar",
    },
    {
      userId: "USR004",
      name: "Sneha Das",
      email: "sneha@gmail.com",
      phone: "+91 9876543213",
      joinedAt: "2026-12-01",
      totalOrders: 3,
      totalSpent: 45000,
      status: "Active",
      address: "Howrah, West Bengal",
    },
    {
      userId: "USR005",
      name: "Arjun Mehta",
      email: "arjun@gmail.com",
      phone: "+91 9876543214",
      joinedAt: "2026-12-03",
      totalOrders: 0,
      totalSpent: 0,
      status: "Active",
      address: "Mumbai, Maharashtra",
    },
    {
      userId: "USR006",
      name: "Neha Verma",
      email: "neha@gmail.com",
      phone: "+91 9876543215",
      joinedAt: "2026-12-04",
      totalOrders: 2,
      totalSpent: 28000,
      status: "Blocked",
      address: "Delhi, India",
    },
  ];

  const [userList, setUserList] = useState(users);

  const totalUsers = userList.length;

  const activeUsers = userList.filter(
    (user) => user.status === "Active",
  ).length;

  const blockedUsers = userList.filter(
    (user) => user.status === "Blocked",
  ).length;

  const totalRevenue = userList.reduce(
    (total, user) => total + user.totalSpent,
    0,
  );

  const stats = [
    {
      title: "Total Users",
      value: totalUsers,
      color: "text-indigo-600",
      icon: <Users size={20} />,
    },
    {
      title: "Active Users",
      value: activeUsers,
      color: "text-green-600",
      icon: <CheckCircle size={20} />,
    },
    {
      title: "Blocked Users",
      value: blockedUsers,
      color: "text-red-600",
      icon: <Ban size={20} />,
    },
    {
      title: "Total Spent",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      color: "text-blue-600",
      icon: <Users size={20} />,
    },
  ];

  const toggleUserStatus = (userId: string) => {
    setUserList((prev) =>
      prev.map((user) =>
        user.userId === userId
          ? {
              ...user,
              status: user.status === "Active" ? "Blocked" : "Active",
            }
          : user,
      ),
    );

    setSelectedUser((prev: any) =>
      prev && prev.userId === userId
        ? {
            ...prev,
            status: prev.status === "Active" ? "Blocked" : "Active",
          }
        : prev,
    );
  };

  const getStatusStyle = (status: UserStatus) =>
    status === "Active"
      ? "bg-green-100 text-green-600"
      : "bg-red-100 text-red-600";

  return (
    <div className="mt-6 px-3 sm:px-4 lg:px-8 text-black">
      {/* Header */}
      <div className="border-b border-indigo-300">
        <h2 className="text-3xl font-bold p-4 text-gray-700">Users</h2>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
          >
            <div className="flex justify-between items-center">
              <p className="text-xs sm:text-sm text-gray-500">{stat.title}</p>
              <span className={stat.color}>{stat.icon}</span>
            </div>

            <h3 className={`text-xl sm:text-2xl font-bold mt-2 ${stat.color}`}>
              {stat.value}
            </h3>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="mt-6 hidden sm:block w-full overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full min-w-200">
          <thead className="bg-linear-to-r from-blue-300 to-indigo-500 text-white">
            <tr className="text-center font-semibold uppercase tracking-wider text-sm">
              <th className="px-4 py-3">User ID</th>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Joined Date</th>
              <th className="px-4 py-3">Orders</th>
              <th className="px-4 py-3">Total Spent</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {userList.map((user) => (
              <tr
                key={user.userId}
                className="text-center border-b border-gray-200 hover:bg-gray-50"
              >
                <td className="px-4 py-3 font-medium">{user.userId}</td>

                <td className="px-4 py-3">
                  <p className="font-medium">{user.name}</p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </td>

                <td className="px-4 py-3">
                  {new Date(user.joinedAt).toLocaleDateString("en-IN")}
                </td>

                <td className="px-4 py-3">{user.totalOrders}</td>

                <td className="px-4 py-3 font-semibold">
                  ₹{user.totalSpent.toLocaleString("en-IN")}
                </td>

                <td className="px-4 py-3">
                  <span
                    className={`text-xs font-medium px-3 py-1 rounded-full ${getStatusStyle(user.status as UserStatus)}`}
                  >
                    {user.status}
                  </span>
                </td>

                <td className="px-4 py-3">
                  <button
                    onClick={() => setSelectedUser(user)}
                    className="text-sm p-2 flex items-center gap-1 rounded-md bg-blue-100 text-blue-600 mx-auto"
                  >
                    <Eye size={17} />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="mt-4 sm:hidden flex flex-col gap-3">
        {userList.map((user) => (
          <div
            key={user.userId}
            className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold">{user.name}</h3>
                <p className="text-xs text-gray-500">{user.email}</p>
                <p className="text-xs text-gray-400 mt-1">{user.userId}</p>
              </div>

              <span
                className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusStyle(user.status as UserStatus)}`}
              >
                {user.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-gray-50 rounded-md p-3">
                <p className="text-xs text-gray-500">Orders</p>
                <p className="text-lg font-semibold">{user.totalOrders}</p>
              </div>

              <div className="bg-gray-50 rounded-md p-3">
                <p className="text-xs text-gray-500">Total Spent</p>
                <p className="text-lg font-semibold">
                  ₹{user.totalSpent.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <p className="text-xs text-gray-500">
                Joined: {new Date(user.joinedAt).toLocaleDateString("en-IN")}
              </p>

              <button
                onClick={() => setSelectedUser(user)}
                className="text-sm p-2 flex items-center gap-1 rounded-md bg-blue-100 text-blue-600"
              >
                <Eye size={17} />
                View
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center p-5 border-b">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  User Details
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {selectedUser.userId}
                </p>
              </div>

              <button
                onClick={() => setSelectedUser(null)}
                className="text-gray-500 hover:text-black text-xl"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div>
                <p className="text-xs text-gray-500">Full Name</p>
                <p className="font-semibold">{selectedUser.name}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="font-medium">{selectedUser.email}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Phone</p>
                <p className="font-medium">{selectedUser.phone}</p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Address</p>
                <p className="font-medium">{selectedUser.address}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Total Orders</p>
                  <p className="text-xl font-bold">
                    {selectedUser.totalOrders}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Total Spent</p>
                  <p className="text-xl font-bold text-indigo-600">
                    ₹{selectedUser.totalSpent.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-500 mb-2">Account Status</p>
                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full ${getStatusStyle(selectedUser.status as UserStatus)}`}
                >
                  {selectedUser.status}
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center gap-3 p-5 border-t">
              <button
                onClick={() => toggleUserStatus(selectedUser.userId)}
                className={`px-4 py-2 rounded-lg text-white text-sm ${
                  selectedUser.status === "Active"
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                {selectedUser.status === "Active"
                  ? "Block User"
                  : "Unblock User"}
              </button>

              <button
                onClick={() => setSelectedUser(null)}
                className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
