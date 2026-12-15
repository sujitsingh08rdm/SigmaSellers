"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import useSWR, { mutate } from "swr";
import { useState } from "react";
import { ArrowLeft, ShoppingCart, Package, CheckCircle } from "lucide-react";
import Fetcher from "@/lib/fetcher/swr-fetcher";
import FullScreenLoader from "@/components/shared/FullScreenLoader";
import NoDataFound from "@/components/shared/NoDataFound";
import Button from "@/components/shared/Button";
import Card from "@/components/shared/Card";
import httpRequest from "@/lib/http-request/axios-http-request";
import { catchError } from "@/lib/catch-error";
import { CART_COUNT_KEY, CART_KEY } from "@/lib/constants";
import { toast } from "react-toastify";
import { cn } from "@/lib/utils";

const IMAGE_BASE = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;

interface ProductInterface {
  _id: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  discount: number;
  category: string;
  stocks: number;
  threshold: number;
}

const UserProductDetailsPage = () => {
  const params = useParams();
  const router = useRouter();
  const { data: cartData } = useSWR(CART_KEY, Fetcher);
  const cartItems = cartData?.cartQuantity ?? [];

  const productId = params.productId as string;

  const [selectedImage, setSelectedImage] = useState(0);

  const { data, isLoading, error } = useSWR(
    [`/product/search/${productId}`, {}],
    Fetcher,
  );

  const handleAddToCart = async (id: string) => {
    try {
      const { data } = await httpRequest.post("/cart/add", {
        productId: id,
      });

      if (data.success) {
        toast.success(data.message);

        await Promise.all([mutate(CART_KEY), mutate(CART_COUNT_KEY)]);
      }
    } catch (error) {
      catchError(error);
    }
  };

  const handleDeleteFromCart = async (cartId: string) => {
    try {
      const { data } = await httpRequest.delete(`/cart/${cartId}`);

      if (data.success) {
        toast.success(data.message);

        await Promise.all([mutate(CART_KEY), mutate(CART_COUNT_KEY)]);
      }
    } catch (error) {
      catchError(error);
    }
  };

  // Supports either { product: {...} } or a direct product response.
  const product: ProductInterface | undefined =
    data?.product ?? data?.data ?? data;

  console.log(cartItems);

  const cartItem = cartItems.find(
    (item: any) =>
      String(item.product?._id ?? item.product) === String(product?._id),
  );
  console.log(cartItem);

  const getDiscountedPrice = (product: ProductInterface) => {
    return product.price - (product.price * product.discount) / 100;
  };

  if (isLoading) return <FullScreenLoader />;

  if (error || !product || !product._id) {
    return (
      <NoDataFound
        title="Product Not Found"
        description="This product may have been removed or is no longer available."
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Back Navigation */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 mb-8 cursor-pointer"
      >
        <ArrowLeft size={20} />
        Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Product Images */}
        <div>
          <div className="w-full h-112.5 bg-gray-100 rounded-2xl overflow-hidden">
            {product.images?.length > 0 ? (
              <Image
                src={`${IMAGE_BASE}/${product.images[selectedImage]}`}
                alt={product.name}
                width={700}
                height={700}
                className="w-full h-full object-contain"
                priority
              />
            ) : (
              <div className="h-full flex items-center justify-center">
                <Package size={50} className="text-gray-400" />
              </div>
            )}
          </div>

          {/* Image Thumbnails */}
          {product.images?.length > 1 && (
            <div className="flex gap-3 mt-4 overflow-x-auto">
              {product.images.map((image, index) => (
                <button
                  key={image}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    "w-20 h-20 shrink-0 rounded-lg overflow-hidden border-2",
                    selectedImage === index
                      ? "border-indigo-600"
                      : "border-gray-200",
                  )}
                >
                  <Image
                    src={`${IMAGE_BASE}/${image}`}
                    alt={`${product.name} ${index + 1}`}
                    width={100}
                    height={100}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Information */}
        <div className="space-y-5">
          <span className="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm capitalize">
            {product.category}
          </span>

          <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>

          <p className="text-gray-500 leading-7">{product.description}</p>

          {/* Price */}
          <Card className="bg-indigo-50 border border-indigo-100">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-3xl font-bold text-gray-800">
                ₹{getDiscountedPrice(product).toLocaleString("en-IN")}
              </span>

              <span className="text-lg text-gray-400 line-through">
                ₹{product.price.toLocaleString("en-IN")}
              </span>

              <span className="text-sm font-semibold text-green-700">
                {product.discount}% OFF
              </span>
            </div>
          </Card>

          {/* Stock */}
          <div className="flex items-center gap-2">
            {product.stocks > 0 ? (
              <CheckCircle className="text-green-600" size={20} />
            ) : (
              <Package className="text-red-600" size={20} />
            )}

            <span
              className={cn(
                "font-semibold",
                product.stocks === 0
                  ? "text-red-600"
                  : product.stocks < product.threshold
                    ? "text-orange-600"
                    : "text-green-700",
              )}
            >
              {product.stocks === 0
                ? "Out of Stock"
                : `${product.stocks} items available`}
            </span>
          </div>

          {/* Add To Cart */}
          {product.stocks === 0 ? (
            <Button
              disabled
              className="mt-2 bg-gray-400 hover:bg-gray-300 cursor-not-allowed"
            >
              Out of Stock
            </Button>
          ) : cartItem ? (
            <Button
              onClick={() => handleDeleteFromCart(cartItem._id)}
              className="mt-2 bg-red-500 hover:bg-red-600"
            >
              Delete From Cart
            </Button>
          ) : (
            <Button
              onClick={() => handleAddToCart(product._id)}
              className="mt-2"
            >
              Add To Cart
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProductDetailsPage;
