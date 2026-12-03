import Link from "next/link";
import { ArrowRight, Home, PackageSearch, ShoppingBag } from "lucide-react";

const ProductNotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg text-center">
        {/* Icon */}
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-indigo-50">
          <PackageSearch
            size={48}
            className="text-indigo-500"
            strokeWidth={1.5}
          />
        </div>

        {/* Content */}
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          Product Not Found
        </h1>

        <p className="mt-4 text-gray-500 leading-7">
          Oops! We couldn't find the product you're looking for. It may have
          been removed, is currently unavailable, or the link might be
          incorrect.
        </p>

        {/* Actions */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/products"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-700"
          >
            <ShoppingBag size={18} />
            Explore Products
            <ArrowRight size={18} />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 transition hover:bg-gray-50"
          >
            <Home size={18} />
            Back to Home
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-10">
          <p className="text-sm text-gray-400">
            Need help? We're here to assist you.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductNotFound;
