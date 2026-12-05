"use client";

import Fetcher from "@/lib/fetcher/swr-fetcher";
import { Pencil, Trash } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import useSWR, { mutate } from "swr";
import FullScreenLoader from "../shared/FullScreenLoader";
import NoDataFound from "../shared/NoDataFound";
import { IMAGE_BASE } from "./AdminProducts";
import httpRequest from "@/lib/http-request/axios-http-request";
import { toast } from "react-toastify";
import { catchError } from "@/lib/catch-error";

const EditStockModal = ({ product, onClose, onUpdated }: any) => {
  const [stock, setStock] = useState(product.stocks);
  const [threshold, setThreshold] = useState(product.threshold);
  const [error, setError] = useState("");

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const s = Number(stock);
    const t = Number(threshold);

    if (!Number.isInteger(s) || !Number.isInteger(t) || s < 0 || t < 0) {
      setError("Stock and threshold must be whole numbers (0 or more).");
      return;
    }

    try {
      const { data } = await httpRequest.put(`product/${product._id}/stock`, {
        stocks: s,
        threshold: t,
      });
      console.log(data);

      if (data.success) {
        toast.success(data.message);
        await onUpdated();
        onClose();
      } else {
        toast.error(data.message);
      }
    } catch {
      setError("Update failed. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-lg bg-white p-5 shadow-lg"
      >
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <p className="text-xs text-gray-500 mb-4">ID: {product.id}</p>

        <label className="block text-sm font-medium">In Stock</label>
        <input
          type="number"
          min="0"
          value={stock}
          max="100"
          onChange={(e) => setStock(e.target.value)}
          className="mt-1 mb-3 w-full rounded border border-gray-300 px-3 py-2"
          autoFocus
        />

        <label className="block text-sm font-medium">Threshold</label>
        <input
          type="number"
          min="0"
          max="100"
          value={threshold}
          onChange={(e) => setThreshold(e.target.value)}
          className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
        />
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-md bg-gray-100 text-gray-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-md bg-indigo-500 text-white disabled:opacity-50"
          >
            {"Save"}
          </button>
        </div>
      </form>
    </div>
  );
};

const Stocks = () => {
  const stocks = [
    {
      name: "iPhone 15",
      id: "PRD001",
      stock: 20,
      threshold: 5,
      images: [
        "https://images.unsplash.com/photo-1796259781054-a3c16267b731?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      ],
    },
    {
      name: "Samsung Galaxy S24",
      id: "PRD002",
      stock: 8,
      threshold: 10,
      images: [
        "https://images.unsplash.com/photo-1796259781054-a3c16267b731?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      ],
    },
    {
      name: "MacBook Air M3",
      id: "PRD003",
      stock: 0,
      threshold: 10,
      images: [
        "https://images.unsplash.com/photo-1796259781054-a3c16267b731?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
      ],
    },
  ];
  const [product, setProduct] = useState<any>(null);

  const {
    data,
    isLoading,
    error,
    mutate: revalidateProducts,
  } = useSWR(["/product/all", {}], Fetcher);

  if (isLoading) {
    return <FullScreenLoader />;
  }

  if (error) {
    <NoDataFound
      title="Something went Wrong"
      description={JSON.stringify(error.message)}
    />;
  }

  const productsBelowThreshold =
    data?.products?.filter(
      (product: any) => product.stocks <= product.threshold,
    ).length ?? 0;

  const deleteProduct = async (id: string) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this product?. This action cannot be undone",
    );

    if (!isConfirmed) return;

    try {
      const { data } = await httpRequest.delete(`product/${id}/delete`);
      if (data.success) {
        toast.success(data.message);
        await revalidateProducts();
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      if (err instanceof Error) {
        toast.error(err.message);
      }
      catchError(err);
    }
  };

  return (
    <div className="mt-6 px-3 sm:px-4 lg:px-8 text-black">
      <div className="border-b border-indigo-300">
        <h2 className="text-3xl font-bold p-4 text-gray-700">Stocks</h2>
      </div>
      {productsBelowThreshold > 0 && (
        <div className="bg-linear-to-r from-orange-300 to-amber-300 mt-4 rounded-lg p-2">
          <span>
            Low stock alert: {productsBelowThreshold} products below threshold
          </span>
        </div>
      )}

      {/* Desktop and Tablet Table */}
      <div className="mt-4 hidden sm:block w-full overflow-x-auto rounded-lg border border-gray-200">
        <table className="w-full min-w-150">
          {data?.products.length == 0 && (
            <NoDataFound
              size="add-product"
              title="No Products Found"
              description="We couldn't find any products."
            />
          )}
          <thead className="bg-linear-to-r from-blue-300 to-indigo-500 text-white">
            <tr className="text-center font-semibold uppercase tracking-wider">
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">In Stock</th>
              <th className="px-4 py-3">Threshold</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {data &&
              data.products.length > 0 &&
              data.products.map((product: any) => (
                <tr
                  key={product._id}
                  className="text-center border-b border-gray-200 hover:bg-gray-50"
                >
                  <td className="px-4 py-2 font-medium">
                    <div className="flex items-center gap-2 justify-center">
                      <div className="w-10 h-10 overflow-hidden rounded-xl">
                        <Image
                          src={`${IMAGE_BASE}/${product.images[0]}`}
                          alt="image"
                          width={40}
                          height={40}
                          className="w-auto h-auto object-cover"
                          loading="eager"
                        />
                      </div>
                      <span> {product.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-2 text-gray-600">{product._id}</td>
                  <td className="px-4 py-2">
                    <div className="flex items-center justify-center gap-2">
                      <span>{product.stocks}</span>
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full ${
                          product.stocks === 0
                            ? "bg-amber-100 text-amber-600"
                            : product.stocks <= product.threshold
                              ? "bg-red-100 text-red-600"
                              : "bg-green-100 text-green-600"
                        }`}
                      >
                        {product.stocks === 0
                          ? "Out Of Stock"
                          : product.stocks <= product.threshold
                            ? "Low Stock"
                            : "In Stock"}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-2">{product.threshold}</td>
                  <td className="px-4 py-2">
                    <div className="flex justify-center items-center gap-3">
                      <button
                        onClick={() => setProduct(product)}
                        className="p-2 rounded-full bg-blue-100 text-blue-600"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        onClick={() => deleteProduct(product._id)}
                        className="p-2 rounded-full bg-red-100 text-red-600"
                      >
                        <Trash size={15} />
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
        {data?.products.length == 0 && (
          <NoDataFound
            size="add-product"
            title="No Products Found"
            description="We couldn't find any products."
          />
        )}
        {data &&
          data.products.length > 0 &&
          data.products.map((product: any) => (
            <div
              key={product._id}
              className="border border-gray-200 rounded-lg p-4 shadow-sm bg-white"
            >
              <div className="flex justify-between items-start gap-2">
                <div>
                  <h3 className="font-semibold text-base">{product.name}</h3>
                  <p className="text-xs text-gray-500 mt-1">ID: {product.id}</p>
                </div>

                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${
                    product.stocks === 0
                      ? "bg-amber-100 text-amber-600"
                      : product.stocks <= product.threshold
                        ? "bg-red-100 text-red-600"
                        : "bg-green-100 text-green-600"
                  }`}
                >
                  {product.stocks === 0
                    ? "Out Of Stock"
                    : product.stocks <= product.threshold
                      ? "Low Stock"
                      : "In Stock"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4">
                <div className="bg-gray-50 rounded-md p-3">
                  <p className="text-xs text-gray-500">In Stock</p>
                  <p className="text-lg font-semibold">{product.stocks}</p>
                </div>

                <div className="bg-gray-50 rounded-md p-3">
                  <p className="text-xs text-gray-500">Threshold</p>
                  <p className="text-lg font-semibold">{product.threshold}</p>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <span className="text-sm font-medium">Adjust Stock</span>

                <div className="flex gap-3">
                  <button
                    onClick={() => setProduct(product)}
                    className="p-2 rounded-full bg-blue-100 text-blue-600"
                  >
                    <Pencil size={15} />
                  </button>
                  <button className="p-2 rounded-full bg-red-100 text-red-600">
                    <Trash size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
      </div>
      {product && (
        <EditStockModal
          product={product}
          onUpdated={revalidateProducts}
          onClose={() => {
            setProduct(null);
          }}
        />
      )}
    </div>
  );
};

export default Stocks;
