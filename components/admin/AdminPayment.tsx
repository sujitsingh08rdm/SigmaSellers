"use client";

import { Eye } from "lucide-react";
import { useState } from "react";

type PaymentStatus = "Paid" | "Pending" | "Failed" | "Refunded";

const AdminPayments = () => {
  const [selectedPayment, setSelectedPayment] = useState<any>(null);

  const payments = [
    {
      paymentId: "PAY001",
      orderId: "ORD001",
      user: {
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
      },
      date: "2026-12-01",
      method: "UPI",
      provider: "PhonePe",
      transactionId: "TXN982736451",
      amount: 87000,
      status: "Paid",
    },
    {
      paymentId: "PAY002",
      orderId: "ORD002",
      user: {
        name: "Priya Singh",
        email: "priya@gmail.com",
      },
      date: "2026-12-02",
      method: "Card",
      provider: "Razorpay",
      transactionId: "TXN982736452",
      amount: 72000,
      status: "Paid",
    },
    {
      paymentId: "PAY003",
      orderId: "ORD003",
      user: {
        name: "Amit Kumar",
        email: "amit@gmail.com",
      },
      date: "2026-12-03",
      method: "Net Banking",
      provider: "Razorpay",
      transactionId: "TXN982736453",
      amount: 118000,
      status: "Pending",
    },
    {
      paymentId: "PAY004",
      orderId: "ORD004",
      user: {
        name: "Sneha Das",
        email: "sneha@gmail.com",
      },
      date: "2026-12-04",
      method: "UPI",
      provider: "Google Pay",
      transactionId: "TXN982736454",
      amount: 130000,
      status: "Refunded",
    },
    {
      paymentId: "PAY005",
      orderId: "ORD005",
      user: {
        name: "Arjun Mehta",
        email: "arjun@gmail.com",
      },
      date: "2026-12-05",
      method: "Card",
      provider: "Razorpay",
      transactionId: "TXN982736455",
      amount: 94000,
      status: "Failed",
    },
  ];

  const paidPayments = payments.filter((payment) => payment.status === "Paid");

  const totalRevenue = paidPayments.reduce(
    (total, payment) => total + payment.amount,
    0,
  );

  const totalPayments = payments.length;

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${totalRevenue.toLocaleString("en-IN")}`,
      color: "text-green-600",
      bg: "bg-green-100",
    },
    {
      title: "Successful",
      value: paidPayments.length,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      title: "Pending",
      value: payments.filter((p) => p.status === "Pending").length,
      color: "text-amber-600",
      bg: "bg-amber-100",
    },
    {
      title: "Failed",
      value: payments.filter((p) => p.status === "Failed").length,
      color: "text-red-600",
      bg: "bg-red-100",
    },
    {
      title: "Refunded",
      value: payments.filter((p) => p.status === "Refunded").length,
      color: "text-purple-600",
      bg: "bg-purple-100",
    },
  ];

  const getStatusStyle = (status: PaymentStatus) => {
    switch (status) {
      case "Paid":
        return "bg-green-100 text-green-600";
      case "Pending":
        return "bg-amber-100 text-amber-600";
      case "Failed":
        return "bg-red-100 text-red-600";
      case "Refunded":
        return "bg-purple-100 text-purple-600";
    }
  };

  return (
    <div className="mt-6 px-3 sm:px-4 lg:px-8 text-black">
      {/* Header */}
      <div className="border-b border-indigo-300">
        <h2 className="text-3xl font-bold p-4 text-gray-700">Payments</h2>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mt-5">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm"
          >
            <p className="text-xs sm:text-sm text-gray-500">{stat.title}</p>
            <h3 className={`text-xl sm:text-2xl font-bold mt-2 ${stat.color}`}>
              {stat.value}
            </h3>
          </div>
        ))}
      </div>

      {/* Desktop Table */}
      <div className="mt-6 hidden sm:block w-full overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full min-w-225">
          <thead className="bg-linear-to-r from-blue-300 to-indigo-500 text-white">
            <tr className="text-center font-semibold uppercase tracking-wider text-sm">
              <th className="px-4 py-3">Payment ID</th>
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Method</th>
              <th className="px-4 py-3">Amount</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((payment) => (
              <tr
                key={payment.paymentId}
                className="text-center border-b border-gray-200 hover:bg-gray-50"
              >
                <td className="px-4 py-3 font-medium">{payment.paymentId}</td>

                <td className="px-4 py-3 text-gray-600">{payment.orderId}</td>

                <td className="px-4 py-3">
                  <p className="font-medium">{payment.user.name}</p>
                  <p className="text-xs text-gray-500">{payment.user.email}</p>
                </td>

                <td className="px-4 py-3">
                  {new Date(payment.date).toLocaleDateString("en-IN")}
                </td>

                <td className="px-4 py-3">{payment.method}</td>

                <td className="px-4 py-3 font-semibold">
                  ₹{payment.amount.toLocaleString("en-IN")}
                </td>

                <td className="px-4 py-3">
                  <span
                    className={`text-xs font-medium px-3 py-1 rounded-full ${getStatusStyle(payment.status as PaymentStatus)}`}
                  >
                    {payment.status}
                  </span>
                </td>

                <td className="px-4 py-3">
                  <button
                    onClick={() => setSelectedPayment(payment)}
                    className="text-sm cursor-pointer p-2 flex items-center gap-1 rounded-md bg-blue-100 text-blue-600 mx-auto"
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
        {payments.map((payment) => (
          <div
            key={payment.paymentId}
            className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white"
          >
            <div className="flex justify-between items-start gap-2">
              <div>
                <h3 className="font-semibold">{payment.paymentId}</h3>
                <p className="text-xs text-gray-500 mt-1">
                  Order: {payment.orderId}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {payment.user.name}
                </p>
              </div>

              <span
                className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusStyle(payment.status as PaymentStatus)}`}
              >
                {payment.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-gray-50 rounded-md p-3">
                <p className="text-xs text-gray-500">Amount</p>
                <p className="text-lg font-semibold">
                  ₹{payment.amount.toLocaleString("en-IN")}
                </p>
              </div>

              <div className="bg-gray-50 rounded-md p-3">
                <p className="text-xs text-gray-500">Method</p>
                <p className="text-sm font-semibold mt-1">{payment.method}</p>
              </div>
            </div>

            <div className="flex justify-between items-center mt-4">
              <p className="text-xs text-gray-500">
                {new Date(payment.date).toLocaleDateString("en-IN")}
              </p>

              <button
                onClick={() => setSelectedPayment(payment)}
                className="text-sm p-2 flex items-center gap-1 rounded-md bg-blue-100 text-blue-600"
              >
                <Eye size={17} />
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Payment Details Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex justify-between items-center p-5 border-b">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Payment Details
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {selectedPayment.paymentId}
                </p>
              </div>

              <button
                onClick={() => setSelectedPayment(null)}
                className="text-gray-500 hover:text-black text-xl"
              >
                ✕
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <p className="text-xs text-gray-500">Customer</p>
                <p className="font-medium">{selectedPayment.user.name}</p>
                <p className="text-sm text-gray-500">
                  {selectedPayment.user.email}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Order ID</p>
                  <p className="font-medium">{selectedPayment.orderId}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Payment Date</p>
                  <p className="font-medium">
                    {new Date(selectedPayment.date).toLocaleDateString("en-IN")}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Payment Method</p>
                  <p className="font-medium">{selectedPayment.method}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Payment Provider</p>
                  <p className="font-medium">{selectedPayment.provider}</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-gray-500">Transaction ID</p>
                <p className="font-medium text-sm break-all">
                  {selectedPayment.transactionId}
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 flex justify-between items-center">
                <span className="font-medium text-gray-600">
                  Payment Amount
                </span>
                <span className="text-xl font-bold text-indigo-600">
                  ₹{selectedPayment.amount.toLocaleString("en-IN")}
                </span>
              </div>

              <div>
                <p className="text-xs text-gray-500 mb-2">Payment Status</p>
                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full ${getStatusStyle(selectedPayment.status as PaymentStatus)}`}
                >
                  {selectedPayment.status}
                </span>
              </div>
            </div>

            <div className="flex justify-end p-5 border-t">
              <button
                onClick={() => setSelectedPayment(null)}
                className="px-5 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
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

export default AdminPayments;
