"use client";

import Fetcher from "@/lib/fetcher/swr-fetcher";
import { View } from "lucide-react";
import { useState } from "react";
import useSWR from "swr";
import FullScreenLoader from "../shared/FullScreenLoader";
import NoDataFound from "../shared/NoDataFound";
import moment from "moment";
import Image from "next/image";
import { IMAGE_BASE } from "./UserProducts";

const formatPrice = (price: number) =>
  `₹${Number(price || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

const getStatusStyle = (status: string) => {
  switch (status?.toLowerCase()) {
    case "delivered":
      return "bg-green-100 text-green-600";
    case "cancelled":
      return "bg-red-100 text-red-600";
    case "shipped":
      return "bg-blue-100 text-blue-600";
    case "processing":
      return "bg-purple-100 text-purple-600";
    default:
      return "bg-amber-100 text-amber-600";
  }
};

const UserOrders = () => {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const { data, isLoading, error } = useSWR(["/order/", {}], Fetcher);

  const orders = data?.orders || [];

  const getItemTotal = (order: any, index: number) => {
    const price = Number(order.prices?.[index] || 0);
    const quantity = Number(order.quantities?.[index] || 0);
    const discount = Number(order.discounts?.[index] || 0);

    return price * quantity * (1 - discount / 100);
  };

  return (
    <div className="mt-6 px-3 sm:px-4 lg:px-8 text-black">
      <div className="border-b border-indigo-300">
        <h2 className="text-3xl font-bold p-4 text-gray-700">Orders</h2>
      </div>

      {isLoading && <FullScreenLoader size="medium" />}

      {error && (
        <NoDataFound
          title="Something went Wrong"
          description={JSON.stringify(error.message)}
        />
      )}

      {!isLoading && !error && orders.length === 0 && (
        <NoDataFound
          title="No Orders Found"
          description="You haven't received any orders yet."
        />
      )}

      {!isLoading && !error && orders.length > 0 && (
        <>
          {/* Desktop and Tablet Table */}
          <div className="mt-4 hidden sm:block w-full overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full min-w-212.5">
              <thead className="bg-linear-to-r from-blue-300 to-indigo-500 text-white">
                <tr className="text-center font-semibold uppercase tracking-wider text-sm">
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
                {orders.map((order: any) => (
                  <tr
                    key={order._id}
                    className="text-center border-b border-gray-200 hover:bg-gray-50"
                  >
                    <td className="px-4 py-3 font-medium">{order.orderId}</td>

                    <td className="px-4 py-3">
                      <p className="font-medium capitalize">
                        {order.user?.name}
                      </p>
                      <p className="text-xs text-gray-500">
                        {order.user?.email}
                      </p>
                    </td>

                    <td className="px-4 py-3 whitespace-nowrap">
                      {moment(order.createdAt).format("hh:mm A, DD MMM YY")}
                    </td>

                    <td className="px-4 py-3">
                      <div className="flex flex-col gap-1">
                        {order.products.map((item: any, index: number) => (
                          <span key={item._id || index} className="text-sm">
                            {item.name} x {order.quantities[index]}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="px-4 py-3 font-semibold whitespace-nowrap">
                      {formatPrice(order.grossTotal)}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`text-xs font-medium px-3 py-1 rounded-full capitalize ${getStatusStyle(
                          order.status,
                        )}`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="text-sm cursor-pointer p-2 flex items-center gap-1 rounded-md bg-blue-100 text-blue-600 mx-auto"
                      >
                        <View size={18} />
                        <span>View</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Order Cards */}
          <div className="mt-4 sm:hidden flex flex-col gap-4">
            {orders.map((order: any) => (
              <div
                key={order._id}
                className="border border-gray-200 rounded-xl p-4 shadow-sm bg-white"
              >
                {/* Order Header */}
                <div className="flex justify-between items-start gap-2">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-gray-800 break-all">
                      {order.orderId}
                    </h3>

                    <p className="text-sm text-gray-600 mt-1 capitalize">
                      {order.user?.name}
                    </p>

                    <p className="text-xs text-gray-400 break-all">
                      {order.user?.email}
                    </p>
                  </div>

                  <span
                    className={`text-xs font-medium px-3 py-1 rounded-full capitalize shrink-0 ${getStatusStyle(
                      order.status,
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>

                {/* Order Date */}
                <div className="mt-3">
                  <p className="text-xs text-gray-500">Order Date</p>
                  <p className="text-sm font-medium text-gray-700">
                    {moment(order.createdAt).format("DD MMM YYYY, hh:mm A")}
                  </p>
                </div>

                {/* Ordered Items */}
                <div className="mt-4 border-t border-gray-100 pt-3">
                  <p className="text-xs font-semibold text-gray-500 uppercase mb-2">
                    Order Items ({order.products.length})
                  </p>

                  <div className="flex flex-col gap-3">
                    {order.products.map((item: any, index: number) => (
                      <div
                        key={item._id || index}
                        className="flex items-center gap-3"
                      >
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 line-clamp-2">
                            {item.name}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            Qty: {order.quantities[index]}
                          </p>
                        </div>

                        <p className="text-sm font-semibold text-gray-700 whitespace-nowrap">
                          {formatPrice(getItemTotal(order, index))}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total and Action */}
                <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-100">
                  <div>
                    <p className="text-xs text-gray-500">Total Amount</p>
                    <p className="text-lg font-bold text-indigo-600">
                      {formatPrice(order.grossTotal)}
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedOrder(order)}
                    className="text-sm cursor-pointer px-3 py-2 flex items-center gap-1 rounded-lg bg-blue-100 text-blue-600"
                  >
                    <View size={18} />
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* View Order Details Modal */}
      {selectedOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
          onClick={() => setSelectedOrder(null)}
        >
          <div
            className="bg-white rounded-xl shadow-xl w-full max-w-xl max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex justify-between items-center p-4 sm:p-5 border-b sticky top-0 bg-white z-10">
              <div className="min-w-0">
                <h2 className="text-xl font-bold text-gray-800">
                  Order Details
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  {selectedOrder.orderId}
                </p>
              </div>

              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-500 hover:text-black text-2xl cursor-pointer px-2"
              >
                &times;
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-5">
              {/* Customer Information */}
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">
                  Customer Information
                </h3>

                <p className="text-sm text-gray-700 capitalize">
                  {selectedOrder.user?.name}
                </p>

                <p className="text-sm text-gray-500 break-all">
                  {selectedOrder.user?.email}
                </p>
              </div>

              {/* Order Information */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">
                    Order Date
                  </h3>
                  <p className="text-sm text-gray-600">
                    {moment(selectedOrder.createdAt).format(
                      "DD MMM YYYY, hh:mm A",
                    )}
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">
                    Order Status
                  </h3>

                  <span
                    className={`inline-block text-xs font-medium px-3 py-1 rounded-full capitalize ${getStatusStyle(
                      selectedOrder.status,
                    )}`}
                  >
                    {selectedOrder.status}
                  </span>
                </div>
              </div>

              {/* Payment Information */}
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">
                  Payment Information
                </h3>
                <p className="text-sm text-gray-600 break-all">
                  Payment ID: {selectedOrder.paymentId || "N/A"}
                </p>
              </div>

              {/* Ordered Products */}
              <div>
                <h3 className="font-semibold text-gray-700 mb-3">
                  Ordered Items
                </h3>

                <div className="space-y-4">
                  {selectedOrder.products.map((item: any, index: number) => {
                    const price = Number(selectedOrder.prices?.[index] || 0);
                    const discount = Number(
                      selectedOrder.discounts?.[index] || 0,
                    );
                    const quantity = Number(
                      selectedOrder.quantities?.[index] || 0,
                    );
                    const finalPrice = price * (1 - discount / 100);
                    const itemTotal = finalPrice * quantity;

                    return (
                      <div
                        key={item._id || index}
                        className="flex gap-3 border-b border-gray-100 pb-4"
                      >
                        {/* Product Image */}
                        <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                          {item.images?.[0] ? (
                            <Image
                              src={`${IMAGE_BASE}/${item.images[0]}`}
                              alt={item.name}
                              height={200}
                              width={200}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
                              No Image
                            </div>
                          )}
                        </div>

                        {/* Product Information */}
                        <div className="flex-1 min-w-0">
                          <p className="font-semibold text-gray-800 text-sm sm:text-base line-clamp-2">
                            {item.name}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            Quantity: {quantity}
                          </p>

                          <p className="text-xs text-gray-500 mt-1">
                            Original Price: {formatPrice(price)}
                          </p>

                          <p className="text-xs text-green-600 mt-1">
                            Discount: {discount}%
                          </p>

                          <div className="flex justify-between items-center gap-2 mt-2">
                            <p className="text-sm font-semibold text-gray-700">
                              {formatPrice(finalPrice)} x {quantity}
                            </p>

                            <p className="text-sm font-bold text-indigo-600 whitespace-nowrap">
                              {formatPrice(itemTotal)}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Order Total */}
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span>
                    {formatPrice(
                      selectedOrder.products.reduce(
                        (_: number, item: any, index: number) =>
                          _ +
                          Number(selectedOrder.prices?.[index] || 0) *
                            Number(selectedOrder.quantities?.[index] || 0),
                        0,
                      ),
                    )}
                  </span>
                </div>

                <div className="flex justify-between text-sm text-green-600">
                  <span>Discount</span>
                  <span>
                    -
                    {formatPrice(
                      selectedOrder.products.reduce(
                        (_: number, item: any, index: number) => {
                          const price = Number(
                            selectedOrder.prices?.[index] || 0,
                          );
                          const quantity = Number(
                            selectedOrder.quantities?.[index] || 0,
                          );
                          const discount = Number(
                            selectedOrder.discounts?.[index] || 0,
                          );

                          return _ + price * quantity * (discount / 100);
                        },
                        0,
                      ),
                    )}
                  </span>
                </div>

                <div className="flex justify-between items-center border-t pt-3">
                  <span className="font-semibold text-gray-700">
                    Total Amount
                  </span>

                  <span className="text-xl font-bold text-indigo-600">
                    {formatPrice(selectedOrder.grossTotal)}
                  </span>
                </div>
              </div>

              {/* Update Status */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Generate Invoice
                </label>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end p-4 sm:p-5 border-t sticky bottom-0 bg-white">
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-5 py-2 rounded-lg border text-gray-600 hover:bg-gray-50 cursor-pointer"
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

export default UserOrders;
