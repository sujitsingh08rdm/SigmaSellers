"use client";

import { cn } from "@/lib/utils";
import { ArrowLeft, Search, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import useSWR from "swr";

import Logo from "../shared/Logo";
import Button from "../shared/Button";
import ProductSearchResult from "../shared/ProductSearch";
import Fetcher from "@/lib/fetcher/swr-fetcher";
import SingleProduct from "../shared/SingleProduct";

const singleProduct = {
  _id: "675a10000000000000000007",
  owner: "675a00000000000000000003",
  name: "Modern Table Lamp",
  description:
    "Minimalist decorative table lamp with a contemporary design, perfect for bedrooms, offices, and reading corners.",
  images: [
    "https://images.unsplash.com/photo-1507473885765-e6ed057f782c",
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
  ],
  price: 2499,
  discount: 18,
  category: "household",
  stocks: 20,
};

const SingleProductViewer = () => {
  // <lg  : search shows as an icon, opens as a full-width bar
  const [searchOpen, setSearchOpen] = useState(false);
  const [keyword, setKeyword] = useState("");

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
          <Link href="/">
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

      {/* Product */}
      <div className="mt-12 px-4">
        {/* product listing header */}
        <SingleProduct />
      </div>
    </div>
  );
};

export default SingleProductViewer;
