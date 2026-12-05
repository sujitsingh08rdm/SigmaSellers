import { Inbox, RefreshCw } from "lucide-react";
import Link from "next/link";

interface NoDataFoundProps {
  size?: "fullscreen" | "small" | "add-product";
  title?: string;
  description?: string;
  onRetry?: () => void;
}

const NoDataFound = ({
  size = "fullscreen",
  title = "No Data Found",
  description,
  onRetry,
}: NoDataFoundProps) => {
  if (size === "fullscreen") {
    return (
      <div className="flex min-h-87.5 w-full flex-col items-center justify-center px-4 py-10 text-center">
        <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-indigo-50">
          <Inbox size={40} strokeWidth={1.5} className="text-indigo-500" />
        </div>

        <h2 className="text-xl font-semibold text-gray-800">{title}</h2>

        <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
          {description}
        </p>

        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        )}
      </div>
    );
  }

  if (size === "small") {
    return (
      <div className="flex min-h-10 max-h-20 w-full flex-col items-center justify-center px-2 py-4 text-center">
        <div className="flex h-18 w-18 items-center justify-center rounded-full bg-indigo-50">
          <Inbox size={24} strokeWidth={1.5} className="text-indigo-500" />
        </div>
        <h2 className="text-md font-semibold text-gray-800">{title}</h2>
        <p className="max-w-sm text-sm leading-6 text-gray-500">
          {description}
        </p>
      </div>
    );
  }

  if (size === "add-product") {
    return (
      <div className="flex min-h-87.5 w-full flex-col items-center justify-center px-4 py-10 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-50">
          <Inbox size={40} strokeWidth={1.5} className="text-indigo-500" />
        </div>
        <h2 className="text-md mb-2 font-semibold text-gray-800">{title}</h2>
        <Link
          className="bg-indigo-400 px-4 py-2 rounded-2xl"
          href="/admin/products/new"
        >
          Add Product
        </Link>
      </div>
    );
  }
};

export default NoDataFound;
