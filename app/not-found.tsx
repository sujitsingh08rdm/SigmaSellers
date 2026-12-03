import Link from "next/link";
import { Home, SearchX } from "lucide-react";

const NotFound = () => {
  return (
    <div className="flex bg-indigo-50 min-h-screen flex-col items-center justify-center px-4 text-center">
      <SearchX size={64} className="mb-6 text-indigo-500" />

      <h1 className="text-7xl font-bold text-indigo-600">404</h1>

      <h2 className="mt-4 text-2xl font-semibold text-gray-900">
        Page Not Found
      </h2>

      <p className="mt-3 max-w-md text-gray-500">
        Sorry, the page you're looking for doesn't exist or may have been moved.
      </p>

      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-white transition hover:bg-indigo-700"
      >
        <Home size={18} />
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
