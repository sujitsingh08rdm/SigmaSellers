import { LoaderCircle } from "lucide-react";

const FullScreenLoader = ({ size = "large" }) => {
  if (size === "large")
    return (
      <div className="flex min-h-screen items-center justify-center">
        <LoaderCircle className="h-24 w-24 animate-spin text-indigo-600" />
      </div>
    );

  if ((size = "medium")) {
    return (
      <div className="flex min-h-60 max-h-80 items-center justify-center">
        <LoaderCircle className="h-18 w-18 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (size === "small") {
    return (
      <div className="flex min-h-10 max-h-20 items-center justify-center">
        <LoaderCircle className="h-12 w-12 animate-spin text-indigo-600" />
      </div>
    );
  }
};

export default FullScreenLoader;
