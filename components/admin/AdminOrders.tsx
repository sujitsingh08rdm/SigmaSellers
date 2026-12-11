"use client";

import Fetcher from "@/lib/fetcher/swr-fetcher";
import httpRequest from "@/lib/http-request/axios-http-request";
import { View } from "lucide-react";
import { useState } from "react";
import useSWR from "swr";
import moment from "moment";
import FullScreenLoader from "../shared/FullScreenLoader";
import NoDataFound from "../shared/NoDataFound";

type OrderStatus = "processing" | "dispatched" | "returned";

const AdminOrders = () => {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [selectedStatus, setSelectedStatus] =
    useState<OrderStatus>("processing");
  const [isUpdating, setIsUpdating] = useState(false);

  const { data, isLoading, error, mutate } = useSWR(["/order/", {}], Fetcher);

  const orders = data?.orders ?? [];

  const getStatusStyle = (status: OrderStatus) => {
    switch (status) {
      case "processing":
        return "bg-amber-100 text-amber-600";
      case "dispatched":
        return "bg-blue-100 text-blue-600";
      case "returned":
        return "bg-red-100 text-red-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getOrderTotal = (order: any) => {
    return order.grossTotal ?? 0;
  };

  const getProductPrice = (
    price: number,
    discount: number,
    quantity: number,
  ) => {
    const discountedPrice = price - (price * discount) / 100;
    return discountedPrice * quantity;
  };

  const openOrderModal = (order: any) => {
    setSelectedOrder(order);
    setSelectedStatus(order.status);
  };

  const updateOrderStatus = async () => {
    try {
      setIsUpdating(true);

      await httpRequest.put(`/order/update/${selectedOrder._id}`, {
        status: selectedStatus,
      });

      await mutate();

      setSelectedOrder(null);
    } catch (error) {
      console.error("Failed to update order status:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return <FullScreenLoader size="medium" />;
  }

  if (error) {
    return (
      <NoDataFound
        title="Something went Wrong"
        description={error.message || "Unable to fetch orders."}
      />
    );
  }

  return (
    <div className="mt-6 px-3 sm:px-4 lg:px-8 text-black">
      {/* Header */}
      <div className="border-b border-indigo-300">
        <h2 className="text-3xl font-bold p-4 text-gray-700">Orders</h2>
      </div>

      {/* Empty State */}
      {orders.length === 0 ? (
        <NoDataFound
          size="add-product"
          title="No Orders Found"
          description="There are no orders available."
        />
      ) : (
        <>
          {/* Desktop and Tablet Table */}
          <div className="mt-4 hidden sm:block w-full overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full min-w-175">
              <thead className="bg-linear-to-r from-blue-300 to-indigo-500 text-white">
                <tr className="text-center font-semibold uppercase tracking-wider">
                  <th className="px-4 py-3">Order ID</th>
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
                      <p className="font-medium">{order.user?.name}</p>
                      <p className="text-xs text-gray-500">
                        {order.user?.email}
                      </p>
                    </td>

                    <td className="px-4 py-3">
                      {moment(order.createdAt).format("hh:mm A, DD MMM, YY")}
                    </td>

                    <td className="px-4 py-3">{order.products.length}</td>

                    <td className="px-4 py-3 font-semibold">
                      ₹{getOrderTotal(order).toLocaleString("en-IN")}
                    </td>

                    <td className="px-4 py-3">
                      <span
                        className={`text-xs font-medium px-3 py-1 rounded-full ${getStatusStyle(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td className="px-4 py-3">
                      <button
                        onClick={() => openOrderModal(order)}
                        className="text-sm cursor-pointer p-2 flex items-center gap-1 rounded-md bg-blue-100 text-blue-600 mx-auto"
                      >
                        <View size={18} />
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
            {orders.map((order: any) => (
              <div
                key={order._id}
                className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white"
              >
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="font-semibold">{order.orderId}</h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {order.user?.name}
                    </p>
                    <p className="text-xs text-gray-400">{order.user?.email}</p>
                  </div>

                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${getStatusStyle(order.status)}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="mt-4 border-t border-gray-100 pt-3">
                  <p className="text-xs text-gray-500 mb-2">Order Items</p>

                  {order.products.map((product: any, index: number) => (
                    <div
                      key={product._id}
                      className="flex justify-between text-sm py-1 gap-2"
                    >
                      <span>
                        {product.name} x {order.quantities[index]}
                      </span>

                      <span>
                        ₹
                        {getProductPrice(
                          order.prices[index],
                          order.discounts[index],
                          order.quantities[index],
                        ).toLocaleString("en-IN")}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
                  <div>
                    <p className="text-xs text-gray-500">Order Date</p>
                    <p className="text-sm">
                      {moment(order.createdAt).format("DD MMM, YY")}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-xs text-gray-500">Total Amount</p>
                    <p className="text-lg font-bold">
                      ₹{getOrderTotal(order).toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>

                <div className="flex justify-end mt-4">
                  <button
                    onClick={() => openOrderModal(order)}
                    className="text-sm cursor-pointer p-2 flex items-center gap-1 rounded-md bg-blue-100 text-blue-600"
                  >
                    <View size={18} />
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Order Details Modal */}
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
                  {selectedOrder.user?.name}
                </p>
                <p className="text-sm text-gray-500">
                  {selectedOrder.user?.email}
                </p>
              </div>

              {/* Order Date */}
              <div>
                <h3 className="font-semibold text-gray-700 mb-2">Order Date</h3>
                <p className="text-sm text-gray-600">
                  {moment(selectedOrder.createdAt).format(
                    "hh:mm A, DD MMM, YY",
                  )}
                </p>
              </div>

              {/* Items */}
              <div>
                <h3 className="font-semibold text-gray-700 mb-3">
                  Ordered Items
                </h3>

                <div className="space-y-3">
                  {selectedOrder.products.map((product: any, index: number) => (
                    <div
                      key={product._id}
                      className="flex justify-between items-center text-sm border-b pb-3 gap-3"
                    >
                      <div>
                        <p className="font-medium text-gray-800">
                          {product.name}
                        </p>
                        <p className="text-gray-500">
                          Qty: {selectedOrder.quantities[index]}
                        </p>
                        <p className="text-xs text-gray-400">
                          Price: ₹{selectedOrder.prices[index]} | Discount:{" "}
                          {selectedOrder.discounts[index]}%
                        </p>
                      </div>

                      <p className="font-medium whitespace-nowrap">
                        ₹
                        {getProductPrice(
                          selectedOrder.prices[index],
                          selectedOrder.discounts[index],
                          selectedOrder.quantities[index],
                        ).toLocaleString("en-IN")}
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
                  ₹{getOrderTotal(selectedOrder).toLocaleString("en-IN")}
                </span>
              </div>

              {/* Current Status */}
              <div>
                <p className="text-sm text-gray-500 mb-2">
                  Current Order Status
                </p>

                <span
                  className={`text-xs font-medium px-3 py-1 rounded-full ${getStatusStyle(selectedOrder.status)}`}
                >
                  {selectedOrder.status}
                </span>
              </div>

              {/* Update Status */}
              <div>
                <label className="block font-semibold text-gray-700 mb-2">
                  Update Order Status
                </label>

                <select
                  value={selectedStatus}
                  onChange={(e) =>
                    setSelectedStatus(e.target.value as OrderStatus)
                  }
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-400"
                >
                  <option value="processing">Processing</option>
                  <option value="dispatched">Dispatched</option>
                  <option value="returned">Returned</option>
                </select>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 p-5 border-t">
              <button
                onClick={() => setSelectedOrder(null)}
                disabled={isUpdating}
                className="px-4 py-2 rounded-lg border text-gray-600 hover:bg-gray-50 disabled:opacity-50"
              >
                Close
              </button>

              <button
                onClick={updateOrderStatus}
                disabled={isUpdating || selectedStatus === selectedOrder.status}
                className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isUpdating ? "Updating..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
