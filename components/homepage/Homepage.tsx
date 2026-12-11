"use client";

import { cn } from "@/lib/utils";
import { ArrowLeft, Search, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import useSWR from "swr";

import Logo from "../shared/Logo";
import Button from "../shared/Button";
import Image from "next/image";
import Card from "../shared/Card";
import ProductModal from "./ProductModal";
import ProductFilter, { ProductFilters } from "../shared/ProductFilter";
import ProductSort from "../shared/ProductSort";
import ProductSearchResult from "../shared/ProductSearch";
import Fetcher from "@/lib/fetcher/swr-fetcher";
import FullScreenLoader from "../shared/FullScreenLoader";
import NoDataFound from "../shared/NoDataFound";
import { IMAGE_BASE } from "../admin/AdminProducts";

const CATEGORIES = ["cloths", "electronics", "groceries", "household"];

const Homepage = () => {
  // <lg  : search shows as an icon, opens as a full-width bar
  const [searchOpen, setSearchOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [filters, setFilters] = useState<ProductFilters>({});
  const [sort, setSort] = useState("newest");
  const [keyword, setKeyword] = useState("");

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
    <div className="min-h-dvh bg-linear-to-br from-indigo-100 to-blue-100">
      {/* navbar */}
      <nav className="bg-indigo-200 relative z-30 shrink-0 flex h-16 items-center justify-between border-b border-indigo-300 p-4 ">
        {/*Logo */}
        <div
          className={cn(
            "lg:flex items-center gap-4",
            searchOpen ? "hidden" : "flex",
          )}
        >
          <Link href="/app">
            <Logo />
          </Link>
        </div>

        {/* Search */}
        <div
          className={cn(
            "relative flex items-center gap-2",
            searchOpen ? "flex-1" : "flex-1 justify-end lg:justify-center mr-4",
          )}
        >
          {/* back button when search bar is open on <lg */}
          {searchOpen && (
            <button
              type="button"
              aria-label="close search"
              onClick={() => {
                setSearchOpen(false);
              }}
              className="block lg:hidden cursor-pointer text-gray-700 hover:text-gray-900"
            >
              <ArrowLeft />
            </button>
          )}

          <input
            className={cn(
              "input-field w-full lg:max-w-lg",
              searchOpen ? "block mr-2" : "hidden lg:block",
              "border border-indigo-400 focus:ring-indigo-500 text-gray-700 placeholder:text-gray-500",
            )}
            placeholder="Search"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            autoFocus={searchOpen}
          />

          {/* Search icon : only below lg and only when bar is closed */}
          {!searchOpen && (
            <button
              type="button"
              aria-label="open search"
              onClick={() => setSearchOpen(true)}
              className="block lg:hidden cursor-pointer text-gray-700 hover:text-gray-900"
            >
              <Search />
            </button>
          )}
          {keyword.trim() && <ProductSearchResult keyword={keyword} />}
        </div>

        {/*Register/Login */}
        <div>
          <Button className="active:scale-95 transition-all duration-200">
            <Link href="/auth/signup">Get Started</Link>
          </Button>
        </div>
      </nav>
      {/* hero page + cta */}
      <div className="border-dotted border-4 border-indigo-200 rounded-md mt-12 mx-auto opacity-70">
        <Image
          src={"/hero.png"}
          className="w-full rounded-md"
          height={640}
          width={1280}
          alt="hero-image"
        />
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

      {/* Product listing */}
      <div className="mt-12 px-4">
        {/* product listing header */}
        <div className="flex items-center justify-between border-b border-indigo-300">
          <h2 className="text-3xl font-bold p-4 text-gray-700">
            Featured Products
          </h2>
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
              data.products.map((product: any) => (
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
                            ${product.price}
                          </span>
                        </span>
                        <span className="text-xs text-gray-500">
                          <span className="line-through">${product.price}</span>
                          (${product.discount}%Off)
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

export default Homepage;
