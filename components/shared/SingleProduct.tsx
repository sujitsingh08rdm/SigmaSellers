import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";
import Card from "./Card";
import Button from "./Button";
import useSWR from "swr";
import Fetcher from "@/lib/fetcher/swr-fetcher";
import { useParams } from "next/navigation";
import FullScreenLoader from "./FullScreenLoader";
import ProductNotFound from "./ProductNotFound";
import NoDataFound from "./NoDataFound";

const SingleProduct = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const { productId } = useParams();

  const { data, isLoading, error } = useSWR(
    productId ? [`/product/${productId}`, {}] : null,
    Fetcher,
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center">
        <div className="max-w-lg md:max-w-4xl w-full overflow-hidden">
          <FullScreenLoader size="medium" />
        </div>
      </div>
    );
  }
  // Handle API error or product not found
  if (error) {
    return (
      <NoDataFound
        title="Something went Wrong"
        description={JSON.stringify(error.message)}
      />
    );
  }

  const product = data.product;

  return (
    <div className="flex items-center justify-center">
      <div className="max-w-lg md:max-w-4xl w-full overflow-hidden">
        <Card
          key={product._id}
          className="bg-indigo-200 border-2 border-blue-100"
        >
          {data.product.length == 0 && <ProductNotFound />}

          {/* image + description */}
          <div className="grid grid-cols-4 items-center gap-2">
            {/* All images */}
            <div className="col-span-1 space-y-2">
              {data?.product.images.map((image: any, index: number) => (
                <button
                  key={index}
                  className={cn(
                    "w-full h-18 md:h-28 overflow-hidden rounded-xl",
                    `${selectedImage === index ? "ring-4 ring-indigo-400" : "opacity-80 hover:opacity-95"}`,
                  )}
                  onClick={() => setSelectedImage(index)}
                >
                  <Image
                    src={image}
                    alt={`image-${index}`}
                    width={480}
                    height={200}
                    className={cn("w-full h-auto object-cover")}
                    loading="eager"
                  />
                </button>
              ))}
            </div>
            <div className="col-span-3">
              {/* single image */}
              <div className="w-full h-60 md:h-90 overflow-hidden rounded-xl">
                <Image
                  src={data.product.images[selectedImage]}
                  alt="image"
                  width={480}
                  height={200}
                  className="w-full h-auto object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
          {/* product info */}
          <div className="text-black space-y-2">
            <div className="flex flex-row items-center justify-between gap-2 mt-4">
              <div className="space-y-2">
                <h2
                  className="line-clamp-1 text-xl md:text-3xl text-gray-700 font-semibold md:font-bold"
                  title={data.product.name}
                >
                  {data.product.name}
                </h2>
                <p
                  className="text-sm line-clamp-3 text-gray-500"
                  title={data.product.description}
                >
                  {data.product.description}
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs md:text-sm text-gray-500">
                  Price:{" "}
                  <span className="font-semibold text-gray-700 text-sm md:text-base">
                    ${data.product.price}
                  </span>
                </span>
                <span className="text-xs md:text-sm text-gray-500">
                  <span className="line-through">${data.product.price}</span>
                  (${data.product.discount}%Off)
                </span>
              </div>
            </div>
            <Button className="mt-4">Add</Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SingleProduct;
