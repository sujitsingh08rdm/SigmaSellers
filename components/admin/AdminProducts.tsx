"use client";

import { useState } from "react";
import ProductFilter, { ProductFilters } from "../shared/ProductFilter";
import FullScreenLoader from "../shared/FullScreenLoader";
import ProductSort from "../shared/ProductSort";
import NoDataFound from "../shared/NoDataFound";
import Image from "next/image";
import Button from "../shared/Button";
import ProductModal from "../homepage/ProductModal";
import useSWR from "swr";
import Fetcher from "@/lib/fetcher/swr-fetcher";
import Card from "../shared/Card";

export const IMAGE_BASE = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

const AdminProducts = () => {
  const [filters, setFilters] = useState<ProductFilters>({});
  const [sort, setSort] = useState("newest");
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
        {/* Product lists */}
        <div className="border">
          {isLoading && <FullScreenLoader size="medium" />}
          {error && (
            <NoDataFound
              title="Something went Wrong"
              description={JSON.stringify(error.message)}
            />
          )}
          {data?.products.length == 0 && (
            <NoDataFound
              size="add-product"
              title="No Products Found"
              description="We couldn't find any products matching your filters."
            />
          )}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 p-4">
            {data &&
              data?.products.length > 0 &&
              data.products.map((product: any) => (
                <Card
                  key={product._id}
                  className="bg-indigo-200 border-2 border-blue-100"
                >
                  <div className="w-full h-40 overflow-hidden rounded-xl">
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
                            ${product.price}
                          </span>
                        </span>
                        <span className="text-xs text-gray-500">
                          <span className="line-through">${product.price}</span>
                          (${product.discount}%Off)
                        </span>
                        <span className="text-xs text-gray-500">
                          Stocks:{" "}
                          <span className="text-sm font-semibold text-gray-700">
                            {product.stocks}
                          </span>
                        </span>
                      </div>
                    </div>
                    <Button
                      onClick={() => setSelectedProduct(product)}
                      className="mt-2"
                    >
                      More Details
                    </Button>
                  </div>
                </Card>
              ))}
          </div>
        </div>
      </div>
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          handleClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
};

export default AdminProducts;
