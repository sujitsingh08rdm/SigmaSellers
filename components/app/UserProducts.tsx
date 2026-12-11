"use client";

import { useState } from "react";
import ProductFilter, { ProductFilters } from "../shared/ProductFilter";
import FullScreenLoader from "../shared/FullScreenLoader";
import ProductSort from "../shared/ProductSort";
import NoDataFound from "../shared/NoDataFound";
import Image from "next/image";
import Button from "../shared/Button";
import ProductModal from "../homepage/ProductModal";
import useSWR, { mutate } from "swr";
import Fetcher from "@/lib/fetcher/swr-fetcher";
import Card from "../shared/Card";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import httpRequest from "@/lib/http-request/axios-http-request";
import { catchError } from "@/lib/catch-error";
import { toast } from "react-toastify";
import { CART_COUNT_KEY, CART_KEY } from "@/lib/constants";

const CATEGORIES = ["cloths", "electronics", "groceries", "household"];
export const IMAGE_BASE = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const UserProducts = () => {
  const [filters, setFilters] = useState<ProductFilters>({});
  const [sort, setSort] = useState("newest");
  const { data: cartData } = useSWR(CART_KEY, Fetcher);
  const cartItems = cartData?.cartQuantity ?? [];

  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  const { data, isLoading, error } = useSWR(
    [
      "/product/all",
      {
        ...filters,
        page: 1,
        limit: 12,
        sort,
      },
    ],
    Fetcher,
  );

  const handleAddToCart = async (id: string) => {
    try {
      const { data } = await httpRequest.post("/cart/add", {
        productId: id,
      });

      if (data.success) {
        toast.success(data.message);

        await Promise.all([mutate(CART_KEY), mutate(CART_COUNT_KEY)]);
      }
    } catch (error) {
      catchError(error);
    }
  };

  const handleDeleteFromCart = async (cartId: string) => {
    try {
      const { data } = await httpRequest.delete(`/cart/${cartId}`);

      if (data.success) {
        toast.success(data.message);

        await Promise.all([mutate(CART_KEY), mutate(CART_COUNT_KEY)]);
      }
    } catch (error) {
      catchError(error);
    }
  };

  return (
    <div className="mt-8 px-4">
      <div>
        {/* product listing header */}
        <div className="flex items-center justify-between border-b border-indigo-300">
          <h2 className="text-3xl font-bold p-4 text-gray-700">All Products</h2>
          <div className="text-gray-800 flex gap-2 p-4">
            <div>
              <ProductFilter onApply={setFilters} appliedFilters={filters} />
            </div>
            <span className="font-bold flex items-center">|</span>
            <div>
              <ProductSort onSort={setSort} />
            </div>
          </div>
        </div>
        {/* Categories */}
        <div className="mt-12 mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CATEGORIES.map((category: string) => {
              const isSelected = filters.category === category;
              return (
                <div className="relative" key={category}>
                  <button
                    type="button"
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, category: category }))
                    }
                    className={cn(
                      "w-full border-2 text-gray-700 text-xl font-semibold capitalize text-center p-2 rounded-lg cursor-pointer transition-all",
                      isSelected
                        ? "border-indigo-600 bg-indigo-400"
                        : "border-gray-700 bg-indigo-200 hover:bg-indigo-100",
                    )}
                  >
                    {category}
                  </button>
                  {/* Remove category filter */}
                  {isSelected && (
                    <button
                      type="button"
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          category: undefined,
                        }))
                      }
                      className="absolute rounded-full bg-gray-200 cursor-pointer text-gray-700 border-2 border-gray-700 -top-2 -right-2"
                      aria-label={`Remove ${category} filter`}
                    >
                      <X size={18} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Product lists */}
        <div className="border">
          {isLoading && <FullScreenLoader />}
          {error && (
            <NoDataFound
              title="Something went Wrong"
              description={JSON.stringify(error.message)}
            />
          )}
          {data?.products.length == 0 && (
            <NoDataFound
              title="No Products Found"
              description="We couldn't find any products matching your filters."
            />
          )}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 p-4">
            {data &&
              data?.products.length > 0 &&
              data.products.map((product: any) => {
                const cartItem = cartItems.find(
                  (item: any) =>
                    String(item.product?._id ?? item.product) ===
                    String(product._id),
                );
                const getDiscountedPrice = (product: any) => {
                  return (
                    product.price - (product.price * product.discount) / 100
                  );
                };

                return (
                  <Card
                    key={product._id}
                    className="bg-indigo-200 border-2 border-blue-100"
                  >
                    <div className="w-full h-50 overflow-hidden rounded-xl">
                      <Image
                        src={`${IMAGE_BASE}/${product.images[0]}`}
                        alt="image"
                        width={480}
                        height={200}
                        className="w-full h-auto object-cover"
                        loading="eager"
                      />
                    </div>
                    <div className="text-black space-y-2">
                      <div className="flex flex-row items-center justify-between gap-2 mt-4">
                        <div className="space-y-2">
                          <h2
                            className="line-clamp-1 text-xl text-gray-700 font-semibold"
                            title={product.name}
                          >
                            {product.name}
                          </h2>
                          <p
                            className="text-sm line-clamp-3 text-gray-500"
                            title={product.description}
                          >
                            {product.description}
                          </p>
                        </div>
                        <div className="flex flex-col gap-1">
                          <span className="text-xs text-gray-500">
                            Price:{" "}
                            <span className="font-semibold text-gray-700 text-sm">
                              ${getDiscountedPrice(product)}
                            </span>
                          </span>
                          <span className="text-xs text-gray-500">
                            <span className="line-through">
                              ${product.price}
                            </span>
                            (${product.discount}%Off)
                          </span>
                          {product.stock < 3 && (
                            <p className="text-sm font-semibold text-gray-700">
                              Available Stock:{" "}
                              <span
                                className={cn(
                                  product.stocks === 0
                                    ? "text-red-600"
                                    : "text-green-700",
                                )}
                              >
                                {product.stocks}
                              </span>
                            </p>
                          )}
                        </div>
                      </div>
                      <div>
                        {product.stocks === 0 ? (
                          <Button
                            disabled
                            className="mt-2 bg-gray-400 hover:bg-gray-300 cursor-not-allowed"
                          >
                            Out of Stock
                          </Button>
                        ) : cartItem ? (
                          <Button
                            onClick={() => handleDeleteFromCart(cartItem._id)}
                            className="mt-2 bg-red-500 hover:bg-red-600"
                          >
                            Delete From Cart
                          </Button>
                        ) : (
                          <Button
                            onClick={() => handleAddToCart(product._id)}
                            className="mt-2"
                          >
                            Add To Cart
                          </Button>
                        )}

                        <Button
                          onClick={() => setSelectedProduct(product)}
                          className="mt-2 bg-gray-500 hover:bg-gray-400"
                        >
                          More Details
                        </Button>
                      </div>
                    </div>
                  </Card>
                );
              })}
          </div>
        </div>
      </div>
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          handleClose={() => setSelectedProduct(null)}
          cartItems={cartItems}
          handleAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
};

export default UserProducts;
