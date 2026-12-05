"use client";

import { View } from "lucide-react";
import { useState } from "react";

const AdminOrders = () => {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const orders = [
    {
      orderId: "ORD001",
      user: {
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
      },
      date: "2026-12-01",
      items: [
        { name: "iPhone 15", quantity: 1, price: 65000 },
        { name: "AirPods Pro", quantity: 1, price: 22000 },
      ],
      total: 87000,
      status: "Delivered",
    },
    {
      orderId: "ORD002",
      user: {
        name: "Priya Singh",
        email: "priya@gmail.com",
      },
      date: "2026-12-02",
      items: [{ name: "Samsung Galaxy S24", quantity: 1, price: 72000 }],
      total: 72000,
      status: "Processing",
    },
    {
      orderId: "ORD003",
      user: {
        name: "Amit Kumar",
        email: "amit@gmail.com",
      },
      date: "2026-12-03",
      items: [
        { name: "MacBook Air M3", quantity: 1, price: 115000 },
        { name: "Wireless Mouse", quantity: 2, price: 1500 },
      ],
      total: 118000,
      status: "Pending",
    },
    {
      orderId: "ORD004",
      user: {
        name: "Sneha Das",
        email: "sneha@gmail.com",
      },
      date: "2026-12-04",
      items: [{ name: "iPhone 15", quantity: 2, price: 65000 }],
      total: 130000,
      status: "Cancelled",
    },
    {
      orderId: "ORD005",
      user: {
        name: "Arjun Mehta",
        email: "arjun@gmail.com",
      },
      date: "2026-12-05",
      items: [
        { name: "Samsung Galaxy S24", quantity: 1, price: 72000 },
        { name: "AirPods Pro", quantity: 1, price: 22000 },
      ],
      total: 94000,
      status: "Shipped",
    },
  ];

  return (
    <div className="mt-6 px-3 sm:px-4 lg:px-8 text-black">
      <div className="border-b border-indigo-300">
        <h2 className="text-3xl font-bold p-4 text-gray-700">Orders</h2>
      </div>

      {/* Desktop and Tablet Table */}
      <div className="mt-4 hidden sm:block w-full overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full min-w-150">
          <thead className="bg-linear-to-r from-blue-300 to-indigo-500 text-white">
            <tr className="text-center font-semibold uppercase tracking-wider">
              <th className="px-4 py-3">Order Id</th>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Items</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr
                key={order.orderId}
                className="text-center border-b border-gray-200 hover:bg-gray-50"
              >
                <td className="px-4 py-3 font-medium">{order.orderId}</td>

                <td className="px-4 py-3">
                  <p className="font-medium">{order.user.name}</p>
                  <p className="text-xs text-gray-500">{order.user.email}</p>
                </td>

                <td className="px-4 py-3">
                  {new Date(order.date).toLocaleDateString("en-IN")}
                </td>

                <td className="px-4 py-3">
                  <div className="flex flex-col gap-1">
                    {order.items.map((item, index) => (
                      <span key={index} className="text-sm">
                        {item.name} x {item.quantity}
                      </span>
                    ))}
                  </div>
                </td>

                <td className="px-4 py-3 font-semibold">
                  ₹{order.total.toLocaleString("en-IN")}
                </td>

                <td className="px-4 py-3">
                  <span
                    className={`text-xs font-medium px-3 py-1 rounded-full ${
                      order.status === "Delivered"
                        ? "bg-green-100 text-green-600"
                        : order.status === "Cancelled"
                          ? "bg-red-100 text-red-600"
                          : order.status === "Shipped"
                            ? "bg-blue-100 text-blue-600"
                            : order.status === "Processing"
                              ? "bg-purple-100 text-purple-600"
                              : "bg-amber-100 text-amber-600"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>

                <td className="px-4 py-3">
                  <div className="flex justify-center items-center gap-3">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="text-sm cursor-pointer p-2 flex items-center gap-1 rounded-md bg-blue-100 text-blue-600"
                    >
                      <View size={18} />
                      <span>View</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Mobile Product Cards */}
      <div className="mt-4 sm:hidden flex flex-col gap-3">
        {orders.map((order) => (
          <div
            key={order.orderId}
            className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white"
          >
            <div className="flex justify-between items-start gap-2">
              <div>
                <h3 className="font-semibold">{order.orderId}</h3>
                <p className="text-sm text-gray-600 mt-1">{order.user.name}</p>
                <p className="text-xs text-gray-400">{order.user.email}</p>
              </div>

              <span className="text-xs font-medium px-2 py-1 rounded-full bg-gray-100 text-gray-700">
                {order.status}
              </span>
            </div>

            <div className="mt-4 border-t border-gray-100 pt-3">
              <p className="text-xs text-gray-500 mb-2">Order Items</p>

              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between text-sm py-1">
                  <span>
                    {item.name} x {item.quantity}
                  </span>
                  <span>
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
              <div>
                <p className="text-xs text-gray-500">Order Date</p>
                <p className="text-sm">
                  {new Date(order.date).toLocaleDateString("en-IN")}
                </p>
              </div>

              <div className="text-right">
                <p className="text-xs text-gray-500">Total Amount</p>
                <p className="text-lg font-bold">
                  ₹{order.total.toLocaleString("en-IN")}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setSelectedOrder(order)}
                className="text-sm cursor-pointer p-2 flex items-center gap-1 rounded-md bg-blue-100 text-blue-600"
              >
                <View size={18} />
                <span>View</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex justify-between items-center p-5 border-b">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Order Details
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {selectedOrder.orderId}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-500 hover:text-black text-xl"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-5">
              {/* Customer */}
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">
                  Customer Information
                </h3>
                <p className="text-sm text-gray-600">
                  {selectedOrder.user.name}
                </p>
                <p className="text-sm text-gray-500">
                  {selectedOrder.user.email}
                </p>
              </div>

              {/* Order Date */}
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Order Date</h3>
                <p className="text-sm text-gray-600">
                  {new Date(selectedOrder.date).toLocaleDateString("en-IN")}
                </p>
              </div>

              {/* Items */}
              <div>
                <h3 className="font-semibold text-gray-700 mb-3">
                  Ordered Items
                </h3>

                <div className="space-y-3">
                  {selectedOrder.items.map((item: any, index: number) => (
                    <div
                      key={index}
                      className="flex justify-between items-center text-sm border-b pb-3"
                    >
                      <div>
                        <p className="font-medium text-gray-800">{item.name}</p>
                        <p className="text-gray-500">Qty: {item.quantity}</p>
                      </div>

                      <p className="font-medium">
                        ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center border-t pt-4">
                <span className="font-semibold text-gray-700">
                  Total Amount
                </span>
                <span className="text-xl font-bold text-indigo-600">
                  ₹{selectedOrder.total.toLocaleString("en-IN")}
                </span>
              </div>

              {/* Update Status */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Update Order Status
                </label>

                <select
                  value={selectedOrder.status}
                  onChange={(e) =>
                    setSelectedOrder({
                      ...selectedOrder,
                      status: e.target.value,
                    })
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-400 disabled:bg-gray-100"
                >
                  {[
                    "Pending",
                    "Processing",
                    "Shipped",
                    "Delivered",
                    "Cancelled",
                  ].map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 p-5 border-t">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-50"
              >
                Close
              </button>
              <button
                onClick={() => {
                  console.log("Updated Order:", selectedOrder);
                  // Call backend API here
                  setSelectedOrder(null);
                }}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
