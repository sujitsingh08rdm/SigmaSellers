import { useEffect, useRef, useState } from "react";
import { Filter, ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORIES = ["electronics", "cloths", "groceries", "household"];

interface ProductFilterProps {
  onApply: (filters: ProductFilters) => void;
  appliedFilters: ProductFilters;
}

export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
}

const ProductFilter = ({ onApply, appliedFilters }: ProductFilterProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const filterRef = useRef<HTMLDivElement>(null);

  // Check whether any filter is applied
  const isFilterApplied = Boolean(
    appliedFilters.category ||
    appliedFilters.minPrice !== undefined ||
    appliedFilters.maxPrice !== undefined,
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        filterRef.current &&
        !filterRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Update category
  const handleCategoryChange = (category: string) => {
    onApply({
      ...appliedFilters,
      category: category || undefined,
    });
  };

  // Update price
  const handlePriceChange = (value: string) => {
    const price = value ? Number(value) : undefined;

    onApply({
      ...appliedFilters,
      minPrice: priceCondition === "greater" ? price : undefined,
      maxPrice: priceCondition === "less" ? price : undefined,
    });
  };

  // Update price condition
  const handlePriceConditionChange = (condition: string) => {
    const currentPrice = appliedFilters.minPrice ?? appliedFilters.maxPrice;

    onApply({
      ...appliedFilters,
      minPrice: condition === "greater" ? currentPrice : undefined,
      maxPrice: condition === "less" ? currentPrice : undefined,
    });
  };

  const priceCondition =
    appliedFilters.minPrice !== undefined ? "greater" : "less";

  const price = appliedFilters.minPrice ?? appliedFilters.maxPrice ?? "";

  return (
    <div className="relative" ref={filterRef}>
      {/* Filter button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          "flex items-center gap-1 rounded-md border-2 px-2 py-1 cursor-pointer active:ring-1",
          isFilterApplied
            ? "border-indigo-600 bg-indigo-50 text-indigo-600"
            : "border-dotted border-gray-700 text-gray-700",
        )}
      >
        <Filter size={18} />
        <span>Filter</span>
        {isFilterApplied && <Check size={18} />}
      </button>

      {/* Filter dropdown */}
      {isOpen && (
        <div className="absolute z-50 bg-indigo-50 top-10 right-0 border rounded-md shadow-md py-3 px-4 min-w-64 space-y-4">
          {/* Category */}
          <div className="flex items-center justify-between gap-4">
            <label className="text-sm font-medium">Category</label>

            <div className="relative">
              <select
                value={appliedFilters.category ?? ""}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="appearance-none border rounded-md bg-white py-1 pl-2 pr-7 text-sm outline-none cursor-pointer"
              >
                <option value="">Select Category</option>

                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>

              <ChevronDown
                size={14}
                className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
              />
            </div>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between gap-4">
            <label className="text-sm font-medium">Price</label>

            <div className="flex gap-1">
              <input
                type="number"
                min="0"
                placeholder="Price"
                value={price}
                onChange={(e) => handlePriceChange(e.target.value)}
                className="w-20 border rounded-md px-2 py-1 text-sm outline-none"
              />

              <select
                value={priceCondition}
                onChange={(e) => handlePriceConditionChange(e.target.value)}
                className="border rounded-md bg-white px-1 py-1 text-sm outline-none cursor-pointer"
              >
                <option value="less">Less Than</option>
                <option value="greater">Greater Than</option>
              </select>
            </div>
          </div>

          {/* Close dropdown */}
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="w-full bg-indigo-600 text-white rounded-md py-2 text-sm"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductFilter;
