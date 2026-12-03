import Fetcher from "@/lib/fetcher/swr-fetcher";
import Image from "next/image";
import Link from "next/link";
import useSWR from "swr";
import FullScreenLoader from "./FullScreenLoader";
import NoDataFound from "./NoDataFound";

interface SearchKeyword {
  keyword: string;
}

const ProductSearchResult = ({ keyword }: SearchKeyword) => {
  const { data, isLoading, error } = useSWR(
    ["/product/search", { keyword }],
    Fetcher,
  );

  if (error) {
    return (
      <NoDataFound
        title="Something went Wrong"
        description={JSON.stringify(error.message)}
      />
    );
  }

  return (
    <div className="absolute top-full left-auto w-full md:max-w-lg z-50 mt-2">
      <div className="bg-indigo-50 space-y-4 p-2 rounded-md border border-gray-200 shadow-lg">
        {/* products */}
        {isLoading && <FullScreenLoader size="small" />}
        {data?.products.length === 0 && (
          <NoDataFound
            title="No Products Found"
            size="small"
            description="Try with diffrent keyword"
          />
        )}
        {data &&
          data.products.length > 0 &&
          data.products.map((product: any) => (
            <div
              key={product._id}
              className="bg-indigo-100 rounded-lg hover:bg-indigo-200 hover:opacity-90"
            >
              <Link href={`/single-product-viewer/${product._id}`}>
                <div className="grid grid-cols-[50px_1fr] md:grid-cols-[100px_1fr] gap-2">
                  {/* Product Image */}
                  <div className="relative h-12 w-12 md:h-20 md:w-20 overflow-hidden rounded-lg">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                  {/* Product Details */}
                  <div className="min-w-0 flex flex-col justify-between items-center py-1">
                    <div className="space-y-1 md:space-y-2">
                      <h2
                        className="font-semibold text-gray-800 text-xs md:text-sm line-clamp-1"
                        title={product.name}
                      >
                        {product.name}
                      </h2>
                      <p
                        className="text-[10px] md:text-xs text-gray-500 line-clamp-1"
                        title={product.description}
                      >
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-block text-[10px] text-xs bg-indigo-50 text-indigo-600 rounded-md capitalize">
                          {product.category}
                        </span>
                        <span className="font-semibold text-gray-800 text-[10px] md:text-xs">
                          ₹{product.price}
                        </span>
                        <span className="text-[10px] md:text-xs text-green-500">
                          (${product.discount}%Off)
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
      </div>
    </div>
  );
};

export default ProductSearchResult;
