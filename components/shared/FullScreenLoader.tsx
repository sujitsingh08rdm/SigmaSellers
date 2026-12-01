import { LoaderCircle } from "lucide-react";

const FullScreenLoader = () => {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <LoaderCircle className="h-12 w-12 animate-spin text-indigo-600" />
    </div>
  );
};

export default FullScreenLoader;
