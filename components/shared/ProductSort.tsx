import { useEffect, useRef, useState } from "react";
import { ArrowUpDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductSortProps {
  onSort: (sort: string) => void;
}

const SORT_OPTIONS = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_dsc" },
];

const ProductSort = ({ onSort }: ProductSortProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState("newest");

  const isSortApplied = selectedSort !== "newest";

  const sortRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSort = (value: string) => {
    setSelectedSort(value);
    onSort(value);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={sortRef}>
      {/* Sort button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          "rounded-md flex items-center gap-1 border-2 px-2 py-1 text-md cursor-pointer active:ring-1",
          isSortApplied
            ? "border-indigo-600 bg-indigo-50 text-indigo-600"
            : "border-dotted border-gray-700 text-gray-700",
        )}
      >
        <ArrowUpDown size={18} />
        <span>Sort</span>
        {isSortApplied && <Check size={18} />}
      </button>

      {/* Sort dropdown */}
      {isOpen && (
        <div className="absolute z-50 right-0 top-10 min-w-52 bg-indigo-50 border rounded-md shadow-md py-2">
          {SORT_OPTIONS.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSort(option.value)}
              className="w-full flex items-center justify-between px-3 py-2 text-sm hover:bg-indigo-50 cursor-pointer"
            >
              <span>{option.label}</span>
              {selectedSort === option.value && (
                <Check size={16} className="text-indigo-600" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductSort;
