"use client";

import Fetcher from "@/lib/fetcher/swr-fetcher";
import { Eye } from "lucide-react";
import { useMemo, useState } from "react";
import useSWR from "swr";
import FullScreenLoader from "../shared/FullScreenLoader";
import NoDataFound from "../shared/NoDataFound";

type PaymentStatus = "Paid" | "Failed" | "Pending";

interface PaymentInterface {
  _id: string;
  user: {
    _id: string;
    name: string;
    email: string;
  };
  order: {
    _id: string;
    orderId: string;
  };
  paymentId: string;
  vendor: "razorpay" | "stripe";
  amount: number;
  currency: string;
  status: PaymentStatus;
  method: string;
  tax: number;
  fee: number;
  createdAt: string;
  updatedAt: string;
}

const AdminPayments = () => {
  const [selectedPayment, setSelectedPayment] =
    useState<PaymentInterface | null>(null);

  const { data, isLoading, error } = useSWR(["/payment", {}], Fetcher);

  const payments: PaymentInterface[] = data?.payments ?? [];

  const getPaymentStatus = (status?: string): PaymentStatus => {
    if (["authorized", "captured"].includes(status?.toLowerCase() ?? "")) {
      return "Paid";
    }

    if (status?.toLowerCase() === "failed") {
      return "Failed";
    }

    return "Pending";
  };

  const getStatusStyle = (status?: string) => {
    switch (getPaymentStatus(status)) {
      case "Paid":
        return "bg-green-100 text-green-600";

      case "Failed":
        return "bg-red-100 text-red-600";

      default:
        return "bg-amber-100 text-amber-600";
    }
  };
  // Calculate payment statistics from API data
  const paidPayments = payments.filter(
    (p) => getPaymentStatus(p.status) === "Paid",
  );

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${paidPayments.reduce((total, p) => total + p.amount, 0).toLocaleString("en-IN")}`,
      color: "text-green-600",
    },
    {
      title: "Paid",
      value: paidPayments.length,
      color: "text-green-600",
    },
    {
      title: "Pending",
      value: payments.filter((p) => getPaymentStatus(p.status) === "Pending")
        .length,
      color: "text-amber-600",
    },
    {
      title: "Failed",
      value: payments.filter((p) => getPaymentStatus(p.status) === "Failed")
        .length,
      color: "text-red-600",
    },
  ];

  const formatAmount = (amount: number, currency: string) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: currency || "INR",
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  if (isLoading) {
    return <FullScreenLoader size="medium" />;
  }

  if (error) {
    return (
      <NoDataFound
        title="Something went Wrong"
        description={error.message || "Unable to fetch payments."}
      />
    );
  }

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

      {/* Empty State */}
      {payments.length === 0 ? (
        <NoDataFound
          size="add-product"
          title="No Payments Found"
          description="There are no payment records available."
        />
      ) : (
        <>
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
                    key={payment._id}
                    className="text-center border-b border-gray-200 hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 font-medium">
                      {payment.paymentId}
                    </td>

                    <td className="px-4 py-3 text-gray-600">
                      {payment.order?.orderId}
                    </td>

                    <td className="px-4 py-3">
                      <p className="font-medium">{payment.user?.name}</p>
                      <p className="text-xs text-gray-500">
                        {payment.user?.email}
                      </p>
                    </td>

                    <td className="px-4 py-3">
                      {formatDate(payment.createdAt)}
                    </td>

                    <td className="px-4 py-3 capitalize">{payment.method}</td>

                    <td className="px-4 py-3 font-semibold">
                      {formatAmount(payment.amount, payment.currency)}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`text-xs font-medium px-3 py-1 rounded-full ${getStatusStyle(payment.status)}`}
                      >
                        {getPaymentStatus(payment.status)}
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
                key={payment._id}
                className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white"
              >
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="font-semibold">{payment.paymentId}</h3>

                    <p className="text-xs text-gray-500 mt-1">
                      Order: {payment.order?._id}
                    </p>

                    <p className="text-sm text-gray-600 mt-1">
                      {payment.user?.name}
                    </p>
                  </div>

                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusStyle(payment.status)}`}
                  >
                    {getPaymentStatus(payment.status)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4">
                  <div className="bg-gray-50 rounded-md p-3">
                    <p className="text-xs text-gray-500">Amount</p>
                    <p className="text-lg font-semibold">
                      {formatAmount(payment.amount, payment.currency)}
                    </p>
                  </div>

                  <div className="bg-gray-50 rounded-md p-3">
                    <p className="text-xs text-gray-500">Method</p>
                    <p className="text-sm font-semibold mt-1 capitalize">
                      {payment.method}
                    </p>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <p className="text-xs text-gray-500">
                    {formatDate(payment.createdAt)}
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
        </>
      )}

      {/* Payment Details Modal */}
      {selectedPayment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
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

            {/* Modal Body */}
            <div className="p-5 space-y-4">
              <div>
                <p className="text-xs text-gray-500">Customer</p>
                <p className="font-medium">{selectedPayment.user?.name}</p>
                <p className="text-sm text-gray-500">
                  {selectedPayment.user?.email}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Order ID</p>
                  <p className="font-medium break-all">
                    {selectedPayment.order?._id}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Payment Date</p>
                  <p className="font-medium">
                    {formatDate(selectedPayment.createdAt)}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Payment Method</p>
                  <p className="font-medium capitalize">
                    {selectedPayment.method}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Payment Provider</p>
                  <p className="font-medium capitalize">
                    {selectedPayment.vendor}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Currency</p>
                  <p className="font-medium">{selectedPayment.currency}</p>
                </div>

                <div>
                  <p className="text-xs text-gray-500">Last Updated</p>
                  <p className="font-medium">
                    {formatDate(selectedPayment.updatedAt)}
                  </p>
                </div>
              </div>

              <div className="border-t pt-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Amount</span>
                  <span className="font-semibold">
                    {formatAmount(
                      selectedPayment.amount,
                      selectedPayment.currency,
                    )}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium">
                    {formatAmount(
                      selectedPayment.tax,
                      selectedPayment.currency,
                    )}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Fee</span>
                  <span className="font-medium">
                    {formatAmount(
                      selectedPayment.fee,
                      selectedPayment.currency,
                    )}
                  </span>
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 flex justify-between items-center">
                <span className="font-medium text-gray-600">
                  Payment Status
                </span>

                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full ${getStatusStyle(selectedPayment.status)}`}
                >
                  {selectedPayment.status}
                </span>
              </div>
            </div>

            {/* Modal Footer */}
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
